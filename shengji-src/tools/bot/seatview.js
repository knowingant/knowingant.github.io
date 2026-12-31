// Pure helpers for seat.js: card notation, tractors, legal follows and the
// text Claude reads. No I/O.

import {
  UNKNOWN, cardOrder, effectiveSuit, handCards, makeCard, minusCards,
  parseCard, parseTrump, points, sortCards, SMALL_JOKER, BIG_JOKER,
} from "./cards.js";

const LETTER = { Spades: "s", Hearts: "h", Diamonds: "d", Clubs: "c" };
const NAME = { s: "Spades", h: "Hearts", d: "Diamonds", c: "Clubs" };
const GROUPS = ["Trump", "Spades", "Hearts", "Clubs", "Diamonds"];

export function short(card) {
  const p = parseCard(card);
  if (!p) return "?";
  if (p.kind === "small_joker") return "LJ";
  if (p.kind === "big_joker") return "HJ";
  if (p.kind === "unknown") return "?";
  return p.number + LETTER[p.suit];
}
export const shorts = (cards) => cards.map(short).join(" ");

/// "KKs 10h HJ" -> wire cards. "KKs" is two kings of spades.
export function parseCards(text) {
  const out = [];
  for (const raw of text.trim().split(/[\s,]+/).filter(Boolean)) {
    const t = raw.toUpperCase();
    if (/^(HJ|LJ)+$/.test(t)) {
      for (const j of t.match(/HJ|LJ/g)) out.push(j === "HJ" ? BIG_JOKER : SMALL_JOKER);
      continue;
    }
    const m = /^((?:10|[2-9JQKA])+)([SHDC])$/.exec(t);
    if (!m) throw new Error(`can't read card "${raw}" (write 10h, KKs, LJ, HJ)`);
    for (const n of m[1].match(/10|[2-9JQKA]/g)) out.push(makeCard(NAME[m[2].toLowerCase()], n));
  }
  if (out.length === 0) throw new Error("no cards given");
  return out;
}

/// Cards in `cards` that are not in `from` (with multiplicity).
export const missing = (cards, from) => minusCards(cards, from);

function groupBy(cards, trump) {
  const g = {};
  for (const c of sortCards(cards, trump).reverse()) (g[effectiveSuit(c, trump)] ??= []).push(c);
  return g;
}

/// "T(9): HJ 2h AAh | S(3): KKs 5s", high to low, copies joined.
export function showCards(cards, trump) {
  const g = groupBy(cards, trump);
  const out = [];
  for (const k of GROUPS) {
    if (!g[k]) continue;
    const seen = new Map();
    for (const c of g[k]) seen.set(c, (seen.get(c) ?? 0) + 1);
    const parts = [...seen].map(([c, n]) => {
      const s = short(c);
      if (n === 1) return s;
      return /J$/.test(s) && s.length === 2 && !/^J/.test(s) ? Array(n).fill(s).join(" ") : s.slice(0, -1).repeat(n) + s.slice(-1);
    });
    out.push(`${k === "Trump" ? "T" : LETTER[k].toUpperCase()}(${g[k].length}): ${parts.join(" ")}`);
  }
  return out.join(" | ");
}

/// Strength steps within one effective suit, so tractors can skip the trump
/// number. Off-suit trump-number cards share a step.
function step(card, trump) {
  const t = parseTrump(trump);
  const p = parseCard(card);
  const ranks = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"].filter((r) => r !== t.number);
  const top = effectiveSuit(card, trump) === "Trump" && t.suit === null ? 0 : ranks.length;
  if (p.kind === "suited" && p.number !== t.number) return ranks.indexOf(p.number);
  const special = t.suit === null ? ["num"] : ["num", "trumpnum"];
  if (t.number === null) special.length = 0;
  if (p.kind === "small_joker") return top + special.length;
  if (p.kind === "big_joker") return top + special.length + 1;
  return top + (t.suit !== null && p.suit === t.suit ? 1 : 0);
}

/// Runs of two or more consecutive pairs in hand.
export function tractors(hand, trump) {
  const out = [];
  for (const cards of Object.values(groupBy(hand, trump))) {
    const pairs = new Map();
    for (const c of new Set(cards)) {
      if (cards.filter((x) => x === c).length >= 2 && !pairs.has(step(c, trump))) pairs.set(step(c, trump), c);
    }
    let run = [];
    for (const s of [...pairs.keys(), Infinity].sort((a, b) => a - b)) {
      if (run.length && s !== run[run.length - 1] + 1) {
        if (run.length > 1) out.push(run.map((x) => pairs.get(x)).flatMap((c) => [c, c]));
        run = [];
      }
      run.push(s);
    }
  }
  return out;
}

/// Distinct `n`-card choices, or null when there are more than `max`.
export function combos(cards, n, max) {
  const kinds = [...new Set(cards)].map((c) => [c, cards.filter((x) => x === c).length]);
  const out = [];
  const go = (i, left, acc) => {
    if (out.length > max) return;
    if (left === 0) { out.push(acc); return; }
    if (i === kinds.length) return;
    for (let k = Math.min(left, kinds[i][1]); k >= 0; k--) go(i + 1, left - k, [...acc, ...Array(k).fill(kinds[i][0])]);
  };
  go(0, n, []);
  return out.length > max ? null : out;
}

/// What may be played on a lead of `n` cards in `suit`: `all` candidates to
/// check with the server, or null when there are too many to list.
export function followChoices(hand, n, trump, suit, max = 24) {
  const same = hand.filter((c) => effectiveSuit(c, trump) === suit);
  if (same.length <= n) {
    const fill = combos(minusCards(hand, same), n - same.length, max);
    return fill && fill.map((f) => [...same, ...f]);
  }
  return combos(same, n, max);
}

/// Who is known to be out of what, from plays everyone saw.
export function noteVoids(voids, trick, trump) {
  const played = trick.played_cards || [];
  if (!played.length || !trick.trick_format) return;
  const suit = trick.trick_format.suit;
  for (const p of played.slice(1)) {
    if (p.cards.some((c) => c === UNKNOWN)) continue;
    if (p.cards.some((c) => effectiveSuit(c, trump) !== suit)) (voids[p.id] ??= new Set()).add(suit);
  }
}

export const nameOf = (p, id) => p.players.find((x) => x.id === id)?.name ?? `#${id}`;

export function showTrump(trump) {
  const t = parseTrump(trump);
  return `${t.number ?? "-"}${t.suit ? LETTER[t.suit] : " no-trump suit"}`;
}

export function showTrick(trick, p, me) {
  const who = (id) => (id === me ? "me" : nameOf(p, id));
  const plays = trick.played_cards.map((x) =>
    `${who(x.id)} ${shorts(x.cards)}${x.bad_throw_cards?.length ? ` (failed throw of ${shorts(x.bad_throw_cards)})` : ""}`);
  const pts = trick.played_cards.flatMap((x) => x.cards).reduce((a, c) => a + points(c), 0);
  return { plays: plays.join(" > "), pts, winner: trick.current_winner == null ? null : who(trick.current_winner) };
}

export function partnerOf(p, me) {
  const i = p.players.findIndex((x) => x.id === me);
  return p.players.length === 4 && i >= 0 ? p.players[(i + 2) % 4].id : null;
}

export function attackerPoints(play) {
  let n = 0;
  for (const pl of play.propagated.players) {
    if (play.landlords_team.includes(pl.id)) continue;
    n += (play.points[String(pl.id)] || []).reduce((a, c) => a + points(c), 0);
  }
  // A finished trick still on the table is not credited yet.
  const t = play.trick;
  if (t.played_cards.length && !t.player_queue.length && !play.landlords_team.includes(t.current_winner)) {
    n += t.played_cards.flatMap((x) => x.cards).reduce((a, c) => a + points(c), 0);
  }
  for (const [id, x] of Object.entries(play.penalties || {})) {
    n += play.landlords_team.includes(Number(id)) ? x : -x;
  }
  return n;
}

export function clockLine(p, me, now = null) {
  const c = p.clock;
  if (!p.time_control?.enabled || !c?.banks?.length) return "untimed";
  const mine = nameOf(p, me);
  return "clock " + c.banks.map((b) => {
    let ms = b.remaining_ms;
    if (now !== null && c.step?.owner === b.owner) ms = Math.max(0, ms - Math.max(0, now - c.step.started_ms - (p.time_control.delay_seconds || 0) * 1000));
    return `${b.owner === mine ? "me" : b.owner} ${Math.round(ms / 1000)}s`;
  }).join(", ");
}

export function playText(play, me, { voids, history, legal, example, lead, now }) {
  const p = play.propagated;
  const hand = handCards(play.hands, me).filter((c) => c !== UNKNOWN);
  const out = [...history];
  const attack = !play.landlords_team.includes(me);
  out.push(`trump ${showTrump(play.trump)} | I ${attack ? "attack" : "defend"} | attackers ${attackerPoints(play)} pts | ${clockLine(p, me, now)}`);
  if (lead) out.push("MY LEAD");
  else {
    const t = showTrick(play.trick, p, me);
    out.push(`MY PLAY (${play.trick.played_cards.length + 1} of ${p.players.length}): ${t.plays} | winning: ${t.winner} | ${t.pts} pts on table`);
  }
  out.push(`hand ${showCards(hand, play.trump)}`);
  const tr = lead ? tractors(hand, play.trump) : [];
  if (tr.length) out.push(`tractors ${tr.map(shorts).join(" ; ")}`);
  if (legal) out.push(`legal ${legal.map(shorts).join(" ; ")}`);
  if (example) out.push(`one legal play (many more): ${shorts(example)}`);
  if (play.unseen) {
    out.push(`unseen ${showCards(play.unseen.flatMap((g) => g.cards), play.trump) || "none"}`);
  }
  const v = Object.entries(voids).filter(([id]) => Number(id) !== me)
    .map(([id, s]) => `${nameOf(p, Number(id))} ${[...s].map((x) => (x === "Trump" ? "T" : LETTER[x].toUpperCase())).join("")}`);
  if (v.length) out.push(`void ${v.join(", ")}`);
  return out.join("\n");
}

export { cardOrder };
