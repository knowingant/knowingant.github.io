import * as React from "react";

import InlineCard from "./InlineCard";
import { usePhone } from "./phoneContext";

import type { JSX } from "react";

/// Past this many cards the phone button only says how many.
const MAX_LISTED = 7;

/// The cards a phone "Play" button is about to play.
export const PlayedCards = (props: { cards: string[] }): JSX.Element => (
  <>
    {props.cards.length > MAX_LISTED
      ? `${props.cards.length} cards`
      : props.cards.map((c, i) => <InlineCard card={c} key={i} />)}
  </>
);

interface IProps {
  /// The selected cards, which the phone button lists.
  cards: string[];
  onSubmit: () => void;
  playDescription: null | string;
  canSubmit: boolean;
  currentWinner: number | null;
  isCurrentPlayerTurn: boolean;
  unsetAutoPlayWhenWinnerChanges: boolean;
}

type AutoPlay = {
  observedWinner: number | null;
} | null;

const AutoPlayButton = (props: IProps): JSX.Element => {
  const {
    onSubmit,
    canSubmit,
    isCurrentPlayerTurn,
    playDescription,
    currentWinner,
    unsetAutoPlayWhenWinnerChanges,
  } = props;

  const [autoplay, setAutoplay] = React.useState<AutoPlay | null>(null);

  React.useEffect(() => {
    if (autoplay !== null) {
      if (!canSubmit) {
        setAutoplay(null);
      } else if (
        unsetAutoPlayWhenWinnerChanges &&
        autoplay.observedWinner !== currentWinner
      ) {
        setAutoplay(null);
      } else if (isCurrentPlayerTurn) {
        setAutoplay(null);
        onSubmit();
      }
    }
  }, [
    autoplay,
    canSubmit,
    currentWinner,
    isCurrentPlayerTurn,
    unsetAutoPlayWhenWinnerChanges,
  ]);

  const handleClick = (): void => {
    if (isCurrentPlayerTurn) {
      onSubmit();
    } else if (autoplay !== null) {
      setAutoplay(null);
    } else {
      setAutoplay({ observedWinner: currentWinner });
    }
  };
  const phone = usePhone();
  if (phone && props.cards.length > 0) {
    return (
      <button
        className="big phone-main"
        onClick={handleClick}
        disabled={!canSubmit}
      >
        {isCurrentPlayerTurn
          ? "Play "
          : autoplay !== null
            ? "Don't autoplay "
            : "Autoplay "}
        <PlayedCards cards={props.cards} />
      </button>
    );
  }
  return (
    <button
      className="big phone-main"
      onClick={handleClick}
      disabled={!canSubmit}
    >
      {isCurrentPlayerTurn
        ? `Play selected cards${
            playDescription !== null ? " (" + playDescription + ")" : ""
          }`
        : autoplay !== null
          ? "Don't autoplay selected cards"
          : "Autoplay selected cards"}
    </button>
  );
};

export default AutoPlayButton;
