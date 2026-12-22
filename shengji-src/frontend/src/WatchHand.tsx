import * as React from "react";
import classNames from "classnames";
import Cards from "./Cards";
import DdzHand from "./ddz/DdzHand";
import { UNKNOWN_CARD } from "./ddz/ddzCards";
import { AppStateContext } from "./AppStateProvider";
import { WebsocketContext } from "./WebsocketProvider";
import { propagatedOf } from "./RatedBanner";
import type { DdzMatch, GameState, Hands, Trump } from "./gen-types";

import type { JSX } from "react";

const LANDLORD = " (地主)";

/// The hands and trump of the current phase, or null in the lobby.
export const handsOf = (
  gameState: GameState,
): { hands: Hands; trump: Trump } | null => {
  if ("Draw" in gameState) {
    return { hands: gameState.Draw.hands, trump: { NoTrump: {} } };
  }
  if ("Exchange" in gameState) {
    return { hands: gameState.Exchange.hands, trump: gameState.Exchange.trump };
  }
  if ("Play" in gameState) {
    return { hands: gameState.Play.hands, trump: gameState.Play.trump };
  }
  return null;
};

/// Whether a connection holding `own` seat ids watches this game.
export const isSpectator = (gameState: GameState, own: number[]): boolean => {
  const propagated = propagatedOf(gameState);
  return (
    propagated !== null &&
    !own.some((id) => propagated.players.some((p) => p.id === id))
  );
};

/// The 1v1 second seat "alice (2)" belongs to "alice".
const SEAT2 = " (2)";
export const ownerOf = (name: string): string =>
  name.endsWith(SEAT2) ? name.slice(0, -SEAT2.length) : name;

interface WatchChoice {
  target: number | null;
  /// Show only the chosen player (both seats in 1v1), not everyone.
  onlyOne: boolean;
  /// Hide the autocounter that watching turns on.
  hideCounter: boolean;
}

/// The choice lives in `Game`, which stays mounted between rounds: the
/// picker itself unmounts in the lobby, but the server keeps watching.
export const WatchContext = React.createContext<{
  choice: WatchChoice;
  setChoice: (c: WatchChoice) => void;
}>({
  choice: { target: null, onlyOne: false, hideCounter: false },
  setChoice: () => {},
});

export const WatchProvider = (props: {
  children: React.ReactNode;
}): JSX.Element => {
  const [choice, setChoice] = React.useState<WatchChoice>({
    target: null,
    onlyOne: false,
    hideCounter: false,
  });
  return (
    <WatchContext.Provider value={{ choice, setChoice }}>
      {props.children}
    </WatchContext.Provider>
  );
};

/// For spectators: a picker for the player whose hand to watch. The choice
/// is sent to the server (`Shadow`), which then redacts the state for that
/// player instead of for us, so their cards arrive with the next state and
/// are shown here, under the cards on the table, in every room type. In a
/// Dou Di Zhu room watching shows every hand, and all of them are listed
/// under the picker. Players never see this.
const WatchHand = (props: { gameState: GameState }): JSX.Element | null => {
  const { state } = React.useContext(AppStateContext);
  const { send } = React.useContext(WebsocketContext);
  const { choice, setChoice } = React.useContext(WatchContext);
  const { target, onlyOne, hideCounter } = choice;

  const propagated = propagatedOf(props.gameState);
  const phase = handsOf(props.gameState);
  const ddz: DdzMatch | null =
    "Ddz" in props.gameState ? props.gameState.Ddz.game : null;
  if (propagated === null || (phase === null && ddz === null)) {
    return null;
  }
  const players = propagated.players;
  if (!isSpectator(props.gameState, state.seats?.playerIds ?? [])) {
    return null;
  }
  // 1v1: one choice per user, which shows both of their seats.
  const oneVsOne = propagated.player_mode === "OneVsOne";
  const choices = oneVsOne
    ? players.filter((p) => ownerOf(p.name) === p.name)
    : players;
  const ownerName = (id: number): string =>
    ownerOf(players.find((p) => p.id === id)?.name ?? "");
  const watching =
    target !== null && players.some((p) => p.id === target) ? target : null;
  // Once the round is over the table shows the remaining cards itself.
  const watchedDdz =
    ddz !== null && watching !== null && ddz.round.stage !== "Finished"
      ? ddz
      : null;

  return (
    <div className="watch-hand">
      <label>
        Watch:{" "}
        <select
          value={watching === null ? "" : !onlyOne ? "all" : String(watching)}
          onChange={(evt) => {
            const raw = evt.target.value;
            const v =
              raw === ""
                ? null
                : raw === "all"
                  ? (watching ?? players[0]?.id ?? null)
                  : parseInt(raw, 10);
            setChoice({
              target: v,
              onlyOne: raw !== "" && raw !== "all",
              hideCounter,
            });
            send(raw === "all" ? "ShadowAll" : { Shadow: v });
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
      {watching !== null ? (
        <label className="watch-counter">
          <input
            type="checkbox"
            checked={!hideCounter}
            onChange={(evt) =>
              setChoice({ ...choice, hideCounter: !evt.target.checked })
            }
          />{" "}
          Autocounter
        </label>
      ) : null}
      {watching !== null && phase !== null
        ? (onlyOne
            ? players.filter((p) =>
                oneVsOne
                  ? ownerOf(p.name) === ownerName(watching)
                  : p.id === watching,
              )
            : players
          ).map((p) => (
            <div className="watch-hand-cards" key={p.id}>
              {onlyOne && !oneVsOne ? null : <div>{p.name}</div>}
              <Cards hands={phase.hands} playerId={p.id} trump={phase.trump} />
            </div>
          ))
        : null}
      {watchedDdz !== null ? (
        <div className="watch-hand-cards">
          {watchedDdz.seats.map((id, seat) => {
            if (onlyOne && id !== watching) {
              return null;
            }
            const hand = watchedDdz.round.hands[seat] ?? [];
            // Only hands the server sent face up (it redacts them unless the
            // room's shadowing policy let us watch).
            if (!hand.some((card) => card !== UNKNOWN_CARD)) {
              return null;
            }
            return (
              <div className="ddz-watched" key={id}>
                <div
                  className={classNames({
                    next: watchedDdz.round.turn === seat,
                  })}
                >
                  {players.find((p) => p.id === id)?.name ?? ""}
                  {watchedDdz.round.landlord === seat ? LANDLORD : ""}
                </div>
                <DdzHand cards={hand} smaller={true} />
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
};

export default WatchHand;
