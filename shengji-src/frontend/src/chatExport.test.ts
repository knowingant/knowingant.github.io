import { exportHtml, exportPlain } from "./chatExport";

test("cards become rank and suit, loose suits become filled", () => {
  expect(exportPlain(["GAME: a played 🃛🃛", "GAME: b bid 1 4♧"])).toBe(
    "GAME: a played J♣J♣\nGAME: b bid 1 4♣",
  );
  expect(exportPlain(["GAME: c played 🃟 + 🃏"])).toBe("GAME: c played LJ + BJ");
});

test("html colours suits, four-color or not", () => {
  expect(exportHtml(["x 🃑"], true)).toContain(
    '<span style="color:#477e1b">A♣</span>',
  );
  expect(exportHtml(["x 🃑"], false)).toContain(
    '<span style="color:#000000">A♣</span>',
  );
  expect(exportHtml(["<b>"], true)).toContain("&lt;b&gt;");
});
