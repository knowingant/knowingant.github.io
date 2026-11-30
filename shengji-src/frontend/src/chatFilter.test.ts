import { chatFilterRegex, passesChatFilter, visibleChat } from "./chatFilter";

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

test("hidden runs collapse into one blocked item when asked for", () => {
  const f = chatFilterRegex("^alice:");
  const messages = [
    msg("bob", "1"),
    msg("alice", "2"),
    msg("alice", "3"),
    msg("bob", "4"),
    msg("alice", "5"),
  ];
  expect(
    visibleChat(messages, f, true).map((i) =>
      "blocked" in i ? i.blocked : "msg",
    ),
  ).toEqual(["msg", 2, "msg", 1]);
  expect(visibleChat(messages, f, false)).toHaveLength(2);
});
