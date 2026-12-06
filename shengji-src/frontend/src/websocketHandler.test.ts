import { chatHistoryHandler } from "./websocketHandler";
import { AppState } from "./AppStateProvider";
import { Message } from "./ChatMessage";

const line = (text: string): Message => ({ from: "x", message: text });
const sys = (text: string): { System: { message: string } } => ({
  System: { message: text },
});
const texts = (p: Partial<AppState> | null): string[] =>
  (p?.messages ?? []).map((m) => m.message);
const withMessages = (lines: string[]): AppState =>
  ({ messages: lines.map(line) }) as unknown as AppState;
const history = (lines: string[]): any => ({
  ChatHistory: { messages: lines.map(sys) },
});

describe("chatHistoryHandler", () => {
  it("keeps our lines after the last one the history has", () => {
    const state = {
      messages: [
        { from: "GAME", message: "old", from_game: true },
        { from: "GAME", message: "r2", from_game: true },
        { from: "x", message: "new" },
      ],
    } as unknown as AppState;
    const p = chatHistoryHandler(state, history(["r2", "r3"]));
    expect(texts(p)).toEqual(["r2", "r3", "new"]);
  });

  it("drops everything when nothing is in common", () => {
    const p = chatHistoryHandler(
      withMessages(["ancient", "stuff"]),
      history(["r5"]),
    );
    expect(texts(p)).toEqual(["r5"]);
  });

  it("on first join keeps whatever arrived before the history", () => {
    const p = chatHistoryHandler(withMessages(["hi"]), history([]));
    expect(texts(p)).toEqual(["hi"]);
  });
});
