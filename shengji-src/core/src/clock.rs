//! Time controls (DESIGN.md, "Time controls"). The room setting is
//! `TimeControl`; the running clock is `Clock`, kept in `PropagatedState` so
//! it survives restarts and reaches every client. The core never reads the
//! time: the backend passes `now` (Unix milliseconds) to `sync_clock` after
//! every change to a room, and runs `InteractiveGame::time_out` when the
//! current step's deadline has passed.

use schemars::JsonSchema;
use serde::{Deserialize, Serialize};
use shengji_mechanics::types::PlayerID;

use crate::game_state::GameState;
use crate::interactive::Action;
use crate::message::MessageVariant;
use crate::settings::{PlayerMode, PropagatedState};

/// One thing done for a player whose time ran out.
#[derive(Debug, Clone)]
pub enum Timeout {
    Act(PlayerID, Action),
    /// Announce a change made directly (no action does it).
    Announce(PlayerID, MessageVariant),
}

/// Default seconds per round: Tractor (per player, doubled in 1v1 where one
/// user plays two hands) and Fight the Landlord (times the match's rounds).
pub const TRACTOR_SECONDS_PER_ROUND: u32 = 120;
pub const DDZ_SECONDS_PER_ROUND: u32 = 60;

/// Once a player's time is used up, each of their plays gets this long.
pub const OUT_OF_TIME_MS: i64 = 5_000;
/// A card not drawn for this long is drawn for the player (connected
/// clients autodraw at 500 ms at most, so this mostly draws for players who
/// are disconnected). Nothing is drawn while the clock is paused.
pub const DRAW_MS: i64 = 600;
/// After the last card is drawn (or the last bid), the bottom is picked up
/// for the leader this long later (it can be picked up by hand after 5 s).
pub const PICKUP_MS: i64 = 20_000;
/// The exchange (in Finding Friends it also picks the friends).
pub const EXCHANGE_MS: i64 = 40_000;
/// After the bottom is put down, for others to outbid (炒地皮).
pub const OVERBID_MS: i64 = 20_000;
/// A finished trick is cleared this long after the last card.
pub const FINISH_TRICK_MS: i64 = 3_000;
pub const DDZ_BID_MS: i64 = 20_000;
pub const DDZ_DOUBLE_MS: i64 = 10_000;

/// Room setting. Off by default.
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize, JsonSchema)]
pub struct TimeControl {
    pub enabled: bool,
    /// `None`: the mode's default (`TRACTOR_SECONDS_PER_ROUND`,
    /// `DDZ_SECONDS_PER_ROUND`).
    #[serde(default)]
    pub seconds_per_round: Option<u32>,
    /// The first this many seconds of each play do not count.
    #[serde(default)]
    pub delay_seconds: u32,
}

impl TimeControl {
    pub fn validate(&self) -> Result<(), anyhow::Error> {
        if let Some(s) = self.seconds_per_round {
            if !(10..=3600).contains(&s) {
                anyhow::bail!("time per round must be between 10 seconds and an hour");
            }
        }
        if self.delay_seconds > 60 {
            anyhow::bail!("the delay must be at most a minute");
        }
        Ok(())
    }

    /// Each clock's starting time, in milliseconds.
    pub fn bank_ms(&self, mode: PlayerMode, ddz_rounds: usize) -> i64 {
        match mode {
            PlayerMode::DouDiZhu => {
                i64::from(self.seconds_per_round.unwrap_or(DDZ_SECONDS_PER_ROUND))
                    * ddz_rounds as i64
                    * 1000
            }
            PlayerMode::OneVsOne => {
                i64::from(self.seconds_per_round.unwrap_or(TRACTOR_SECONDS_PER_ROUND)) * 2000
            }
            PlayerMode::Standard => {
                i64::from(self.seconds_per_round.unwrap_or(TRACTOR_SECONDS_PER_ROUND)) * 1000
            }
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, JsonSchema)]
pub enum StepKind {
    Draw,
    Pickup,
    Exchange,
    Overbid,
    FinishTrick,
    /// A play on the player's own clock.
    Play,
    DdzBid,
    DdzDouble,
    DdzRedouble,
    DdzPlay,
}

impl StepKind {
    pub fn uses_bank(self) -> bool {
        matches!(self, StepKind::Play | StepKind::DdzPlay)
    }
}

/// One clock: a player's (a user's in 1v1) time left this round (this match
/// in Fight the Landlord).
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize, JsonSchema)]
pub struct Bank {
    pub owner: String,
    pub remaining_ms: i64,
}

/// What the room is waiting for and until when.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize, JsonSchema)]
pub struct Step {
    /// Changes whenever the room moves on (a new turn starts a new step).
    pub key: String,
    pub kind: StepKind,
    /// Who is expected to act: one player, or both farmers while doubling.
    pub actors: Vec<PlayerID>,
    /// Clock owner charged for a `Play` / `DdzPlay` step.
    pub owner: Option<String>,
    pub started_ms: i64,
    pub deadline_ms: i64,
}

#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize, JsonSchema)]
pub struct Clock {
    #[serde(default)]
    pub banks: Vec<Bank>,
    /// The round key (match key in Fight the Landlord) the banks belong to.
    #[serde(default)]
    pub banks_for: String,
    #[serde(default)]
    pub step: Option<Step>,
    #[serde(default)]
    pub paused_at_ms: Option<i64>,
    /// Users asking to pause (or, while paused, to resume).
    #[serde(default)]
    pub pause_votes: Vec<String>,
    /// The server's time when this state was produced, so clients can count
    /// down without trusting their own clock.
    #[serde(default)]
    pub now_ms: i64,
}

impl Clock {
    pub fn bank(&self, owner: &str) -> Option<i64> {
        self.banks
            .iter()
            .find(|b| b.owner == owner)
            .map(|b| b.remaining_ms)
    }

    fn bank_mut(&mut self, owner: &str) -> Option<&mut i64> {
        self.banks
            .iter_mut()
            .find(|b| b.owner == owner)
            .map(|b| &mut b.remaining_ms)
    }
}

/// What a step needs before `sync_clock` dates it.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct WantedStep {
    pub key: String,
    pub kind: StepKind,
    pub actors: Vec<PlayerID>,
    /// For fixed-length steps.
    pub duration_ms: i64,
}

/// "2:00", "45s".
pub fn format_secs(secs: u32) -> String {
    if secs < 60 {
        format!("{secs}s")
    } else {
        format!("{}:{:02}", secs / 60, secs % 60)
    }
}

/// In 1v1 a user's two seats ("alice", "alice (2)") share one clock.
pub fn clock_owner(propagated: &PropagatedState, id: PlayerID) -> Option<String> {
    let name = &propagated.players.iter().find(|p| p.id == id)?.name;
    Some(match propagated.player_mode {
        PlayerMode::OneVsOne => name.strip_suffix(" (2)").unwrap_or(name).to_string(),
        _ => name.clone(),
    })
}

fn owners(propagated: &PropagatedState) -> Vec<String> {
    let mut v: Vec<String> = propagated
        .players
        .iter()
        .filter_map(|p| clock_owner(propagated, p.id))
        .collect();
    v.sort();
    v.dedup();
    v
}

/// What a pause vote did.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum PauseVote {
    /// `votes` of the 2 needed so far.
    Waiting {
        votes: usize,
    },
    Paused,
    Resumed,
}

impl GameState {
    fn propagated_mut_for_clock(&mut self) -> &mut PropagatedState {
        match self {
            GameState::Initialize(p) => p.propagated_mut(),
            GameState::Draw(p) => p.propagated_mut(),
            GameState::Exchange(p) => p.propagated_mut(),
            GameState::Play(p) => p.propagated_mut(),
            GameState::Ddz(p) => p.propagated_mut(),
        }
    }

    pub fn clock(&self) -> &Clock {
        &self.propagated().clock
    }

    /// The step the room is in right now, if it is timed.
    pub fn wanted_step(&self) -> Option<WantedStep> {
        match self {
            GameState::Initialize(_) => None,
            GameState::Draw(p) => p.clock_step(),
            GameState::Exchange(p) => p.clock_step(),
            GameState::Play(p) => p.clock_step(),
            GameState::Ddz(p) => p.clock_step(),
        }
    }

    /// Bring the clock up to date at `now`: start a new step when the room
    /// has moved on, charging the time the last play took to its owner.
    pub fn sync_clock(&mut self, now: i64) {
        let tc = self.propagated().time_control.clone();
        let wanted = if tc.enabled { self.wanted_step() } else { None };
        let banks_for = match self {
            GameState::Initialize(_) => String::new(),
            GameState::Ddz(p) => p.propagated().match_key.clone(),
            _ => self.propagated().round_key.clone(),
        };
        let bank_ms = tc.bank_ms(self.player_mode(), self.propagated().ddz.rounds);
        let all_owners = owners(self.propagated());
        let step_owner = wanted.as_ref().and_then(|w| {
            w.kind
                .uses_bank()
                .then(|| {
                    w.actors
                        .first()
                        .and_then(|a| clock_owner(self.propagated(), *a))
                })
                .flatten()
        });
        let clock = &mut self.propagated_mut_for_clock().clock;
        clock.now_ms = now;
        if wanted.is_none() {
            clock.step = None;
            clock.paused_at_ms = None;
            clock.pause_votes.clear();
            if !tc.enabled || banks_for.is_empty() {
                clock.banks.clear();
                clock.banks_for.clear();
            }
            return;
        }
        let wanted = wanted.unwrap();
        if clock.paused_at_ms.is_some() {
            return;
        }
        if clock.banks_for != banks_for {
            clock.banks = all_owners
                .into_iter()
                .map(|owner| Bank {
                    owner,
                    remaining_ms: bank_ms,
                })
                .collect();
            clock.banks_for = banks_for;
            clock.step = None;
        }
        if clock.step.as_ref().map(|s| &s.key) == Some(&wanted.key) {
            return;
        }
        let delay_ms = i64::from(tc.delay_seconds) * 1000;
        if let Some(old) = clock.step.take() {
            if let Some(owner) = old.owner.as_deref() {
                if let Some(bank) = clock.bank_mut(owner) {
                    let used = (now - old.started_ms - delay_ms).max(0);
                    *bank = (*bank - used).max(0);
                }
            }
        }
        let deadline_ms = match step_owner.as_deref() {
            Some(owner) => match clock.bank(owner) {
                Some(bank) if bank > 0 => now + delay_ms + bank,
                _ => now + OUT_OF_TIME_MS,
            },
            None => now + wanted.duration_ms,
        };
        clock.step = Some(Step {
            key: wanted.key,
            kind: wanted.kind,
            actors: wanted.actors,
            owner: step_owner,
            started_ms: now,
            deadline_ms,
        });
    }

    /// The current step's owner has just used up their clock: it goes to
    /// zero and this play gets `OUT_OF_TIME_MS` more, like every later one.
    /// Whether that happened (otherwise the step is acted on).
    pub(crate) fn run_out_bank(&mut self) -> bool {
        let clock = &mut self.propagated_mut_for_clock().clock;
        let Some(owner) = clock.step.as_ref().and_then(|s| s.owner.clone()) else {
            return false;
        };
        match clock.bank_mut(&owner) {
            Some(bank) if *bank > 0 => *bank = 0,
            _ => return false,
        }
        if let Some(step) = clock.step.as_mut() {
            step.deadline_ms += OUT_OF_TIME_MS;
        }
        true
    }

    /// The next thing to do for whoever let the current step run out.
    pub fn timeout_step(&mut self) -> Option<Timeout> {
        match self {
            GameState::Initialize(_) => None,
            GameState::Draw(p) => p.timeout_step(),
            GameState::Exchange(p) => p.timeout_step(),
            GameState::Play(p) => p.timeout_step(),
            GameState::Ddz(p) => p.timeout_step(),
        }
    }

    /// Whether the current step has run out at `now`.
    pub fn clock_expired(&self, now: i64) -> bool {
        let clock = self.clock();
        clock.paused_at_ms.is_none() && clock.step.as_ref().is_some_and(|s| now >= s.deadline_ms)
    }

    /// `user` asks to pause the clock (or, while paused, to resume it). Two
    /// different users must agree.
    pub fn vote_pause(&mut self, user: &str, now: i64) -> Result<PauseVote, anyhow::Error> {
        if self.clock().step.is_none() {
            anyhow::bail!("the clock is not running");
        }
        let clock = &mut self.propagated_mut_for_clock().clock;
        if !clock.pause_votes.iter().any(|u| u == user) {
            clock.pause_votes.push(user.to_string());
        }
        if clock.pause_votes.len() < 2 {
            return Ok(PauseVote::Waiting {
                votes: clock.pause_votes.len(),
            });
        }
        clock.pause_votes.clear();
        match clock.paused_at_ms.take() {
            Some(paused_at) => {
                let shift = (now - paused_at).max(0);
                if let Some(step) = clock.step.as_mut() {
                    step.started_ms += shift;
                    step.deadline_ms += shift;
                }
                Ok(PauseVote::Resumed)
            }
            None => {
                clock.paused_at_ms = Some(now);
                Ok(PauseVote::Paused)
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::interactive::InteractiveGame;
    use crate::settings::{GameModeSettings, KittyTheftPolicy};
    use shengji_ddz::Stage;
    use slog::{o, Logger};

    fn logger() -> Logger {
        Logger::root(slog::Discard, o!())
    }

    fn room(names: &[&str], mode: PlayerMode, game_mode: GameModeSettings) -> InteractiveGame {
        let mut g = InteractiveGame::new();
        let mut ids = vec![];
        if let GameState::Initialize(init) = g.state_mut() {
            let p = init.propagated_mut();
            p.player_mode = mode;
            p.game_mode = game_mode;
            p.time_control.enabled = true;
            for n in names {
                ids.push(p.add_player(n.to_string()).unwrap().0);
            }
        }
        for id in ids {
            g.interact(Action::StartGame, id, &logger()).unwrap();
        }
        g
    }

    /// Let every step run out until the room stops waiting on anyone;
    /// returns the time reached and the chat lines.
    fn run_out(g: &mut InteractiveGame, mut now: i64, max_steps: usize) -> (i64, Vec<String>) {
        let mut lines = vec![];
        for _ in 0..max_steps {
            g.state_mut().sync_clock(now);
            let Some(step) = g.state().clock().step.clone() else {
                break;
            };
            now = step.deadline_ms;
            let msgs = g.time_out(now, &logger()).unwrap();
            lines.extend(msgs.into_iter().map(|(_, s)| s));
            g.state_mut().sync_clock(now);
            assert_ne!(
                g.state()
                    .clock()
                    .step
                    .as_ref()
                    .map(|s| (&s.key, s.deadline_ms)),
                Some((&step.key, step.deadline_ms)),
                "stuck at {:?}",
                step
            );
        }
        (now, lines)
    }

    #[test]
    fn a_tractor_round_plays_itself_out() {
        let mut g = room(
            &["a", "b", "c", "d"],
            PlayerMode::Standard,
            GameModeSettings::Tractor,
        );
        let (_, lines) = run_out(&mut g, 1_000, 2_000);
        match g.state() {
            GameState::Play(p) => assert!(p.game_finished()),
            other => panic!("not finished: {:?}", other),
        }
        assert!(g.state().clock().step.is_none());
        assert!(lines.iter().any(|l| l.contains("picked at random to lead")));
        // The first play used up a whole clock; later ones took 5 seconds.
        assert!(
            lines
                .iter()
                .filter(|l| l.ends_with("ran out of time"))
                .count()
                == 4
        );
        assert!(g.state().clock().banks.iter().all(|b| b.remaining_ms == 0));
    }

    #[test]
    fn finding_friends_with_kitty_theft_picks_friends_at_random() {
        let mut g = room(
            &["a", "b", "c", "d", "e"],
            PlayerMode::Standard,
            GameModeSettings::FindingFriends { num_friends: None },
        );
        if let GameState::Draw(d) = g.state_mut() {
            d.propagated_mut().kitty_theft_policy = KittyTheftPolicy::AllowKittyTheft;
        }
        run_out(&mut g, 1_000, 3_000);
        match g.state() {
            GameState::Play(p) => {
                assert!(p.game_finished());
                match p.game_mode() {
                    crate::settings::GameMode::FindingFriends {
                        num_friends,
                        friends,
                    } => assert_eq!(friends.len(), *num_friends),
                    other => panic!("{:?}", other),
                }
            }
            other => panic!("not finished: {:?}", other),
        }
    }

    #[test]
    fn one_vs_one_shares_a_doubled_clock_per_user() {
        let mut g = room(
            &["a", "b", "a (2)", "b (2)"],
            PlayerMode::OneVsOne,
            GameModeSettings::Tractor,
        );
        g.state_mut().sync_clock(0);
        let banks = &g.state().clock().banks;
        assert_eq!(banks.len(), 2);
        assert!(banks.iter().all(|b| b.remaining_ms == 240_000));
        run_out(&mut g, 0, 2_000);
        assert!(matches!(g.state(), GameState::Play(p) if p.game_finished()));
    }

    #[test]
    fn a_play_is_charged_to_its_owner_less_the_delay() {
        let mut g = room(
            &["a", "b", "c", "d"],
            PlayerMode::Standard,
            GameModeSettings::Tractor,
        );
        if let GameState::Draw(d) = g.state_mut() {
            d.propagated_mut().time_control.delay_seconds = 2;
        }
        // Get to the first play.
        let mut now = 0;
        loop {
            g.state_mut().sync_clock(now);
            let step = g.state().clock().step.clone().unwrap();
            if step.kind == StepKind::Play {
                assert_eq!(step.deadline_ms, now + 2_000 + 120_000);
                break;
            }
            now = step.deadline_ms;
            g.time_out(now, &logger()).unwrap();
        }
        let step = g.state().clock().step.clone().unwrap();
        let owner = step.owner.clone().unwrap();
        // Five seconds later the play is made.
        let Some(Timeout::Act(id, action)) = g.state_mut().timeout_step() else {
            panic!("no play")
        };
        g.interact(action, id, &logger()).unwrap();
        g.state_mut().sync_clock(now + 5_000);
        assert_eq!(g.state().clock().bank(&owner), Some(120_000 - 3_000));
    }

    #[test]
    fn running_out_leaves_five_seconds_for_the_play() {
        let mut g = room(
            &["a", "b", "c", "d"],
            PlayerMode::Standard,
            GameModeSettings::Tractor,
        );
        let mut now = 0;
        let step = loop {
            g.state_mut().sync_clock(now);
            let step = g.state().clock().step.clone().unwrap();
            if step.kind == StepKind::Play {
                break step;
            }
            now = step.deadline_ms;
            g.time_out(now, &logger()).unwrap();
        };
        let owner = step.owner.clone().unwrap();
        let lines = g.time_out(step.deadline_ms, &logger()).unwrap();
        assert!(lines.iter().any(|(_, l)| l.ends_with("ran out of time")));
        g.state_mut().sync_clock(step.deadline_ms);
        let after = g.state().clock().step.clone().unwrap();
        assert_eq!(after.key, step.key);
        assert_eq!(after.deadline_ms, step.deadline_ms + OUT_OF_TIME_MS);
        assert_eq!(g.state().clock().bank(&owner), Some(0));
        assert!(!g.state().clock_expired(step.deadline_ms + 4_999));
        g.time_out(after.deadline_ms, &logger()).unwrap();
        g.state_mut().sync_clock(after.deadline_ms);
        assert_ne!(g.state().clock().step.as_ref().unwrap().key, step.key);
    }

    #[test]
    fn pausing_needs_two_users_and_shifts_the_deadline() {
        let mut g = room(
            &["a", "b", "c", "d"],
            PlayerMode::Standard,
            GameModeSettings::Tractor,
        );
        g.state_mut().sync_clock(0);
        let deadline = g.state().clock().step.as_ref().unwrap().deadline_ms;
        assert_eq!(
            g.state_mut().vote_pause("a", 100).unwrap(),
            PauseVote::Waiting { votes: 1 }
        );
        assert_eq!(
            g.state_mut().vote_pause("a", 100).unwrap(),
            PauseVote::Waiting { votes: 1 }
        );
        assert_eq!(
            g.state_mut().vote_pause("b", 200).unwrap(),
            PauseVote::Paused
        );
        assert!(!g.state().clock_expired(deadline + 60_000));
        g.state_mut().vote_pause("c", 10_200).unwrap();
        assert_eq!(
            g.state_mut().vote_pause("d", 10_200).unwrap(),
            PauseVote::Resumed
        );
        assert_eq!(
            g.state().clock().step.as_ref().unwrap().deadline_ms,
            deadline + 10_000
        );
    }

    #[test]
    fn fight_the_landlord_passes_redeals_and_plays_on() {
        let mut g = room(
            &["a", "b", "c"],
            PlayerMode::DouDiZhu,
            GameModeSettings::Tractor,
        );
        g.state_mut().sync_clock(0);
        // Six rounds by default at a minute each.
        assert!(g
            .state()
            .clock()
            .banks
            .iter()
            .all(|b| b.remaining_ms == 360_000));
        let (_, lines) = run_out(&mut g, 0, 3_000);
        match g.state() {
            GameState::Ddz(p) => assert_eq!(p.game().round.stage, Stage::Finished),
            other => panic!("{:?}", other),
        }
        assert!(lines.iter().any(|l| l.contains("ran out of time")));
    }

    #[test]
    fn new_rooms_are_untimed() {
        assert!(
            !InteractiveGame::new()
                .state()
                .propagated()
                .time_control()
                .enabled
        );
    }

    #[test]
    fn off_means_no_clock() {
        let mut g = room(
            &["a", "b", "c", "d"],
            PlayerMode::Standard,
            GameModeSettings::Tractor,
        );
        if let GameState::Draw(d) = g.state_mut() {
            d.propagated_mut().time_control.enabled = false;
        }
        g.state_mut().sync_clock(0);
        assert!(g.state().clock().step.is_none());
        assert!(!g.state().clock_expired(i64::MAX));
    }
}
