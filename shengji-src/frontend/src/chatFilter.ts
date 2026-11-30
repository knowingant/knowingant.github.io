import type { Message } from "./ChatMessage";

/// The compiled filter, null for none, or "invalid" for a bad expression.
/// Matching ignores case.
export const chatFilterRegex = (filter: string): RegExp | null | "invalid" => {
  if (filter === "") {
    return null;
  }
  try {
    return new RegExp(filter, "i");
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
