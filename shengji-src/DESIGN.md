# Design: knowingant shengji fork

This is a fork of [rbtying/shengji](https://github.com/rbtying/shengji) (MIT).
The frontend is served as static files from GitHub Pages at
`https://knowingant.github.io/shengji/`; the backend (Rust, axum) is hosted
separately (see `DEPLOY.md`) and its URL is configured in `runtime.js`.

## Changes from upstream

1. **Defaults**: autodraw speed fast (10 ms); bid takeback disallowed; play
   takeback disallowed; kitty ("bottom") penalty `Power` (2^n where n is the
   size of the largest component of the last trick); the J variation (a
   single J winning the last trick sends the leader's team to rank 2) on;
   new rooms public (listed under Public Rooms). All still room settings.
2. **Accounts**: Google sign-in only; the account's username is the in-game
   name. Signing in is required to join any room. No passwords are stored.
3. **Matches**: a room plays "first to rank N" matches (N is a room
   setting, default 5, minimum 3). The first round of a match only starts
   once *every* player has clicked Start. The match ends the moment a player
   reaches rank N; everyone goes back to rank 2 for the next match.
4. **Ratings**: rooms are rated by default; a rated match moves an Elo-style
   rating once, at the end of the match, by an amount that depends on the
   ratings and the final margin only (`RATINGS.md`). Two ladders: `team`
   (Standard rooms) and `1v1`. Rounds are never rated on their own.
5. **Round end**: a round ends automatically as soon as the remaining cards
   cannot change the result and the bottom holds no points. The manual
   "end game early" button is gone (the client can't see the bottom, so it
   could never know whether ending early was safe).
6. **1v1 rooms**: exactly two users; each controls both seats of one team
   (seat names `alice` and `alice (2)`). Rated on the `1v1` ladder.
7. **Account pages**: per-user statistics (rounds, matches, ratings, match
   history) at `#user/<username>`.
8. **Footer**: says this is a vibecoded clone, credits Robert Ying, and asks
   people to donate to him (Venmo `@Robert-Ying` / the Stripe link).
9. **Removed**: Sentry, Twitter/OG metadata pointing at robertying.com,
   username/password accounts.
10. **Fight the Landlord**: a third room type on the same page and server, with its
    own ladder (`ddz`). See "Fight the Landlord" below.
11. **Trick table and replays**: Tractor rooms show the plays as a table
    (row per trick, column per player) instead of "X played ..." chat lines,
    and every finished round is saved as a replay. See "Replays" below.

## Backend layout (Rust workspace)

- `core/`, `mechanics/`, `storage/`, `wasm-rpc-impl/`: upstream, with the
  additions listed under "Core changes".
- `rating/` (`shengji-rating`): pure rating math, unit tested, no I/O.
- `ddz/` (`shengji-ddz`): Fight the Landlord rules (hand types, bidding, play,
  scoring, a match of N rounds), unit tested, no I/O.
- `backend/src/db.rs`: SQLite (rusqlite, bundled) schema + queries.
- `backend/src/auth.rs` (+ `auth/google.rs`, `auth/ratelimit.rs`): Google
  ID-token verification, username pick, session tokens, dev login.
- `backend/src/ratings.rs`: match results → ratings/statistics, leaderboard
  and account endpoints.
- `backend/src/shengji_handler.rs`: websocket session (auth on join, 1v1
  seat handling, match/round hooks).
- `backend/src/main.rs`: routes, config, static serving.

### Configuration (env vars)

| Var | Meaning | Default |
|---|---|---|
| `DATABASE_PATH` | SQLite file | `./shengji.db` |
| `SESSION_TTL_DAYS` | sign-in token lifetime | `180` |
| `GOOGLE_CLIENT_ID` | OAuth web client ID; sign-in is impossible without it (or `DEV_LOGIN`) | unset |
| `DEV_LOGIN` | `1` enables `POST /api/auth/dev_login` (any username, no password). **Local development only; never set in production.** | unset |
| `CORS_ALLOWED_ORIGINS` | comma list, e.g. `https://knowingant.github.io` | localhost dev origins |
| `TRUST_PROXY_HEADERS` | `1` to read `Fly-Client-IP` for rate limiting | unset |
| `STATIC_DIR` | directory of built frontend to serve at `/` (optional) | unset (`dynamic` feature: `../frontend/dist`) |
| `DUMP_PATH`, `MESSAGE_PATH` | as upstream | `/tmp/...` |
| `PORT` | listen port | `3030` |

## HTTP API

All JSON. Errors are `{"error": "<message>"}` with a 4xx status (including
JSON body rejections). Authenticated endpoints take
`Authorization: Bearer <token>`. Tokens: 32 random bytes, base64url; only
the SHA-256 hash is stored; absolute expiry `created_at + SESSION_TTL_DAYS`;
a missing/unknown/expired token gives 401 `{"error": "not signed in"}` and
the frontend clears its stored token on that response.

- `GET /api/auth/config` → `{"google_client_id": string|null, "dev_login": bool}`
- `POST /api/auth/google` `{credential, device_id?}` where `credential` is a
  Google ID token from Google Identity Services →
  - existing account: `{token, user}`
  - new: `{"needs_username": true, "pending": "<opaque>", "suggested_username": "..."}`
- `POST /api/auth/google/complete` `{pending, username, device_id?}` → `{token, user}`
  - username: 3–20 chars, `[A-Za-z0-9_]`, unique case-insensitively, not
    reserved (`game`, `ratings`, `system`, `server`, `admin`, `moderator`,
    `observer`, `shengji`, anything starting with `_`)
- `POST /api/auth/dev_login` `{username, device_id?}` → `{token, user}`;
  404 unless `DEV_LOGIN=1`. Creates the account if needed.
- `POST /api/auth/logout` (auth) → `204` (this token only; live websockets
  finish naturally)
- `POST /api/auth/logout_all` (auth) → `204`
- `GET /api/auth/me` (auth) → `user`
- `GET /api/leaderboard?mode=team|1v1|ddz&limit=50` →
  `{"entries": [{username, rating, matches, wins, losses, draws}]}` (users
  with ≥ 1 rated match on that ladder, by rating desc)
- `GET /api/leaderboard/per_round?game=tractor|ddz&limit=50` →
  `{"min_rounds": 5, "entries": [{username, rounds, total, average}]}`: best
  average per round over every finished round (rated or not). `tractor`
  averages `round_players.levels_gained` (levels climbed per round) over all
  non-Fight-the-Landlord rooms; `ddz` averages the round's points, which are
  stored in the same column and may be negative. Players with fewer than
  `min_rounds` rounds are left out.
- `GET /api/matches?user=&mode=team|1v1|ddz&rated=yes|no&result=won|lost|drawn&page=1&limit=25`
  → `{"matches": [match], "total", "page", "per_page"}`: finished matches,
  newest first, each as in an account page's `recent_matches` (the `user`'s
  own `levels`, `result` and rating movement are added when `user` is set).
  `rated=yes` means ratings were applied; `result` needs `user`; `total`
  counts every match that passes the filters (for "page 1 of N"). The frontend shows it at
  `#matches` and `#matches/<username>`.
- `GET /api/users/:username` → `profile` (see "Account pages")

`user` = `{id, username, ratings: {team: RatingView, "1v1": RatingView, ddz: RatingView}}`,
`RatingView` = `{rating: int, matches, wins, losses, draws}`.

Google ID-token verification: RS256 signature against Google's JWKS
(`https://www.googleapis.com/oauth2/v3/certs`, key chosen by `kid`; cached
~6 h; refetched on an unknown `kid` at most once per minute; never at
startup), required claims `exp`, `iss`, `aud`, `sub`; `iss` ∈
{`accounts.google.com`, `https://accounts.google.com`}; `aud` ==
`GOOGLE_CLIENT_ID`; 60 s leeway. Identity is `sub`; `email` is stored only
if `email_verified`. The `pending` token is 32 random bytes (hash stored,
10-minute TTL, single use).

Rate limits (in-memory, keyed by client IP — the `Fly-Client-IP` header only
when `TRUST_PROXY_HEADERS=1`, else the socket peer): `google` 30 / 10 min /
IP; `google/complete` and `dev_login` 20 / hour / IP. The auth router has a
16 KiB body limit.

Upstream endpoints kept: `POST /api/rpc`, `/default_settings.json`,
`/cards.json`, `/public_games.json`, `/stats`, `/runtime.js`.
**Removed**: `/full_state.json` (it dumped every room's unredacted hands).

### Alt detection (best effort)

The client keeps a random `device_id` in localStorage and sends it on
sign-in and on every room join; `user_devices(user_id, device_id, ...)`
records it. A match in which two *different* users share a device seen in
the last 30 days is **not rated**, and a `System` message says so. Nothing
is auto-banned; IP overlap is deliberately not used.

## WebSocket protocol (`GET /api`, upgrade)

First message from client (`JoinRoom`), within 10 s of connecting:

```json
{"room_name": "<16 chars [A-Za-z0-9_-]>", "token": "<bearer token>",
 "disable_compression": false, "room_type": "Standard" | "OneVsOne",
 "device_id": "..."}
```

`room_type` is only applied when the room does not exist yet (the web
client no longer sends it: rooms start Standard and are switched from the
lobby with `SetPlayerMode`). Bad/missing
token → `Error("not signed in")` and the socket is closed. Errors sent
before the join succeeds are never compressed. The upgrade request's
`Origin`, when present, must be one of `CORS_ALLOWED_ORIGINS` (or
same-origin). Frames are capped at 64 KiB; chat messages at 2000 bytes.

After registration the server sends, to this socket only:

```json
{"Joined": {"username": "alice", "names": ["alice"], "player_ids": [3],
            "player_mode": "Standard"}}
```

(1v1 room, user owns a team: `names: ["alice", "alice (2)"]`, two ids.)

Client → server (`UserMessage`) as upstream plus
`{"ActionAs": [<player_id>, <Action>]}` (act as one of the seats this
connection controls; plain `{"Action": ...}` acts as the first seat),
`{"Shadow": <player_id> | null}` (spectators only: receive the state as that
player sees it, i.e. with their hand, while the room's shadowing policy
allows it; the server re-checks on every state it forwards; in a Dou Di Zhu
room watching anyone shows every player's hand) and
`{"SetPlayerMode": "Standard" | "OneVsOne" | "DouDiZhu"}` (lobby, between
matches: switch the room type; the server adds or removes everyone's `u (2)`
seats, orders `[A, B, A (2), B (2)]` in 1v1, keeps the first three players
seated in Fight the Landlord, and sends new `Joined` notices and `RoomRatings`).

Server → client (`GameMessage`) additions:

- `Joined {...}` (above)
- `RoomRatings {mode, ratings: {<seat name>: RatingView}}` after every join
  and after every rating update.
- `MatchRated {match_id, mode, changes: [{username, before, after, delta,
  levels, score}]}` after a rated match.
- `System {message}` — a server notice, rendered like a game broadcast.
  User chat can never produce this variant.

Name-targeted messages (`Beep`, `Kicked`, `ReadyCheck`) match against all
names of a connection. The first `State` may reach the client before
`Joined`; the frontend treats `seats == null` as one seat named `state.name`.

## Core changes (`core/`, `mechanics/`)

- Split throws: `TrickFormat::from_cards` accepts any `PlayCardsWithHint`
  grouping whose units are individually valid (repeats, or tractors meeting
  the room's tractor requirements) and exactly cover the led cards, not only
  the natural decompositions (a pair as two singles, a tractor as its pairs,
  ...). The throw-validity check still runs per unit. `find_viable_plays`
  with `all_groupings` enumerates every such partition (`natural` marks the
  default ones); the play screen lists them under "Other ways to throw these
  cards". `PlayedCards` carries the lead's units so the chat shows a throw as
  `AA + K`.
- Kitty pickup delay (backend, `shengji_handler`): `PickUpKitty` in the Draw
  phase is refused until 5 seconds after the last card drawn or the last bid
  that could still be beaten (a bid of big jokers × number of decks does not
  restart the clock). In-memory per room; the client mirrors it as a
  countdown on the button.

- Defaults: `BidTakebackPolicy::NoBidTakeback`,
  `PlayTakebackPolicy::NoPlayTakeback`, `KittyPenalty::Power`.
- `PropagatedState`: `rated: bool` (default true), `player_mode:
  PlayerMode {Standard, OneVsOne}` (fixed at room creation by the backend),
  `first_to_rank: Rank` (default 5; `SetFirstToRank` rejects anything below
  3), `round_key` (random per round), `match_key` (random per match, set when
  its first round starts), `start_votes`.
- Actions: `SetRated(bool)`, `SetFirstToRank(Rank)`. `StartGame` in the
  Initialize phase of a room with no match in progress records a vote
  (`MessageVariant::StartVote {player, votes, needed}`) and only starts the
  round when every player has voted; any other lobby action clears the
  votes. Between rounds of a match a single `StartGame` starts the next
  round (as upstream).
- A match is in progress once `num_games_finished > 0`. While it is: the
  settings that define it are locked (`rated`, `first_to_rank`,
  `game_mode`, ranks, landlord, roster changes:
  `MakeObserver` / `MakePlayer` / `ReorderPlayers`), observers are not
  promoted between rounds, and kicking a player abandons the match
  (`MatchAbandoned`: ranks reset, nothing rated).
- `finish_game` (round end): after rank advancement, if any player's rank
  ≥ `first_to_rank`, emit `MatchFinished {match_key, first_to_rank,
  standings: [{player, name, rank, levels, winner}]}` and reset the match
  (ranks 2, landlord none, `num_games_finished` 0, waiting observers join).
  Otherwise the next landlord is chosen as upstream.
- Resetting the first round of a match (`ResetGame`) also clears the match
  key and votes; resetting a later round just replays that round.
- `finish_trick`: after a trick, if the kitty holds no point cards and the
  remaining cards cannot reach the next scoring threshold (true points, not
  the possibly hidden ones), the round ends (`game_ended_early`,
  `GameEndedAutomatically`). `EndGameEarly` is refused while the kitty holds
  points.
- `MessageVariant::EndOfGameSummary` carries `landlord_delta` /
  `non_landlord_delta`; new variants `FirstToRankSet`, `StartVote`,
  `MatchStarted`, `MatchFinished`, `MatchAbandoned`,
  `GameEndedAutomatically`, `RatedSet`.
- Redaction for several seats: `GameState::for_players(&[PlayerID])`,
  `Hands::destructively_redact_except_for_players`. `reset_requester()`,
  `BroadcastMessage::variant()/actor()`, `Rank::index()/from_index()`.
- `reorder_players` rejects duplicate ids; landlord labels are capped at 16
  chars; observers can be kicked from the lobby;
  `make_all_observers_into_players` is a no-op in 1v1 rooms and during a
  match.

## Fight the Landlord

A room whose `player_mode` is `DouDiZhu` plays 斗地主 instead of Tractor. It
is the same room in every other respect: same join, chat, kick, observers,
hand-watching, state dump, `rated` setting and start votes.

- **Rules** (`ddz/`): 54 cards, 17 each, 3 bottom cards. Bidding is 叫分
  (one bid of 1 to 3 each, 3 ends it) or 抢地主 (the first to call may be
  outbid once by each player who has not passed, the caller answers last,
  every grab doubles the stake). Nobody bidding redeals; the third dead deal
  in a row makes the first bidder landlord at 1. With doubling on, each
  farmer may double (hidden until both have chosen) and the landlord may
  then redouble those who did; the bottom is shown and taken after that. A
  farmer's multiplier is 2^(bombs and rockets + spring or anti-spring + own
  double + redouble), up to the optional cap; each farmer pays or receives
  stake × multiplier and the landlord takes the opposite sum. Hand types
  and what beats what are in `ddz/src/hand.rs`.
- **Match**: a fixed number of rounds (3, 6, 9 or 12; default 6). The first
  bidder is random in round 1 and rotates. Totals are zero-sum.
- **State**: `GameState::Ddz(DdzPhase)` holds the `PropagatedState` and the
  `shengji_ddz::Match`. Redaction: other hands until the round is over, the
  bottom until play starts, the other farmer's doubling choice until both
  have chosen. A spectator who watches (`Shadow`) gets all three hands, and
  `WatchHand` lists them below the table, where Tractor's watched hand goes.
  Hands and plays are ordered lowest card first. Settings are `PropagatedState.ddz` (`Action::SetDdzSettings`,
  lobby only). `StartGame` needs exactly three players and all their votes.
- **Actions**: `{"Ddz": {"Bid": n}}`, `{"Ddz": {"Double": bool}}`,
  `{"Ddz": {"Play": [cards]}}`, `{"Ddz": "Pass"}`, `{"Ddz": "NextRound"}`
  (after a round: deal the next, or end the match after the last and return
  to the lobby).
- **Broadcasts**: `DdzMatchStarted`, `DdzBid`, `DdzRedeal`, `DdzLandlord`,
  `DdzDoubles`, `DdzRedouble`, `DdzBottom`, `PlayedCards`, `DdzPassed`,
  `DdzRoundFinished` (keys, landlord, stake, per-player deltas and totals),
  `DdzNextRound`, `DdzMatchFinished` (standings, best first),
  `DdzMatchAbandoned`.
- **Backend**: a full lobby seats newcomers as observers; `MakePlayer` is
  refused at three players. `DdzRoundFinished` is recorded in `rounds` /
  `round_players` (mode `ddz`, `levels_gained` = points) and
  `DdzMatchFinished` in `matches` / `match_players` (`first_to_rank` =
  rounds, `levels` = points, `final_rank` = place), then rated by
  `ratings::apply_ddz_match` (RATINGS.md). `ResetGame` abandons the match;
  in a rated room every other player has to confirm.
- **RPC**: `DdzPlays {hand, selected, last}` → `{play, suggestions}` (is the
  selection playable; plays available from the hand). The web client uses
  the first, the bot the second.
- **Statistics**: `user_stats` is computed per game; `GET /api/users/:name`
  returns Tractor's as `stats` (unchanged) and Fight the Landlord's as `ddz_stats`.
- **Frontend**: `src/ddz/` (`DdzLobby`, `DdzTable`, `DdzHand`); `Game.tsx`
  picks them by room type. The leaderboard, account bar, account page, rated
  banner, match summary and chat take the third ladder.
  "Auto-pass" (left of the bell, shown while another seat is to play) is
  client-side and one-shot: it sends `Pass` on your next turn, then turns
  itself off. It never looks at the hand, so its timing gives nothing away.

## Time controls

`PropagatedState.time_control` (`TimeControl {enabled, seconds_per_round,
delay_seconds}`, `Action::SetTimeControl`, locked during a match) is off by
default. Each player has one clock (one per user in 1v1): Tractor 2 minutes
per round (4 in 1v1), reset every round; Fight the Landlord 1 minute times the
match's rounds, for the whole match. The first `delay_seconds` of each play
are free (default 0). A player out of time gets 5 seconds per play, the play
during which the clock runs out included (`run_out_bank`).

The running clock is `PropagatedState.clock` (`core/src/clock.rs`): the banks,
the current `Step` (a key that changes whenever the room moves on, who is
expected to act, start and deadline in Unix ms) and the pause state. The core
never reads the time; `utils::execute_operation` calls
`GameState::sync_clock(now)` after every operation, which starts a new step
when the key changed and charges the last play to its owner.
`shengji_handler::run_clocks_forever` checks every room each 250 ms and, past
a deadline, runs `InteractiveGame::time_out`, which repeats the phase's
`timeout_step` until the step changes:

- Draw: clients in a timed room always autodraw (at most 500 ms a card,
  except while paused); a card not drawn within 600 ms is drawn by the
  server, so the deal goes on for disconnected players. 20 s after the last card or
  bid the bottom is picked up for the leader; if nobody bid, cards are
  revealed from the bottom first, and with no leader one is picked at random
  (`LandlordChosenAtRandom`).
- Exchange: 40 s (friends included in Finding Friends). A bottom of the wrong size goes
  back to what was picked up (`ExchangePhase::kitty_at_start`), friends are
  picked at random among the allowed cards, then the bottom is put down (or
  play starts). With 炒地皮 others then get 20 s to outbid; the winner picks
  up the bottom, otherwise play starts.
- Play: the lowest legal play, or when leading the lowest card of a random
  non-trump suit (`shengji_mechanics::autoplay`, also behind the ✨ button via
  the `SuggestPlay` engine call). A finished trick is cleared after 3 s.
- Fight the Landlord: 20 s to bid (pass), 10 s to double and to redouble (no);
  in play, pass, or when leading play the lowest card.

The first timeout of a clock posts `RanOutOfTime`. `Action::VotePause`
(handled in `shengji_handler`) pauses or resumes once two different users
ask; resuming shifts the deadline by the pause.

## Rated matches (backend semantics)

When a `StartNewGame` (round end) produces `MatchFinished`, the handler
captures, *inside* the storage operation, the pre-round `rated`,
`player_mode`, `match_key`, the standings and the round's own outcome, hands
them out through a mutex/oneshot (the `register_user` pattern), and after
the operation:

1. records the round and the match for statistics regardless of `rated`
   (`rounds`, `round_players`, `matches`, `match_players`);
2. if `rated` and the match is rateable — Standard: ≥ 4 players; 1v1:
   exactly 2 users; every seat name maps to an account; no two users share
   a device (30 days); `match_key` not already rated — calls
   `ratings::apply_match` (one SQLite transaction; idempotent on
   `match_key`), then publishes `MatchRated` and a fresh `RoomRatings`;
   otherwise publishes a `System` notice saying why the match was not rated.

Every other round end also records the round (`rounds` / `round_players`,
with the match key) for statistics; nothing is published for it.

Sides for the rating call: Tractor → the two seat-parity teams;
Finding Friends → each player their own side; 1v1 → each user (both seats)
one side. Levels = `Rank::index(final rank)`; the crate caps at N − 2.

Seat → user mapping is purely by name (`alice (2)` → `alice`): the server
assigns names from the authenticated account.

Reset guards (rating-dodge prevention), enforced in the handler before
`interact`: `ResetGame` / `CancelResetGame` / `SetRated` /
`SetFirstToRank` / `StartGame` require the caller to be a player. In a rated
room during the Play phase, the confirming `ResetGame` must come from a
player on a different team than the requester (Tractor:
`PlayPhase::landlords_team()`; 1v1: a different user); in Finding Friends
while any friend is still unrevealed, and in a rated Fight the Landlord
match, one other player's confirmation is enough (`reset_votes` on
`VersionedGame`; cleared on cancel or phase change). Two players agreeing is
always sufficient, so a player who has had to leave cannot hold the room up.

Ending a match from the lobby: `Action::EndMatch` (players only, only while a
match is in progress) resets the match (everyone back at rank 2, unrated, a
`MatchAbandoned` broadcast) and needs two different users to send it
(`end_match_vote`, votes in `reset_votes`). Fight the Landlord matches end
through the existing reset, which already needs a second player. Once the
match is over the room type can be changed again.

Disconnects: losing a user's last connection posts "X disconnected". A sweep
(every 10 s, over every room, so it also covers users loaded from a state dump
after a restart and users whose seat changed after they left) removes anyone
still offline 30 seconds later ("X was
removed after disconnecting"): a spectator in any phase, a player only in the
lobby with no match in progress (mid-match and mid-round player seats stay).

Chat history: `chat_log` table (`room`, `at`, `payload` = a serialized
`GameMessage`), the newest 1000 lines per room for 7 days. `Message`,
`Broadcast`, `System` and `MatchRated` messages are recorded when they are
published (`chat_log::record`, in `execute_operation` and `publish_chat`),
and a joining connection gets `GameMessage::ChatHistory { messages }`
(oldest first) right after `Joined`, which replaces the client's chat. Only
the previous round and the current one are sent (`chat_log::recent_rounds`;
a round starts at `StartingGame`, `DdzMatchStarted` or `DdzNextRound`). Between
rounds the chat shows "Export round", which downloads the round's lines as text.
A `ScoreSituation` line (ranks in Tractor, match points in Fight the Landlord)
is posted when a game starts. `UserMessage::ShadowAll` lets a spectator watch
every player's hand in any room type. In a 1v1 room, watching a player
watches both of their seats.

**Autocounter** (`PropagatedState.autocounter`, `Action::SetAutocounter`,
replacing `hide_played_cards`, which old rooms still read as `Off`): `Off`
hides played cards in the chat, `Low` shows them, `High` adds `unseen` to
the Play / Ddz phase, a list of `UnseenGroup {group, count, cards}` (Tractor:
by effective suit, trump first, the trump suit's own column left out; Fight
the Landlord: by rank, jokers together). There was a counts-only `Medium`;
saved rooms with it read as `High`. It is
computed per connection while redacting (`GameState::for_players_counting`):
the cards in the other hands, plus the Tractor kitty for everyone but whoever
last exchanged it, plus the Fight the Landlord bottom while bidding and doubling (it joins the landlord's hand when play starts). A
spectator who watches gets `High` whatever the room's setting, counted for
the player picked (`shengji_handler::view_for`). The client shows it under
the hand (`Autocounter.tsx`).

## 1v1 rooms (backend)

- Creation: `room_type: "OneVsOne"` on a fresh room sets
  `player_mode = OneVsOne` and forces `game_mode = Tractor`.
- Registration ("both seats or none"): `u` and `u (2)` both exist → rejoin
  both; Initialize with fewer than 2 seat owners → add both seats; else
  observer.
- Rejected in 1v1 rooms: `MakeObserver`, `MakePlayer`, `ReorderPlayers`,
  `SetGameMode(FindingFriends)`. `Kick(id)` kicks both seats of that user.
- `StartGame`: self-heal (demote non-owners, add a missing `u (2)`), require
  exactly 4 seats from exactly 2 users, reorder to `[A, B, A (2), B (2)]`
  (landlord preserved), then the action is applied for **both** seats of
  the caller (so one click is one user's vote). `SetRank` / `SetMetaRank`
  likewise apply to both seats.
- Redaction: `for_players(connection's seat ids)`.

## Account pages and statistics

`GET /api/users/:username` →

```
{ id, username, created_at,
  ratings: {team: RatingView, "1v1": RatingView},
  stats: { rounds, rounds_won, defender_rounds, defender_wins,
           landlord_rounds, landlord_wins, levels_gained,
           matches, matches_won, matches_lost, matches_drawn,
           rated_matches },
  recent_matches: [ {match_id, mode, rated, first_to_rank, finished_at,
                     players: [{username, levels, winner}],
                     levels, result: "won"|"lost"|"drawn",
                     rating_before?, rating_after?, delta?} ]   // last 20
}
```

Statistics count every finished round and match the user played, rated or
not, except games with a bot; ratings count rated matches only. The frontend route `#user/<name>`
renders this; `AccountBar`, leaderboard rows and player names link to it.

### Bots

`shengji mark-bot claude claude_1 claude_2` sets `users.bot` on those accounts
(`mark-bot - claude_1` clears it). Matches with a bot in them are never rated,
and neither they nor their rounds count in anybody else's statistics or on the
per-round leaderboard; that is decided when the statistics are read, so it
covers past games. Match lists and replays still show them. A bot's accounts
share one page, under the bot's name or any of theirs (`username` is the bot's
name and `accounts` lists them): partners in Tractor count as one player. The
bot's name cannot be taken as a username.

## Frontend

- `src/api.ts`: `apiHost()` from `window._API_HOST` (`runtime.js`; empty =
  same origin), `apiUrl`, `wsUrl`, `apiFetch` (bearer, JSON errors, clears
  the token on a "not signed in" 401), typed wrappers.
- The websocket is opened lazily on the first `send` (the join), not on
  page load.
- Landing page: signed out → `Auth.tsx` (Google button; a "dev sign-in"
  username form when `dev_login` is on; the no-alts rule and the
  vibecoded/idiot notice). Signed in → `AccountBar` (username, ratings,
  profile link, sign out), `JoinRoom` (room code), leaderboard.
- Hash routing: `#<16-char room>` joins a room; `#user/<name>` shows an
  account page (`AccountPage.tsx`); `#leaderboard` shows the leaderboards
  (`Leaderboard.tsx`: the three rating ladders plus average rank gain / loss per round
  in Tractor and points per round in Fight the Landlord), linked from the
  lobby instead of sitting on it.
- In room (`Game.tsx`): `RatedBanner` ("Rated match · first to 5 · round
  2" / "Unrated"), `Initialize.tsx` with the Rated and First-to-rank
  selects (disabled while a match is in progress) and a Start button that
  shows the vote count ("Start (2/4 ready)"); no "End game early" button;
  a match summary (modal + chat) on `MatchFinished` / `MatchRated`; 1v1
  dual-seat rendering via `SeatProvider` (`{Action: X}` →
  `{ActionAs: [pid, X]}`), second seat `compact`.
- `Players.tsx` shows ratings next to names; `ChatMessage.tsx` renders
  `MatchRated`, `System`, `StartVote`, `MatchFinished` nicely.
- `Credits.tsx`: the vibecoded/clone/donate footer; change log entry.

### Phone layout

A touch screen up to 600px wide, held upright, gets its own layout for the
lobby and every room type (`phoneContext.ts` decides; `Root.tsx` applies it).
Phones held sideways use the desktop layout.

- `usePhone()` tells a component which layout it is in. `Card` and `Cards`
  switch by themselves (`PhoneCard`, `PhoneHand`).
- Each phase renders one `PhoneFrame`: status and tabs, the open tab, buttons,
  hand. The open tab and the unread count live in `PhoneTabProvider` (`Game`).
- `PhoneHand` shows a row per suit, split past 12 cards; the cards overlap.
- 1v1: `PhoneSeats` shows one seat at a time and moves to the seat whose turn
  it is. Both seats stay mounted; the other hand is listed above the buttons.

## Replays

`backend/src/replay.rs`. `execute_operation` hands every state to
`replay::observe`. Fight the Landlord: a step at the start of play and one
per play or pass (each `Ddz` state already holds the round's bids,
doubles and bottom), saved when `DdzRoundFinished` is recorded. Tractor /
1v1 / Finding Friends: `observe` which keeps, per room and in
memory, the bids of the latest Draw / Exchange state and one full (unredacted) `GameState` per play: the start of
play, one step per play (keyed by the cards still in hands, so a play taken
back drops the steps after it) and the state after the last trick is
collected. When `StartNewGame` finishes the round (`perform`, next to
`record_round`), `replay::take` hands the steps over if they cover the whole
round (a restart mid-round loses it), `replay::save` stores them as gzipped
JSON (`{id, played_at, steps, bids}`, ~7 KB for a 2-deck round) in `replays`
(`id` 16 random alphanumerics like a room name (older ones have 12),
picked unused under the same lock as the insert, `round_key`, `match_key`, `room`,
`played_at`, `data`),
and the room gets `GameMessage::ReplaySaved {id}` (kept in the chat log).
`GET /api/replays/:id` serves the stored bytes with `Content-Encoding:
gzip`; anyone with the id can read it. `GET /api/matches` and the account page's recent matches carry
`replays` (the ids of the match's rounds, in order), linked as "replays 1 2
3" in the match header. Replays saved before `match_key` existed get it
from `rounds` at startup.

Frontend: the chat line "Replay" links to `#replay/<id>` (new tab);
`Replay.tsx` shows the step's board (`Play`, `board` and `footer` parts,
with a no-op `send`), the hands picked with a Watch picker like the
spectators' (nobody, everyone, one player; both seats of a 1v1 user), and
the trick table, whose cells jump to
their play. On a trick's last play the point bar already credits the
trick to its winner (the server only counts it when the trick is
collected). The table always shows the whole round, the step's play
highlighted. Left / right step, up / Home and down / End go to the start and
the end. "Bids:" lists who bid what above the table. "Export round
(legacy)" copies the round as the old chat lines ("GAME: alice bid ...",
"... played ...", "... wins the trick ...", rebuilt from the bids and the
table, not stored) and downloads them as `round-chat.txt`.

Fight the Landlord in the table (`ddzRows`): plays read left to right and
top to bottom in seat order: a trick starts a new row (blank before its
leader) and wraps when play comes back to the first column, so a long
trick takes several rows (its number on the first, a line above it); a pass shows as "pass"; a trick ends after two passes in a row
(or with the round) and its last play is marked as the winner; no points
column; the landlord is shaded. The live board, while browsing, shows each
seat's latest action in that trick. The replay page shows the
Fight the Landlord board, "Bids:" (each seat's bid in bidding order), and
its legacy export adds the landlord, doubles and bottom.

Trick table (`TrickTable.tsx`, `trickTableData.ts`, `LiveTrickTable.tsx`):
built from the chat's `PlayedCards` / `TookBackPlay` / `TrickWon` lines
since the last `StartingGame` (a trick ends once everyone has played;
`TrickWon` gives its winner and points, shown in the last column, 分, blank
for 0; replays add up the point cards). Columns are the room's
players during a round and whoever played after it. Equal-width columns,
names cut with an ellipsis (full name on hover), a throw wraps inside its
cell. The landlord's team is shaded the grey of the player list
(`.landlord`; `tt-team`), a Finding Friends friend from the trick they
joined in (`JoinedTeam` lines live, `landlords_team` per step in
replays; between rounds the team of the last Play state seen). Shown when
the room's autocounter is not `Off`; then the chat hides
`PlayedCards`, `TookBackPlay` and `TrickWon` lines ("Export round" still has them). It
sits under the chat (320 px high, scrolling), or under the game on touch
screens (480 px) (`pointer:
coarse`, where the page is the zoomed-out desktop layout).
In a live room, players and spectators step back through it with ← / →
(or click a cell; `TrickBrowseProvider`): the board shows that trick as it
stood, dashed outline, while hands stay live; → past the newest play, a
click on it, a new round or a takeback goes back to the game. Only during
play: between rounds the table stays but does not browse (it scrolls freely:
it only jumps to the bottom when a play comes in).

Spectators who watch a hand can untick "Autocounter" next to the picker to
hide the counter that watching turns on (client only, `WatchContext`).
The trick table is hidden at `Off`.
The autocounter setting is in the main lobby settings.
