import * as React from "react";
import classNames from "classnames";
import {
  cardLookup,
  cardToUnicodeSuit,
  unicodeToCard,
} from "./util/cardHelpers";
import { SettingsContext } from "./AppStateProvider";
import { ISuitOverrides } from "./state/Settings";

import type { JSX } from "react";

/// The face of a card in the phone layout: a large rank over the suit (the
/// desktop drawings are unreadable at this size).
export const PhoneCardFace = (props: { card: string }): JSX.Element | null => {
  const card = unicodeToCard(props.card);
  switch (card.type) {
    case "unknown":
      return null;
    case "big_joker":
      return <>HJ</>;
    case "little_joker":
      return <>LJ</>;
    case "suit_card":
      return (
        <>
          {card.rank}
          <br />
          {cardToUnicodeSuit(card)}
        </>
      );
  }
};

export const usePhoneCardStyle = (
  card: string,
): { className: string; color: string | undefined } => {
  const { suitColorOverrides } = React.useContext(SettingsContext);
  const typ = card in cardLookup ? cardLookup[card].typ : "🂠";
  return {
    className: typ === "🂠" ? "unknown" : typ,
    color: suitColorOverrides[typ as keyof ISuitOverrides],
  };
};

/// A card outside the hand (on the table, in the bottom, a bid).
const PhoneCard = (props: {
  card: string;
  className?: string;
  onClick?: (event: React.MouseEvent) => void;
}): JSX.Element => {
  const { className, color } = usePhoneCardStyle(props.card);
  return (
    <span
      className={classNames("phone-card", className, props.className)}
      style={{ color }}
      onClick={props.onClick}
    >
      <PhoneCardFace card={props.card} />
    </span>
  );
};

export default PhoneCard;
