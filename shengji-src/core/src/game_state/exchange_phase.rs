use std::collections::HashSet;

use anyhow::{anyhow, bail, Error};
use schemars::JsonSchema;
use serde::{Deserialize, Serialize};

use shengji_mechanics::bidding::Bid;
use shengji_mechanics::deck::Deck;
use shengji_mechanics::hands::Hands;
use shengji_mechanics::types::{Card, Number, PlayerID, Rank, Trump};

use crate::clock::{StepKind, Timeout, WantedStep, EXCHANGE_FRIENDS_MS, EXCHANGE_MS, OVERBID_MS};
use crate::interactive::Action;
use crate::message::MessageVariant;
use crate::settings::{
    Friend, FriendSelection, FriendSelectionPolicy, GameMode, KittyTheftPolicy, PropagatedState,
};

use crate::game_state::{initialize_phase::InitializePhase, play_phase::PlayPhase};

macro_rules! bail_unwrap {
    ($opt:expr) => {
        match $opt {
            Some(v) => v,
            None => return Err(anyhow!("option was none")),
        }
    };
}

#[derive(Debug, Clone, Serialize, Deserialize, JsonSchema)]
pub struct ExchangePhase {
    propagated: PropagatedState,
    num_decks: usize,
    game_mode: GameMode,
    hands: Hands,
    kitty: Vec<Card>,
    kitty_size: usize,
    landlord: PlayerID,
    trump: Trump,
    exchanger: PlayerID,
    #[serde(default)]
    finalized: bool,
    #[serde(default)]
    epoch: usize,
    #[serde(default)]
    bids: Vec<Bid>,
    #[serde(default)]
    autobid: Option<Bid>,
    #[serde(default)]
    removed_cards: Vec<Card>,
    #[serde(default)]
    decks: Vec<Deck>,
    player_requested_reset: Option<PlayerID>,
    /// The bottom as the current exchanger picked it up: what it goes back
    /// to if their time runs out mid-exchange.
    #[serde(default)]
    kitty_at_start: Vec<Card>,
}

impl ExchangePhase {
    #[allow(clippy::too_many_arguments)]
    pub fn new(
        propagated: PropagatedState,
        num_decks: usize,
        game_mode: GameMode,
        kitty: Vec<Card>,
        landlord: PlayerID,
        hands: Hands,
        trump: Trump,
        bids: Vec<Bid>,
        autobid: Option<Bid>,
        removed_cards: Vec<Card>,
        decks: Vec<Deck>,
    ) -> Self {
        ExchangePhase {
            kitty_at_start: kitty.clone(),
            kitty_size: kitty.len(),
            num_decks,
            game_mode,
            kitty,
            propagated,
            landlord,
            exchanger: landlord,
            hands,
            trump,
            bids,
            autobid,
            removed_cards,
            decks,
            finalized: false,
            epoch: 1,
            player_requested_reset: None,
        }
    }

    pub fn add_observer(&mut self, name: String) -> Result<PlayerID, Error> {
        self.propagated.add_observer(name)
    }

    pub fn remove_observer(&mut self, id: PlayerID) -> Result<(), Error> {
        self.propagated.remove_observer(id)
    }

    pub fn move_card_to_kitty(&mut self, id: PlayerID, card: Card) -> Result<(), Error> {
        if self.exchanger != id {
            bail!("not the exchanger")
        }
        if self.finalized {
            bail!("cards already finalized")
        }
        self.hands.remove(self.exchanger, Some(card))?;
        self.kitty.push(card);
        Ok(())
    }

    pub fn move_card_to_hand(&mut self, id: PlayerID, card: Card) -> Result<(), Error> {
        if self.exchanger != id {
            bail!("not the exchanger")
        }
        if self.finalized {
            bail!("cards already finalized")
        }
        if let Some(index) = self.kitty.iter().position(|c| *c == card) {
            self.kitty.swap_remove(index);
            self.hands.add(self.exchanger, Some(card))?;
            Ok(())
        } else {
            bail!("card not in the kitty")
        }
    }

    fn overbidding_allowed(&self) -> bool {
        self.propagated.kitty_theft_policy == KittyTheftPolicy::AllowKittyTheft
            && self.autobid.is_none()
    }

    fn needs_friends(&self) -> bool {
        match &self.game_mode {
            GameMode::FindingFriends {
                num_friends,
                friends,
            } => friends.len() != *num_friends,
            GameMode::Tractor => false,
        }
    }

    /// Friends picked at random among the cards the room allows.
    fn random_friends(&self) -> Option<Vec<FriendSelection>> {
        use rand::seq::SliceRandom;
        let num_friends = self.num_friends();
        let mut allowed: Vec<FriendSelection> = shengji_mechanics::types::FULL_DECK
            .iter()
            .filter(|c| !c.is_joker())
            .map(|c| FriendSelection {
                card: *c,
                initial_skip: 0,
            })
            .filter(|f| {
                let mut probe = self.clone();
                probe.game_mode = GameMode::FindingFriends {
                    num_friends: 1,
                    friends: vec![],
                };
                probe.set_friends(self.landlord, [*f]).is_ok()
            })
            .collect();
        if allowed.len() < num_friends {
            return None;
        }
        allowed.shuffle(&mut rand::thread_rng());
        allowed.truncate(num_friends);
        Some(allowed)
    }

    pub(crate) fn clock_step(&self) -> Option<WantedStep> {
        if self.overbidding_allowed() && self.finalized {
            let actor = Bid::first_and_winner(&self.bids, self.autobid)
                .ok()
                .map(|(_, w)| w.id)
                .unwrap_or(self.landlord);
            return Some(WantedStep {
                key: format!("overbid:{}:{}", self.epoch, self.bids.len()),
                kind: StepKind::Overbid,
                actors: vec![actor],
                duration_ms: OVERBID_MS,
            });
        }
        Some(WantedStep {
            key: format!("exchange:{}", self.epoch),
            kind: StepKind::Exchange,
            actors: vec![self.exchanger],
            duration_ms: match self.game_mode {
                GameMode::FindingFriends { .. } => EXCHANGE_FRIENDS_MS,
                GameMode::Tractor => EXCHANGE_MS,
            },
        })
    }

    /// Out of time while exchanging: a bottom of the wrong size goes back to
    /// what was picked up, friends are picked at random, and the bottom is
    /// put down (play starts if nobody may outbid). Out of time to outbid:
    /// the winning overbidder picks up the bottom, otherwise play starts.
    pub(crate) fn timeout_step(&self) -> Option<Timeout> {
        let begin = || {
            if self.needs_friends() {
                Some(Timeout::Act(
                    self.landlord,
                    Action::SetFriends(self.random_friends()?),
                ))
            } else {
                Some(Timeout::Act(self.landlord, Action::BeginPlay))
            }
        };
        if self.overbidding_allowed() && self.finalized {
            if self.bids.last().map(|b| b.epoch) == Some(self.epoch) {
                let (_, winner) = Bid::first_and_winner(&self.bids, self.autobid).ok()?;
                return Some(Timeout::Act(winner.id, Action::PickUpKitty));
            }
            return begin();
        }
        if self.kitty.len() != self.kitty_size && !self.kitty_at_start.is_empty() {
            let mut start = self.kitty_at_start.clone();
            let mut extra = vec![];
            for c in &self.kitty {
                match start.iter().position(|s| s == c) {
                    Some(i) => {
                        start.remove(i);
                    }
                    None => extra.push(*c),
                }
            }
            if let Some(c) = extra.first() {
                return Some(Timeout::Act(self.exchanger, Action::MoveCardToHand(*c)));
            }
            if let Some(c) = start.first() {
                return Some(Timeout::Act(self.exchanger, Action::MoveCardToKitty(*c)));
            }
        }
        if self.overbidding_allowed() {
            if self.exchanger == self.landlord && self.needs_friends() {
                return Some(Timeout::Act(
                    self.landlord,
                    Action::SetFriends(self.random_friends()?),
                ));
            }
            return Some(Timeout::Act(self.exchanger, Action::PutDownKitty));
        }
        begin()
    }

    pub fn num_friends(&self) -> usize {
        match self.game_mode {
            GameMode::FindingFriends { num_friends, .. } => num_friends,
            GameMode::Tractor => 0,
        }
    }

    pub fn set_friends(
        &mut self,
        id: PlayerID,
        iter: impl IntoIterator<Item = FriendSelection>,
    ) -> Result<(), Error> {
        if self.landlord != id {
            bail!("not the landlord")
        }
        if let GameMode::FindingFriends {
            num_friends,
            ref mut friends,
        } = self.game_mode
        {
            let friend_set = iter.into_iter().collect::<HashSet<_>>();
            if num_friends != friend_set.len() {
                bail!("incorrect number of friends")
            }

            friends.clear();

            for friend in friend_set.iter() {
                if FriendSelectionPolicy::TrumpsIncluded != self.propagated.friend_selection_policy
                {
                    if friend.card.is_joker() || friend.card.number() == self.trump.number() {
                        if let Some(n) = self.trump.number() {
                            bail!("you can't pick a joker or a {} as your friend", n.as_str())
                        } else {
                            bail!("you can't pick a joker as your friend",)
                        }
                    }
                    if self.trump.suit().is_some() && friend.card.suit() == self.trump.suit() {
                        bail!("you can't pick a trump suit as your friend")
                    }
                }
                if friend.initial_skip >= self.num_decks {
                    bail!("need to pick a card that exists!")
                }

                if let FriendSelectionPolicy::HighestCardNotAllowed =
                    self.propagated.friend_selection_policy
                {
                    match (self.trump.number(), friend.card.number()) {
                        (Some(Number::Ace), Some(Number::King)) | (_, Some(Number::Ace)) => {
                            bail!("you can't pick the highest card as your friend")
                        }
                        _ => (),
                    }
                }

                if let FriendSelectionPolicy::PointCardNotAllowed =
                    self.propagated.friend_selection_policy
                {
                    let landlord = self.landlord;
                    let landlord_level = self
                        .propagated
                        .players
                        .iter()
                        .find(|p| p.id == landlord)
                        .ok_or_else(|| anyhow!("Couldn't find landlord level?"))?
                        .rank();

                    match (landlord_level, friend.card.points(), friend.card.number()) {
                        (Rank::Number(Number::Ace), _, Some(Number::King)) => (),
                        (_, Some(_), _) => {
                            bail!("you can't pick a point card as your friend");
                        }
                        (_, _, _) => (),
                    }
                }

                friends.push(Friend {
                    card: friend.card,
                    initial_skip: friend.initial_skip,
                    skip: friend.initial_skip,
                    player_id: None,
                });
            }

            Ok(())
        } else {
            bail!("not playing finding friends")
        }
    }

    pub fn finalize(&mut self, id: PlayerID) -> Result<(), Error> {
        if id != self.exchanger {
            bail!("only the exchanger can finalize their cards")
        }
        if self.finalized {
            bail!("Already finalized")
        }
        if self.kitty.len() != self.kitty_size {
            bail!("incorrect number of cards in the bottom")
        }
        self.finalized = true;
        Ok(())
    }

    pub fn pick_up_cards(&mut self, id: PlayerID) -> Result<(), Error> {
        if !self.finalized {
            bail!("Current exchanger is still exchanging cards!")
        }
        if self.autobid.is_some() {
            bail!("Bid was automatically determined; no overbidding allowed")
        }
        if self.bids.last().map(|b| b.epoch) != Some(self.epoch) {
            bail!("No bids have been made since the last player finished exchanging cards")
        }
        let (_, winning_bid) = Bid::first_and_winner(&self.bids, self.autobid)?;
        if id != winning_bid.id {
            bail!("Only the winner of the bid can pick up the cards")
        }
        self.trump = match winning_bid.card {
            Card::Unknown => bail!("can't bid with unknown cards!"),
            Card::SmallJoker | Card::BigJoker => Trump::NoTrump {
                number: self.trump.number(),
            },
            Card::Suited { suit, .. } => Trump::Standard {
                suit,
                number: self
                    .trump
                    .number()
                    .expect("Shouldn't have trump number if there are bids"),
            },
        };
        self.finalized = false;
        self.epoch += 1;
        self.exchanger = winning_bid.id;
        self.kitty_at_start = self.kitty.clone();

        Ok(())
    }

    pub fn bid(&mut self, id: PlayerID, card: Card, count: usize) -> bool {
        if !self.finalized || self.autobid.is_some() {
            return false;
        }
        Bid::bid(
            id,
            card,
            count,
            &mut self.bids,
            self.autobid,
            &self.hands,
            &self.propagated.players,
            self.propagated.landlord,
            self.propagated.bid_policy,
            self.propagated.bid_reinforcement_policy,
            self.propagated.joker_bid_policy,
            self.num_decks,
            self.epoch,
        )
    }

    pub fn take_back_bid(&mut self, id: PlayerID) -> Result<(), Error> {
        if !self.finalized {
            bail!("Can't take back bid until exchanger is done swapping cards")
        }
        if self.autobid.is_some() {
            bail!("Can't take back bid if the winning bid was automatic")
        }
        Bid::take_back_bid(
            id,
            self.propagated.bid_takeback_policy,
            &mut self.bids,
            self.epoch,
        )
    }

    pub fn landlord(&self) -> PlayerID {
        self.landlord
    }

    pub fn hands(&self) -> &Hands {
        &self.hands
    }

    pub fn trump(&self) -> Trump {
        self.trump
    }

    pub fn propagated(&self) -> &PropagatedState {
        &self.propagated
    }

    pub fn propagated_mut(&mut self) -> &mut PropagatedState {
        &mut self.propagated
    }

    pub fn next_player(&self) -> Result<PlayerID, Error> {
        if self.propagated.kitty_theft_policy == KittyTheftPolicy::AllowKittyTheft
            && self.autobid.is_none()
            && !self.finalized
        {
            Ok(self.exchanger)
        } else {
            Ok(self.landlord)
        }
    }

    pub fn advance(&self, id: PlayerID) -> Result<PlayPhase, Error> {
        if id != self.landlord {
            bail!("only the leader can advance the game")
        }
        if self.kitty.len() != self.kitty_size {
            bail!("incorrect number of cards in the bottom")
        }
        if let GameMode::FindingFriends {
            num_friends,
            ref friends,
        } = self.game_mode
        {
            if friends.len() != num_friends {
                bail!("need to pick friends")
            }
        }

        if self.propagated.kitty_theft_policy == KittyTheftPolicy::AllowKittyTheft
            && self.autobid.is_none()
            && !self.finalized
        {
            bail!("must give other players a chance to over-bid and swap cards")
        }

        let landlord_position = bail_unwrap!(self
            .propagated
            .players
            .iter()
            .position(|p| p.id == self.landlord));
        let landlords_team = match self.game_mode {
            GameMode::Tractor => self
                .propagated
                .players
                .iter()
                .enumerate()
                .flat_map(|(idx, p)| {
                    if idx % 2 == landlord_position % 2 {
                        Some(p.id)
                    } else {
                        None
                    }
                })
                .collect(),
            GameMode::FindingFriends { .. } => vec![self.landlord],
        };

        PlayPhase::new(
            self.propagated.clone(),
            self.num_decks,
            self.game_mode.clone(),
            self.hands.clone(),
            self.kitty.clone(),
            self.trump,
            self.landlord,
            self.exchanger,
            landlords_team,
            self.removed_cards.clone(),
            self.decks.clone(),
        )
    }

    pub fn request_reset(
        &mut self,
        player: PlayerID,
    ) -> Result<(Option<InitializePhase>, Vec<MessageVariant>), Error> {
        match self.player_requested_reset {
            Some(p) => {
                // ignore duplicate reset requests from same player
                if p == player {
                    return Ok((None, vec![]));
                }

                let (s, m) = self.return_to_initialize()?;
                Ok((Some(s), m))
            }
            None => {
                self.player_requested_reset = Some(player);
                Ok((None, vec![MessageVariant::ResetRequested]))
            }
        }
    }

    pub fn cancel_reset(&mut self) -> Option<MessageVariant> {
        if self.player_requested_reset.is_some() {
            self.player_requested_reset = None;
            return Some(MessageVariant::ResetCanceled);
        }
        None
    }

    fn return_to_initialize(&self) -> Result<(InitializePhase, Vec<MessageVariant>), Error> {
        let mut msgs = vec![MessageVariant::ResettingGame];

        let mut propagated = self.propagated.clone();
        if !propagated.match_in_progress() {
            // The first round never finished: the match hasn't really begun.
            propagated.reset_match();
        }
        msgs.extend(propagated.make_all_observers_into_players()?);

        Ok((InitializePhase::from_propagated(propagated), msgs))
    }

    pub fn destructively_redact_for_player(&mut self, player: PlayerID) {
        self.destructively_redact_for_players(&[player])
    }

    pub fn reset_requester(&self) -> Option<PlayerID> {
        self.player_requested_reset
    }

    pub fn destructively_redact_for_players(&mut self, players: &[PlayerID]) {
        self.hands.destructively_redact_except_for_players(players);
        if !players.contains(&self.exchanger) || self.finalized {
            self.kitty.fill(Card::Unknown);
        }
        if !players.contains(&self.landlord) {
            if let GameMode::FindingFriends {
                ref mut friends, ..
            } = self.game_mode
            {
                friends.clear();
            }
        }
    }
}
