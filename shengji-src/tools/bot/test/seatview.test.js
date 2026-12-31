import test from "node:test";
import assert from "node:assert/strict";
import { makeCard, SMALL_JOKER, BIG_JOKER } from "../cards.js";
import { attackerPoints, combos, followChoices, noteVoids, parseCards, shorts, showCards, tractors } from "../seatview.js";

const D2 = { Standard: { suit: "♢", number: "2" } };

test("card notation", () => {
  assert.equal(shorts(parseCards("KKs 10h, HJHJ lj")), "Ks Ks 10h HJ HJ LJ");
  assert.equal(shorts(parseCards("1010d")), "10d 10d");
  assert.throws(() => parseCards("11h"));
  assert.throws(() => parseCards("Kx"));
  assert.throws(() => parseCards(""));
});

test("a hand is grouped by effective suit, high to low", () => {
  assert.equal(showCards(parseCards("3d 2s 2d HJ HJ As 10s 10s"), D2), "T(5): HJ HJ 2d 2s 3d | S(3): As 1010s");
  assert.equal(shorts(parseCards(showCards(parseCards("JJh Jh"), D2).split(": ")[1])), "Jh Jh Jh");
});

test("tractors skip the trump number and run through the top trumps", () => {
  const t4 = { Standard: { suit: "♢", number: "4" } };
  assert.deepEqual(tractors(parseCards("33s 55s"), t4).map(shorts), ["3s 3s 5s 5s"]);
  assert.deepEqual(tractors(parseCards("AAd 22s 22d LJ LJ"), D2).map(shorts), ["Ad Ad 2s 2s 2d 2d LJ LJ"]);
  assert.deepEqual(tractors(parseCards("LJ LJ HJ HJ"), D2).map(shorts), ["LJ LJ HJ HJ"]);
  assert.deepEqual(tractors(parseCards("22s 22h"), D2), []);
  assert.deepEqual(tractors(parseCards("33s 55s"), D2), []);
  assert.deepEqual(tractors(parseCards("22s LJ LJ"), { NoTrump: { number: "2" } }).map(shorts), ["2s 2s LJ LJ"]);
});

test("follow choices", () => {
  const hand = parseCards("Ks 5s 5s 3h 4h 2s");
  assert.deepEqual(followChoices(hand, 1, D2, "Spades").map(shorts).sort(), ["5s", "Ks"]);
  assert.deepEqual(followChoices(hand, 3, D2, "Spades").map(shorts), ["Ks 5s 5s"]);
  assert.equal(followChoices(hand, 4, D2, "Spades").length, 3);
  assert.equal(followChoices(hand, 1, D2, "Clubs").length, 5);
  assert.equal(combos(parseCards("As Ks Qs Js 10s 9s"), 3, 5), null);
});

test("voids come only from plays off suit", () => {
  const voids = {};
  noteVoids(voids, { trick_format: { suit: "Spades" }, played_cards: [
    { id: 0, cards: parseCards("As") }, { id: 1, cards: parseCards("3s") },
    { id: 2, cards: parseCards("2s") }, { id: 3, cards: parseCards("3h") }] }, D2);
  assert.deepEqual(Object.keys(voids), ["2", "3"]);
});

test("a finished trick on the table counts for the attackers", () => {
  const play = {
    propagated: { players: [0, 1, 2, 3].map((id) => ({ id })) }, landlords_team: [0, 2],
    points: { 1: parseCards("Ks"), 0: parseCards("Kh") }, penalties: {},
    trick: { played_cards: [{ id: 1, cards: parseCards("10h") }], player_queue: [], current_winner: 1 },
  };
  assert.equal(attackerPoints(play), 20);
  assert.equal(attackerPoints({ ...play, trick: { ...play.trick, current_winner: 0 } }), 10);
});
