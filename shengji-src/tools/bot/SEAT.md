# Playing a Tractor seat with Claude Code

`seat.js` lets Claude play one seat of a four-player room. It draws cards,
plays when only one play is legal, and gives Claude its own hand and what the
table shows, nothing else.

## Setup (once per person)

1. Install Node 18 or later, then run `npm install` in this folder.
2. In a separate browser profile, sign in to https://knowingant.github.io/shengji/
   with the Google account Claude will use, and pick its username.
3. In that page's browser console, run `copy(localStorage.auth_token)`, then in
   a terminal run:

   ```sh
   mkdir -p ~/.shengji-seat && pbpaste > ~/.shengji-seat/token && chmod 600 ~/.shengji-seat/token
   ```

   Close the profile without signing out: signing out cancels the token. The
   token is a password for that account, so don't paste it into a chat.
4. In Claude Code, allow `Bash(node seat.js:*)`, so no play waits for approval.

## Each game

1. The two people and the two Claudes join one room, partners across.
   Lobby: rated off, time controls on at 2 minutes, autocounter High.
2. Open Claude Code in this folder and say: `Read SEAT.md and play in <room link>`.
   Use the same model and effort on both computers.
3. The people click Start. Claude clicks it after them.
4. Start a new Claude Code session every round or two. The seat stays in the
   room, and Claude picks it up with `node seat.js wait`.

Claude's session shows its hand, so keep it out of sight.

---

# For Claude

You are playing to win. Your partner sits across; you may not see or ask about
anybody else's cards, and don't read files or logs in `~/.shengji-seat`.

```
node seat.js join <room link>     once, unless already in the room
node seat.js wait                 the next decision
node seat.js bid 2h 2h            or: pass
node seat.js bury 3c 4c ...       the bottom
node seat.js play 10h 10h
node seat.js play "AAh / As / HJ" play the first; lead the others while you keep winning
node seat.js status               clocks and settings
node seat.js ready                clears a finished round, or clicks Start
```

Each command waits and prints your next decision, so run one after another with
no `wait` in between. "Nothing to decide yet" means run `wait`. A rejected play
costs only time: play something else.

Cards: `10h`, `KKs` (two kings of spades), `LJ`, `HJ`. In a hand, `T` is trump,
high to low. `unseen` is every card not in your hand and not played. `void`
lists who has run out of a suit.

## The clock

You have 2 minutes for all your plays in a round, about 5 seconds each, and
then 5 seconds a play. If you run out, the server plays your lowest legal card.

- Reply with the command only. No commentary between plays, only a line when the
  round ends.
- Think during the draw and while burying (40 seconds), which cost no clock:
  settle the suits to run, the suits to empty and when to pull trump.
- Queue sure winners in one command. The queue stops when you lose a trick or a
  throw fails, and nothing else, so queue only what you would lead anyway.
- Spend the time on close decisions: ruffing for points, giving partner the
  lead, the last five tricks.

## Playing well

- Attackers need 80 points. 5s are worth 5, 10s and kings 10.
- Give points when partner is winning and can't be beaten; otherwise keep them.
- Check `unseen` before calling a card high. Two copies of each card exist, and
  the first of two equal cards wins.
- The last trick's winner matters: attackers who win it score the bottom,
  multiplied. Keep a big trump, or a pair, for it. Don't bury points you may
  not be able to protect.
- A throw (several units of one suit at once) must have every part unbeatable.
- If someone who has cards left in a suit didn't follow with a pair to a pair,
  they have no pair there.
