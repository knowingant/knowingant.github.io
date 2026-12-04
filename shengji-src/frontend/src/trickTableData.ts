import type { Message } from "./ChatMessage";
import type { GameState } from "./gen-types";
import { cardLookup } from "./util/cardHelpers";

export interface TablePlay {
  id: number;
  cards: string[];
  /// The units of a lead that was split ("AA + K"), else empty.
  units: string[][];
}

export interface TableTrick {
  /// In play order: the first is the leader.
  plays: TablePlay[];
  winner: number | null;
  /// Points in the trick, once it is won.
  points: number | null;
  /// Who joined the landlord's team in this trick (Finding Friends).
  joined: number[];
}

/// A column of the table.
export interface TablePlayer {
  id: number;
  name: string;
}

/// A cell of the table: trick index and player id.
export interface TableCell {
  trick: number;
  player: number;
}

const ROUND_START = "StartingGame";

/// The tricks of the latest round, read from the chat (`PlayedCards`,
/// `TookBackPlay` and `TrickWon` lines since the last `StartingGame`). A
/// trick ends once every player has played.
export const tricksFromChat = (
  messages: Message[],
  numPlayers: number,
): TableTrick[] | null => {
  let start = -1;
  messages.forEach((m, i) => {
    if (m.data?.variant.type === ROUND_START) {
      start = i;
    }
  });
  if (start < 0 || numPlayers === 0) {
    return null;
  }
  const tricks: TableTrick[] = [];
  // A join reported before its play opens the next trick waits for it.
  let pendingJoins: number[] = [];
  for (const m of messages.slice(start + 1)) {
    const variant = m.data?.variant;
    if (variant === undefined || m.data === undefined) {
      continue;
    }
    if (variant.type === "PlayedCards") {
      let last = tricks[tricks.length - 1];
      if (last === undefined || last.plays.length >= numPlayers) {
        if (last !== undefined && last.winner === null) {
          last.winner = m.data.actor;
        }
        last = { plays: [], winner: null, points: null, joined: pendingJoins };
        pendingJoins = [];
        tricks.push(last);
      }
      last.plays.push({
        id: m.data.actor,
        cards: variant.cards,
        units: variant.units ?? [],
      });
    } else if (variant.type === "JoinedTeam" && !variant.already_joined) {
      const last = tricks[tricks.length - 1];
      if (last === undefined || last.plays.length >= numPlayers) {
        pendingJoins.push(variant.player);
      } else {
        last.joined.push(variant.player);
      }
    } else if (variant.type === "TrickWon") {
      const last = tricks[tricks.length - 1];
      if (last !== undefined) {
        last.winner = variant.winner;
        last.points = variant.points;
      }
    } else if (variant.type === "TookBackPlay") {
      const last = tricks[tricks.length - 1];
      if (last !== undefined) {
        last.plays.pop();
        if (last.plays.length === 0) {
          tricks.pop();
        }
      }
    }
  }
  return tricks;
};

/// For a replay: the tricks so far at each step, and which cell each step
/// played. `steps` are Play-phase states, one per play (see `replay.rs`).
export const tricksFromSteps = (
  steps: GameState[],
): { tricks: TableTrick[]; cellOf: (TableCell | null)[] } => {
  const tricks: TableTrick[] = [];
  const cellOf: (TableCell | null)[] = [];
  let prevPlayed = 0;
  let team: number[] | null = null;
  for (const step of steps) {
    if (!("Play" in step)) {
      cellOf.push(null);
      continue;
    }
    if (team === null) {
      team = step.Play.landlords_team;
    }
    const trick = step.Play.trick;
    const played = trick.played_cards;
    if (played.length === 0 || played.length === prevPlayed) {
      prevPlayed = played.length;
      cellOf.push(null);
      continue;
    }
    if (played.length === 1) {
      tricks.push({ plays: [], winner: null, points: null, joined: [] });
    }
    const current = tricks[tricks.length - 1];
    const p = played[played.length - 1];
    const units =
      played.length === 1 && trick.trick_format !== undefined
        ? (trick.trick_format?.units ?? [])
        : [];
    current.plays.push({
      id: p.id,
      cards: p.cards,
      units:
        units.length > 1
          ? units.map((u) =>
              "Repeated" in u
                ? Array<string>(u.Repeated.count).fill(u.Repeated.card.card)
                : u.Tractor.members.flatMap((mm) =>
                    Array<string>(u.Tractor.count).fill(mm.card),
                  ),
            )
          : [],
    });
    current.winner = trick.current_winner ?? null;
    if (played.length === step.Play.propagated.players.length) {
      current.points = played
        .flatMap((x) => x.cards)
        .reduce((sum, c) => sum + (cardLookup[c]?.points ?? 0), 0);
    }
    const nowTeam = step.Play.landlords_team;
    if (team !== null) {
      current.joined.push(...nowTeam.filter((id) => !team!.includes(id)));
    }
    team = nowTeam;
    cellOf.push({ trick: tricks.length - 1, player: p.id });
    prevPlayed = played.length;
  }
  return { tricks, cellOf };
};

/// Everyone who played in the latest round, in the order they first played
/// (seat order, starting from the first leader).
export const roundPlayers = (messages: Message[]): TablePlayer[] => {
  let start = -1;
  messages.forEach((m, i) => {
    if (m.data?.variant.type === ROUND_START) {
      start = i;
    }
  });
  const seen: TablePlayer[] = [];
  if (start < 0) {
    return seen;
  }
  for (const m of messages.slice(start + 1)) {
    if (
      m.data !== undefined &&
      m.data.variant.type === "PlayedCards" &&
      !seen.some((p) => p.id === m.data!.actor)
    ) {
      seen.push({ id: m.data.actor, name: m.data.actor_name });
    }
  }
  return seen;
};
