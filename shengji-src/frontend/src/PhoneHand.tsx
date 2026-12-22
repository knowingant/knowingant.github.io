import * as React from "react";
import classNames from "classnames";
import { Hands, Trump } from "./gen-types";
import { PhoneCardFace, usePhoneCardStyle } from "./PhoneCard";
import { SettingsContext } from "./AppStateProvider";
import { useEngine } from "./useEngine";
import ArrayUtils from "./util/array";
import {
  HandCard,
  handCardKey,
  numberCopies,
  raisedKeys,
  splitRows,
} from "./phoneHandRows";

import type { JSX } from "react";

interface IHandProps {
  selectedCards?: string[];
  onSelect?: (selected: string[]) => void;
  onCardClick?: (card: string) => void;
  /// Room for at least this many rows, so a growing hand (the draw) does not
  /// move the buttons above it.
  minRows?: number;
}

interface IProps extends IHandProps {
  hands: Hands;
  trump: Trump;
  playerId: number;
}

const HandButton = (props: {
  card: string;
  raised: boolean;
  onClick?: () => void;
}): JSX.Element => {
  const { className, color } = usePhoneCardStyle(props.card);
  return (
    <button
      type="button"
      className={classNames("phone-card", className, { raised: props.raised })}
      style={{ color }}
      aria-pressed={props.raised}
      onClick={props.onClick}
    >
      <PhoneCardFace card={props.card} />
    </button>
  );
};

/// A hand grouped by suit and sorted (the previous one until the engine has
/// answered).
export const useSortedHand = (
  hand: { [card: string]: number } | undefined,
  trump: Trump,
): HandCard[][] => {
  const engine = useEngine();
  const { reverseCardOrder } = React.useContext(SettingsContext);
  const [groups, setGroups] = React.useState<HandCard[][]>([]);
  // Stable while the cards stay the same (a new state is a new object).
  const handKey = Object.entries(hand ?? {})
    .filter(([, count]) => count > 0)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([card, count]) => `${card}:${count}`)
    .join(",");

  const trumpKey = JSON.stringify(trump);

  React.useEffect(() => {
    let cancelled = false;
    const cards = Object.entries(hand ?? {}).flatMap(([c, ct]) =>
      Array<string>(ct).fill(c),
    );
    const show = (sorted: string[][]): void => {
      if (cancelled) {
        return;
      }
      setGroups(numberCopies(sorted));
    };
    if (cards.length === 0) {
      show([]);
    } else {
      engine
        .sortAndGroupCards({ cards, trump })
        .then((sorted) => {
          const suits = sorted.map((g) => [...g.cards]);
          if (reverseCardOrder) {
            suits.reverse();
            suits.forEach((g) => g.reverse());
          }
          show(suits);
        })
        .catch((error) => {
          console.error("Error sorting cards:", error);
          show([cards]);
        });
    }
    return () => {
      cancelled = true;
    };
  }, [handKey, trumpKey, reverseCardOrder, engine]);

  return groups;
};

/// Rows of overlapping cards that fit the width: each group on rows of its
/// own, two or more for a long one. Selected cards stay in place, raised.
export const HandRows = (
  props: IHandProps & {
    groups: HandCard[][];
    /// The most cards in a row.
    maxRow?: number;
  },
): JSX.Element => {
  const { groups, selectedCards, onSelect, onCardClick } = props;
  const [tapped, setTapped] = React.useState<string[]>([]);

  const raised = raisedKeys(groups.flat(), selectedCards ?? [], tapped);
  const clickable = onSelect !== undefined || onCardClick !== undefined;
  const handleClick = (c: HandCard): void => {
    onCardClick?.(c.card);
    if (selectedCards === undefined || onSelect === undefined) {
      return;
    }
    const key = handCardKey(c);
    if (raised.has(key)) {
      setTapped(Array.from(raised).filter((k) => k !== key));
      onSelect(ArrayUtils.minus(selectedCards, [c.card]));
    } else {
      setTapped([...Array.from(raised), key]);
      onSelect([...selectedCards, c.card]);
    }
  };

  const suits = groups.map((g) => splitRows(g, props.maxRow));
  const rowCount = Math.max(
    props.minRows ?? 0,
    suits.reduce((n, rows) => n + rows.length, 0),
  );
  const size = rowCount <= 4 ? "tall" : rowCount <= 6 ? "medium" : "short";
  return (
    <div
      className={classNames("phone-hand", size)}
      style={{ "--rows": props.minRows ?? 0 } as React.CSSProperties}
    >
      {suits.map((rows, si) =>
        rows.map((row, ri) => (
          <div className="phone-hand-row" key={`${si}-${ri}`}>
            {row.map((c) => (
              <div className="phone-hand-slot" key={handCardKey(c)}>
                <HandButton
                  card={c.card}
                  raised={raised.has(handCardKey(c))}
                  onClick={clickable ? () => handleClick(c) : undefined}
                />
              </div>
            ))}
          </div>
        )),
      )}
    </div>
  );
};

/// The hand in the phone layout: a row per suit.
const PhoneHand = (props: IProps): JSX.Element => {
  const { hands, playerId, trump, ...rest } = props;
  return (
    <HandRows groups={useSortedHand(hands.hands[playerId], trump)} {...rest} />
  );
};

export default PhoneHand;
