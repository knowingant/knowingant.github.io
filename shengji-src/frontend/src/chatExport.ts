import { cardLookup } from "./util/cardHelpers";

/// Chat export: card characters become `A♣` text, and the clipboard copy
/// carries the suit colours too.

const FILLED: { [suit: string]: string } = {
  "♢": "♦",
  "♡": "♥",
  "♤": "♠",
  "♧": "♣",
};

const FOUR_COLOR: { [suit: string]: string } = {
  "♦": "#1933f9",
  "♥": "#bb0313",
  "♠": "#000000",
  "♣": "#477e1b",
  LJ: "#000000",
  BJ: "#bb0313",
};
const TWO_COLOR: { [suit: string]: string } = {
  ...FOUR_COLOR,
  "♦": "#bb0313",
  "♣": "#000000",
};

type Piece = { text: string; color?: string };

const escapeHtml = (s: string): string =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/// Split a line into plain and coloured pieces.
const pieces = (line: string, fourColor: boolean): Piece[] => {
  const colors = fourColor ? FOUR_COLOR : TWO_COLOR;
  const out: Piece[] = [];
  const push = (text: string, color?: string): void => {
    const last = out[out.length - 1];
    if (last !== undefined && last.color === color) {
      last.text += text;
    } else {
      out.push({ text, color });
    }
  };
  for (const ch of Array.from(line)) {
    const info = cardLookup[ch];
    if (ch === "🂠") {
      push("?");
    } else if (info !== undefined && info.typ === "🃟") {
      push("LJ", colors.LJ);
    } else if (info !== undefined && info.typ === "🃏") {
      push("BJ", colors.BJ);
    } else if (info !== undefined) {
      const suit = FILLED[info.typ] ?? info.typ;
      push(`${info.number}${suit}`, colors[suit]);
    } else if (ch in FILLED) {
      push(FILLED[ch], colors[FILLED[ch]]);
    } else if (ch in colors && ch.length === 1) {
      push(ch, colors[ch]);
    } else {
      push(ch);
    }
  }
  return out;
};

export const exportPlain = (lines: string[]): string =>
  lines
    .map((l) =>
      pieces(l, true)
        .map((p) => p.text)
        .join(""),
    )
    .join("\n");

export const exportHtml = (lines: string[], fourColor: boolean): string => {
  const body = lines
    .map((l) =>
      pieces(l, fourColor)
        .map((p) =>
          p.color === undefined
            ? escapeHtml(p.text)
            : `<span style="color:${p.color}">${escapeHtml(p.text)}</span>`,
        )
        .join(""),
    )
    .join("<br>");
  return `<div style="font-family:monospace">${body}</div>`;
};
