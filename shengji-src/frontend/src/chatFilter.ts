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

/// A chat line to show, or a run of `blocked` lines the filter hid.
export type ChatItem =
  | { message: Message; index: number }
  | { blocked: number; index: number };

/// The lines the chat shows. With `notice`, each run of hidden lines becomes
/// one `blocked` item ("GAME: 2 blocked messages"); otherwise they vanish.
export const visibleChat = (
  messages: Message[],
  filter: RegExp | null | "invalid",
  notice: boolean,
): ChatItem[] => {
  const items: ChatItem[] = [];
  messages.forEach((message, index) => {
    if (passesChatFilter(filter, message)) {
      items.push({ message, index });
      return;
    }
    const last = items[items.length - 1];
    if (!notice) {
      return;
    }
    if (last !== undefined && "blocked" in last) {
      last.blocked += 1;
    } else {
      items.push({ blocked: 1, index });
    }
  });
  return items;
};
