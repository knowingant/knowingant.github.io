use std::collections::{HashMap, HashSet};
use std::io::{self, ErrorKind};
use std::sync::{Arc, Mutex};

use tokio::io::{AsyncReadExt, AsyncWriteExt};

use shengji_core::interactive::InteractiveGame;
use shengji_mechanics::types::PlayerID;
use shengji_types::GameMessage;
use storage::Storage;

use crate::chat_log;
use crate::serving_types::VersionedGame;

pub async fn try_read_file<M: serde::de::DeserializeOwned>(path: &'_ str) -> Result<M, io::Error> {
    let mut f = tokio::fs::File::open(path).await?;
    let mut data = vec![];
    f.read_to_end(&mut data).await?;
    Ok(serde_json::from_slice(&data)?)
}

pub async fn try_read_file_opt<M: serde::de::DeserializeOwned>(
    path: &'_ str,
) -> Result<Option<M>, io::Error> {
    match try_read_file(path).await {
        Ok(t) => Ok(Some(t)),
        Err(e) if e.kind() == ErrorKind::NotFound => Ok(None),
        Err(e) => Err(e),
    }
}

/// Write the state dump atomically: a crash (or a `SIGKILL` halfway through)
/// leaves the previous dump intact rather than a truncated file.
pub async fn write_state_to_disk<M: serde::ser::Serialize>(
    path: &'_ str,
    state: &HashMap<String, M>,
) -> std::io::Result<()> {
    let tmp_path = format!("{path}.tmp");
    let json = serde_json::to_vec(state)?;
    {
        let mut f = tokio::fs::File::create(&tmp_path).await?;
        f.write_all(&json).await?;
        f.sync_all().await?;
    }
    tokio::fs::rename(&tmp_path, path).await?;

    Ok(())
}

pub async fn execute_immutable_operation<S, E, F>(
    ws_id: usize,
    room_name: &str,
    backend_storage: S,
    operation: F,
    action_description: &'static str,
) -> bool
where
    S: Storage<VersionedGame, E>,
    E: Send,
    F: FnOnce(&InteractiveGame, u64) -> Result<Vec<GameMessage>, anyhow::Error> + Send + 'static,
{
    let room_name_ = room_name.as_bytes().to_vec();
    let logged = Arc::new(Mutex::new(Vec::new()));
    let logged_ = logged.clone();

    let res = backend_storage
        .clone()
        .execute_operation_with_messages::<EitherError<E>, _>(
            room_name_.clone(),
            move |versioned_game| {
                let g = InteractiveGame::new_from_state(versioned_game.game);
                let msgs = operation(&g, versioned_game.monotonic_id).map_err(EitherError::E2)?;
                *logged_.lock().unwrap() = msgs.clone();
                Ok((
                    VersionedGame {
                        game: g.into_state(),
                        room_name: versioned_game.room_name,
                        monotonic_id: versioned_game.monotonic_id,
                        associated_websockets: versioned_game.associated_websockets,
                        reset_votes: versioned_game.reset_votes,
                    },
                    msgs,
                ))
            },
        )
        .await;
    match res {
        Ok(_) => {
            chat_log::record(room_name, &logged.lock().unwrap());
            true
        }
        Err(EitherError::E(_)) => {
            let err = GameMessage::Error(format!("Failed to {action_description}"));
            let _ = backend_storage
                .publish_to_single_subscriber(room_name_, ws_id, err)
                .await;
            false
        }
        Err(EitherError::E2(msg)) => {
            let err = GameMessage::Error(format!("Failed to {action_description}: {msg}"));
            let _ = backend_storage
                .publish_to_single_subscriber(room_name_, ws_id, err)
                .await;
            false
        }
    }
}

/// Unix time in milliseconds (the clock's time base, see `shengji_core::clock`).
pub fn now_ms() -> i64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_millis() as i64)
        .unwrap_or(0)
}

pub async fn execute_operation<S, E, F>(
    ws_id: usize,
    room_name: &str,
    backend_storage: S,
    operation: F,
    action_description: &'static str,
) -> bool
where
    S: Storage<VersionedGame, E>,
    E: Send,
    F: FnOnce(
            &mut InteractiveGame,
            u64,
            &mut HashMap<PlayerID, Vec<usize>>,
            &mut HashSet<PlayerID>,
        ) -> Result<Vec<GameMessage>, anyhow::Error>
        + Send
        + 'static,
{
    let room_name_ = room_name.as_bytes().to_vec();
    let room_name_owned = room_name.to_string();
    let logged = Arc::new(Mutex::new(Vec::new()));
    let logged_ = logged.clone();

    let res = backend_storage
        .clone()
        .execute_operation_with_messages::<EitherError<E>, _>(
            room_name_.clone(),
            move |versioned_game| {
                let mut g = InteractiveGame::new_from_state(versioned_game.game);
                let mut associated_websockets = versioned_game.associated_websockets;
                let mut reset_votes = versioned_game.reset_votes;
                let mut msgs = operation(
                    &mut g,
                    versioned_game.monotonic_id,
                    &mut associated_websockets,
                    &mut reset_votes,
                )
                .map_err(EitherError::E2)?;
                g.state_mut().sync_clock(now_ms());
                crate::replay::observe(&room_name_owned, g.state());
                *logged_.lock().unwrap() = msgs.clone();
                let game = g.into_state();
                msgs.push(GameMessage::State {
                    state: game.clone(),
                });
                Ok((
                    VersionedGame {
                        room_name: versioned_game.room_name,
                        game,
                        associated_websockets,
                        reset_votes,
                        monotonic_id: versioned_game.monotonic_id + 1,
                    },
                    msgs,
                ))
            },
        )
        .await;
    match res {
        Ok(_) => {
            chat_log::record(room_name, &logged.lock().unwrap());
            true
        }
        Err(EitherError::E(_)) => {
            let err = GameMessage::Error(format!("Failed to {action_description}"));
            let _ = backend_storage
                .publish_to_single_subscriber(room_name_, ws_id, err)
                .await;
            false
        }
        Err(EitherError::E2(msg)) => {
            let err = GameMessage::Error(format!("Failed to {action_description}: {msg}"));
            let _ = backend_storage
                .publish_to_single_subscriber(room_name_, ws_id, err)
                .await;
            false
        }
    }
}

enum EitherError<E> {
    E(E),
    E2(anyhow::Error),
}
impl<E> From<E> for EitherError<E> {
    fn from(e: E) -> Self {
        EitherError::E(e)
    }
}
