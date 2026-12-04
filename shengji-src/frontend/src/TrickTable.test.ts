import { tricksFromChat } from "./trickTableData";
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
