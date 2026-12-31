#!/usr/bin/env node
// Lets Claude Code play one Tractor seat. `join` starts a background process
// that holds the websocket, draws, clears forced plays and keeps the time;
// the other commands talk to it and block until the next decision.
// See SEAT.md.

import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import WebSocket from "ws";
import { UNKNOWN, handCards, minusCards } from "./cards.js";
import { drawLandlord, phaseOf } from "./decide.js";
import {
  clockLine, followChoices, missing, nameOf, noteVoids, parseCards,
  partnerOf, playText, short, shorts, showCards, showTrick, showTrump,
} from "./seatview.js";

const LIVE = "https://knowingant-shengji.duckdns.org";
const DIR = path.join(os.homedir(), ".shengji-seat");
/// Below the Bash tool's default 2-minute limit.
const MAX_WAIT_MS = 100_000;
/// How long others get to outbid before our seat picks up the bottom.
const PICKUP_AFTER_MS = 8_000;

const sock = (name) => path.join(DIR, `${name}.sock`);

// ---------------------------------------------------------------------------
// Background process

class Seat {
  constructor(o) {
    this.o = o;
    this.me = null;
    this.state = null;
    this.decision = null; // {key, text}
    this.waiters = [];
    this.queued = null; // cards to play as soon as it is our turn
    this.chain = []; // leads to make while we keep winning
    this.sent = null; // {key, cards, resolve}
    this.history = [];
    this.voids = {};
    this.round = null;
    this.trickSeen = null;
    this.passed = null;
    this.timers = {};
    this.stats = { decisions: 0, ms: 0, max: 0, forced: 0, chained: 0 };
    this.serial = 0;
  }

  log(s) { console.log(`${new Date().toISOString().slice(11, 23)} ${s}`); }

  connect() {
    const ws = new WebSocket(this.o.host.replace(/^http/, "ws") + "/api");
    this.ws = ws;
    ws.on("open", () => ws.send(JSON.stringify({
      room_name: this.o.room, token: this.o.token, disable_compression: true, room_type: "Standard",
    })));
    ws.on("message", (d) => {
      let m;
      try { m = JSON.parse(d.toString("utf8")); } catch { return; }
      this.onMessage(m);
    });
    ws.on("error", (e) => this.log(`socket error: ${e.message}`));
    ws.on("close", () => {
      if (this.dead) return;
      this.log("disconnected, retrying");
      setTimeout(() => this.connect(), 1000);
    });
  }

  send(action) {
    this.log(`send ${JSON.stringify(action)}`);
    if (this.ws.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify({ Action: action }));
  }

  async rpc(type, body) {
    const r = await fetch(`${this.o.host}/api/rpc`, {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ type, ...body }),
    });
    if (!r.ok) throw new Error(`rpc ${type}: ${r.status}`);
    return r.json();
  }

  onMessage(m) {
    if (m.Joined) {
      this.me = m.Joined.player_ids[0];
      this.log(`joined as ${m.Joined.username} (${this.me})`);
      this.update();
    } else if (m.State) {
      this.state = m.State.state;
      this.serial += 1;
      this.update();
    } else if (m.Error) {
      this.log(`server: ${m.Error}`);
      if (/not signed in/i.test(m.Error)) this.stop("the server rejected the token; save a fresh one");
      else if (this.sent) {
        const s = this.sent;
        this.sent = null;
        this.chain = [];
        s.resolve?.(`REJECTED ${s.label}: ${m.Error}`);
        if (!s.resolve) this.update();
      }
    } else if (m.Kicked) {
      this.stop("kicked, or signed in to this seat from somewhere else");
    } else if (m.Broadcast) {
      const v = m.Broadcast.data?.variant;
      if (["GameFinished", "MatchFinished", "MatchStarted", "GameEndedAutomatically", "RanOutOfTime"].includes(v?.type)) {
        this.history.push(`* ${m.Broadcast.message}`);
      }
    }
  }

  stop(why) {
    this.dead = why;
    this.log(`stopping: ${why}`);
    this.setDecision(`dead`, `STOPPED: ${why}`);
    this.ws.close();
    setTimeout(() => process.exit(0), 300);
  }

  setDecision(key, text) {
    if (this.decision?.key === key) { this.decision.text = text; return; }
    this.decision = { key, text, at: Date.now() };
    if (!this.dead) this.log(`decision ${key}`);
    const w = this.waiters;
    this.waiters = [];
    for (const f of w) f();
  }

  clearDecision() { this.decision = null; }

  /// Run `f` once per `key`, after `ms`.
  later(slot, key, ms, f) {
    const t = this.timers[slot];
    if (t?.key === key) return;
    clearTimeout(t?.id);
    this.timers[slot] = { key, id: setTimeout(f, ms) };
  }

  takeHistory() {
    const h = this.history;
    this.history = [];
    return h;
  }

  now() {
    const c = this.state?.[phaseOf(this.state)]?.propagated?.clock;
    // Server time at the last state, plus the time since it arrived.
    if (this.nowFor !== this.serial) { this.nowFor = this.serial; this.arrived = Date.now(); }
    return c?.now_ms ? c.now_ms + (Date.now() - this.arrived) : null;
  }

  update() {
    if (!this.state || this.me === null || this.dead) return;
    this.now();
    const phase = phaseOf(this.state);
    const s = this.state[phase];
    const seated = s.propagated.players.some((p) => p.id === this.me);
    if (phase !== this.lastPhase) {
      this.lastPhase = phase;
      this.sent?.resolve?.(null);
      this.sent = null;
      this.queued = null;
      this.chain = [];
      this.clearDecision();
      if (phase === "Draw") { this.voids = {}; this.trickSeen = null; this.passed = null; this.kitty = null; }
    }
    if (!seated) return this.clearDecision();
    if (phase === "Initialize") this.onLobby(s);
    else if (phase === "Draw") this.onDraw(s);
    else if (phase === "Exchange") this.onExchange(s);
    else if (phase === "Play") this.onPlay(s);
  }

  // --- lobby

  onLobby(s) {
    const p = s.propagated;
    if ((p.num_games_finished ?? 0) > 0) {
      this.setDecision(`between:${p.num_games_finished}`, "ROUND OVER. Next round starts when someone clicks Start.");
      return;
    }
    // Vote only after a person has: changing a setting clears the votes.
    const votes = p.start_votes || [];
    if (votes.length && !votes.includes(this.me)) this.later("vote", `v${this.serial}`, 300, () => this.send("StartGame"));
  }

  lobbyText(s) {
    const p = s.propagated;
    const tc = p.time_control ?? {};
    return [
      `lobby: ${p.players.map((x) => `${x.name}${x.id === this.me ? " (me)" : ""} rank ${x.level}`).join(", ")}`,
      `partner: ${partnerOf(p, this.me) === null ? "waiting for four players" : nameOf(p, partnerOf(p, this.me))} | first to ${p.first_to_rank} | autocounter ${p.autocounter ?? "Low"} | ` +
        `time ${tc.enabled ? `${tc.seconds_per_round ?? 120}s per round, delay ${tc.delay_seconds}s` : "off"} | rated ${p.rated ? "ON" : "off"}`,
    ].join("\n");
  }

  // --- draw and bids

  async onDraw(s) {
    const p = s.propagated;
    const left = s.deck.length;
    if (left > 0 && p.players[s.position]?.id === this.me) {
      const ms = Math.min(p.autodraw_speed_ms ?? 250, 500);
      this.later("draw", `${p.round_key}:${left}`, ms, () => this.send("DrawCard"));
    }
    if (left === 0 && !s.revealed_cards) {
      const bids = s.bids || [];
      if (bids.length && drawLandlord(s) === this.me) {
        this.later("pickup", `${p.round_key}:${bids.length}`, PICKUP_AFTER_MS, () => this.send("PickUpKitty"));
      }
    }
    if (left === 0 && !(s.bids || []).length && p.landlord === this.me && !p.time_control?.enabled) {
      this.later("reveal", `${p.round_key}:${s.revealed_cards}:${!!s.autobid}`, PICKUP_AFTER_MS, () =>
        this.send(s.autobid ? "PickUpKitty" : "RevealCard"));
    }
    const serial = this.serial;
    const hand = handCards(s.hands, this.me);
    let options = [];
    try {
      const r = await this.rpc("FindValidBids", {
        id: this.me, bids: s.bids || [], hands: s.hands, players: p.players, landlord: p.landlord ?? null, epoch: 0,
        bid_policy: p.bid_policy ?? "JokerOrHigherSuit",
        bid_reinforcement_policy: p.bid_reinforcement_policy ?? "ReinforceWhileWinning",
        joker_bid_policy: p.joker_bid_policy ?? "BothTwoOrMore", num_decks: s.num_decks,
      });
      options = r.results || [];
    } catch (e) { this.log(e.message); }
    if (this.serial !== serial || phaseOf(this.state) !== "Draw") return;
    const names = options.map((b) => Array(b.count).fill(short(b.card)).join(" ")).sort();
    this.bidOptions = options;
    const last = (s.bids || []).at(-1);
    const all = left === 0 ? "all" : "drawing";
    const key = `bid:${(s.bids || []).length}:${names.join(",")}:${all}`;
    if (!names.length || this.passed === key || s.revealed_cards) return this.clearDecision();
    const level = p.players.find((x) => x.id === (p.landlord ?? this.me))?.level;
    const trump = { NoTrump: { number: level === "NT" ? null : level } };
    this.setDecision(key, [
      ...this.takeHistory(),
      `BID or pass | level ${level} | leader ${p.landlord == null ? "undecided (winning bidder leads)" : nameOf(p, p.landlord)} | partner ${nameOf(p, partnerOf(p, this.me))} | ${left} cards left to draw`,
      `current bid: ${last ? `${nameOf(p, last.id)} ${Array(last.count).fill(short(last.card)).join(" ")}` : "none"}`,
      `hand(${hand.length}) ${showCards(hand, trump)}`,
      `can bid ${names.join(" ; ")}`,
    ].join("\n"));
  }

  // --- the bottom

  onExchange(s) {
    const p = s.propagated;
    if (s.exchanger !== this.me || s.finalized) return this.clearDecision();
    if (this.burying) {
      const full = s.kitty.length === s.kitty_size && !missing(s.kitty, this.burying).length;
      if (full) {
        this.kitty = this.burying;
        this.burying = null;
        if (p.kitty_theft_policy === "AllowKittyTheft") this.send("PutDownKitty");
        this.send("BeginPlay");
      }
      return;
    }
    const kitty = s.kitty.filter((c) => c !== UNKNOWN);
    const hand = [...handCards(s.hands, this.me), ...kitty];
    this.setDecision(`bury:${p.round_key}`, [
      ...this.takeHistory(),
      `BURY ${s.kitty_size} cards (40s) | trump ${showTrump(s.trump)} | partner ${nameOf(p, partnerOf(p, this.me))}`,
      `picked up ${shorts(kitty)}`,
      `all ${showCards(hand, s.trump)}`,
    ].join("\n"));
  }

  bury(cards) {
    const s = this.state.Exchange;
    if (!s || s.exchanger !== this.me) return "not burying now";
    const hand = handCards(s.hands, this.me);
    const lack = missing(cards, [...hand, ...s.kitty]);
    if (lack.length) return `REJECTED: you don't have ${shorts(lack)}`;
    if (cards.length !== s.kitty_size) return `REJECTED: that is ${cards.length} cards, bury ${s.kitty_size}`;
    this.burying = cards;
    this.clearDecision();
    for (const c of minusCards(s.kitty, cards)) this.send({ MoveCardToHand: c });
    for (const c of minusCards(cards, s.kitty)) this.send({ MoveCardToKitty: c });
    this.onExchange(s);
    return null;
  }

  // --- play

  noteTrick(trick, s) {
    if (!trick?.played_cards?.length) return;
    noteVoids(this.voids, trick, s.trump);
    if ((trick.player_queue || []).length) return;
    const id = JSON.stringify(trick.played_cards);
    if (id === this.trickSeen) return;
    this.trickSeen = id;
    const t = showTrick(trick, s.propagated, this.me);
    this.history.push(`- ${t.plays} => ${t.winner}${t.pts ? ` +${t.pts}` : ""}`);
  }

  async onPlay(s) {
    const p = s.propagated;
    if (s.last_trick) this.noteTrick(s.last_trick, s);
    this.noteTrick(s.trick, s);
    const hand = handCards(s.hands, this.me).filter((c) => c !== UNKNOWN);
    const queue = s.trick.player_queue || [];
    const played = s.trick.played_cards || [];
    const over = s.game_ended_early || (p.players.every((x) => !Object.keys(s.hands.hands[String(x.id)] || {}).length) && !played.length);
    if (over) {
      this.setDecision(`over:${p.round_key}`, [...this.takeHistory(), "ROUND OVER. Say how it went; the next round starts when someone clicks Start."].join("\n"));
      return;
    }
    if (!queue.length && played.length && !p.time_control?.enabled && played.at(-1).id === this.me) {
      this.later("end", `${p.round_key}:${hand.length}`, 1500, () => this.send("EndTrick"));
    }
    if (this.sent) {
      if (hand.length === this.sent.size) return; // not applied yet
      const mine = played.find((x) => x.id === this.me);
      if (mine?.bad_throw_cards?.length) {
        this.chain = [];
        this.history.push(`* my throw failed: ${shorts(mine.cards)} was played`);
      }
      const r = this.sent.resolve;
      this.sent = null;
      this.clearDecision();
      r?.(null);
    }
    if (!hand.length) return this.clearDecision();
    const myTurn = queue[0] === this.me;
    const leading = played.length === 0 ? myTurn : !queue.length && s.trick.current_winner === this.me;
    if (!myTurn && !leading) return this.clearDecision();

    if (leading) {
      if (!this.queued && this.chain.length) {
        this.queued = this.chain.shift();
        this.stats.chained += 1;
      }
      if (this.queued) {
        if (myTurn) this.playNow(this.queued, hand);
        return;
      }
      const key = `lead:${hand.length}`;
      if (this.decision?.key !== key) this.setDecision(key, "");
      this.view = { lead: true, legal: null };
      return;
    }

    this.chain = [];
    this.queued = null;
    const key = `follow:${hand.length}`;
    if (this.decision?.key === key || this.checking === key) return;
    this.checking = key;
    const legal = await this.legalFollows(s, hand, played[0].cards.length);
    this.checking = null;
    if (phaseOf(this.state) !== "Play" || this.sent) return;
    if (this.state.Play.trick.player_queue?.[0] !== this.me) return;
    if (legal?.length === 1) {
      this.stats.forced += 1;
      this.playNow(legal[0], hand);
      return;
    }
    // Too many to list: show one that is legal.
    const example = legal ? null : await this.suggest(s);
    if (this.sent || this.state.Play?.trick.player_queue?.[0] !== this.me) return;
    this.view = { lead: false, legal: played[0].cards.length > 1 ? legal : null, example };
    this.setDecision(key, "");
  }

  async legalFollows(s, hand, n) {
    const all = followChoices(hand, n, s.trump, s.trick.trick_format?.suit);
    if (!all || all.length === 1 || n === 1) return all;
    try {
      const ok = await Promise.all(all.map((cards) => this.rpc("CanPlayCards", {
        trick: s.trick, id: this.me, hands: s.hands, cards,
        trick_draw_policy: s.propagated.trick_draw_policy ?? "NoProtections",
        compound_formats: s.propagated.compound_formats ?? {},
      })));
      const legal = all.filter((_, i) => ok[i].playable);
      return legal.length ? legal : null;
    } catch (e) { this.log(e.message); return null; }
  }

  async suggest(s) {
    try {
      const r = await this.rpc("SuggestPlay", {
        trick: s.trick, hands: s.hands, player_id: this.me,
        trick_draw_policy: s.propagated.trick_draw_policy ?? "NoProtections",
        bomb_policy: s.propagated.bomb_policy ?? "NoBombs", suit_choice: 0,
      });
      return r.cards ?? null;
    } catch (e) { this.log(e.message); return null; }
  }

  playNow(cards, hand, resolve) {
    this.queued = null;
    this.sent = { cards, label: shorts(cards), size: hand.length, resolve };
    this.send({ PlayCards: cards });
  }

  /// The text for the current decision, built when it is read so the clock
  /// and history are current.
  text() {
    const s = this.state?.Play;
    if (s && /^(lead|follow):/.test(this.decision.key)) {
      return playText(s, this.me, { voids: this.voids, history: this.takeHistory(), now: this.now(), ...this.view });
    }
    return this.decision.text;
  }

  // --- commands

  async wait() {
    const end = Date.now() + MAX_WAIT_MS;
    while (!this.decision) {
      const left = end - Date.now();
      if (left <= 0) return "nothing to decide yet; run: wait";
      await new Promise((r) => {
        const t = setTimeout(r, left);
        this.waiters.push(() => { clearTimeout(t); r(); });
      });
    }
    return this.text();
  }

  record() {
    if (!this.decision) return;
    const ms = Date.now() - this.decision.at;
    this.stats.decisions += 1;
    this.stats.ms += ms;
    this.stats.max = Math.max(this.stats.max, ms);
    this.log(`answered ${this.decision.key} in ${ms} ms`);
  }

  async command(cmd, text) {
    if (cmd === "wait") return this.wait();
    if (cmd === "status") {
      const phase = phaseOf(this.state);
      if (!phase) return "connecting";
      const s = this.state[phase];
      const st = this.stats;
      return [
        phase === "Initialize" ? this.lobbyText(s) : `${phase} | ${clockLine(s.propagated, this.me, this.now())}`,
        `answered ${st.decisions}, average ${st.decisions ? (st.ms / st.decisions / 1000).toFixed(1) : 0}s, slowest ${(st.max / 1000).toFixed(1)}s, forced ${st.forced}, queued leads ${st.chained}`,
      ].join("\n");
    }
    if (cmd === "ready") {
      if (phaseOf(this.state) === "Play") this.send("StartNewGame");
      else this.send("StartGame");
      this.clearDecision();
      return this.wait();
    }
    if (cmd === "pass") {
      if (!this.decision?.key.startsWith("bid:")) return this.wait();
      this.record();
      this.passed = this.decision.key;
      this.clearDecision();
      return this.wait();
    }
    if (cmd === "bid") {
      const cards = parseCards(text);
      const ok = this.bidOptions?.find((b) => b.card === cards[0] && b.count === cards.length && cards.every((c) => c === cards[0]));
      if (phaseOf(this.state) !== "Draw" || !ok) return `REJECTED: can't bid ${shorts(cards)} now`;
      this.record();
      this.clearDecision();
      this.send({ Bid: [ok.card, ok.count] });
      await new Promise((r) => setTimeout(r, 300));
      return this.wait();
    }
    if (cmd === "bury") {
      const at = this.decision;
      const err = this.bury(parseCards(text));
      if (err) return err;
      if (at) this.log(`buried in ${Date.now() - at.at} ms`);
      return this.wait();
    }
    if (cmd === "play") {
      const [first, ...rest] = text.split("/").map(parseCards);
      const s = this.state?.Play;
      if (!s) return "REJECTED: not in play";
      if (!this.decision || !/^(lead|follow):/.test(this.decision.key)) return "REJECTED: not your play; run: wait";
      const hand = handCards(s.hands, this.me).filter((c) => c !== UNKNOWN);
      const lack = missing([first, ...rest].flat(), hand);
      if (lack.length) return `REJECTED: you don't have ${shorts(lack)}`;
      this.record();
      const lead = this.decision.key.startsWith("lead:");
      this.chain = rest;
      if (lead && s.trick.player_queue?.[0] !== this.me) {
        // We won the trick but it is still on the table.
        this.queued = first;
        this.clearDecision();
        return this.wait();
      }
      const err = await new Promise((r) => {
        this.playNow(first, hand, r);
        setTimeout(() => r("no answer from the server; run: wait"), 5000).unref();
      });
      return err ?? this.wait();
    }
    if (cmd === "leave") {
      setTimeout(() => this.stop("left"), 50);
      return "left";
    }
    return `unknown command ${cmd}`;
  }
}

async function serve(o) {
  const seat = new Seat(o);
  if (o.dev) {
    const r = await fetch(`${o.host}/api/auth/dev_login`, {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ username: o.dev }),
    });
    if (!r.ok) throw new Error(`dev sign-in failed: ${r.status}`);
    o.token = (await r.json()).token;
  } else {
    o.token = fs.readFileSync(o.tokenFile, "utf8").trim().replace(/^"|"$/g, "");
  }
  const file = sock(o.name);
  fs.rmSync(file, { force: true });
  http.createServer(async (req, res) => {
    let body = "";
    for await (const c of req) body += c;
    let out;
    try {
      const { cmd, text } = JSON.parse(body);
      out = await seat.command(cmd, text);
    } catch (e) { out = `REJECTED: ${e.message}`; }
    res.end(out);
  }).listen(file, () => fs.chmodSync(file, 0o600));
  process.on("exit", () => fs.rmSync(file, { force: true }));
  seat.connect();
}

// ---------------------------------------------------------------------------
// Command line

function call(name, cmd, text = "") {
  return new Promise((resolve, reject) => {
    const req = http.request({ socketPath: sock(name), method: "POST" }, async (res) => {
      let out = "";
      for await (const c of res) out += c;
      resolve(out);
    });
    req.on("error", reject);
    req.end(JSON.stringify({ cmd, text }));
  });
}

async function main() {
  const args = process.argv.slice(2);
  const flags = {};
  const words = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith("--")) flags[args[i].slice(2)] = args[++i];
    else words.push(args[i]);
  }
  const name = flags.name ?? "claude";
  const [cmd, ...rest] = words;
  fs.mkdirSync(DIR, { recursive: true, mode: 0o700 });
  if (cmd === "serve") return serve(JSON.parse(flags.options));
  if (cmd === "join") {
    const room = (rest[0] ?? "").replace(/^.*#/, "");
    if (!/^[A-Za-z0-9_-]{16}$/.test(room)) throw new Error("give the room link or its 16-character name");
    const tokenFile = flags["token-file"] ?? path.join(DIR, "token");
    if (!flags.dev && !fs.existsSync(tokenFile)) throw new Error(`no token in ${tokenFile} (see SEAT.md)`);
    if (await call(name, "status").catch(() => null)) throw new Error("already in a room; run: leave");
    const o = { room, name, host: (flags.host ?? LIVE).replace(/\/$/, ""), tokenFile, dev: flags.dev };
    const log = fs.openSync(path.join(DIR, `${name}.log`), "a", 0o600);
    spawn(process.execPath, [fileURLToPath(import.meta.url), "serve", "--options", JSON.stringify(o)], {
      detached: true, stdio: ["ignore", log, log],
    }).unref();
    for (let i = 0; i < 40; i++) {
      await new Promise((r) => setTimeout(r, 150));
      const s = await call(name, "status").catch(() => "connecting");
      if (s !== "connecting") return console.log(s);
    }
    const file = path.join(DIR, `${name}.log`);
    throw new Error(`could not join: ${fs.readFileSync(file, "utf8").trim().split("\n").at(-1)} (log: ${file})`);
  }
  if (!cmd) throw new Error("commands: join wait bid pass bury play ready status leave");
  console.log(await call(name, cmd, rest.join(" ")).catch(() => "not in a room; run: join <room link>"));
}

main().catch((e) => { console.error(e.message); process.exit(1); });
