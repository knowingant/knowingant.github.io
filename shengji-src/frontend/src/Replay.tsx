import * as React from "react";
import classNames from "classnames";
import Play from "./Play";
import Cards from "./Cards";
import { ownerOf } from "./WatchHand";
import TrickTable from "./TrickTable";
import { tricksFromSteps } from "./trickTableData";
import { WebsocketContext } from "./WebsocketProvider";
import { AppStateContext } from "./AppStateProvider";
import { apiUrl } from "./api";
import { cardLookup } from "./util/cardHelpers";
import InlineCard from "./InlineCard";
import ChatMessage, { Message } from "./ChatMessage";
import { exportRound } from "./Chat";
import type { Bid, GameState, MessageVariant } from "./gen-types";
import type { TablePlayer, TableTrick } from "./trickTableData";

import type { JSX } from "react";

interface ReplayFile {
  id: string;
  played_at: number;
  steps: GameState[];
  /// Who bid what, in order (older replays have none).
  bids?: Bid[];
}

/// The round as the chat used to show it ("GAME: alice played ..."): the
/// bids, then every play and who won each trick, for "Export round
/// (legacy)".
const legacyLines = (
  bids: Bid[],
  players: TablePlayer[],
  tricks: TableTrick[],
): Message[] => {
  const name = (id: number): string =>
    players.find((p) => p.id === id)?.name ?? "?";
  const line = (
    actor: number,
    variant: MessageVariant,
    text = "",
  ): Message => ({
    from: "GAME",
    message: text,
    from_game: true,
    data: { actor, actor_name: name(actor), variant },
  });
  const out: Message[] = bids.map((b) =>
    line(b.id, { type: "MadeBid", card: b.card, count: b.count }),
  );
  tricks.forEach((t) => {
    t.plays.forEach((p) =>
      out.push(
        line(p.id, {
          type: "PlayedCards",
          cards: p.cards,
          units: p.units,
        }),
      ),
    );
    if (t.winner !== null && t.plays.length === players.length) {
      const pts = t.points ?? 0;
      out.push(
        line(
          t.winner,
          { type: "TrickWon", winner: t.winner, points: pts },
          pts === 0
            ? `${name(t.winner)} wins the trick, but gets no points :(`
            : `${name(t.winner)} wins the trick and gets ${pts} points`,
        ),
      );
    }
  });
  return out;
};

/// `#replay/<id>`: a saved round, every hand face up. Step through it with
/// the arrow keys (up / down or Home / End for the start and the end), the
/// buttons, or by clicking a play in the table.
const Replay = (props: { id: string }): JSX.Element => {
  const { state } = React.useContext(AppStateContext);
  const [file, setFile] = React.useState<ReplayFile | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [step, setStep] = React.useState(0);
  /// Whose hands to show, as in the spectators' Watch picker: "" for
  /// nobody, "all", or a player id (both seats of that user in 1v1).
  const [watch, setWatch] = React.useState<string>("all");
  const exportRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    setFile(null);
    setError(null);
    fetch(apiUrl(`/api/replays/${encodeURIComponent(props.id)}`))
      .then(async (r) => {
        if (!r.ok) {
          throw new Error(r.status === 404 ? "No such replay." : r.statusText);
        }
        return (await r.json()) as ReplayFile;
      })
      .then((f) => {
        if (!cancelled) {
          setFile(f);
          setStep(0);
        }
      })
      .catch((e: Error) => {
        if (!cancelled) {
          setError(e.message);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [props.id]);

  const last = file === null ? 0 : file.steps.length - 1;
  const go = React.useCallback(
    (to: number) => setStep(Math.max(0, Math.min(last, to))),
    [last],
  );

  React.useEffect(() => {
    const onKey = (evt: KeyboardEvent): void => {
      const target = evt.target as HTMLElement | null;
      if (
        target !== null &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        return;
      }
      const moves: { [key: string]: (s: number) => number } = {
        ArrowLeft: (s) => s - 1,
        ArrowRight: (s) => s + 1,
        ArrowUp: () => 0,
        Home: () => 0,
        ArrowDown: () => last,
        End: () => last,
      };
      const move = moves[evt.key];
      if (move !== undefined) {
        evt.preventDefault();
        setStep((s) => Math.max(0, Math.min(last, move(s))));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [last]);

  const table = React.useMemo(
    () => (file === null ? null : tricksFromSteps(file.steps)),
    [file],
  );

  if (error !== null) {
    return <p className="replay-error">{error}</p>;
  }
  if (file === null || table === null) {
    return <p>Loading…</p>;
  }
  const current = file.steps[step];
  if (current === undefined || !("Play" in current)) {
    return <p className="replay-error">This replay cannot be shown.</p>;
  }
  // On the last play of a trick, credit its points to the winner already:
  // the server only counts them once the trick is collected.
  const raw = current.Play;
  const winner = raw.trick.current_winner;
  const playPhase =
    raw.trick.played_cards.length === raw.propagated.players.length &&
    winner !== undefined &&
    winner !== null
      ? {
          ...raw,
          points: {
            ...raw.points,
            [winner]: [
              ...(raw.points[winner] ?? []),
              ...raw.trick.played_cards
                .flatMap((pc) => pc.cards)
                .filter((c) => (cardLookup[c]?.points ?? 0) > 0),
            ],
          },
        }
      : raw;
  // The tricks played up to this step, the current one cut at this play.
  const cell = table.cellOf[step] ?? null;
  const shownCell =
    cell ??
    table.cellOf
      .slice(0, step + 1)
      .reverse()
      .find((c) => c !== null) ??
    null;
  const played = table.cellOf.slice(1, step + 1).filter((c) => c !== null);
  const tricks = table.tricks
    .map((t, ti) => ({
      ...t,
      plays: t.plays.filter((p) =>
        played.some((c) => c!.trick === ti && c!.player === p.id),
      ),
    }))
    .filter((t) => t.plays.length > 0);
  const cellStep = (trick: number, player: number): number =>
    table.cellOf.findIndex(
      (c) => c !== null && c.trick === trick && c.player === player,
    );
  const players = playPhase.propagated.players;
  const oneVsOne = playPhase.propagated.player_mode === "OneVsOne";
  const choices = oneVsOne
    ? players.filter((p) => ownerOf(p.name) === p.name)
    : players;
  const watchedName = players.find((p) => String(p.id) === watch)?.name;
  const watched =
    watch === ""
      ? []
      : watch === "all"
        ? players
        : players.filter((p) =>
            oneVsOne
              ? watchedName !== undefined &&
                ownerOf(p.name) === ownerOf(watchedName)
              : String(p.id) === watch,
          );

  return (
    <WebsocketContext.Provider value={{ send: () => {} }}>
      <div
        className={classNames(
          "replay",
          state.settings.fourColor ? "four-color" : null,
          state.settings.showCardLabels ? "always-show-labels" : null,
        )}
      >
        <div className="game">
          <div className="leave-block">
            <a href={window.location.pathname}>Lobby</a>
          </div>
          <Play
            playPhase={playPhase}
            name=""
            showLastTrick={false}
            unsetAutoPlayWhenWinnerChanges={false}
            showTrickInPlayerOrder={state.settings.showTrickInPlayerOrder}
            beepOnTurn={false}
            part="board"
          />
          <div className="watch-hand">
            <label>
              Watch:{" "}
              <select
                value={watch}
                onChange={(evt) => {
                  setWatch(evt.target.value);
                  // Keep the arrow keys for stepping through the replay.
                  evt.target.blur();
                }}
              >
                <option value="">nobody</option>
                <option value="all">everyone</option>
                {choices.map((p) => (
                  <option key={p.id} value={String(p.id)}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
            {watched.map((p) => (
              <div className="watch-hand-cards" key={p.id}>
                {watch !== "all" && !oneVsOne ? null : <div>{p.name}</div>}
                <Cards
                  hands={playPhase.hands}
                  playerId={p.id}
                  trump={playPhase.trump}
                />
              </div>
            ))}
          </div>
          <Play
            playPhase={playPhase}
            name=""
            showLastTrick={true}
            unsetAutoPlayWhenWinnerChanges={false}
            showTrickInPlayerOrder={state.settings.showTrickInPlayerOrder}
            beepOnTurn={false}
            part="footer"
          />
        </div>
        <div className="chat replay-moves">
          {file.bids !== undefined && file.bids.length > 0 ? (
            <p className="replay-bids">
              Bids:{" "}
              {file.bids.map((b, i) => (
                <span key={i}>
                  {i > 0 ? ", " : null}
                  {players.find((p) => p.id === b.id)?.name ?? "?"}{" "}
                  {Array.from({ length: b.count }, (_, j) => (
                    <InlineCard card={b.card} key={j} />
                  ))}
                </span>
              ))}
            </p>
          ) : null}
          <TrickTable
            players={players}
            tricks={tricks}
            current={shownCell}
            team={playPhase.landlords_team}
            onSelect={(c) => go(cellStep(c.trick, c.player))}
          />
          <div className="replay-nav">
            <button className="normal" onClick={() => go(0)} title="Start">
              «
            </button>
            <button
              className="normal"
              onClick={() => go(step - 1)}
              title="Previous"
            >
              ‹
            </button>
            <button
              className="normal"
              onClick={() => go(step + 1)}
              title="Next"
            >
              ›
            </button>
            <button className="normal" onClick={() => go(last)} title="End">
              »
            </button>
          </div>
          {
            <>
              <div
                ref={exportRef}
                aria-hidden="true"
                style={{ position: "fixed", left: "-10000px", width: "40em" }}
              >
                {legacyLines(file.bids ?? [], players, table.tricks).map(
                  (m, i) => (
                    <ChatMessage message={m} key={i} />
                  ),
                )}
              </div>
              <button
                type="button"
                className="normal"
                onClick={() => exportRound(exportRef.current)}
              >
                Export round (legacy)
              </button>
            </>
          }
        </div>
      </div>
    </WebsocketContext.Provider>
  );
};

export default Replay;
