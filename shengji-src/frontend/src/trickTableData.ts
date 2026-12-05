import type { Message } from "./ChatMessage";
import type { GameState } from "./gen-types";
import { cardLookup } from "./util/cardHelpers";

export interface TablePlay {
  id: number;
  cards: string[];
  /// The units of a lead that was split ("AA + K"), else empty.
  units: string[][];
  /// Fight the Landlord: a pass (no cards).
  pass?: boolean;
}

export interface TableTrick {
  /// In play order: the first is the leader.
  plays: TablePlay[];
  winner: number | null;
  /// Points in the trick, once it is won.
  points: number | null;
  /// Who joined the landlord's team in this trick (Finding Friends).
  joined: number[];
  /// Fight the Landlord, where a trick can go round the table more than
  /// once and so take several rows: the trick's number on its first row
  /// (null on the others), whether this row starts a trick, and whether
  /// the trick is over (its winner's cell is then marked).
  num?: number | null;
  startsTrick?: boolean;
  done?: boolean;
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

/// A Fight the Landlord play (`cards`) or pass (`cards` null).
export interface DdzAction {
  id: number;
  cards: string[] | null;
}

/// Fight the Landlord actions as table rows, read left to right and top to
/// bottom in the columns' (seat) order `order`: a trick starts a new row
/// (blank before its leader), and a row wraps when play comes back round
/// to the first column. A trick ends after two passes in a row (or when
/// the round does) and its winner is whoever played last. Also the cell of
/// each action.
export const ddzRows = (
  actions: DdzAction[],
  finished: boolean,
  order: number[],
): { rows: TableTrick[]; cells: TableCell[] } => {
  const col = (id: number): number => order.indexOf(id);
  const rows: TableTrick[] = [];
  const cells: TableCell[] = [];
  let trickNo = 0;
  let trickStart = 0;
  let passes = 0;
  let lastPlayer: number | null = null;
  let newTrick = true;
  const endTrick = (): void => {
    for (let ri = rows.length - 1; ri >= trickStart; ri--) {
      if (rows[ri].plays.some((p) => p.id === lastPlayer && p.pass !== true)) {
        rows[ri].winner = lastPlayer;
        rows[ri].done = true;
        break;
      }
    }
    newTrick = true;
    passes = 0;
  };
  for (const a of actions) {
    let row = rows[rows.length - 1];
    if (
      newTrick ||
      row === undefined ||
      row.plays.some((p) => col(p.id) >= col(a.id))
    ) {
      row = {
        plays: [],
        winner: null,
        points: null,
        joined: [],
        num: newTrick ? ++trickNo : null,
        startsTrick: newTrick,
        done: false,
      };
      if (newTrick) {
        trickStart = rows.length;
      }
      rows.push(row);
      newTrick = false;
    }
    row.plays.push({
      id: a.id,
      cards: a.cards ?? [],
      units: [],
      pass: a.cards === null,
    });
    cells.push({ trick: rows.length - 1, player: a.id });
    if (a.cards === null) {
      passes += 1;
      if (passes === 2) {
        endTrick();
      }
    } else {
      passes = 0;
      lastPlayer = a.id;
    }
  }
  if (finished && !newTrick && lastPlayer !== null) {
    endTrick();
  }
  return { rows, cells };
};

const DDZ_ROUND_STARTS = ["DdzMatchStarted", "DdzNextRound"];

/// The latest Fight the Landlord round in the chat as table rows, or null
/// before any round.
export const ddzRowsFromChat = (
  messages: Message[],
  order: number[],
): TableTrick[] | null => {
  let start = -1;
  messages.forEach((m, i) => {
    const type = m.data?.variant.type;
    if (type !== undefined && DDZ_ROUND_STARTS.includes(type)) {
      start = i;
    }
  });
  if (start < 0) {
    return null;
  }
  const actions: DdzAction[] = [];
  let finished = false;
  for (const m of messages.slice(start + 1)) {
    const variant = m.data?.variant;
    if (variant === undefined || m.data === undefined) {
      continue;
    }
    if (variant.type === "PlayedCards") {
      actions.push({ id: m.data.actor, cards: variant.cards });
    } else if (variant.type === "DdzPassed") {
      actions.push({ id: m.data.actor, cards: null });
    } else if (variant.type === "DdzRoundFinished") {
      finished = true;
    }
  }
  return ddzRows(actions, finished, order).rows;
};

/// Everyone who played in the latest Fight the Landlord round, in the
/// order they first acted.
export const ddzRoundPlayers = (messages: Message[]): TablePlayer[] => {
  let start = -1;
  messages.forEach((m, i) => {
    const type = m.data?.variant.type;
    if (type !== undefined && DDZ_ROUND_STARTS.includes(type)) {
      start = i;
    }
  });
  const seen: TablePlayer[] = [];
  for (const m of start < 0 ? [] : messages.slice(start + 1)) {
    const type = m.data?.variant.type;
    if (
      m.data !== undefined &&
      (type === "PlayedCards" || type === "DdzPassed") &&
      !seen.some((p) => p.id === m.data!.actor)
    ) {
      seen.push({ id: m.data.actor, name: m.data.actor_name });
    }
  }
  return seen;
};

/// For a Fight the Landlord replay: the rows, and the cell each step
/// played (steps are `Ddz` states, the first at the start of play, then
/// one per play or pass; see `replay.rs`).
export const ddzRowsFromSteps = (
  steps: GameState[],
): { tricks: TableTrick[]; cellOf: (TableCell | null)[] } => {
  const actions: DdzAction[] = [];
  const stepOf: number[] = [];
  let finished = false;
  steps.forEach((step, i) => {
    const prev = steps[i - 1];
    if (i === 0 || !("Ddz" in step) || prev === undefined || !("Ddz" in prev)) {
      return;
    }
    const seat = prev.Ddz.game.round.turn;
    if (seat === null || seat === undefined) {
      return;
    }
    const shown = step.Ddz.game.round.table[seat];
    actions.push({
      id: step.Ddz.game.seats[seat],
      cards:
        shown === null || shown === undefined || shown.length === 0
          ? null
          : shown,
    });
    stepOf.push(i);
    if (step.Ddz.game.round.stage === "Finished") {
      finished = true;
    }
  });
  const first = steps[0];
  const order =
    first !== undefined && "Ddz" in first ? first.Ddz.game.seats : [];
  const { rows, cells } = ddzRows(actions, finished, order);
  const cellOf: (TableCell | null)[] = steps.map(() => null);
  stepOf.forEach((s, k) => {
    cellOf[s] = cells[k];
  });
  return { tricks: rows, cellOf };
};
