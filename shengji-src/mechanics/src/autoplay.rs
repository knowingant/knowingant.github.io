//! The play made for a player who runs out of time, which is also what the
//! "suggest a play" button picks: the lowest legal play when following, and
//! the lowest card of one non-trump suit when leading.

use std::collections::HashMap;

use crate::ordered_card::OrderedCard;
use crate::trick::{BombPolicy, Trick, TrickDrawPolicy, TrickFormat, UnitLike};
use crate::types::{Card, EffectiveSuit, Trump};

/// At most this many format matches are considered per decomposition.
const MAX_MATCHES: usize = 512;

/// What to play from `hand` in `trick`. Leading, `suit_choice` picks among
/// the non-trump suits in hand (any number; it is taken modulo their count).
pub fn auto_play(
    trick: &Trick,
    hand: &HashMap<Card, usize>,
    trick_draw_policy: TrickDrawPolicy,
    bomb_policy: BombPolicy,
    suit_choice: usize,
) -> Option<Vec<Card>> {
    match trick.trick_format() {
        Some(format) => lowest_legal_follow(format, hand, trick_draw_policy, bomb_policy),
        None => lowest_lead(trick.trump(), hand, suit_choice).map(|c| vec![c]),
    }
}

fn expand(hand: &HashMap<Card, usize>) -> Vec<Card> {
    hand.iter()
        .flat_map(|(c, n)| std::iter::repeat_n(*c, *n))
        .collect()
}

/// The lowest card of a non-trump suit (the `suit_choice`-th, modulo the
/// number of such suits in hand), or the lowest trump if that is all there is.
pub fn lowest_lead(trump: Trump, hand: &HashMap<Card, usize>, suit_choice: usize) -> Option<Card> {
    let cards = expand(hand);
    let mut suits: Vec<EffectiveSuit> = cards
        .iter()
        .map(|c| trump.effective_suit(*c))
        .filter(|s| *s != EffectiveSuit::Trump && *s != EffectiveSuit::Unknown)
        .collect();
    suits.sort();
    suits.dedup();
    let suit = if suits.is_empty() {
        EffectiveSuit::Trump
    } else {
        suits[suit_choice % suits.len()]
    };
    cards
        .into_iter()
        .filter(|c| trump.effective_suit(*c) == suit)
        .min_by(|a, b| trump.compare(*a, *b))
}

/// Cards to fill with once out of the led suit: non-trump cards first
/// (lowest number first), then trumps from the lowest.
fn fill_order(trump: Trump, cards: Vec<Card>) -> Vec<Card> {
    let (mut trumps, mut others): (Vec<Card>, Vec<Card>) = cards
        .into_iter()
        .partition(|c| trump.effective_suit(*c) == EffectiveSuit::Trump);
    others.sort_by(|a, b| a.number().cmp(&b.number()).then(trump.compare(*a, *b)));
    trumps.sort_by(|a, b| trump.compare(*a, *b));
    others.extend(trumps);
    others
}

/// The lowest legal play following `format`. When several plays are legal,
/// the one whose highest card is lowest wins (then the next highest, ...).
pub fn lowest_legal_follow(
    format: &TrickFormat,
    hand: &HashMap<Card, usize>,
    trick_draw_policy: TrickDrawPolicy,
    bomb_policy: BombPolicy,
) -> Option<Vec<Card>> {
    let trump = format.trump();
    let n = format.size();
    let (mut in_suit, rest): (Vec<Card>, Vec<Card>) = expand(hand)
        .into_iter()
        .partition(|c| trump.effective_suit(*c) == format.suit());
    in_suit.sort_by(|a, b| trump.compare(*a, *b));
    let legal = |cards: &[Card]| format.is_legal_play(hand, cards, trick_draw_policy, bomb_policy);

    if in_suit.len() <= n {
        let mut play = in_suit;
        play.extend(fill_order(trump, rest).into_iter().take(n - play.len()));
        return legal(&play).then_some(play);
    }

    // Fill `chosen` up to `n` with the lowest in-suit cards not yet used.
    let complete = |chosen: Vec<Card>| -> Vec<Card> {
        let mut left = in_suit.clone();
        for c in &chosen {
            if let Some(i) = left.iter().position(|x| x == c) {
                left.remove(i);
            }
        }
        let mut play = chosen;
        let missing = n.saturating_sub(play.len());
        play.extend(left.into_iter().take(missing));
        play
    };

    let mut candidates: Vec<Vec<Card>> = vec![in_suit[..n].to_vec()];
    if format.is_rainbow() {
        let mut numbers: Vec<_> = in_suit.iter().filter_map(|c| c.number()).collect();
        numbers.dedup();
        for number in numbers {
            let same: Vec<Card> = in_suit
                .iter()
                .copied()
                .filter(|c| c.number() == Some(number))
                .collect();
            candidates.push(complete(same.into_iter().take(n).collect()));
        }
    } else {
        for units in format.decomposition(trick_draw_policy) {
            let matches = UnitLike::check_play(
                OrderedCard::make_map(in_suit.iter().copied(), trump),
                units.into_iter(),
                trick_draw_policy,
            )
            .take(MAX_MATCHES);
            for matching in matches {
                let chosen: Vec<Card> = matching
                    .into_iter()
                    .flatten()
                    .flat_map(|(card, count)| std::iter::repeat_n(card.card, count))
                    .collect();
                candidates.push(complete(chosen));
            }
        }
    }

    // Rank by position in the in-suit order, highest card first.
    let score = |play: &Vec<Card>| -> Vec<usize> {
        let mut s: Vec<usize> = play
            .iter()
            .map(|c| in_suit.iter().position(|x| x == c).unwrap_or(usize::MAX))
            .collect();
        s.sort_unstable_by(|a, b| b.cmp(a));
        s
    };
    candidates
        .into_iter()
        .filter(|play| play.len() == n && legal(play))
        .min_by_key(score)
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::hands::Hands;
    use crate::trick::{PlayCards, ThrowEvaluationPolicy, TractorRequirements};
    use crate::types::{cards::*, Number, PlayerID, Suit};

    const TRUMP: Trump = Trump::Standard {
        suit: Suit::Hearts,
        number: Number::Two,
    };

    fn hand(cards: &[Card]) -> HashMap<Card, usize> {
        Card::count(cards.iter().copied())
    }

    fn trick_led_with(lead: &[Card]) -> Trick {
        let p = [PlayerID(0), PlayerID(1)];
        let mut hands = Hands::new(p);
        hands.set_trump(TRUMP);
        hands.add(p[0], lead.iter().copied()).unwrap();
        let mut trick = Trick::new(TRUMP, p, BombPolicy::NoBombs);
        trick
            .play_cards(PlayCards {
                id: p[0],
                hands: &mut hands,
                cards: lead,
                trick_draw_policy: TrickDrawPolicy::NoProtections,
                throw_eval_policy: ThrowEvaluationPolicy::All,
                format_hint: None,
                hide_throw_halting_player: false,
                tractor_requirements: TractorRequirements::default(),
                bomb_policy: BombPolicy::NoBombs,
                compound_formats: Default::default(),
            })
            .unwrap();
        trick
    }

    fn follow(lead: &[Card], cards: &[Card]) -> Vec<Card> {
        let mut play = auto_play(
            &trick_led_with(lead),
            &hand(cards),
            TrickDrawPolicy::NoProtections,
            BombPolicy::NoBombs,
            0,
        )
        .unwrap();
        play.sort_by(|a, b| TRUMP.compare(*a, *b));
        play
    }

    #[test]
    fn follows_a_single_with_the_lowest_card_of_the_suit() {
        assert_eq!(follow(&[S_A], &[S_3, S_K, C_4, H_5]), vec![S_3]);
    }

    #[test]
    fn follows_a_pair_with_the_lowest_pair() {
        assert_eq!(
            follow(&[S_A, S_A], &[S_3, S_5, S_5, S_9, S_9]),
            vec![S_5, S_5]
        );
    }

    #[test]
    fn without_a_pair_follows_with_the_two_lowest() {
        assert_eq!(follow(&[S_A, S_A], &[S_3, S_5, S_9]), vec![S_3, S_5]);
    }

    #[test]
    fn void_fills_with_low_offsuit_before_trump() {
        assert_eq!(follow(&[S_A, S_A], &[S_3, C_9, D_4, H_3]), vec![D_4, S_3]);
        assert_eq!(follow(&[S_A], &[H_3, H_5]), vec![H_3]);
    }

    #[test]
    fn leads_the_lowest_card_of_a_non_trump_suit() {
        let trick = Trick::new(TRUMP, [PlayerID(0)], BombPolicy::NoBombs);
        let h = hand(&[S_3, S_K, C_7, C_5, H_3, S_2]);
        let lead = |choice| {
            auto_play(
                &trick,
                &h,
                TrickDrawPolicy::NoProtections,
                BombPolicy::NoBombs,
                choice,
            )
            .unwrap()
        };
        let mut leads = vec![lead(0), lead(1)];
        leads.sort_by(|a, b| TRUMP.compare(a[0], b[0]));
        assert_eq!(leads, vec![vec![C_5], vec![S_3]]);
        let trumps_only = hand(&[H_9, S_2, H_3]);
        assert_eq!(
            auto_play(
                &trick,
                &trumps_only,
                TrickDrawPolicy::NoProtections,
                BombPolicy::NoBombs,
                3
            ),
            Some(vec![H_3])
        );
    }
}
