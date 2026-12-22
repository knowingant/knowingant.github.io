import * as React from "react";
import classNames from "classnames";
import { Hands, Trump } from "./gen-types";
import { PhoneCardFace, usePhoneCardStyle } from "./PhoneCard";
import { SettingsContext } from "./AppStateProvider";
import { useEngine } from "./useEngine";
import ArrayUtils from "./util/array";
import { HandCard, handCardKey, raisedKeys, splitRows } from "./phoneHandRows";

import type { JSX } from "react";

interface IProps {
  hands: Hands;
  trump: Trump;
  playerId: number;
  selectedCards?: string[];
  onSelect?: (selected: string[]) => void;
  onCardClick?: (card: string) => void;
  /// Room for at least this many rows, so a growing hand (the draw) does not
  /// move the buttons above it.
  minRows?: number;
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

/// The hand in the phone layout: a row per suit (two or more for a long
/// one), the cards overlapping to fit the width. Selected cards stay in
/// place, raised.
const PhoneHand = (props: IProps): JSX.Element => {
  const { hands, playerId, trump, selectedCards, onSelect, onCardClick } =
    props;
  const engine = useEngine();
  const { reverseCardOrder } = React.useContext(SettingsContext);
  const [groups, setGroups] = React.useState<HandCard[][]>([]);
  const [tapped, setTapped] = React.useState<string[]>([]);

  const hand = hands.hands[playerId];
  // Stable while the cards stay the same (a new state is a new object).
  const handKey = Object.entries(hand ?? {})
    .filter(([, count]) => count > 0)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([card, count]) => `${card}:${count}`)
    .join(",");

  React.useEffect(() => {
    let cancelled = false;
    const cards = Object.entries(hand ?? {}).flatMap(([c, ct]) =>
      Array<string>(ct).fill(c),
    );
    const show = (sorted: string[][]): void => {
      if (cancelled) {
        return;
      }
      const seen: { [card: string]: number } = {};
      setGroups(
        sorted.map((g) =>
          g.map((card) => {
            const n = seen[card] ?? 0;
            seen[card] = n + 1;
            return { card, n };
          }),
        ),
      );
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
  }, [handKey, playerId, trump, reverseCardOrder, engine]);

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

  const suits = groups.map(splitRows);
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

export default PhoneHand;
