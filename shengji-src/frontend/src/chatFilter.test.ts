import { chatFilterRegex, passesChatFilter } from "./chatFilter";

const msg = (from: string, message: string, from_game = false) => ({
  from,
  message,
  from_game,
});

test("the filter matches the player name and the text", () => {
  const f = chatFilterRegex("^alice: |LOL");
  expect(passesChatFilter(f, msg("alice", "hi"))).toBe(false);
  expect(passesChatFilter(f, msg("bob", "lol"))).toBe(false);
  expect(passesChatFilter(f, msg("bob", "hi alice: "))).toBe(true);
  expect(passesChatFilter(f, msg("GAME", "bob played", true))).toBe(true);
});

test("no filter and a bad filter hide nothing", () => {
  expect(passesChatFilter(chatFilterRegex(""), msg("a", "b"))).toBe(true);
  expect(chatFilterRegex("(")).toBe("invalid");
  expect(passesChatFilter(chatFilterRegex("("), msg("a", "b"))).toBe(true);
});

test("each line of the filter is a pattern of its own", () => {
  const f = chatFilterRegex("^alice:\n\n  \n^GAME: .*ready");
  expect(passesChatFilter(f, msg("alice", "hi"))).toBe(false);
  expect(passesChatFilter(f, msg("GAME", "bob is ready", true))).toBe(false);
  expect(passesChatFilter(f, msg("bob", "ready"))).toBe(true);
  expect(chatFilterRegex("\n \n")).toBeNull();
});
