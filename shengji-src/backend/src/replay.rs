//! Round replays (DESIGN.md, "Replays"): every Tractor / 1v1 / Finding
//! Friends / Fight the Landlord round is recorded play by play in memory and saved, gzipped, when
//! it finishes. Anyone with the link can watch it (`GET /api/replays/:id`),
//! with every hand face up.

use std::collections::HashMap;
use std::io::Write;
use std::sync::Mutex;

use axum::{
    extract::{Path, State},
    http::{header, StatusCode},
    response::{IntoResponse, Response},
    routing::get,
    Router,
};
use flate2::{write::GzEncoder, Compression};
use rand::{distributions::Alphanumeric, Rng};
use serde::Serialize;
use shengji_core::game_state::GameState;
use shengji_ddz::Stage as DdzStage;
use shengji_mechanics::bidding::Bid;
use shengji_mechanics::types::Card;

use crate::db::{self, Db};

/// One round as it is being played.
struct Recorder {
    round_key: String,
    /// `(cards still in hands, state)`, one entry per play: the first is the
    /// start of play, the last (once the round is over) the final count.
    steps: Vec<(usize, GameState)>,
    /// The bids, as of the last Draw / Exchange state seen.
    bids: Vec<Bid>,
}

/// A finished round: its Play-phase steps and who bid what before them.
pub struct Recording {
    pub steps: Vec<GameState>,
    pub bids: Vec<Bid>,
}

lazy_static::lazy_static! {
    static ref RECORDERS: Mutex<HashMap<String, Recorder>> = Mutex::new(HashMap::new());
}

fn cards_in_hands(state: &GameState) -> Option<usize> {
    let GameState::Play(p) = state else {
        return None;
    };
    Some(
        p.propagated()
            .players()
            .iter()
            .filter_map(|pl| p.hands().get(pl.id).ok())
            .map(|h| h.values().sum::<usize>())
            .sum(),
    )
}

/// A Fight the Landlord state's place in its round: cards left in hands,
/// whose turn it is and what is on the table. Every play or pass changes
/// it. None before play starts.
type DdzPosition = (usize, Option<usize>, Vec<Option<Vec<Card>>>);

fn ddz_position(state: &GameState) -> Option<DdzPosition> {
    let GameState::Ddz(d) = state else {
        return None;
    };
    let r = &d.game().round;
    matches!(r.stage, DdzStage::Playing | DdzStage::Finished).then(|| {
        (
            r.hands.iter().map(|h| h.len()).sum(),
            r.turn,
            r.table.clone(),
        )
    })
}

/// Note the room's state after an operation. Draw / Exchange states give
/// the bids; Play states are the steps: one for each play, and one more
/// once the last trick is collected. A play that was taken back drops the
/// steps after it. Fight the Landlord: a step at the start of play and one
/// per play or pass (each state holds the round's bids itself).
pub fn observe(room: &str, state: &GameState) {
    let bids = match state {
        GameState::Draw(d) => Some(d.bids()),
        GameState::Exchange(e) => Some(e.bids()),
        _ => None,
    };
    let ddz = ddz_position(state);
    if bids.is_none() && ddz.is_none() && !matches!(state, GameState::Play(_)) {
        return;
    }
    let key = state.round_key();
    let mut recorders = RECORDERS.lock().unwrap();
    let rec = recorders
        .entry(room.to_string())
        .or_insert_with(|| Recorder {
            round_key: key.to_string(),
            steps: vec![],
            bids: vec![],
        });
    if rec.round_key != key {
        rec.round_key = key.to_string();
        rec.steps.clear();
        rec.bids.clear();
    }
    if let Some(bids) = bids {
        rec.bids = bids.to_vec();
        return;
    }
    if let Some(pos) = ddz {
        if rec.steps.last().and_then(|(_, s)| ddz_position(s)) != Some(pos.clone()) {
            rec.steps.push((pos.0, state.clone()));
        }
        return;
    }
    let (Some(left), GameState::Play(p)) = (cards_in_hands(state), state) else {
        return;
    };
    while rec.steps.last().is_some_and(|(l, _)| *l < left) {
        rec.steps.pop();
    }
    let collected = p.trick().played_cards().is_empty();
    let push = match rec.steps.last() {
        None => true,
        Some((l, _)) if *l > left => true,
        // The last trick has been collected: points and the bottom counted.
        Some((_, last)) => {
            left == 0
                && collected
                && matches!(last, GameState::Play(lp) if !lp.trick().played_cards().is_empty())
        }
    };
    if push {
        rec.steps.push((left, state.clone()));
    }
}

/// The steps of the round `round_key` in `room`, if it was recorded from its
/// start (a server restart mid-round loses the beginning).
pub fn take(room: &str, round_key: &str) -> Option<Recording> {
    let mut recorders = RECORDERS.lock().unwrap();
    let rec = recorders.remove(room)?;
    if rec.round_key != round_key || rec.steps.len() < 2 {
        return None;
    }
    let started = match &rec.steps[0].1 {
        GameState::Play(p) => p.trick().played_cards().is_empty(),
        GameState::Ddz(d) => {
            let r = &d.game().round;
            r.stage == DdzStage::Playing
                && r.plays.iter().all(|n| *n == 0)
                && r.table.iter().all(Option::is_none)
        }
        _ => false,
    };
    started.then(|| Recording {
        steps: rec.steps.into_iter().map(|(_, s)| s).collect(),
        bids: rec.bids,
    })
}

#[derive(Serialize)]
struct ReplayFile<'a> {
    id: &'a str,
    played_at: i64,
    steps: &'a [GameState],
    /// Who bid what, in order (older replays have none).
    bids: &'a [Bid],
}

/// 16 letters and digits, as long as a room name.
pub fn new_id() -> String {
    rand::thread_rng()
        .sample_iter(&Alphanumeric)
        .take(16)
        .map(char::from)
        .collect()
}

/// Save a finished round's steps; returns the replay id.
pub fn save(
    db: &Db,
    room: &str,
    round_key: &str,
    match_key: &str,
    recording: &Recording,
) -> db::DbResult<String> {
    let played_at = db::now_secs();
    // The id is inside the file, so pick it first: one no replay has yet,
    // checked and taken under the same lock (a clash is all but impossible,
    // but the insert would then fail and lose the round).
    db.with(|c| loop {
        let id = new_id();
        if db::replay_exists(c, &id)? {
            continue;
        }
        let json = serde_json::to_vec(&ReplayFile {
            id: &id,
            played_at,
            steps: &recording.steps,
            bids: &recording.bids,
        })
        .map_err(|e| db::DbError::Other(e.to_string()))?;
        let mut gz = GzEncoder::new(Vec::new(), Compression::best());
        gz.write_all(&json)
            .map_err(|e| db::DbError::Other(e.to_string()))?;
        let data = gz.finish().map_err(|e| db::DbError::Other(e.to_string()))?;
        db::insert_replay(c, &id, round_key, match_key, room, played_at, &data)?;
        return Ok(id);
    })
}

pub fn router(db: Db) -> Router {
    Router::new()
        .route("/api/replays/:id", get(get_replay))
        .with_state(db)
}

async fn get_replay(State(db): State<Db>, Path(id): Path<String>) -> Response {
    if id.len() > 32 || !id.chars().all(|c| c.is_ascii_alphanumeric()) {
        return StatusCode::NOT_FOUND.into_response();
    }
    let found = tokio::task::spawn_blocking(move || db.with(|c| db::get_replay(c, &id))).await;
    match found {
        Ok(Ok(Some(data))) => (
            [
                (header::CONTENT_TYPE, "application/json"),
                (header::CONTENT_ENCODING, "gzip"),
                (header::CACHE_CONTROL, "public, max-age=31536000, immutable"),
            ],
            data,
        )
            .into_response(),
        Ok(Ok(None)) => StatusCode::NOT_FOUND.into_response(),
        _ => StatusCode::INTERNAL_SERVER_ERROR.into_response(),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use shengji_core::game_state::initialize_phase::InitializePhase;
    use shengji_core::game_state::play_phase::PlayPhase;
    use shengji_core::settings::PlayTakebackPolicy;
    use shengji_mechanics::types::{cards, Card, PlayerID};
    use std::io::Read;

    fn play_phase(room: &str) -> PlayPhase {
        let mut init = InitializePhase::new();
        init.propagated_mut()
            .set_play_takeback_policy(PlayTakebackPolicy::AllowPlayTakeback)
            .unwrap();
        let ids: Vec<PlayerID> = ["a", "b", "c", "d"]
            .iter()
            .map(|n| init.propagated_mut().add_player(n.to_string()).unwrap().0)
            .collect();
        let mut draw = init.start(ids[0]).unwrap();
        while !draw.done_drawing() {
            let id = draw.next_player().unwrap();
            draw.draw_card(id).unwrap();
        }
        let bids = [
            cards::S_2,
            cards::H_2,
            cards::C_2,
            cards::D_2,
            Card::SmallJoker,
            Card::BigJoker,
        ];
        ids.iter()
            .copied()
            .find(|id| bids.iter().any(|c| draw.bid(*id, *c, 1)))
            .unwrap();
        observe(room, &GameState::Draw(draw.clone()));
        let landlord = draw.next_player().unwrap();
        let exchange = draw.advance(landlord).unwrap();
        exchange.advance(landlord).unwrap()
    }

    fn one_card(play: &PlayPhase, id: PlayerID) -> Card {
        let hand: Vec<Card> = play
            .hands()
            .get(id)
            .unwrap()
            .iter()
            .flat_map(|(c, n)| std::iter::repeat_n(*c, *n))
            .collect();
        let trump = play.trick().trump();
        match play.trick().trick_format() {
            Some(f) => hand
                .iter()
                .copied()
                .find(|c| trump.effective_suit(*c) == f.suit())
                .unwrap_or(hand[0]),
            None => hand[0],
        }
    }

    #[test]
    fn records_one_step_per_play_and_drops_taken_back_plays() {
        let room = "replay-test-room";
        let mut play = play_phase(room);
        observe(room, &GameState::Play(play.clone()));
        let mut plays = 0;
        let mut took_back = false;
        while !play.game_finished() {
            let id = play.next_player().unwrap();
            let card = one_card(&play, id);
            play.play_cards(id, &[card]).unwrap();
            plays += 1;
            observe(room, &GameState::Play(play.clone()));
            if !took_back && plays == 2 {
                play.take_back_cards(id).unwrap();
                observe(room, &GameState::Play(play.clone()));
                play.play_cards(id, &[card]).unwrap();
                observe(room, &GameState::Play(play.clone()));
                took_back = true;
            }
            if play.trick().played_cards().len() == 4 {
                play.finish_trick().unwrap();
                observe(room, &GameState::Play(play.clone()));
            }
        }
        let key = GameState::Play(play.clone()).round_key().to_string();
        let rec = take(room, &key).unwrap();
        let steps = rec.steps;
        assert_eq!(rec.bids.len(), 1);
        // The start, one per play, and the collected last trick (none when
        // the round ended early, with cards still in hands).
        let collected = cards_in_hands(&GameState::Play(play.clone())) == Some(0);
        assert_eq!(steps.len(), plays + 1 + usize::from(collected));

        let json = serde_json::to_vec(&ReplayFile {
            id: "x",
            played_at: 0,
            steps: &steps,
            bids: &rec.bids,
        })
        .unwrap();
        let mut gz = GzEncoder::new(Vec::new(), Compression::best());
        gz.write_all(&json).unwrap();
        let data = gz.finish().unwrap();
        eprintln!(
            "replay: {} bytes of JSON, {} gzipped",
            json.len(),
            data.len()
        );
        assert!(data.len() < 400_000);
        let mut back = String::new();
        flate2::read::GzDecoder::new(&data[..])
            .read_to_string(&mut back)
            .unwrap();
        assert_eq!(back.len(), json.len());
    }

    #[test]
    fn records_a_fight_the_landlord_round_one_step_per_play_or_pass() {
        use shengji_core::game_state::ddz_phase::DdzPhase;
        use shengji_ddz::{Action, Match, Settings};
        use shengji_mechanics::types::FULL_DECK;

        let room = "replay-test-ddz";
        let mut init = InitializePhase::new();
        let ids: Vec<PlayerID> = ["a", "b", "c"]
            .iter()
            .map(|n| init.propagated_mut().add_player(n.to_string()).unwrap().0)
            .collect();
        let settings = Settings {
            doubling: false,
            ..Settings::default()
        };
        let game = Match::with_deck(settings, ids.clone(), FULL_DECK.to_vec(), 0).unwrap();
        let mut phase = DdzPhase::from_parts(init.propagated().clone(), game);
        let mut actions = 0;
        loop {
            let r = &phase.game().round;
            let Some(seat) = r.turn else { break };
            let id = phase.game().seats[seat];
            let action = match r.stage {
                DdzStage::Bidding => Action::Bid(3),
                _ => match &r.last_play {
                    Some(last) if last.seat != seat => Action::Pass,
                    _ => {
                        let mut hand = r.hands[seat].clone();
                        shengji_ddz::hand::sort_hand(&mut hand);
                        Action::Play(vec![hand[0]])
                    }
                },
            };
            let playing = r.stage == DdzStage::Playing;
            phase.act(id, action).unwrap();
            if playing {
                actions += 1;
            }
            // Repeats (clock ticks, votes) add nothing.
            observe(room, &GameState::Ddz(phase.clone()));
            observe(room, &GameState::Ddz(phase.clone()));
        }
        assert_eq!(phase.game().round.stage, DdzStage::Finished);
        let key = GameState::Ddz(phase.clone()).round_key().to_string();
        let rec = take(room, &key).unwrap();
        // The start of play, then one per play or pass.
        assert_eq!(rec.steps.len(), actions + 1);
    }
}
