//! Match results → ratings and statistics, plus the leaderboard and account
//! endpoints.
//!
//! See `DESIGN.md` ("Rated matches", "Account pages") and `RATINGS.md`.

use std::collections::HashMap;
use std::sync::Arc;

use axum::extract::{Path, Query, State};
use axum::routing::get;
use axum::{Json, Router};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use slog::error;

use shengji_core::message::{DdzSeatResult, DdzStanding};
use shengji_core::settings::{GameModeSettings, MatchStanding, PlayerMode};
use shengji_mechanics::types::Rank;
use shengji_rating::{rate_match, rate_points_match, Change, PointsStanding, Standing};
use shengji_types::{RatingChange, RatingMode, RatingView};

use crate::auth::{self, ApiError};
use crate::config::Config;
use crate::db::{
    self, Db, DbError, DbResult, MatchPlayerRecord, MatchRecord, RoundPlayerRecord, RoundRecord,
};

/// Suffix of a 1v1 user's second seat name (`alice (2)`).
pub const SEAT2_SUFFIX: &str = " (2)";

/// Two users who shared a device within this window are not rated
/// against each other.
pub const SHARED_DEVICE_WINDOW_SECS: i64 = 30 * 86_400;

/// Matches shown on an account page.
pub const RECENT_MATCHES: i64 = 20;

pub const DEFAULT_LEADERBOARD_LIMIT: usize = 50;
pub const MAX_LEADERBOARD_LIMIT: usize = 200;

/// Name of a 1v1 user's second seat.
pub fn seat2_name(username: &str) -> String {
    format!("{username}{SEAT2_SUFFIX}")
}

/// The account behind a seat name (`alice (2)` → `alice`).
pub fn username_for_seat(seat_name: &str) -> &str {
    seat_name.strip_suffix(SEAT2_SUFFIX).unwrap_or(seat_name)
}

/// Charset check for names taken from URLs (the account rules are stricter;
/// this only keeps junk out of queries).
pub fn valid_username(username: &str) -> bool {
    !username.is_empty()
        && username.len() <= 20
        && username
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || c == '_')
}

/// Current ratings for a set of seat names, keyed by the seat name. Unknown
/// names are omitted.
pub fn ratings_for_seat_names(
    db: &Db,
    config: &Config,
    mode: RatingMode,
    seat_names: &[String],
) -> HashMap<String, RatingView> {
    let usernames: Vec<String> = seat_names
        .iter()
        .map(|s| username_for_seat(s).to_string())
        .collect();
    let res = db.with(|c| {
        let users = db::get_users_by_usernames(c, &usernames)?;
        let mut out = HashMap::new();
        for seat in seat_names {
            if let Some(u) = users.get(username_for_seat(seat)) {
                let row = db::get_rating(c, u.id, mode, &config.rating_params)?;
                out.insert(seat.clone(), row.to_view());
            }
        }
        Ok(out)
    });
    match res {
        Ok(m) => m,
        Err(e) => {
            error!(crate::ROOT_LOGGER, "Failed to load room ratings"; "error" => format!("{e:?}"));
            HashMap::new()
        }
    }
}

// ---------------------------------------------------------------------------
// Outcomes captured by the websocket handler
// ---------------------------------------------------------------------------

/// One seat's result in a finished round (from `GameFinished`).
#[derive(Clone, Debug, PartialEq)]
pub struct SeatRoundResult {
    pub name: String,
    pub is_defending: bool,
    pub is_landlord: bool,
    pub won_game: bool,
    pub ranks_up: usize,
}

/// A finished round, recorded for statistics.
#[derive(Clone, Debug, PartialEq)]
pub struct RoundOutcome {
    pub room: String,
    pub round_key: String,
    pub match_key: String,
    pub player_mode: PlayerMode,
    pub landlord_won: bool,
    /// Level delta of the winning side.
    pub level_delta: usize,
    pub non_landlords_points: isize,
    pub seats: Vec<SeatRoundResult>,
}

/// A finished match (from `MatchFinished`).
#[derive(Clone, Debug, PartialEq)]
pub struct MatchOutcome {
    pub room: String,
    pub match_key: String,
    pub player_mode: PlayerMode,
    pub game_mode: GameModeSettings,
    /// The room's `rated` setting.
    pub rated: bool,
    /// The room's scoring step size over the default one; a match with finer
    /// steps counts as shorter for `K`.
    pub step_ratio: f64,
    pub first_to_rank: Rank,
    /// In seat (player) order.
    pub standings: Vec<MatchStanding>,
    /// Rounds the match took.
    pub rounds: usize,
}

impl MatchOutcome {
    pub fn mode(&self) -> RatingMode {
        RatingMode::from_player_mode(self.player_mode)
    }
}

/// Result of [`apply_match`].
#[derive(Clone, Debug, PartialEq)]
pub enum MatchResult {
    /// Ratings were applied.
    Rated {
        match_id: i64,
        mode: RatingMode,
        changes: Vec<RatingChange>,
    },
    /// Recorded for statistics only; `reason` says why it was not rated.
    Recorded { match_id: i64, reason: String },
    /// Nothing was recorded (duplicate or unknown accounts).
    Skipped(String),
}

/// One user's standing, aggregated over their seats.
#[derive(Clone, Debug, PartialEq)]
pub struct UserStanding {
    pub username: String,
    /// Index of the user's first seat in player order.
    pub first_seat: usize,
    pub levels: usize,
    pub rank: Rank,
    pub winner: bool,
}

/// Collapse seat standings into one entry per user (first-appearance order).
pub fn user_standings(standings: &[MatchStanding]) -> Vec<UserStanding> {
    let mut out: Vec<UserStanding> = vec![];
    for (i, s) in standings.iter().enumerate() {
        let name = username_for_seat(&s.name);
        if let Some(u) = out.iter_mut().find(|u| u.username == name) {
            u.levels = u.levels.max(s.levels);
            u.rank = u.rank.max(s.rank);
            u.winner |= s.winner;
        } else {
            out.push(UserStanding {
                username: name.to_string(),
                first_seat: i,
                levels: s.levels,
                rank: s.rank,
                winner: s.winner,
            });
        }
    }
    out
}

/// Side index of each user for the rating call: Tractor → seat parity;
/// Finding Friends and 1v1 → each user their own side.
pub fn sides(outcome: &MatchOutcome, users: &[UserStanding]) -> Vec<usize> {
    match (outcome.player_mode, outcome.game_mode) {
        (PlayerMode::Standard, GameModeSettings::Tractor) => {
            users.iter().map(|u| u.first_seat % 2).collect()
        }
        _ => (0..users.len()).collect(),
    }
}

/// Why a match in a rated room cannot be rated, if anything.
fn unrateable_reason(outcome: &MatchOutcome, users: &[UserStanding]) -> Option<String> {
    if !outcome.rated {
        return Some("this room is unrated".to_string());
    }
    match outcome.player_mode {
        PlayerMode::Standard if users.len() < 3 => Some("fewer than 3 players".to_string()),
        PlayerMode::OneVsOne if users.len() != 2 => {
            Some("1v1 matches need exactly 2 players".to_string())
        }
        _ => None,
    }
}

fn result_word(u: &UserStanding, users: &[UserStanding]) -> &'static str {
    if u.winner {
        "won"
    } else if users.iter().any(|o| o.winner) {
        "lost"
    } else {
        "drawn"
    }
}

/// Record a finished round for statistics. Returns the round id, or `None`
/// if it was already recorded or a seat does not map to an account.
pub fn record_round(db: &Db, outcome: &RoundOutcome) -> DbResult<Option<i64>> {
    // One entry per user.
    let mut per_user: Vec<(String, RoundPlayerRecord)> = vec![];
    for s in &outcome.seats {
        let name = username_for_seat(&s.name).to_string();
        if let Some((_, r)) = per_user.iter_mut().find(|(n, _)| *n == name) {
            r.is_defender |= s.is_defending;
            r.is_landlord |= s.is_landlord;
            r.won |= s.won_game;
            r.levels_gained = r.levels_gained.max(s.ranks_up as i64);
        } else {
            per_user.push((
                name,
                RoundPlayerRecord {
                    user_id: 0,
                    is_defender: s.is_defending,
                    is_landlord: s.is_landlord,
                    won: s.won_game,
                    levels_gained: s.ranks_up as i64,
                },
            ));
        }
    }
    let names: Vec<String> = per_user.iter().map(|(n, _)| n.clone()).collect();
    let mode = RatingMode::from_player_mode(outcome.player_mode);
    db.transaction(|tx| {
        let users = db::get_users_by_usernames(tx, &names)?;
        let mut players = Vec::with_capacity(per_user.len());
        for (name, mut rec) in per_user.clone() {
            match users.get(&name) {
                Some(u) => {
                    rec.user_id = u.id;
                    players.push(rec);
                }
                None => return Ok(None),
            }
        }
        match db::insert_round(
            tx,
            &RoundRecord {
                round_key: outcome.round_key.clone(),
                match_key: outcome.match_key.clone(),
                room: outcome.room.clone(),
                mode,
                played_at: db::now_secs(),
                landlord_won: outcome.landlord_won,
                level_delta: outcome.level_delta as i64,
                non_landlords_points: outcome.non_landlords_points as i64,
            },
            &players,
        ) {
            Ok(id) => Ok(Some(id)),
            Err(DbError::Duplicate) => Ok(None),
            Err(e) => Err(e),
        }
    })
}

/// Record a finished match and, when the room is rated and the match is
/// rateable, apply the rating changes (one SQLite transaction, idempotent on
/// `match_key`).
pub fn apply_match(db: &Db, config: &Config, outcome: &MatchOutcome) -> DbResult<MatchResult> {
    let users = user_standings(&outcome.standings);
    if users.is_empty() {
        return Ok(MatchResult::Skipped("no players".to_string()));
    }
    let names: Vec<String> = users.iter().map(|u| u.username.clone()).collect();
    let mode = outcome.mode();
    let params = &config.rating_params;
    // "First to rank N" is N − 2 levels; Rank::index() already counts from 2.
    let t = outcome.first_to_rank.index().max(1);
    let side_of = sides(outcome, &users);
    let mut reason = unrateable_reason(outcome, &users);

    db.transaction(|tx| {
        if db::match_exists(tx, &outcome.match_key)? {
            return Ok(MatchResult::Skipped(
                "this match was already recorded".to_string(),
            ));
        }
        let accounts = db::get_users_by_usernames(tx, &names)?;
        let mut ids = Vec::with_capacity(users.len());
        for u in &users {
            match accounts.get(&u.username) {
                Some(a) => ids.push(a.id),
                None => {
                    return Ok(MatchResult::Skipped(format!(
                        "{} is not a registered account",
                        u.username
                    )))
                }
            }
        }
        if reason.is_none() {
            reason = names
                .iter()
                .find(|n| accounts.get(*n).is_some_and(|a| a.bot.is_some()))
                .map(|n| format!("{n} is a bot"));
        }
        if reason.is_none() {
            if let Some((a, b, _)) = db::shared_devices(tx, &ids, SHARED_DEVICE_WINDOW_SECS)?
                .into_iter()
                .next()
            {
                let name = |id: i64| {
                    users
                        .iter()
                        .zip(ids.iter())
                        .find(|(_, i)| **i == id)
                        .map(|(u, _)| u.username.clone())
                        .unwrap_or_default()
                };
                reason = Some(format!(
                    "{} and {} played from the same device",
                    name(a),
                    name(b)
                ));
            }
        }
        let apply = reason.is_none();
        let now = db::now_secs();
        let rows: Vec<db::RatingRow> = ids
            .iter()
            .map(|&id| db::get_rating(tx, id, mode, params))
            .collect::<DbResult<_>>()?;
        let changes = if apply {
            let standings: Vec<Standing> = users
                .iter()
                .zip(rows.iter())
                .zip(side_of.iter())
                .map(|((u, r), &side)| Standing {
                    rating: r.rating,
                    levels: u.levels,
                    side,
                })
                .collect();
            rate_match(params, t, outcome.step_ratio, &standings)
        } else {
            vec![]
        };
        let mut players = Vec::with_capacity(users.len());
        let mut change_views = Vec::with_capacity(users.len());
        for (i, u) in users.iter().enumerate() {
            let row = &rows[i];
            let (before, after, score) = if apply {
                let c = changes[i];
                let new_row = rated_row(row, &c, now);
                db::upsert_rating(tx, &new_row)?;
                let b = c.before.round() as i64;
                let a = c.after.round() as i64;
                change_views.push(RatingChange {
                    username: u.username.clone(),
                    before: b,
                    after: a,
                    delta: a - b,
                    levels: u.levels.min(t) as i64,
                    score: c.score,
                });
                (Some(c.before), Some(c.after), Some(c.score))
            } else {
                (None, None, None)
            };
            players.push(MatchPlayerRecord {
                user_id: ids[i],
                side: side_of[i] as i64,
                levels: u.levels as i64,
                final_rank: u.rank.as_str().to_string(),
                result: result_word(u, &users).to_string(),
                rating_before: before,
                rating_after: after,
                score,
            });
        }
        let match_id = db::insert_match(
            tx,
            &MatchRecord {
                match_key: outcome.match_key.clone(),
                room: outcome.room.clone(),
                mode,
                rated: outcome.rated,
                rating_applied: apply,
                first_to_rank: outcome.first_to_rank.as_str().to_string(),
                step_ratio: outcome.step_ratio,
                finished_at: now,
                rounds: outcome.rounds as i64,
            },
            &players,
        )?;
        Ok(if apply {
            MatchResult::Rated {
                match_id,
                mode,
                changes: change_views,
            }
        } else {
            MatchResult::Recorded {
                match_id,
                reason: reason.clone().unwrap_or_default(),
            }
        })
    })
}

/// A ladder row after one more rated match: new rating, and the match
/// counted as a win, loss or draw by the mean score.
fn rated_row(row: &db::RatingRow, change: &Change, at: i64) -> db::RatingRow {
    let result = if change.score > 0.5 {
        "won"
    } else if change.score < 0.5 {
        "lost"
    } else {
        "drawn"
    };
    rated_row_with_result(row, change, at, result)
}

/// As [`rated_row`], with the win / loss / draw decided by the caller.
fn rated_row_with_result(
    row: &db::RatingRow,
    change: &Change,
    at: i64,
    result: &str,
) -> db::RatingRow {
    let mut new_row = row.clone();
    new_row.rating = change.after;
    new_row.matches += 1;
    match result {
        "won" => new_row.wins += 1,
        "lost" => new_row.losses += 1,
        _ => new_row.draws += 1,
    }
    new_row.updated_at = Some(at);
    new_row
}

// ---------------------------------------------------------------------------
// Fight the Landlord
// ---------------------------------------------------------------------------

/// A finished Fight the Landlord round (from `DdzRoundFinished`).
#[derive(Clone, Debug, PartialEq)]
pub struct DdzRoundOutcome {
    pub room: String,
    pub round_key: String,
    pub match_key: String,
    pub landlord_won: bool,
    pub stake: u32,
    pub results: Vec<DdzSeatResult>,
}

/// A finished Fight the Landlord match (from `DdzMatchFinished`).
#[derive(Clone, Debug, PartialEq)]
pub struct DdzMatchOutcome {
    pub room: String,
    pub match_key: String,
    /// The room's `rated` setting.
    pub rated: bool,
    pub rounds: usize,
    /// Best first.
    pub standings: Vec<DdzStanding>,
}

/// "won" for the best total, "lost" for the worst, "drawn" in between (and
/// for everyone when all totals are equal).
pub fn ddz_results(points: &[i64]) -> Vec<&'static str> {
    let best = points.iter().max().copied();
    let worst = points.iter().min().copied();
    points
        .iter()
        .map(|p| {
            if best == worst {
                "drawn"
            } else if Some(*p) == best {
                "won"
            } else if Some(*p) == worst {
                "lost"
            } else {
                "drawn"
            }
        })
        .collect()
}

/// Record a finished Fight the Landlord round for statistics. `levels_gained` holds
/// the player's points for the round.
pub fn record_ddz_round(db: &Db, outcome: &DdzRoundOutcome) -> DbResult<Option<i64>> {
    let names: Vec<String> = outcome.results.iter().map(|r| r.name.clone()).collect();
    db.transaction(|tx| {
        let users = db::get_users_by_usernames(tx, &names)?;
        let mut players = Vec::with_capacity(outcome.results.len());
        for r in &outcome.results {
            match users.get(&r.name) {
                Some(u) => players.push(RoundPlayerRecord {
                    user_id: u.id,
                    is_defender: r.is_landlord,
                    is_landlord: r.is_landlord,
                    won: r.won,
                    levels_gained: r.delta,
                }),
                None => return Ok(None),
            }
        }
        let farmers: i64 = outcome
            .results
            .iter()
            .filter(|r| !r.is_landlord)
            .map(|r| r.delta)
            .sum();
        match db::insert_round(
            tx,
            &RoundRecord {
                round_key: outcome.round_key.clone(),
                match_key: outcome.match_key.clone(),
                room: outcome.room.clone(),
                mode: RatingMode::Ddz,
                played_at: db::now_secs(),
                landlord_won: outcome.landlord_won,
                level_delta: i64::from(outcome.stake),
                non_landlords_points: farmers,
            },
            &players,
        ) {
            Ok(id) => Ok(Some(id)),
            Err(DbError::Duplicate) => Ok(None),
            Err(e) => Err(e),
        }
    })
}

/// Record a finished Fight the Landlord match and, when the room is rated, apply the
/// rating changes (one transaction, idempotent on `match_key`). In the
/// `matches` tables `first_to_rank` holds the number of rounds, `levels` the
/// points and `final_rank` the place.
pub fn apply_ddz_match(
    db: &Db,
    config: &Config,
    outcome: &DdzMatchOutcome,
) -> DbResult<MatchResult> {
    let users = &outcome.standings;
    if users.is_empty() {
        return Ok(MatchResult::Skipped("no players".to_string()));
    }
    let names: Vec<String> = users.iter().map(|u| u.name.clone()).collect();
    let mode = RatingMode::Ddz;
    let params = &config.rating_params;
    let points: Vec<i64> = users.iter().map(|u| u.points).collect();
    let results = ddz_results(&points);
    let mut reason = if !outcome.rated {
        Some("this room is unrated".to_string())
    } else if users.len() != 3 {
        Some("Fight the Landlord matches need exactly 3 players".to_string())
    } else {
        None
    };

    db.transaction(|tx| {
        if db::match_exists(tx, &outcome.match_key)? {
            return Ok(MatchResult::Skipped(
                "this match was already recorded".to_string(),
            ));
        }
        let accounts = db::get_users_by_usernames(tx, &names)?;
        let mut ids = Vec::with_capacity(users.len());
        for u in users {
            match accounts.get(&u.name) {
                Some(a) => ids.push(a.id),
                None => {
                    return Ok(MatchResult::Skipped(format!(
                        "{} is not a registered account",
                        u.name
                    )))
                }
            }
        }
        if reason.is_none() {
            reason = names
                .iter()
                .find(|n| accounts.get(*n).is_some_and(|a| a.bot.is_some()))
                .map(|n| format!("{n} is a bot"));
        }
        if reason.is_none() {
            if let Some((a, b, _)) = db::shared_devices(tx, &ids, SHARED_DEVICE_WINDOW_SECS)?
                .into_iter()
                .next()
            {
                let name = |id: i64| {
                    users
                        .iter()
                        .zip(ids.iter())
                        .find(|(_, i)| **i == id)
                        .map(|(u, _)| u.name.clone())
                        .unwrap_or_default()
                };
                reason = Some(format!(
                    "{} and {} played from the same device",
                    name(a),
                    name(b)
                ));
            }
        }
        let apply = reason.is_none();
        let now = db::now_secs();
        let rows: Vec<db::RatingRow> = ids
            .iter()
            .map(|&id| db::get_rating(tx, id, mode, params))
            .collect::<DbResult<_>>()?;
        let changes = if apply {
            let standings: Vec<PointsStanding> = users
                .iter()
                .zip(rows.iter())
                .map(|(u, r)| PointsStanding {
                    rating: r.rating,
                    points: u.points,
                })
                .collect();
            rate_points_match(params, outcome.rounds, &standings)
        } else {
            vec![]
        };
        let mut players = Vec::with_capacity(users.len());
        let mut change_views = Vec::with_capacity(users.len());
        for (i, u) in users.iter().enumerate() {
            let (before, after, score) = if apply {
                let c = changes[i];
                db::upsert_rating(tx, &rated_row_with_result(&rows[i], &c, now, results[i]))?;
                let b = c.before.round() as i64;
                let a = c.after.round() as i64;
                change_views.push(RatingChange {
                    username: u.name.clone(),
                    before: b,
                    after: a,
                    delta: a - b,
                    levels: u.points,
                    score: c.score,
                });
                (Some(c.before), Some(c.after), Some(c.score))
            } else {
                (None, None, None)
            };
            players.push(MatchPlayerRecord {
                user_id: ids[i],
                side: i as i64,
                levels: u.points,
                final_rank: u.place.to_string(),
                result: results[i].to_string(),
                rating_before: before,
                rating_after: after,
                score,
            });
        }
        let match_id = db::insert_match(
            tx,
            &MatchRecord {
                match_key: outcome.match_key.clone(),
                room: outcome.room.clone(),
                mode,
                rated: outcome.rated,
                rating_applied: apply,
                first_to_rank: outcome.rounds.to_string(),
                step_ratio: 1.0,
                finished_at: now,
                rounds: outcome.rounds as i64,
            },
            &players,
        )?;
        Ok(if apply {
            MatchResult::Rated {
                match_id,
                mode,
                changes: change_views,
            }
        } else {
            MatchResult::Recorded {
                match_id,
                reason: reason.clone().unwrap_or_default(),
            }
        })
    })
}

/// One match's rating changes as rewritten by [`replay_ratings`]: per user,
/// the numbers that were stored (if any) and the replayed ones, rounded.
#[derive(Clone, Debug, PartialEq)]
pub struct ReplayedMatch {
    pub match_id: i64,
    pub mode: RatingMode,
    pub first_to_rank: String,
    pub players: Vec<ReplayedPlayer>,
}

#[derive(Clone, Debug, PartialEq)]
pub struct ReplayedPlayer {
    pub username: String,
    pub stored: Option<(i64, i64)>,
    pub replayed: (i64, i64),
}

/// Recompute every rated match from scratch, oldest first, with the current
/// formula, and rewrite both the ladders and the per-match before/after
/// numbers (`shengji replay-ratings`, after a formula change). Running it
/// again is a no-op; matches recorded without rating stay that way, and
/// statistics are untouched.
pub fn replay_ratings(db: &Db, config: &Config) -> DbResult<Vec<ReplayedMatch>> {
    let params = &config.rating_params;
    db.transaction(|tx| {
        let matches = db::rated_matches_in_order(tx)?;
        db::clear_ratings(tx)?;
        let mut report = Vec::with_capacity(matches.len());
        for m in &matches {
            let rows: Vec<db::RatingRow> = m
                .players
                .iter()
                .map(|p| db::get_rating(tx, p.user_id, m.mode, params))
                .collect::<DbResult<_>>()?;
            // Fight the Landlord: wins and losses go by place, not by mean score.
            let mut ddz_result = None;
            let changes = if m.mode == RatingMode::Ddz {
                let standings: Vec<PointsStanding> = m
                    .players
                    .iter()
                    .zip(rows.iter())
                    .map(|(p, r)| PointsStanding {
                        rating: r.rating,
                        points: p.levels,
                    })
                    .collect();
                let points: Vec<i64> = m.players.iter().map(|p| p.levels).collect();
                ddz_result = Some(ddz_results(&points));
                rate_points_match(params, m.rounds.max(1) as usize, &standings)
            } else {
                let t = Rank::from_str(&m.first_to_rank)
                    .map(|r| r.index())
                    .unwrap_or(1)
                    .max(1);
                let standings: Vec<Standing> = m
                    .players
                    .iter()
                    .zip(rows.iter())
                    .map(|(p, r)| Standing {
                        rating: r.rating,
                        levels: p.levels.max(0) as usize,
                        side: p.side.max(0) as usize,
                    })
                    .collect();
                rate_match(params, t, m.step_ratio, &standings)
            };
            let mut players = Vec::with_capacity(m.players.len());
            for (i, ((p, row), c)) in m
                .players
                .iter()
                .zip(rows.iter())
                .zip(changes.iter())
                .enumerate()
            {
                let new_row = match &ddz_result {
                    Some(results) => rated_row_with_result(row, c, m.finished_at, results[i]),
                    None => rated_row(row, c, m.finished_at),
                };
                db::upsert_rating(tx, &new_row)?;
                db::update_match_player_rating(tx, m.id, p.user_id, c.before, c.after, c.score)?;
                players.push(ReplayedPlayer {
                    username: p.username.clone(),
                    stored: match (p.rating_before, p.rating_after) {
                        (Some(b), Some(a)) => Some((b.round() as i64, a.round() as i64)),
                        _ => None,
                    },
                    replayed: (c.before.round() as i64, c.after.round() as i64),
                });
            }
            report.push(ReplayedMatch {
                match_id: m.id,
                mode: m.mode,
                first_to_rank: m.first_to_rank.clone(),
                players,
            });
        }
        Ok(report)
    })
}

// ---------------------------------------------------------------------------
// HTTP: leaderboard and account pages
// ---------------------------------------------------------------------------

/// Shared state for the rating routes.
#[derive(Clone)]
pub struct RatingsState {
    pub db: Db,
    pub config: Arc<Config>,
}

impl RatingsState {
    pub fn new(db: Db, config: Arc<Config>) -> Self {
        RatingsState { db, config }
    }
}

/// Routes: `GET /api/leaderboard`, `GET /api/leaderboard/per_round`,
/// `GET /api/users/:username`, `GET /api/matches`.
pub fn router(state: RatingsState) -> Router {
    Router::new()
        .route("/api/leaderboard", get(leaderboard))
        .route("/api/leaderboard/per_round", get(per_round_leaderboard))
        .route("/api/matches", get(matches_list))
        .route("/api/users/:username", get(user_profile))
        .with_state(state)
}

#[derive(Deserialize)]
struct LeaderboardQuery {
    mode: Option<String>,
    limit: Option<String>,
}

#[derive(Clone, Debug, Serialize, PartialEq)]
pub struct LeaderboardEntry {
    pub username: String,
    pub rating: i64,
    pub matches: i64,
    pub wins: i64,
    pub losses: i64,
    pub draws: i64,
}

pub fn leaderboard_view(
    db: &Db,
    mode: RatingMode,
    limit: usize,
) -> DbResult<Vec<LeaderboardEntry>> {
    db.with(|c| {
        Ok(db::leaderboard(c, mode, limit as i64)?
            .into_iter()
            .map(|(u, r)| LeaderboardEntry {
                username: u.username,
                rating: r.rating.round() as i64,
                matches: r.matches,
                wins: r.wins,
                losses: r.losses,
                draws: r.draws,
            })
            .collect())
    })
}

async fn leaderboard(
    State(state): State<RatingsState>,
    Query(q): Query<LeaderboardQuery>,
) -> Result<Json<Value>, ApiError> {
    let mode: RatingMode = q
        .mode
        .as_deref()
        .unwrap_or("team")
        .parse()
        .map_err(|_| ApiError::bad_request("mode must be team, 1v1 or ddz"))?;
    let limit = match q.limit.as_deref() {
        None => DEFAULT_LEADERBOARD_LIMIT,
        Some(s) => s
            .parse::<usize>()
            .ok()
            .filter(|n| *n >= 1)
            .ok_or_else(|| ApiError::bad_request("limit must be a positive number"))?
            .min(MAX_LEADERBOARD_LIMIT),
    };
    let entries = leaderboard_view(&state.db, mode, limit)?;
    Ok(Json(json!({ "entries": entries })))
}

/// Minimum finished rounds before a per-round average is listed: one lucky
/// round should not top a leaderboard.
pub const MIN_ROUNDS_FOR_AVERAGE: i64 = 20;

#[derive(Deserialize)]
struct PerRoundQuery {
    game: Option<String>,
    limit: Option<String>,
}

/// The best average per round in Tractor (`game=tractor`: levels gained per
/// round) or Fight the Landlord (`game=ddz`: points per round), from every
/// finished round (`rounds` / `round_players`), rated or not.
pub fn per_round_leaderboard_view(
    db: &Db,
    ddz: bool,
    limit: usize,
) -> DbResult<Vec<db::PerRoundRow>> {
    db.with(|c| db::per_round_leaders(c, ddz, MIN_ROUNDS_FOR_AVERAGE, limit as i64))
}

async fn per_round_leaderboard(
    State(state): State<RatingsState>,
    Query(q): Query<PerRoundQuery>,
) -> Result<Json<Value>, ApiError> {
    let ddz = match q.game.as_deref().unwrap_or("tractor") {
        "tractor" => false,
        "ddz" => true,
        _ => return Err(ApiError::bad_request("game must be tractor or ddz")),
    };
    let limit = match q.limit.as_deref() {
        None => DEFAULT_LEADERBOARD_LIMIT,
        Some(s) => s
            .parse::<usize>()
            .ok()
            .filter(|n| *n >= 1)
            .ok_or_else(|| ApiError::bad_request("limit must be a positive number"))?
            .min(MAX_LEADERBOARD_LIMIT),
    };
    let entries = per_round_leaderboard_view(&state.db, ddz, limit)?;
    Ok(Json(json!({
        "min_rounds": MIN_ROUNDS_FOR_AVERAGE,
        "entries": entries,
    })))
}

/// One match as the API shows it. With `me` (one account, or all of a bot's),
/// that player's own levels, result and rating movement are added at the top
/// level.
pub fn match_view(m: &db::MatchSummary, me: &[String]) -> Value {
    let mut v = json!({
        "match_id": m.match_id,
        "mode": m.mode,
        "rated": m.rated,
        "rating_applied": m.rating_applied,
        "first_to_rank": m.first_to_rank,
        "finished_at": m.finished_at,
        "rounds": m.rounds,
        "replays": m.replays,
        "players": m.players.iter().map(|p| json!({
            "username": p.username,
            "side": p.side,
            "levels": p.levels,
            "final_rank": p.final_rank,
            "result": p.result,
            "rating_before": p.rating_before.map(|r| r.round() as i64),
            "rating_after": p.rating_after.map(|r| r.round() as i64),
        })).collect::<Vec<_>>(),
    });
    if !me.is_empty() {
        let mine = m.players.iter().find(|p| me.contains(&p.username));
        let (levels, result, before, after) = mine
            .map(|p| (p.levels, p.result.clone(), p.rating_before, p.rating_after))
            .unwrap_or((0, "drawn".to_string(), None, None));
        let delta = match (before, after) {
            (Some(b), Some(a)) => Some(a.round() as i64 - b.round() as i64),
            _ => None,
        };
        if let Some(obj) = v.as_object_mut() {
            obj.insert("levels".to_string(), json!(levels));
            obj.insert("result".to_string(), json!(result));
            obj.insert(
                "rating_before".to_string(),
                json!(before.map(|r| r.round() as i64)),
            );
            obj.insert(
                "rating_after".to_string(),
                json!(after.map(|r| r.round() as i64)),
            );
            obj.insert("delta".to_string(), json!(delta));
        }
    }
    v
}

#[derive(Deserialize)]
struct MatchesQuery {
    user: Option<String>,
    mode: Option<String>,
    rated: Option<String>,
    result: Option<String>,
    page: Option<String>,
    limit: Option<String>,
}

/// Matches shown per page of `GET /api/matches`.
pub const DEFAULT_MATCHES_LIMIT: i64 = 25;
pub const MAX_MATCHES_LIMIT: i64 = 100;

/// `GET /api/matches?user=&mode=&rated=&result=&page=&limit=`: finished
/// matches, newest first, filtered. `rated` is `yes` (ratings applied) or
/// `no`; `result` (`won` / `lost` / `drawn`) needs `user`; `page` counts from 1
/// and the answer carries the `total` matches that pass the filters.
async fn matches_list(
    State(state): State<RatingsState>,
    Query(q): Query<MatchesQuery>,
) -> Result<Json<Value>, ApiError> {
    let mut filter = db::MatchFilter::default();
    let mut me: Vec<String> = vec![];
    if let Some(name) = q.user.as_deref().filter(|s| !s.is_empty()) {
        if !valid_username(name) {
            return Err(ApiError::not_found("unknown user"));
        }
        let accounts = state.db.with(|c| db::accounts_for_page(c, name))?;
        if accounts.is_empty() {
            return Err(ApiError::not_found("unknown user"));
        }
        filter.user_ids = accounts.iter().map(|a| a.id).collect();
        me = accounts.into_iter().map(|a| a.username).collect();
    }
    if let Some(mode) = q.mode.as_deref().filter(|s| !s.is_empty()) {
        filter.mode = Some(
            mode.parse()
                .map_err(|_| ApiError::bad_request("mode must be team, 1v1 or ddz"))?,
        );
    }
    filter.rated = match q.rated.as_deref() {
        None | Some("") => None,
        Some("yes") => Some(true),
        Some("no") => Some(false),
        Some(_) => return Err(ApiError::bad_request("rated must be yes or no")),
    };
    match q.result.as_deref() {
        None | Some("") => {}
        Some(r @ ("won" | "lost" | "drawn")) => {
            if filter.user_ids.is_empty() {
                return Err(ApiError::bad_request("result needs a user"));
            }
            filter.result = Some(r.to_string());
        }
        Some(_) => return Err(ApiError::bad_request("result must be won, lost or drawn")),
    }
    let page = match q.page.as_deref() {
        None | Some("") => 1,
        Some(s) => s
            .parse::<i64>()
            .ok()
            .filter(|n| *n >= 1)
            .ok_or_else(|| ApiError::bad_request("page must be a positive number"))?,
    };
    let limit = match q.limit.as_deref() {
        None | Some("") => DEFAULT_MATCHES_LIMIT,
        Some(s) => s
            .parse::<i64>()
            .ok()
            .filter(|n| *n >= 1)
            .ok_or_else(|| ApiError::bad_request("limit must be a positive number"))?
            .min(MAX_MATCHES_LIMIT),
    };
    let (rows, total) = state.db.with(|c| {
        Ok((
            db::list_matches(c, &filter, limit, (page - 1).saturating_mul(limit))?,
            db::count_matches(c, &filter)?,
        ))
    })?;
    let matches: Vec<Value> = rows.iter().map(|m| match_view(m, &me)).collect();
    Ok(Json(json!({
        "matches": matches,
        "total": total,
        "page": page,
        "per_page": limit,
    })))
}

/// The account page payload (DESIGN.md, "Account pages") for one account, or
/// for all of a bot's accounts together.
pub fn profile_view(db: &Db, config: &Config, accounts: &[db::User]) -> DbResult<Value> {
    let Some(user) = accounts.first() else {
        return Err(DbError::Other("no accounts".into()));
    };
    let mut v = auth::user_view(db, config, user);
    let ids: Vec<i64> = accounts.iter().map(|a| a.id).collect();
    let names: Vec<String> = accounts.iter().map(|a| a.username.clone()).collect();
    let (stats, ddz_stats, recent) = db.with(|c| {
        Ok((
            match &user.bot {
                Some(_) => db::bot_stats(c, &ids, false)?,
                None => db::user_stats(c, user.id, false)?,
            },
            match &user.bot {
                Some(_) => db::bot_stats(c, &ids, true)?,
                None => db::user_stats(c, user.id, true)?,
            },
            db::recent_matches(c, &ids, RECENT_MATCHES)?,
        ))
    })?;
    let recent: Vec<Value> = recent.iter().map(|m| match_view(m, &names)).collect();
    if let Some(obj) = v.as_object_mut() {
        if let Some(bot) = &user.bot {
            obj.insert("username".to_string(), json!(bot));
            obj.insert("accounts".to_string(), json!(names));
        }
        obj.insert("stats".to_string(), json!(stats));
        obj.insert("ddz_stats".to_string(), json!(ddz_stats));
        obj.insert("recent_matches".to_string(), json!(recent));
    }
    Ok(v)
}

async fn user_profile(
    State(state): State<RatingsState>,
    path: Result<Path<String>, axum::extract::rejection::PathRejection>,
) -> Result<Json<Value>, ApiError> {
    let Path(username) = path.map_err(|_| ApiError::not_found("unknown user"))?;
    if !valid_username(&username) {
        return Err(ApiError::not_found("unknown user"));
    }
    let accounts = state.db.with(|c| db::accounts_for_page(c, &username))?;
    if accounts.is_empty() {
        return Err(ApiError::not_found("unknown user"));
    }
    Ok(Json(profile_view(&state.db, &state.config, &accounts)?))
}

#[cfg(test)]
mod tests {
    use super::*;
    use shengji_mechanics::types::{Number, PlayerID};

    fn config() -> Config {
        Config {
            database_path: ":memory:".to_string(),
            session_ttl_secs: 3600,
            google_client_id: None,
            dev_login: true,
            static_dir: None,
            port: 0,
            rating_params: shengji_rating::Params::default(),
        }
    }

    fn standing(i: usize, name: &str, rank: Rank, target: Rank) -> MatchStanding {
        MatchStanding {
            player: PlayerID(i),
            name: name.to_string(),
            rank,
            levels: rank.index(),
            winner: rank >= target,
        }
    }

    const R2: Rank = Rank::Number(Number::Two);
    const R4: Rank = Rank::Number(Number::Four);
    const R5: Rank = Rank::Number(Number::Five);

    fn outcome_1v1(rated: bool, key: &str) -> MatchOutcome {
        MatchOutcome {
            room: "room".into(),
            match_key: key.into(),
            player_mode: PlayerMode::OneVsOne,
            game_mode: GameModeSettings::Tractor,
            rated,
            first_to_rank: R5,
            step_ratio: 1.0,
            standings: vec![
                standing(0, "alice", R5, R5),
                standing(1, "bob", R2, R5),
                standing(2, "alice (2)", R5, R5),
                standing(3, "bob (2)", R2, R5),
            ],
            rounds: 1,
        }
    }

    #[test]
    fn seat_helpers() {
        assert_eq!(seat2_name("alice"), "alice (2)");
        assert_eq!(username_for_seat("alice (2)"), "alice");
        assert_eq!(username_for_seat("alice"), "alice");
        assert!(valid_username("alice_1"));
        assert!(!valid_username("alice (2)"));
        assert!(!valid_username(""));
    }

    #[test]
    fn user_standings_collapse_seats_and_sides() {
        let o = outcome_1v1(true, "k");
        let users = user_standings(&o.standings);
        assert_eq!(users.len(), 2);
        assert_eq!(users[0].username, "alice");
        assert!(users[0].winner && users[0].levels == 3);
        assert_eq!(users[1].username, "bob");
        assert_eq!(sides(&o, &users), vec![0, 1]);

        let team = MatchOutcome {
            player_mode: PlayerMode::Standard,
            standings: vec![
                standing(0, "a", R5, R5),
                standing(1, "b", R4, R5),
                standing(2, "c", R5, R5),
                standing(3, "d", R4, R5),
            ],
            ..outcome_1v1(true, "t")
        };
        let users = user_standings(&team.standings);
        assert_eq!(sides(&team, &users), vec![0, 1, 0, 1]);
        let ff = MatchOutcome {
            game_mode: GameModeSettings::FindingFriends { num_friends: None },
            ..team.clone()
        };
        assert_eq!(sides(&ff, &users), vec![0, 1, 2, 3]);
    }

    fn make_users(db: &Db, names: &[&str]) {
        db.with(|c| {
            for n in names {
                db::create_user(c, n, None, None)?;
            }
            Ok(())
        })
        .unwrap();
    }

    #[test]
    fn apply_match_rates_a_1v1_shutout_once() {
        let db = Db::open_in_memory().unwrap();
        let cfg = config();
        make_users(&db, &["alice", "bob"]);
        let res = apply_match(&db, &cfg, &outcome_1v1(true, "m1")).unwrap();
        match res {
            MatchResult::Rated { mode, changes, .. } => {
                assert_eq!(mode, RatingMode::OneVsOne);
                assert_eq!(changes.len(), 2);
                assert_eq!(
                    (changes[0].before, changes[0].after, changes[0].delta),
                    (1500, 1536, 36)
                );
                assert_eq!(
                    (changes[1].before, changes[1].after, changes[1].delta),
                    (1500, 1464, -36)
                );
                assert_eq!(changes[0].levels, 3);
                assert_eq!(changes[0].score, 1.0);
            }
            other => panic!("{:?}", other),
        }
        // idempotent
        assert!(matches!(
            apply_match(&db, &cfg, &outcome_1v1(true, "m1")).unwrap(),
            MatchResult::Skipped(_)
        ));
        let lb = leaderboard_view(&db, RatingMode::OneVsOne, 10).unwrap();
        assert_eq!(lb[0].username, "alice");
        assert_eq!((lb[0].rating, lb[0].matches, lb[0].wins), (1536, 1, 1));
        assert_eq!((lb[1].rating, lb[1].losses), (1464, 1));
        let u = db
            .with(|c| db::get_user_by_username(c, "bob"))
            .unwrap()
            .unwrap();
        let profile = profile_view(&db, &cfg, std::slice::from_ref(&u)).unwrap();
        assert_eq!(profile["stats"]["matches_lost"], 1);
        assert_eq!(profile["recent_matches"][0]["delta"], -36);
        assert_eq!(profile["recent_matches"][0]["result"], "lost");
        assert_eq!(profile["ratings"]["1v1"]["rating"], 1464);
    }

    #[test]
    fn replay_rebuilds_ladders_and_stored_changes() {
        let db = Db::open_in_memory().unwrap();
        let cfg = config();
        make_users(&db, &["alice", "bob"]);
        apply_match(&db, &cfg, &outcome_1v1(true, "r1")).unwrap();
        apply_match(&db, &cfg, &outcome_1v1(true, "r2")).unwrap();
        // An unrated match, which the replay must leave alone.
        apply_match(&db, &cfg, &outcome_1v1(false, "r3")).unwrap();
        let snapshot = |db: &Db| -> Vec<(String, i64, i64, i64, i64)> {
            leaderboard_view(db, RatingMode::OneVsOne, 10)
                .unwrap()
                .into_iter()
                .map(|e| (e.username, e.rating, e.matches, e.wins, e.losses))
                .collect()
        };
        let before = snapshot(&db);
        let alice = db
            .with(|c| db::get_user_by_username(c, "alice"))
            .unwrap()
            .unwrap();
        // Corrupt the ladder and a stored match row, as a formula change
        // effectively does.
        db.with(|c| {
            let mut row = db::get_rating(c, alice.id, RatingMode::OneVsOne, &cfg.rating_params)?;
            row.rating = 999.0;
            row.wins = 0;
            db::upsert_rating(c, &row)?;
            db::update_match_player_rating(c, 1, alice.id, 1.0, 2.0, 0.5)
        })
        .unwrap();

        let report = replay_ratings(&db, &cfg).unwrap();
        assert_eq!(report.len(), 2);
        assert_eq!(report[0].match_id, 1);
        assert_eq!(report[0].players[0].username, "alice");
        assert_eq!(report[0].players[0].stored, Some((1, 2)));
        assert_eq!(report[0].players[0].replayed, (1500, 1536));
        assert_eq!(snapshot(&db), before);
        let profile = profile_view(&db, &cfg, std::slice::from_ref(&alice)).unwrap();
        // newest first: r3 (unrated), r2, r1
        assert_eq!(profile["recent_matches"][2]["delta"], 36);
        assert_eq!(profile["recent_matches"][0]["rating_applied"], false);

        // Running it again changes nothing.
        let again = replay_ratings(&db, &cfg).unwrap();
        for m in &again {
            for p in &m.players {
                assert_eq!(p.stored, Some(p.replayed));
            }
        }
        assert_eq!(snapshot(&db), before);
    }

    #[test]
    fn unrated_and_shared_device_matches_are_recorded_without_rating() {
        let db = Db::open_in_memory().unwrap();
        let cfg = config();
        make_users(&db, &["alice", "bob"]);
        match apply_match(&db, &cfg, &outcome_1v1(false, "u1")).unwrap() {
            MatchResult::Recorded { reason, .. } => assert!(reason.contains("unrated")),
            other => panic!("{:?}", other),
        }
        db.with(|c| {
            let a = db::get_user_by_username(c, "alice")?.unwrap();
            let b = db::get_user_by_username(c, "bob")?.unwrap();
            db::touch_user_device(c, a.id, "same")?;
            db::touch_user_device(c, b.id, "same")
        })
        .unwrap();
        match apply_match(&db, &cfg, &outcome_1v1(true, "u2")).unwrap() {
            MatchResult::Recorded { reason, .. } => {
                assert!(reason.contains("same device"), "{}", reason)
            }
            other => panic!("{:?}", other),
        }
        let u = db
            .with(|c| db::get_user_by_username(c, "alice"))
            .unwrap()
            .unwrap();
        let stats = db.with(|c| db::user_stats(c, u.id, false)).unwrap();
        assert_eq!(
            (stats.matches, stats.matches_won, stats.rated_matches),
            (2, 2, 0)
        );
        assert_eq!(
            db.with(|c| db::get_rating(c, u.id, RatingMode::OneVsOne, &cfg.rating_params))
                .unwrap()
                .rating,
            1500.0
        );
        // unknown account -> skipped
        let mut o = outcome_1v1(true, "u3");
        o.standings[1].name = "ghost".into();
        assert!(matches!(
            apply_match(&db, &cfg, &o).unwrap(),
            MatchResult::Skipped(_)
        ));
    }

    #[test]
    fn team_and_finding_friends_matches() {
        let db = Db::open_in_memory().unwrap();
        let cfg = config();
        make_users(&db, &["a", "b", "c", "d"]);
        let team = MatchOutcome {
            player_mode: PlayerMode::Standard,
            standings: vec![
                standing(0, "a", R5, R5),
                standing(1, "b", R4, R5),
                standing(2, "c", R5, R5),
                standing(3, "d", R4, R5),
            ],
            ..outcome_1v1(true, "t1")
        };
        match apply_match(&db, &cfg, &team).unwrap() {
            MatchResult::Rated { mode, changes, .. } => {
                assert_eq!(mode, RatingMode::Team);
                assert_eq!(changes[0].delta, 26);
                assert_eq!(changes[2].delta, 26);
                assert_eq!(changes[1].delta, -26);
            }
            other => panic!("{:?}", other),
        }
        // fewer than three players in a standard room -> recorded, not rated
        let small = MatchOutcome {
            player_mode: PlayerMode::Standard,
            standings: vec![standing(0, "a", R5, R5), standing(1, "b", R2, R5)],
            ..outcome_1v1(true, "t2")
        };
        assert!(matches!(
            apply_match(&db, &cfg, &small).unwrap(),
            MatchResult::Recorded { .. }
        ));
        // Three players can play Finding Friends, and it is rated.
        make_users(&db, &["x", "y", "z"]);
        let three = MatchOutcome {
            player_mode: PlayerMode::Standard,
            game_mode: GameModeSettings::FindingFriends { num_friends: None },
            standings: vec![
                standing(0, "x", R5, R5),
                standing(1, "y", R4, R5),
                standing(2, "z", R2, R5),
            ],
            ..outcome_1v1(true, "t2b")
        };
        match apply_match(&db, &cfg, &three).unwrap() {
            MatchResult::Rated { mode, changes, .. } => {
                assert_eq!(mode, RatingMode::Team);
                assert!(changes[0].delta > 0 && changes[2].delta < 0);
            }
            other => panic!("{:?}", other),
        }
        // Fresh accounts so everyone starts at 1500 again.
        make_users(&db, &["e", "f", "g", "h"]);
        let ff = MatchOutcome {
            player_mode: PlayerMode::Standard,
            game_mode: GameModeSettings::FindingFriends { num_friends: None },
            standings: vec![
                standing(0, "e", R5, R5),
                standing(1, "f", R5, R5),
                standing(2, "g", R4, R5),
                standing(3, "h", R2, R5),
            ],
            ..outcome_1v1(true, "t3")
        };
        match apply_match(&db, &cfg, &ff).unwrap() {
            MatchResult::Rated { changes, .. } => {
                // e/f: mean of 0.5, 0.867, 1.0 = 0.789 -> +21; g: -7; h: -34
                assert_eq!(changes[0].delta, 21);
                assert_eq!(changes[1].delta, 21);
                assert_eq!(changes[2].delta, -7);
                assert_eq!(changes[3].delta, -34);
                let total: i64 = changes.iter().map(|c| c.delta).sum();
                assert!(total.abs() <= 2, "{}", total);
            }
            other => panic!("{:?}", other),
        }
    }

    #[test]
    fn games_with_a_bot_count_only_for_the_bot() {
        let db = Db::open_in_memory().unwrap();
        let cfg = config();
        make_users(&db, &["alice", "bob", "c1", "c2"]);
        let names = |v: &[&str]| v.iter().map(|s| s.to_string()).collect::<Vec<_>>();
        db.with(|c| db::set_bot(c, &names(&["c1", "c2"]), Some("claude")))
            .unwrap();
        assert!(db
            .with(|c| db::set_bot(c, &names(&["c1"]), Some("alice")))
            .is_err());
        assert!(db
            .with(|c| db::set_bot(c, &names(&["nobody"]), Some("claude")))
            .is_err());

        // alice and bob beat c1 and c2 by 2 levels, then c1 and c2 win by 1;
        // then a round between people only.
        let round = |key: &str, seats: [&str; 4], first_side_won: bool, delta: usize| {
            let seats = seats
                .iter()
                .enumerate()
                .map(|(i, name)| {
                    let won = (i % 2 == 0) == first_side_won;
                    SeatRoundResult {
                        name: name.to_string(),
                        is_defending: i % 2 == 0,
                        is_landlord: i == 0,
                        won_game: won,
                        ranks_up: if won { delta } else { 0 },
                    }
                })
                .collect();
            record_round(
                &db,
                &RoundOutcome {
                    room: "room".into(),
                    round_key: key.into(),
                    match_key: "m".into(),
                    player_mode: PlayerMode::Standard,
                    landlord_won: first_side_won,
                    level_delta: delta,
                    non_landlords_points: 0,
                    seats,
                },
            )
            .unwrap()
            .unwrap();
        };
        round("r1", ["alice", "c1", "bob", "c2"], true, 2);
        round("r2", ["alice", "c1", "bob", "c2"], false, 1);
        make_users(&db, &["dave", "erin"]);
        round("r3", ["alice", "dave", "bob", "erin"], true, 3);

        let stats = |name: &str| {
            let accounts = db.with(|c| db::accounts_for_page(c, name)).unwrap();
            profile_view(&db, &cfg, &accounts).unwrap()
        };
        let alice = stats("alice");
        assert_eq!(alice["stats"]["rounds"], 1);
        assert_eq!(alice["stats"]["levels_gained"], 3);
        assert!(alice.get("accounts").is_none());
        // Partners count once, whichever name was asked for.
        for name in ["claude", "Claude", "c1", "c2"] {
            let bot = stats(name);
            assert_eq!(bot["username"], "claude");
            assert_eq!(bot["accounts"], json!(["c1", "c2"]));
            assert_eq!(bot["stats"]["rounds"], 2);
            assert_eq!(bot["stats"]["rounds_won"], 1);
            assert_eq!(bot["stats"]["levels_gained"], 1);
            assert_eq!(bot["stats"]["levels_conceded"], 2);
        }
        let board = db.with(|c| db::per_round_leaders(c, false, 1, 10)).unwrap();
        assert!(board.iter().all(|r| r.rounds == 1 && r.username != "c1"));
        assert_eq!(board.len(), 4);

        // A rated room with a bot in it: recorded, not rated.
        db.with(|c| db::set_bot(c, &names(&["bob"]), Some("claude")))
            .unwrap();
        match apply_match(&db, &cfg, &outcome_1v1(true, "bot1")).unwrap() {
            MatchResult::Recorded { reason, .. } => assert_eq!(reason, "bob is a bot"),
            other => panic!("{:?}", other),
        }
        assert_eq!(stats("alice")["stats"]["matches"], 0);
        assert_eq!(
            stats("alice")["recent_matches"].as_array().unwrap().len(),
            1
        );
        assert_eq!(stats("claude")["stats"]["matches"], 1);

        // Unmarking brings everything back.
        db.with(|c| db::set_bot(c, &names(&["bob", "c1", "c2"]), None))
            .unwrap();
        assert_eq!(stats("alice")["stats"]["rounds"], 3);
        assert!(db
            .with(|c| db::accounts_for_page(c, "claude"))
            .unwrap()
            .is_empty());
    }

    #[test]
    fn record_round_collapses_seats_and_is_idempotent() {
        let db = Db::open_in_memory().unwrap();
        make_users(&db, &["alice", "bob"]);
        let seat = |name: &str, def: bool, ll: bool, won: bool, up: usize| SeatRoundResult {
            name: name.into(),
            is_defending: def,
            is_landlord: ll,
            won_game: won,
            ranks_up: up,
        };
        let outcome = RoundOutcome {
            room: "room".into(),
            round_key: "r1".into(),
            match_key: "m1".into(),
            player_mode: PlayerMode::OneVsOne,
            landlord_won: true,
            level_delta: 2,
            non_landlords_points: 10,
            seats: vec![
                seat("alice", true, true, true, 2),
                seat("bob", false, false, false, 0),
                seat("alice (2)", true, false, true, 2),
                seat("bob (2)", false, false, false, 0),
            ],
        };
        assert!(record_round(&db, &outcome).unwrap().is_some());
        assert!(record_round(&db, &outcome).unwrap().is_none());
        let a = db
            .with(|c| db::get_user_by_username(c, "alice"))
            .unwrap()
            .unwrap();
        let stats = db.with(|c| db::user_stats(c, a.id, false)).unwrap();
        assert_eq!(
            (
                stats.rounds,
                stats.rounds_won,
                stats.landlord_rounds,
                stats.levels_gained
            ),
            (1, 1, 1, 2)
        );
    }

    fn ddz_outcome(rated: bool, key: &str, totals: [(&str, i64); 3]) -> DdzMatchOutcome {
        let mut standings: Vec<DdzStanding> = totals
            .iter()
            .enumerate()
            .map(|(i, (name, points))| DdzStanding {
                player: PlayerID(i),
                name: name.to_string(),
                points: *points,
                place: 1 + totals.iter().filter(|(_, p)| p > points).count(),
            })
            .collect();
        standings.sort_by_key(|s| std::cmp::Reverse(s.points));
        DdzMatchOutcome {
            room: "0123456789abcdef".to_string(),
            match_key: key.to_string(),
            rated,
            rounds: 6,
            standings,
        }
    }

    #[test]
    fn ddz_match_is_rated_on_its_own_ladder_once() {
        let db = Db::open_in_memory().unwrap();
        let cfg = config();
        make_users(&db, &["alice", "bob", "carol"]);
        let outcome = ddz_outcome(true, "d1", [("alice", 30), ("bob", -6), ("carol", -24)]);
        let changes = match apply_ddz_match(&db, &cfg, &outcome).unwrap() {
            MatchResult::Rated { mode, changes, .. } => {
                assert_eq!(mode, RatingMode::Ddz);
                changes
            }
            other => panic!("{:?}", other),
        };
        let by_name = |n: &str| changes.iter().find(|c| c.username == n).unwrap();
        assert_eq!(by_name("alice").after, 1524);
        assert_eq!(by_name("bob").after, 1498);
        assert_eq!(by_name("carol").after, 1478);
        assert_eq!(by_name("alice").levels, 30);
        assert!(matches!(
            apply_ddz_match(&db, &cfg, &outcome).unwrap(),
            MatchResult::Skipped(_)
        ));

        // First place is a win, last a loss, the middle a draw.
        let ladder = leaderboard_view(&db, RatingMode::Ddz, 10).unwrap();
        let row = |n: &str| ladder.iter().find(|e| e.username == n).unwrap();
        assert_eq!((row("alice").wins, row("alice").losses), (1, 0));
        assert_eq!(
            (row("bob").wins, row("bob").losses, row("bob").draws),
            (0, 0, 1)
        );
        assert_eq!((row("carol").wins, row("carol").losses), (0, 1));
        // The other ladders are untouched.
        assert!(leaderboard_view(&db, RatingMode::Team, 10)
            .unwrap()
            .is_empty());
        assert!(leaderboard_view(&db, RatingMode::OneVsOne, 10)
            .unwrap()
            .is_empty());

        let alice = db
            .with(|c| db::get_user_by_username(c, "alice"))
            .unwrap()
            .unwrap();
        let profile = profile_view(&db, &cfg, std::slice::from_ref(&alice)).unwrap();
        assert_eq!(profile["ratings"]["ddz"]["rating"], 1524);
        assert_eq!(profile["ratings"]["team"]["matches"], 0);
        assert_eq!(profile["ddz_stats"]["matches"], 1);
        assert_eq!(profile["ddz_stats"]["matches_won"], 1);
        assert_eq!(profile["stats"]["matches"], 0);
        let recent = &profile["recent_matches"][0];
        assert_eq!(recent["mode"], "ddz");
        assert_eq!(recent["levels"], 30);
        assert_eq!(recent["result"], "won");
        assert_eq!(recent["delta"], 24);
        assert_eq!(recent["rounds"], 6);
    }

    #[test]
    fn ddz_unrated_and_short_matches_are_recorded_without_rating() {
        let db = Db::open_in_memory().unwrap();
        let cfg = config();
        make_users(&db, &["alice", "bob", "carol"]);
        let outcome = ddz_outcome(false, "d1", [("alice", 3), ("bob", 0), ("carol", -3)]);
        assert!(matches!(
            apply_ddz_match(&db, &cfg, &outcome).unwrap(),
            MatchResult::Recorded { .. }
        ));
        assert!(leaderboard_view(&db, RatingMode::Ddz, 10)
            .unwrap()
            .is_empty());
        let mut outcome = ddz_outcome(true, "d2", [("alice", 3), ("bob", 0), ("dave", -3)]);
        assert!(matches!(
            apply_ddz_match(&db, &cfg, &outcome).unwrap(),
            MatchResult::Skipped(_)
        ));
        outcome.standings.pop();
        outcome.match_key = "d3".to_string();
        assert!(matches!(
            apply_ddz_match(&db, &cfg, &outcome).unwrap(),
            MatchResult::Recorded { .. }
        ));
    }

    #[test]
    fn replay_covers_both_games() {
        let db = Db::open_in_memory().unwrap();
        let cfg = config();
        make_users(&db, &["alice", "bob", "carol"]);
        apply_match(&db, &cfg, &outcome_1v1(true, "r1")).unwrap();
        apply_ddz_match(
            &db,
            &cfg,
            &ddz_outcome(true, "d1", [("alice", 30), ("bob", -6), ("carol", -24)]),
        )
        .unwrap();
        apply_ddz_match(
            &db,
            &cfg,
            &ddz_outcome(true, "d2", [("alice", -8), ("bob", 4), ("carol", 4)]),
        )
        .unwrap();
        let snapshot = |db: &Db, mode: RatingMode| -> Vec<(String, i64, i64, i64, i64, i64)> {
            leaderboard_view(db, mode, 10)
                .unwrap()
                .into_iter()
                .map(|e| (e.username, e.rating, e.matches, e.wins, e.losses, e.draws))
                .collect()
        };
        let ddz_before = snapshot(&db, RatingMode::Ddz);
        let one_before = snapshot(&db, RatingMode::OneVsOne);
        let report = replay_ratings(&db, &cfg).unwrap();
        assert_eq!(report.len(), 3);
        for m in &report {
            for p in &m.players {
                assert_eq!(p.stored, Some(p.replayed));
            }
        }
        assert_eq!(snapshot(&db, RatingMode::Ddz), ddz_before);
        assert_eq!(snapshot(&db, RatingMode::OneVsOne), one_before);
    }

    #[test]
    fn ddz_rounds_are_kept_apart_from_tractor_statistics() {
        let db = Db::open_in_memory().unwrap();
        make_users(&db, &["alice", "bob", "carol"]);
        let result = |i: usize, name: &str, landlord: bool, delta: i64| DdzSeatResult {
            player: PlayerID(i),
            name: name.to_string(),
            is_landlord: landlord,
            won: delta > 0,
            delta,
            total: delta,
            remaining: vec![],
        };
        let outcome = DdzRoundOutcome {
            room: "0123456789abcdef".to_string(),
            round_key: "k1".to_string(),
            match_key: "m1".to_string(),
            landlord_won: true,
            stake: 3,
            results: vec![
                result(0, "alice", true, 12),
                result(1, "bob", false, -6),
                result(2, "carol", false, -6),
            ],
        };
        assert!(record_ddz_round(&db, &outcome).unwrap().is_some());
        assert!(record_ddz_round(&db, &outcome).unwrap().is_none());
        let alice = db
            .with(|c| db::get_user_by_username(c, "alice"))
            .unwrap()
            .unwrap();
        let ddz = db.with(|c| db::user_stats(c, alice.id, true)).unwrap();
        assert_eq!((ddz.rounds, ddz.rounds_won), (1, 1));
        assert_eq!((ddz.landlord_rounds, ddz.landlord_wins), (1, 1));
        assert_eq!(ddz.levels_gained, 12);
        let tractor = db.with(|c| db::user_stats(c, alice.id, false)).unwrap();
        assert_eq!(tractor, db::UserStats::default());
        assert_eq!(ddz_results(&[5, 5, -10]), vec!["won", "won", "lost"]);
        assert_eq!(ddz_results(&[0, 0, 0]), vec!["drawn", "drawn", "drawn"]);
    }
}
