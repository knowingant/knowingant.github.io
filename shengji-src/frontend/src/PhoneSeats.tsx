import * as React from "react";
import classNames from "classnames";
import InlineCard from "./InlineCard";
import SeatProvider from "./SeatProvider";
import { useSortedHand } from "./PhoneHand";
import { handsOf } from "./WatchHand";
import { GameState, Trump } from "./gen-types";

import type { JSX } from "react";

interface Seat {
  id: number;
  name: string;
}

/// Set for each of the two frames of a 1v1 player: which seat it is, and
/// which one is on screen.
export const PhoneSeatContext = React.createContext<{
  self: number;
  shown: number;
  seats: Seat[];
  next: number | null;
  show: (id: number) => void;
} | null>(null);

/// 1v1 in the phone layout: one seat's screen at a time, moving to the seat
/// whose turn it is. Both stay mounted, so the other keeps drawing, its
/// selection and its autoplay.
const PhoneSeats = (props: {
  seats: Seat[];
  next: number | null;
  children: (seat: Seat) => React.ReactNode;
}): JSX.Element => {
  const { seats, next } = props;
  const [shown, show] = React.useState<number>(seats[0].id);
  React.useEffect(() => {
    if (next !== null && seats.some((s) => s.id === next)) {
      show(next);
    }
  }, [next]);
  const current = seats.some((s) => s.id === shown) ? shown : seats[0].id;
  return (
    <>
      {seats.map((seat) => (
        <PhoneSeatContext.Provider
          key={seat.id}
          value={{ self: seat.id, shown: current, seats, next, show }}
        >
          <SeatProvider playerId={seat.id}>{props.children(seat)}</SeatProvider>
        </PhoneSeatContext.Provider>
      ))}
    </>
  );
};

/// Before there is a trump, the cards of the rank being played sort as one.
const trumpFor = (gameState: GameState, seat: number, trump: Trump): Trump => {
  if (!("Draw" in gameState)) {
    return trump;
  }
  const { landlord, players } = gameState.Draw.propagated;
  const level = players.find((p) => p.id === (landlord ?? seat))?.level;
  return level === undefined || level === "NT"
    ? trump
    : { NoTrump: { number: level } };
};

const CompactHand = (props: {
  gameState: GameState;
  seat: number;
}): JSX.Element | null => {
  const phase = handsOf(props.gameState);
  const groups = useSortedHand(
    phase?.hands.hands[props.seat],
    trumpFor(props.gameState, props.seat, phase?.trump ?? { NoTrump: {} }),
  );
  return (
    <>
      {groups.map((group, idx) => (
        <span className="phone-seat-suit" key={idx}>
          {group.map((c) => (
            <InlineCard card={c.card} key={`${c.card}#${c.n}`} />
          ))}
        </span>
      ))}
    </>
  );
};

/// The switch between the two seats, with the hand that is not on screen.
export const SeatSwitch = (props: {
  gameState: GameState;
}): JSX.Element | null => {
  const ctx = React.useContext(PhoneSeatContext);
  if (ctx === null) {
    return null;
  }
  const other = ctx.seats.find((s) => s.id !== ctx.self);
  return (
    <div className="phone-seats">
      <div className="phone-tabs">
        {ctx.seats.map((s) => (
          <button
            key={s.id}
            type="button"
            className={classNames({
              open: s.id === ctx.self,
              next: s.id === ctx.next,
            })}
            onClick={() => ctx.show(s.id)}
          >
            {s.name}
          </button>
        ))}
      </div>
      {other !== undefined ? (
        <button
          type="button"
          className="phone-seat-hand"
          aria-label={other.name}
          onClick={() => ctx.show(other.id)}
        >
          <CompactHand gameState={props.gameState} seat={other.id} />
        </button>
      ) : null}
    </div>
  );
};

export default PhoneSeats;
