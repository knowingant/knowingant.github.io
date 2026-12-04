//! The room chat, kept on the server so a player who was away (or reloaded)
//! sees what was said. A bounded log per room in the database; sent to a
//! connection when it joins.

use std::sync::OnceLock;

use shengji_core::message::MessageVariant;
use shengji_types::GameMessage;

use crate::db::{self, Db};

/// Chat lines kept per room.
pub const CHAT_LOG_LINES: i64 = 1000;
/// How long a line is kept.
pub const CHAT_LOG_MAX_AGE_SECS: i64 = 7 * 24 * 60 * 60;

static LOG: OnceLock<Db> = OnceLock::new();

/// Start logging into `db` (and forget lines that are too old).
pub fn init(db: Db) {
    let _ = db.with(|c| db::chat_log_delete_older(c, db::now_secs() - CHAT_LOG_MAX_AGE_SECS));
    let _ = LOG.set(db);
}

/// Whether `message` is something the chat shows.
pub fn is_chat(message: &GameMessage) -> bool {
    matches!(
        message,
        GameMessage::Message { .. }
            | GameMessage::Broadcast { .. }
            | GameMessage::System { .. }
            | GameMessage::MatchRated { .. }
            | GameMessage::ReplaySaved { .. }
    )
}

/// Log the chat lines among `messages` for `room`.
pub fn record(room: &str, messages: &[GameMessage]) {
    let Some(db) = LOG.get() else {
        return;
    };
    for m in messages.iter().filter(|m| is_chat(m)) {
        if let Ok(payload) = serde_json::to_string(m) {
            let _ = db.with(|c| db::chat_log_add(c, room, &payload, CHAT_LOG_LINES));
        }
    }
}

/// Whether `message` is the first line of a round.
fn starts_round(message: &GameMessage) -> bool {
    match message {
        GameMessage::Broadcast { data, .. } => matches!(
            data.variant(),
            MessageVariant::StartingGame
                | MessageVariant::DdzMatchStarted { .. }
                | MessageVariant::DdzNextRound { .. }
        ),
        _ => false,
    }
}

/// The chat of the previous round and the current one: from the start of
/// the second-to-last round on (everything, before the second round).
pub fn recent_rounds(mut messages: Vec<GameMessage>) -> Vec<GameMessage> {
    let starts: Vec<usize> = messages
        .iter()
        .enumerate()
        .filter(|(_, m)| starts_round(m))
        .map(|(i, _)| i)
        .collect();
    if starts.len() >= 2 {
        messages.drain(..starts[starts.len() - 2]);
    }
    messages
}

/// The logged chat of `room`, oldest first.
pub fn history(room: &str) -> Vec<GameMessage> {
    let Some(db) = LOG.get() else {
        return vec![];
    };
    recent_rounds(
        db.with(|c| db::chat_log_for_room(c, room, CHAT_LOG_LINES))
            .unwrap_or_default()
            .iter()
            .filter_map(|p| serde_json::from_str(p).ok())
            .collect(),
    )
}

#[cfg(test)]
mod tests {
    use super::*;

    fn line(text: &str) -> GameMessage {
        GameMessage::System {
            message: text.to_string(),
        }
    }

    fn start() -> GameMessage {
        GameMessage::Broadcast {
            data: serde_json::from_value(serde_json::json!({
                "actor": 0,
                "actor_name": "a",
                "variant": {"type": "StartingGame"},
            }))
            .unwrap(),
            message: "a started the game".to_string(),
        }
    }

    #[test]
    fn history_is_the_previous_round_and_the_current_one() {
        let text = |m: &GameMessage| match m {
            GameMessage::System { message } => message.clone(),
            _ => "start".to_string(),
        };
        let texts = |v: Vec<GameMessage>| v.iter().map(text).collect::<Vec<_>>();
        let log = vec![
            line("pre"),
            start(),
            line("r1"),
            start(),
            line("r2"),
            start(),
            line("r3"),
        ];
        assert_eq!(texts(recent_rounds(log)), ["start", "r2", "start", "r3"]);
        let log = vec![line("pre"), start(), line("r1")];
        assert_eq!(texts(recent_rounds(log)), ["pre", "start", "r1"]);
        assert!(recent_rounds(vec![]).is_empty());
    }
}
