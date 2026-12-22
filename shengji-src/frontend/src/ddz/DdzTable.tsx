import * as React from "react";
import classNames from "classnames";
import Card from "../Card";
import Players from "../Players";
import BeepButton from "../BeepButton";
import { WebsocketContext } from "../WebsocketProvider";
import { useEngine } from "../useEngine";
import { formatDelta } from "../api";
import { DdzPhase } from "../gen-types";
import DdzHand from "./DdzHand";
import WatchHand, { WatchContext } from "../WatchHand";
import Autocounter from "../Autocounter";
import { DdzTitle } from "./DdzLobby";
import { DDZ_TRUMP, sortDdz } from "./ddzCards";
import { TrickBrowseContext } from "../trickBrowse";

import { ddzInfo } from "./ddzInfo";
import PhoneFrame from "../PhoneFrame";
import PhoneCard from "../PhoneCard";
import { PlayedCards } from "../AutoPlayButton";
import { usePhone } from "../phoneContext";

import type { JSX } from "react";

interface IProps {
  state: DdzPhase;
  name: string;
  /// A replay: no spectator picker or counter (the replay page has its
  /// own).
  replay?: boolean;
}

const LANDLORD = " (地主)";

/// A row of small cards that overlap more as they get crowded, so a seat's
/// box keeps its size whatever is played into it.
const Fan = (props: { cards: string[] }): JSX.Element => (
  <div className="ddz-fan">
    {props.cards.map((card, idx) => (
      <div className="ddz-fan-card" key={idx}>
        <Card card={card} trump={DDZ_TRUMP} plain={true} smaller={true} />
      </div>
    ))}
  </div>
);

/// A Fight the Landlord match in progress: the three seats with what each last did,
/// the bottom cards, and this player's hand and choices.
const DdzTable = (props: IProps): JSX.Element => {
  const { send } = React.useContext(WebsocketContext);
  const { choice: watchChoice } = React.useContext(WatchContext);
  // Stepping back through the trick table: each seat as it stood then.
  const { ddzTable: browsed } = React.useContext(TrickBrowseContext);
  const phone = usePhone();
  const engine = useEngine();
  const [selected, setSelected] = React.useState<string[]>([]);
  const [canPlay, setCanPlay] = React.useState<boolean>(false);

  const { propagated, game } = props.state;
  const round = game.round;
  const players = propagated.players;
  const nameOf = (seat: number): string =>
    players.find((p) => p.id === game.seats[seat])?.name ?? "";
  const me = players.find((p) => p.name === props.name);
  const mySeat = me === undefined ? -1 : game.seats.indexOf(me.id);
  const landlord = round.landlord ?? null;
  const myTurn = mySeat >= 0 && round.turn === mySeat;
  const hand = mySeat >= 0 ? round.hands[mySeat] : [];
  const last = round.last_play ?? null;
  const browsing = browsed !== null && round.stage === "Playing";
  const onTable = (seat: number): string[] | null | undefined =>
    browsing ? browsed[seat] : round.table[seat];
  const act = (action: unknown): void => send({ Action: { Ddz: action } });

  // Cards that left the hand can't stay selected.
  const handKey = sortDdz(hand).join("");
  React.useEffect(() => {
    setSelected((s) => {
      const left = [...hand];
      const kept = s.filter((c) => {
        const i = left.indexOf(c);
        if (i < 0) {
          return false;
        }
        left.splice(i, 1);
        return true;
      });
      return kept.length === s.length ? s : kept;
    });
  }, [handKey]);

  const playing = round.stage === "Playing" && myTurn;
  const lastKey = JSON.stringify(last?.play ?? null);
  const selectedKey = sortDdz(selected).join("");
  React.useEffect(() => {
    if (!playing || selected.length === 0) {
      setCanPlay(false);
      return;
    }
    let cancelled = false;
    engine
      .ddzPlays({ hand: [], selected, last: last?.play ?? null })
      .then((r) => {
        if (!cancelled) {
          setCanPlay(r.play !== null && r.play !== undefined);
        }
      })
      .catch((e) => console.error(e));
    return () => {
      cancelled = true;
    };
  }, [playing, selectedKey, lastKey, engine]);

  // Auto-pass: pass for you on your next turn only, then it turns itself
  // off (also when that turn is a lead, which can't be passed). It doesn't
  // look at your hand, so its timing gives nothing away.
  const [autoPass, setAutoPass] = React.useState<boolean>(false);
  React.useEffect(() => {
    if (!autoPass) {
      return;
    }
    if (round.stage !== "Playing") {
      setAutoPass(false);
    } else if (playing) {
      setAutoPass(false);
      if (last !== null) {
        act("Pass");
      }
    }
  }, [autoPass, round.stage, playing]);

  const scores: { [id: number]: string } = {};
  game.seats.forEach((id, seat) => {
    scores[id] = `(${formatDelta(game.totals[seat])})`;
  });

  /// What a seat's box shows: its cards on the table, or a word.
  const seatNote = (seat: number): string => {
    if (round.stage === "Bidding") {
      const bid = round.bids[seat];
      if (bid === null || bid === undefined) {
        return "";
      }
      if (bid === 0) {
        return "Pass";
      }
      if (game.settings.bidding === "CallScore") {
        return `${bid}`;
      }
      return round.caller === seat ? "Call" : "Grab";
    }
    if (round.stage === "Doubling") {
      const d = round.doubles[seat];
      if (d === null || d === undefined) {
        return "";
      }
      const word = seat === landlord ? "Redouble" : "Double";
      return d ? word : `No ${word.toLowerCase()}`;
    }
    const shown = onTable(seat);
    return shown !== null && shown !== undefined && shown.length === 0
      ? "Pass"
      : "";
  };

  const seatCards = (seat: number): string[] => {
    if (round.stage === "Finished") {
      // Everyone's remaining cards, except the last play of the winner.
      return round.hands[seat].length > 0
        ? sortDdz(round.hands[seat])
        : (round.table[seat] ?? []);
    }
    if (round.stage !== "Playing") {
      return [];
    }
    return onTable(seat) ?? [];
  };

  const result = round.result ?? null;

  const seats = game.seats.map((id, seat) => {
    const cards = seatCards(seat);
    const note = seatNote(seat);
    return (
      <div
        key={id}
        className={classNames("labeled-play", "ddz-seat", {
          landlord: seat === landlord,
        })}
      >
        {cards.length > 0 ? (
          <Fan cards={cards} />
        ) : (
          <div className="ddz-fan ddz-note">{note}</div>
        )}
        <div className={classNames("label", { next: round.turn === seat })}>
          {nameOf(seat)}
          {seat === landlord ? LANDLORD : ""}
          {result !== null
            ? ` ${formatDelta(result.deltas[seat])}`
            : ` · ${round.hands[seat].length}`}
        </div>
      </div>
    );
  });

  let actions: JSX.Element | null = null;
  if (mySeat >= 0) {
    if (round.stage === "Bidding" && myTurn) {
      actions =
        game.settings.bidding === "CallScore" ? (
          <>
            <button className="big" onClick={() => act({ Bid: 0 })}>
              Pass
            </button>
            {[1, 2, 3].map((n) => (
              <button
                className="big"
                key={n}
                disabled={n <= round.stake}
                onClick={() => act({ Bid: n })}
              >
                {n}
              </button>
            ))}
          </>
        ) : (
          <>
            <button className="big" onClick={() => act({ Bid: 0 })}>
              Pass
            </button>
            <button className="big" onClick={() => act({ Bid: 1 })}>
              {round.caller === null || round.caller === undefined
                ? "Call"
                : "Grab"}
            </button>
          </>
        );
    } else if (
      round.stage === "Doubling" &&
      (round.doubles[mySeat] === null || round.doubles[mySeat] === undefined) &&
      (mySeat !== landlord || myTurn)
    ) {
      const word = mySeat === landlord ? "Redouble" : "Double";
      actions = (
        <>
          <button className="big" onClick={() => act({ Double: false })}>
            No {word.toLowerCase()}
          </button>
          <button className="big" onClick={() => act({ Double: true })}>
            {word}
          </button>
        </>
      );
    } else if (round.stage === "Playing" && myTurn) {
      actions = (
        <>
          <button
            className="big"
            disabled={last === null}
            onClick={() => act("Pass")}
          >
            Pass
          </button>
          <button
            className="big phone-main"
            disabled={!canPlay}
            onClick={() => act({ Play: selected })}
          >
            Play
            {phone && selected.length > 0 ? (
              <>
                {" "}
                <PlayedCards cards={sortDdz(selected)} />
              </>
            ) : null}
          </button>
        </>
      );
    } else if (round.stage === "Finished") {
      actions = (
        <button className="big" onClick={() => act("NextRound")}>
          {game.round_number >= game.settings.rounds
            ? "End match"
            : "Next round"}
        </button>
      );
    }
  }

  const playersUI = (
    <Players
      players={players}
      observers={propagated.observers}
      landlord={landlord === null ? null : game.seats[landlord]}
      next={
        round.turn === null || round.turn === undefined
          ? null
          : game.seats[round.turn]
      }
      name={props.name}
      hideRank={true}
      scores={scores}
      landlordLabel={LANDLORD}
    />
  );
  const actionsUI = (
    <>
      {actions}
      {round.stage === "Playing" && !myTurn ? (
        <button
          className="big"
          aria-pressed={autoPass}
          title="Pass on your next turn"
          onClick={() => setAutoPass(!autoPass)}
        >
          Auto-pass: {autoPass ? "on" : "off"}
        </button>
      ) : null}
      {/* Only when one specific other player is being waited on (not
              during the farmers' simultaneous doubling choice). */}
      {round.stage !== "Finished" &&
      round.turn !== null &&
      round.turn !== undefined &&
      round.turn !== mySeat ? (
        <BeepButton />
      ) : null}
    </>
  );
  const handUI = (
    <DdzHand cards={hand} selected={selected} onSelect={setSelected} />
  );
  const counterUI = (
    <>
      {mySeat < 0 && watchChoice.hideCounter ? null : (
        <Autocounter groups={props.state.unseen} />
      )}
    </>
  );

  if (phone) {
    return (
      <PhoneFrame
        title="Trick"
        more={counterUI}
        actions={mySeat >= 0 ? actionsUI : undefined}
        hand={mySeat >= 0 && round.stage !== "Finished" ? handUI : undefined}
      >
        {playersUI}
        <div className={classNames({ "trick-browsing": browsing })}>
          {game.seats.map((id, seat) => (
            <div
              key={id}
              className={classNames("phone-play", {
                landlord: seat === landlord,
              })}
            >
              <div
                className={classNames("phone-play-name", {
                  next: round.turn === seat,
                })}
              >
                {nameOf(seat)}
                {result !== null
                  ? ` ${formatDelta(result.deltas[seat])}`
                  : ` · ${round.hands[seat].length}`}
              </div>
              <div
                className={classNames("phone-play-cards", {
                  wrap: round.stage === "Finished",
                })}
              >
                {seatCards(seat).length > 0
                  ? seatCards(seat).map((card, idx) => (
                      <PhoneCard card={card} key={idx} />
                    ))
                  : seatNote(seat)}
              </div>
            </div>
          ))}
          <div className="phone-play">
            <div className="phone-play-name">Bottom</div>
            <div className="phone-play-cards">
              {sortDdz(round.bottom).map((card, idx) => (
                <PhoneCard card={card} key={idx} />
              ))}
            </div>
          </div>
        </div>
      </PhoneFrame>
    );
  }

  return (
    <div>
      <DdzTitle />
      {playersUI}
      <div className={classNames("ddz-table", { "trick-browsing": browsing })}>
        {seats}
        <div className="labeled-play ddz-seat">
          <Fan cards={sortDdz(round.bottom)} />
          <div className="label">Bottom</div>
        </div>
      </div>
      <p className="ddz-info">{ddzInfo(round).join(" · ")}</p>
      {mySeat >= 0 ? <div className="ddz-actions">{actionsUI}</div> : null}
      {mySeat >= 0 && round.stage !== "Finished" ? handUI : null}
      {props.replay === true ? null : (
        <>
          <WatchHand gameState={{ Ddz: props.state }} />
          {counterUI}
        </>
      )}
    </div>
  );
};

export default DdzTable;
