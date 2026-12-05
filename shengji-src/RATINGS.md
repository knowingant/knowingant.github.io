# Rating system

Ratings are per **match**, not per round. A match is "first to rank N":
everyone starts at rank 2 and the match ends the moment any player's rank
reaches N (N is a room setting, default 5, minimum 3). Only matches played
with the room's "Rated" setting on count.

Three independent ladders: `team` (Standard rooms, Tractor or Finding
Friends), `1v1` (1v1 rooms) and `ddz` (Fight the Landlord rooms, see the end).
Everyone starts at 1500.

Implemented in the `rating` crate (`shengji-rating`), applied by
`backend/src/ratings.rs`. The numbers below are pinned by that crate's
tests.

## The formula

Plain Elo with a K that grows with the match length and a
margin-of-victory term (80% result, 20% margin). No rating deviation, no volatility, no provisional
period: a change depends only on the ratings involved and the final result.

For each user `u` let

- `L_u` = levels climbed at the end of the match, i.e. `rank_u − 2` counted
  in ranks (`2→0, 3→1, …, A→12, NT→13`), capped at `T = N − 2` (a 3-level
  win can overshoot N; the overshoot doesn't count);
- `R_u` = rating before the match.

For every pair `(u, v)` of users on **different sides** (Tractor: the other
team; Finding Friends: every other player; 1v1: the other user):

```
margin  m_uv = (L_u − L_v) / T                       ∈ [−1, 1]
score   s_uv = 0.8 + 0.2·m_uv     if m_uv > 0        (a win is worth ≥ 0.8)
             = 0.2 + 0.2·m_uv     if m_uv < 0        (a loss is worth ≤ 0.2)
             = 0.5                if m_uv = 0
expected E_uv = 1 / (1 + 10^((R_v − R_u) / 2000))
```

The result is what counts; the margin moves a result's value by at most
20%. The user's change is the average over their
opponents:

```
Δ_u = K · mean_v (s_uv − E_uv)
K   = 24 · L                 for L ≤ 3 (first to rank 5 or less)
    = 72 · sqrt(L / 3)       for L > 3
L   = (N − 2) · min(1, step size / default step size)
```

then clamped so that a result is never punished: a user whose mean score is
above ½ cannot lose points and one below ½ cannot gain any. That only bites
in lopsided pairings, where Elo's expectation is more extreme than the
margin-adjusted score, and it is the one place the system is not exactly
zero-sum. Ratings are rounded to integers for display and clamped at 0.

## What that means in numbers

Two equally rated sides, default N = 5 (`T = 3`, `K = 72`):

| result | winner's score | Δ winner | Δ loser |
|---|---|---|---|
| shutout: loser never left rank 2 | 1.0 | **+36** | −36 |
| loser got to rank 3 | 0.933 | +31.2 | −31.2 |
| loser got to rank 4 | 0.867 | +26.4 | −26.4 |

So a win against an equal opponent is worth 26–36 points at N = 5
(`16 + 4N` for the full margin). Longer matches swing more: the full-margin
win is `K/2`: `12·(N − 2)` up to N = 5 (12 at N = 3), then proportional to
`sqrt(N − 2)` (46.5 at N = 7, 58.8 at N = 10, 72 at N = 14), because a longer
race carries proportionally more information. Changes are deliberately
small: the ladder is meant to move over dozens of matches, not a handful.

Scoring step size: a room with smaller steps than the default (20 points per
deck) makes levels easier to come by, so its match counts as shorter in `L`
above: with half-size steps first to rank 5 is rated like first to rank 3.5
(`L = 1.5`, `K = 36`). Larger steps count as the default. The step size is
stored with every match, and matches before this was recorded count as the
default. In the settings, "steps for the attacking team to win" is automatic
by default (2/5 of the points in play whatever the step size, i.e. 2 steps at
20 per deck, 4 at 10), so a smaller step needs no other change.

Rating differences matter the usual Elo way, but on a scale of 2000 (not the
usual 400), so a gap counts for a fifth as much: the game is mostly luck and
a gap of 200 means only a 56% chance. A 1700 beating a 1500 by the full
margin gains `72·(1 − 0.557) ≈ +32`; beating them narrowly (loser at rank 4)
gains `72·(0.867 − 0.557) ≈ +22`; losing to them narrowly costs the 1700
`72·(0.133 − 0.557) ≈ −31`.

Team members share a rank in Tractor, so both members of the winning team
get the same score against each opponent; their changes differ only through
their own ratings. In Finding Friends every player has their own rank and
is scored against everyone else, so two players who both reached N draw
with each other (`s = 0.5`) and both beat everyone below them.

## Fight the Landlord

A Fight the Landlord match is a fixed number of rounds `R` (3, 6, 9 or 12) between
three players. Each ends with a points total `S`; the three sum to zero.

Every player is scored against each of the other two as above, with the
points gap as the margin:

```
margin  m_uv = (S_u − S_v) / (6 · R)     clamped to [−1, 1]
score   s_uv as above (0.8 + 0.2·m, 0.2 + 0.2·m, or 0.5)
Δ_u = K(R) · mean_v (s_uv − E_uv)
K(R) = 8 · R             for R ≤ 6
     = 48 · sqrt(R / 6)  for R > 6
```

There is no clamp: the three changes always sum to zero.

Six rounds, totals +30 / −6 / −24:

| ratings (1st / 2nd / 3rd) | 1st | 2nd | 3rd |
|---|---|---|---|
| 1500 / 1500 / 1500 | +24.0 | −2.4 | −21.6 |
| 1700 / 1500 / 1500 | +21.2 | −1.0 | −20.2 |
| 1500 / 1500 / 1700 | +25.4 | −1.0 | −24.4 |

Other results between equals: +4 / +2 / −6 gives +16.0 / +0.8 / −16.8; a tie
for first at +12 / +12 / −24 gives +12 / +12 / −24. First or last among
equals moves about ±12 (3 rounds), ±24 (6), ±29 (9), ±34 (12).

On the ladder a first place counts as a win, a last place as a loss and the
middle as a draw.

## Changing the formula

`shengji replay-ratings` (the backend binary with that one argument, see
DEPLOY.md) recomputes every rated match from scratch, in order, under the
current formula, and rewrites the ladders and the per-match numbers shown
on account pages. Matches recorded without rating and all statistics are
left alone, and running it twice is harmless. The 2026-09-20 change from a
25% to a 5% margin term, the 2026-09-21 change of K from 120 to 24 per
level (every change a fifth of what it was) and the 2026-12-04 change from
a 5% to a 20% margin term (both ladders) were applied that way.

## What is not handled

- Matches that never finish (someone leaves, the room is reset from the
  first round, a player is kicked mid-match) are not rated. There is no
  forfeit or claim-win mechanic.
- Settings that make rounds trivially short are still rated; the match
  length N is the only difficulty factor.
- A new account starts at 1500 with a full-size K like everyone else, so
  the first few matches of a strong player move slowly; that is the price of
  having no provisional period, as requested.
