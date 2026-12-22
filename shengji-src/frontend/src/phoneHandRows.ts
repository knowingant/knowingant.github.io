/// The most cards of a suit shown in one row of the phone hand; past this
/// too little of each overlapped card would be left to tap.
export const MAX_ROW = 12;

/// Split a suit into as few rows as fit, as even as possible.
export const splitRows = <T>(cards: T[], max: number = MAX_ROW): T[][] => {
  const rows = Math.ceil(cards.length / max);
  const out: T[][] = [];
  let start = 0;
  for (let i = 0; i < rows; i++) {
    const size = Math.ceil((cards.length - start) / (rows - i));
    out.push(cards.slice(start, start + size));
    start += size;
  }
  return out;
};

/// A card of the hand: `n` tells identical cards apart.
export interface HandCard {
  card: string;
  n: number;
}

export const handCardKey = (c: HandCard): string => `${c.card}#${c.n}`;

/// Number the copies of each card, over all the groups.
export const numberCopies = (groups: string[][]): HandCard[][] => {
  const seen: { [card: string]: number } = {};
  return groups.map((g) =>
    g.map((card) => {
      const n = seen[card] ?? 0;
      seen[card] = n + 1;
      return { card, n };
    }),
  );
};

/// Which copies show as selected. The selection itself only counts cards,
/// so of identical ones prefer those that were tapped (`tapped` keys).
export const raisedKeys = (
  cards: HandCard[],
  selected: string[],
  tapped: string[],
): Set<string> => {
  const left: { [card: string]: number } = {};
  selected.forEach((c) => {
    left[c] = (left[c] ?? 0) + 1;
  });
  const raised = new Set<string>();
  const take = (c: HandCard): void => {
    if ((left[c.card] ?? 0) > 0 && !raised.has(handCardKey(c))) {
      left[c.card] -= 1;
      raised.add(handCardKey(c));
    }
  };
  cards.filter((c) => tapped.includes(handCardKey(c))).forEach(take);
  cards.forEach(take);
  return raised;
};
