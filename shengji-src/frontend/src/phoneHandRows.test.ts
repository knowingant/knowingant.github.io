import { raisedKeys, splitRows } from "./phoneHandRows";

describe("splitRows", () => {
  const sizes = (n: number): number[] =>
    splitRows(Array.from({ length: n }, (_, i) => i)).map((r) => r.length);

  it("keeps up to 12 cards in one row and splits evenly past that", () => {
    expect(sizes(0)).toEqual([]);
    expect(sizes(12)).toEqual([12]);
    expect(sizes(13)).toEqual([7, 6]);
    expect(sizes(25)).toEqual([9, 8, 8]);
  });

  it("keeps the order", () => {
    const cards = Array.from({ length: 17 }, (_, i) => i);
    expect(splitRows(cards).flat()).toEqual(cards);
  });
});

describe("raisedKeys", () => {
  const hand = [
    { card: "A", n: 0 },
    { card: "A", n: 1 },
    { card: "K", n: 0 },
  ];

  it("raises the copy that was tapped", () => {
    expect(Array.from(raisedKeys(hand, ["A"], ["A#1"]))).toEqual(["A#1"]);
  });

  it("raises as many as are selected, tapped or not", () => {
    expect(Array.from(raisedKeys(hand, ["A", "A"], ["A#1"])).sort()).toEqual([
      "A#0",
      "A#1",
    ]);
    expect(Array.from(raisedKeys(hand, [], ["A#1", "K#0"]))).toEqual([]);
  });
});
