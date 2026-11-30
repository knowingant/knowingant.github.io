import type { Message } from "./ChatMessage";

/// The compiled filter, null for none, or "invalid" for a bad expression.
/// Every non-empty line of `filter` is a pattern of its own; a chat line is
/// hidden when it matches any of them. Matching ignores case.
export const chatFilterRegex = (filter: string): RegExp | null | "invalid" => {
  const patterns = filter.split("\n").filter((p) => p.trim() !== "");
  if (patterns.length === 0) {
    return null;
  }
  try {
    return new RegExp(patterns.map((p) => `(?:${p})`).join("|"), "i");
  } catch {
    return "invalid";
  }
};

/// The text the filter is matched against: `player: message`.
export const chatLine = (m: Message): string =>
  `${m.from_game ? "GAME" : m.from}: ${m.message}`;

/// Whether the chat shows `m` under `filter` (an invalid one hides nothing).
export const passesChatFilter = (
  filter: RegExp | null | "invalid",
  m: Message,
): boolean =>
  filter === null || filter === "invalid" || !filter.test(chatLine(m));
