import * as React from "react";
import { AppStateContext } from "./AppStateProvider";
import { propagatedOf } from "./RatedBanner";
import TrickTable from "./TrickTable";
import { TrickBrowseContext } from "./trickBrowse";
import { usePhone } from "./phoneContext";
import type { GameState, Trick } from "./gen-types";
import {
  ddzRoundPlayers,
  ddzRowsFromChat,
  roundPlayers,
  tricksFromChat,
  TableCell,
  TablePlayer,
  TableTrick,
} from "./trickTableData";

import type { JSX } from "react";

/// The current (or just finished) round of a room as a trick table, and
/// whether the room shows one at all.
export const useLiveTable = (): {
  showTable: boolean;
  table: { players: TablePlayer[]; tricks: TableTrick[] } | null;
  /// A Fight the Landlord room (passes, no points column).
  ddz: boolean;
  /// The landlord's team (kept from the last Play state between rounds).
  team: number[];
} => {
  const { state } = React.useContext(AppStateContext);
  const gameState = state.gameState;
  const messages = state.messages;
  // Rooms show the plays as a table instead of chat lines, unless the
  // autocounter hides played cards.
  const propagated = propagatedOf(gameState);
  const inRound =
    gameState !== null &&
    ("Draw" in gameState || "Exchange" in gameState || "Play" in gameState);
  const ddz =
    gameState !== null &&
    ("Ddz" in gameState || propagated?.player_mode === "DouDiZhu");
  const showTable =
    propagated !== null &&
    gameState !== null &&
    propagated.autocounter !== "Off" &&
    propagated.hide_played_cards !== true;
  const table = React.useMemo(() => {
    if (!showTable) {
      return null;
    }
    if (ddz) {
      // In a match its seats; after it, whoever played the last round.
      const players: TablePlayer[] =
        gameState !== null && "Ddz" in gameState
          ? gameState.Ddz.game.seats.map((id) => ({
              id,
              name:
                gameState.Ddz.propagated.players.find((p) => p.id === id)
                  ?.name ?? "",
            }))
          : ddzRoundPlayers(messages);
      const rows = ddzRowsFromChat(
        messages,
        players.map((p) => p.id),
      );
      return rows === null ? null : { players, tricks: rows };
    }
    // During a round its players are the room's; afterwards (the lobby may
    // have changed) whoever played in it, in the order they first played.
    const players: TablePlayer[] = inRound
      ? (propagated?.players ?? [])
      : roundPlayers(messages);
    const t = tricksFromChat(messages, players.length);
    return t === null ? null : { players, tricks: t };
  }, [messages, showTable, inRound, propagated, gameState, ddz]);
  const lastTeam = React.useRef<number[]>([]);
  if (gameState !== null && "Play" in gameState) {
    lastTeam.current = gameState.Play.landlords_team;
  } else if (inRound) {
    lastTeam.current = [];
  } else if (gameState !== null && "Ddz" in gameState) {
    const seat = gameState.Ddz.game.round.landlord;
    lastTeam.current =
      seat === null || seat === undefined
        ? []
        : [gameState.Ddz.game.seats[seat]];
  }
  return { showTable, table, ddz, team: lastTeam.current };
};

/// Whether a round is being played (the arrow keys browse only then).
const isPlaying = (gameState: GameState | null): boolean =>
  gameState !== null &&
  ("Play" in gameState ||
    ("Ddz" in gameState && gameState.Ddz.game.round.stage === "Playing"));

/// Where the live table is browsed to: an index into its plays in order,
/// or null to follow the game.
const CursorContext = React.createContext<{
  cursor: number | null;
  setCursor: (c: number | null) => void;
}>({ cursor: null, setCursor: () => {} });

const flatten = (tricks: TableTrick[]): TableCell[] =>
  tricks.flatMap((t, ti) => t.plays.map((p) => ({ trick: ti, player: p.id })));

/// Left / right step through the plays of the live round, as in a replay;
/// right past the newest play goes back to the game (so do a new round
/// and a takeback). The board shows the trick as it stood; hands stay live.
/// Only while the round is being played: not between rounds.
export const TrickBrowseProvider = (props: {
  children: React.ReactNode;
}): JSX.Element => {
  const { state } = React.useContext(AppStateContext);
  const { table, ddz } = useLiveTable();
  const [cursor, setCursor] = React.useState<number | null>(null);
  const cells = React.useMemo(
    () => (table === null ? [] : flatten(table.tricks)),
    [table],
  );
  const n = cells.length;
  const gameState = state.gameState;
  const playing = isPlaying(gameState);
  React.useEffect(() => {
    if (!playing) {
      setCursor(null);
    }
  }, [playing]);
  // A new round, or a play taken back: back to the game.
  const prevN = React.useRef(n);
  React.useEffect(() => {
    if (n < prevN.current) {
      setCursor(null);
    }
    prevN.current = n;
  }, [n]);

  const lastTrick = table?.tricks[table.tricks.length - 1];
  // The live board shows the newest play unless its trick is complete
  // (Fight the Landlord: always, until the next play).
  const liveShowsLast =
    table !== null &&
    lastTrick !== undefined &&
    (ddz || lastTrick.plays.length < table.players.length);

  React.useEffect(() => {
    const onKey = (evt: KeyboardEvent): void => {
      const target = evt.target as HTMLElement | null;
      if (
        n === 0 ||
        !playing ||
        evt.altKey ||
        evt.ctrlKey ||
        evt.metaKey ||
        (target !== null &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.tagName === "SELECT" ||
            target.isContentEditable))
      ) {
        return;
      }
      if (evt.key === "ArrowLeft") {
        evt.preventDefault();
        setCursor((c) =>
          c === null
            ? Math.max(0, liveShowsLast ? n - 2 : n - 1)
            : Math.max(0, c - 1),
        );
      } else if (evt.key === "ArrowRight") {
        evt.preventDefault();
        setCursor((c) => (c === null || c >= n - 1 ? null : c + 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [n, liveShowsLast, playing]);

  const trick = React.useMemo((): Trick | null => {
    if (
      cursor === null ||
      table === null ||
      cells[cursor] === undefined ||
      gameState === null ||
      !("Play" in gameState)
    ) {
      return null;
    }
    const cell = cells[cursor];
    const t = table.tricks[cell.trick];
    const shown = t.plays.slice(
      0,
      t.plays.findIndex((p) => p.id === cell.player) + 1,
    );
    const complete = shown.length === table.players.length;
    return {
      played_cards: shown.map((p) => ({
        id: p.id,
        cards: p.cards,
        bad_throw_cards: [],
      })),
      player_queue: [],
      current_winner: complete ? t.winner : null,
      trump: gameState.Play.trump,
    };
  }, [cursor, cells, table, gameState]);

  const ddzTable = React.useMemo((): (string[] | null)[] | null => {
    if (
      cursor === null ||
      table === null ||
      cells[cursor] === undefined ||
      gameState === null ||
      !("Ddz" in gameState)
    ) {
      return null;
    }
    const cell = cells[cursor];
    const seats = gameState.Ddz.game.seats;
    let start = cell.trick;
    while (start > 0 && table.tricks[start].startsTrick !== true) {
      start -= 1;
    }
    const out: (string[] | null)[] = seats.map(() => null);
    for (let ri = start; ri <= cell.trick; ri++) {
      for (const p of table.tricks[ri].plays) {
        out[seats.indexOf(p.id)] = p.pass === true ? [] : p.cards;
        if (ri === cell.trick && p.id === cell.player) {
          return out;
        }
      }
    }
    return out;
  }, [cursor, cells, table, gameState]);

  return (
    <CursorContext.Provider value={{ cursor, setCursor }}>
      <TrickBrowseContext.Provider value={{ trick, ddzTable }}>
        {props.children}
      </TrickBrowseContext.Provider>
    </CursorContext.Provider>
  );
};

/// The table of the live room. It sits in the chat column, or under the
/// game on touch screens (`tt-side` / `tt-inline`, see style.css), or in the
/// phone layout's log tab, where tapping a play does not browse to it (the
/// board is on another tab).
const LiveTrickTable = (props: { className: string }): JSX.Element | null => {
  const phone = usePhone();
  const { table, team, ddz } = useLiveTable();
  const { cursor, setCursor } = React.useContext(CursorContext);
  const { state } = React.useContext(AppStateContext);
  const playing = isPlaying(state.gameState);
  const cells = React.useMemo(
    () => (table === null ? [] : flatten(table.tricks)),
    [table],
  );
  if (table === null || table.tricks.length === 0) {
    return null;
  }
  return (
    <div className={props.className}>
      <TrickTable
        players={table.players}
        tricks={table.tricks}
        follow={cursor === null}
        team={team}
        showPoints={!ddz}
        current={cursor === null ? null : cells[cursor]}
        onSelect={
          playing && !phone
            ? (c) => {
                const i = cells.findIndex(
                  (x) => x.trick === c.trick && x.player === c.player,
                );
                setCursor(i < 0 || i === cells.length - 1 ? null : i);
              }
            : undefined
        }
      />
    </div>
  );
};

export default LiveTrickTable;
