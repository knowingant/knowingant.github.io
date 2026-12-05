import { ddzRows, ddzRowsFromChat, tricksFromChat } from "./trickTableData";
import { Message } from "./ChatMessage";

const line = (actor: number, variant: any): Message => ({
  from: "GAME",
  message: "",
  from_game: true,
  data: { actor, actor_name: `p${actor}`, variant },
});

const played = (actor: number, cards: string[]): Message =>
  line(actor, { type: "PlayedCards", cards, units: [] });

describe("tricksFromChat", () => {
  it("splits the latest round into tricks and reads winners and points", () => {
    const tricks = tricksFromChat(
      [
        played(9, ["🂡"]),
        line(0, { type: "StartingGame" }),
        played(0, ["🂡"]),
        played(1, ["🂢"]),
        played(2, ["🂣"]),
        line(2, { type: "TookBackPlay" }),
        played(2, ["🂤"]),
        played(3, ["🂥"]),
        line(3, { type: "TrickWon", winner: 3, points: 10 }),
        played(3, ["🂦", "🂦"]),
      ],
      4,
    );
    expect(tricks).not.toBeNull();
    expect(tricks!.length).toBe(2);
    expect(tricks![0].plays.map((p) => p.id)).toEqual([0, 1, 2, 3]);
    expect(tricks![0].plays[2].cards).toEqual(["🂤"]);
    expect(tricks![0].winner).toBe(3);
    expect(tricks![0].points).toBe(10);
    expect(tricks![1].plays).toEqual([{ id: 3, cards: ["🂦", "🂦"], units: [] }]);
    expect(tricks![1].points).toBeNull();
  });

  it("notes who joined the landlord's team in which trick", () => {
    const joined = (player: number, already = false): Message =>
      line(player, { type: "JoinedTeam", player, already_joined: already });
    const tricks = tricksFromChat(
      [
        line(0, { type: "StartingGame" }),
        played(0, ["🂡"]),
        played(1, ["🂢"]),
        joined(1),
        played(2, ["🂣"]),
        played(3, ["🂥"]),
        joined(2),
        played(2, ["🂦"]),
        joined(0, true),
      ],
      4,
    );
    expect(tricks!.map((t) => t.joined)).toEqual([[1], [2]]);
  });

  it("is null before any round", () => {
    expect(tricksFromChat([played(0, ["🂡"])], 4)).toBeNull();
  });
});

describe("ddzRows", () => {
  const play = (
    id: number,
    cards: string[],
  ): { id: number; cards: string[] } => ({
    id,
    cards,
  });
  const pass = (id: number): { id: number; cards: null } => ({
    id,
    cards: null,
  });

  it("ends a trick after two passes and wraps a long one onto more rows", () => {
    const { rows, cells } = ddzRows(
      [
        // Trick 1: 0 leads, 1 beats, 2 beats, 0 passes, 1 beats, 2 and 0 pass.
        play(0, ["🂣"]),
        play(1, ["🂤"]),
        play(2, ["🂥"]),
        pass(0),
        play(1, ["🂦"]),
        pass(2),
        pass(0),
        // Trick 2: 1 leads and wins.
        play(1, ["🂧"]),
        pass(2),
        pass(0),
      ],
      false,
      [0, 1, 2],
    );
    // Seat order, left to right: trick 2 starts at 1's column and wraps.
    expect(rows.map((r) => r.num)).toEqual([1, null, null, 2, null]);
    expect(rows.map((r) => r.plays.map((p) => p.id))).toEqual([
      [0, 1, 2],
      [0, 1, 2],
      [0],
      [1, 2],
      [0],
    ]);
    expect(rows[1].plays[0].pass).toBe(true);
    // The winner's cell: 1's last play, in the second row.
    expect(rows.map((r) => [r.winner, r.done])).toEqual([
      [null, false],
      [1, true],
      [null, false],
      [1, true],
      [null, false],
    ]);
    expect(cells[4]).toEqual({ trick: 1, player: 1 });
  });

  it("ends the last trick with the round", () => {
    const { rows } = ddzRows(
      [play(2, ["🂣"]), pass(0), play(1, ["🂤"])],
      true,
      [0, 1, 2],
    );
    // 2 leads alone on the first row; 0 and 1 wrap onto the second.
    expect(rows.map((r) => r.plays.map((p) => p.id))).toEqual([[2], [0, 1]]);
    expect(rows[1].winner).toBe(1);
    expect(rows[1].done).toBe(true);
  });

  it("reads the latest round from the chat", () => {
    const passed = (actor: number): Message =>
      line(actor, { type: "DdzPassed" });
    const rows = ddzRowsFromChat(
      [
        line(0, { type: "DdzMatchStarted", rounds: 3 }),
        played(0, ["🂡"]),
        line(0, { type: "DdzNextRound", round: 2 }),
        played(1, ["🂢"]),
        passed(2),
        passed(0),
      ],
      [0, 1, 2],
    );
    expect(rows!.map((r) => r.plays.map((p) => p.id))).toEqual([[1, 2], [0]]);
    expect(rows![0].winner).toBe(1);
  });
});
