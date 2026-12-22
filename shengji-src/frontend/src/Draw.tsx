/* tslint:disable:max-classes-per-file variable-name forin */
import * as React from "react";
import { DrawPhase, Player, Trump } from "./gen-types";
import Header from "./Header";
import Players from "./Players";
import LabeledPlay from "./LabeledPlay";
import BeepButton from "./BeepButton";
import BidArea from "./BidArea";
import InlineCard from "./InlineCard";
import { WebsocketContext } from "./WebsocketProvider";
import { PhasePart, showsBoard, showsFooter, showsSeat } from "./phasePart";
import { DEFAULT_AUTODRAW_SPEED_MS } from "./state/Settings";
import { usePhone } from "./phoneContext";

import type { JSX } from "react";

interface IDrawProps {
  state: DrawPhase;
  playDrawCardSound: boolean;
  autodrawSpeedMs: number | null;
  name: string;
  setTimeout: (fn: () => void, timeout: number) => number;
  clearTimeout: (id: number) => void;
  /// Which slice to render (default `all`), see `PhasePart`. Only a `seat`
  /// (or `all`) instance autodraws.
  part?: PhasePart;
}

interface IDrawInnerProps extends IDrawProps {
  /// Seat-bound send from `WebsocketContext` (see `SeatProvider`).
  send: (msg: any) => void;
  phone: boolean;
}

interface IDrawState {
  autodraw: boolean;
}

const PICKUP_DELAY_MS = 5000;

/// Who should act next in the Draw phase: the player at `position` while
/// cards remain, otherwise the last bidder (who picks up the kitty).
export const drawNextPlayer = (state: DrawPhase): number => {
  if (state.deck.length === 0 && state.bids.length > 0) {
    return state.bids[state.bids.length - 1].id;
  }
  return state.propagated.players[state.position].id;
};

/// Who may pick up the bottom, or null while cards are left to draw or nobody
/// has bid.
export const pickupPlayer = (state: DrawPhase): number | null => {
  const { bids, propagated } = state;
  if (state.deck.length > 0) {
    return null;
  }
  if (propagated.landlord !== null && propagated.landlord !== undefined) {
    return propagated.landlord;
  }
  if (bids.length === 0) {
    return null;
  }
  return propagated.first_landlord_selection_policy === "ByFirstBid"
    ? bids[0].id
    : bids[bids.length - 1].id;
};

/// Delay before re-sending a draw for a state we already drew from (the
/// previous draw is either still in flight or was rejected).
const AUTODRAW_RETRY_MS = 1000;

class DrawInner extends React.Component<IDrawInnerProps, IDrawState> {
  private timeout: number | null = null;
  /// The draw-state key the pending timer was armed for.
  private timerKey: string | null = null;
  /// The draw-state key at the time of the last `DrawCard` we sent.
  private lastSentKey: string | null = null;
  private drawCardAudio: HTMLAudioElement | null = null;
  /// When the bottom may be picked up again (server rule: 5 s after the last
  /// draw or beatable bid). Mirrors the server so the button shows a
  /// countdown instead of an error. An instance field, not state: it changes
  /// on every drawn card and the draw itself already re-renders.
  private pickupReadyAt: number | null = null;
  /// The once-a-second re-render while the countdown is showing.
  private countdownTimer: number | null = null;

  constructor(props: IDrawInnerProps) {
    super(props);
    this.state = {
      autodraw: true,
    };
    this.drawCard = this.drawCard.bind(this);
    this.pickUpKitty = this.pickUpKitty.bind(this);
    this.revealCard = this.revealCard.bind(this);
    this.onAutodrawClicked = this.onAutodrawClicked.bind(this);
  }

  componentDidMount(): void {
    this.armAutodraw();
  }

  componentDidUpdate(prevProps: IDrawInnerProps): void {
    this.armAutodraw();
    const prev = prevProps.state;
    const cur = this.props.state;
    const drew = prev.deck.length !== cur.deck.length;
    const last = cur.bids[cur.bids.length - 1];
    const beatableBid =
      prev.bids.length !== cur.bids.length &&
      last !== undefined &&
      !(last.card === "🃏" && last.count === cur.num_decks);
    if (drew || beatableBid) {
      this.pickupReadyAt = Date.now() + PICKUP_DELAY_MS;
      this.tickCountdown();
    }
  }

  /// Seconds until the bottom may be picked up (0 when it may).
  private pickupWaitSecs(): number {
    if (this.pickupReadyAt === null) {
      return 0;
    }
    return Math.max(0, Math.ceil((this.pickupReadyAt - Date.now()) / 1000));
  }

  componentWillUnmount(): void {
    this.cancelTimer();
    if (this.countdownTimer !== null) {
      this.props.clearTimeout(this.countdownTimer);
      this.countdownTimer = null;
    }
  }

  /// Keep one timer ticking once a second until the pickup wait is over, so
  /// the countdown on the button updates without a render per drawn card.
  private tickCountdown(): void {
    if (this.countdownTimer !== null) {
      return;
    }
    this.countdownTimer = this.props.setTimeout(() => {
      this.countdownTimer = null;
      this.forceUpdate();
      if (this.pickupWaitSecs() > 0) {
        this.tickCountdown();
      }
    }, 1000);
  }

  private cancelTimer(): void {
    if (this.timeout !== null) {
      this.props.clearTimeout(this.timeout);
      this.timeout = null;
    }
    this.timerKey = null;
  }

  private canDraw(): boolean {
    return (
      this.props.state.propagated.players[this.props.state.position].name ===
        this.props.name && this.props.state.deck.length > 0
    );
  }

  /// Identifies "the draw we are about to make": changes after every
  /// successful draw by anyone.
  private drawKey(): string {
    return `${this.props.state.position}:${this.props.state.deck.length}`;
  }

  /// (Re-)arm the autodraw timer whenever drawing is possible and no timer is
  /// pending for the current state. This is deliberately not gated on a
  /// false -> true transition of `canDraw`: if a draw is rejected by the
  /// server (the state does not change but an error arrives), the next
  /// update re-arms it and the draw self-recovers. A re-arm for a state we
  /// already sent a draw for uses a longer delay, so a re-render while the
  /// draw is in flight does not fire a duplicate.
  /// Timed rooms always autodraw, unless the clock is paused.
  private timed(): boolean {
    const p = this.props.state.propagated;
    return (
      p.time_control?.enabled !== false &&
      (p.clock?.paused_at_ms === null || p.clock?.paused_at_ms === undefined)
    );
  }

  private armAutodraw(): void {
    if (
      !showsSeat(this.props.part) ||
      !this.canDraw() ||
      !(this.state.autodraw || this.timed())
    ) {
      // Nothing to draw (any more): drop a pending retry timer, otherwise it
      // could fire once it is our turn again with the deck already empty.
      this.cancelTimer();
      return;
    }
    const key = this.drawKey();
    if (this.timeout !== null) {
      if (this.timerKey === key) {
        return;
      }
      // The state advanced while a (retry) timer was pending: replace it
      // with a timer at the normal speed.
      this.cancelTimer();
    }
    const chosen = this.props.autodrawSpeedMs ?? DEFAULT_AUTODRAW_SPEED_MS;
    // Timed rooms: no slower than the slow setting.
    const speed = this.timed() ? Math.min(chosen, 500) : chosen;
    const delay =
      key === this.lastSentKey ? Math.max(speed, AUTODRAW_RETRY_MS) : speed;
    this.timerKey = key;
    this.timeout = this.props.setTimeout(() => {
      this.timeout = null;
      this.timerKey = null;
      this.drawCard();
    }, delay);
  }

  drawCard(): void {
    const canDraw = this.canDraw();
    this.cancelTimer();
    if (canDraw) {
      this.lastSentKey = this.drawKey();
      if (this.props.playDrawCardSound) {
        if (this.drawCardAudio === null) {
          this.drawCardAudio = new Audio(
            "434472_dersuperanton_taking-card.mp3",
          );
        }

        this.drawCardAudio.play();
      }
      this.props.send({ Action: "DrawCard" });
    }
  }

  pickUpKitty(evt: React.SyntheticEvent): void {
    evt.preventDefault();
    this.props.send({ Action: "PickUpKitty" });
  }

  revealCard(evt: React.SyntheticEvent): void {
    evt.preventDefault();
    this.props.send({ Action: "RevealCard" });
  }

  onAutodrawClicked(evt: React.ChangeEvent<HTMLInputElement>): void {
    this.setState({
      autodraw: evt.target.checked,
    });
    if (evt.target.checked) {
      this.drawCard();
    } else {
      this.cancelTimer();
    }
  }

  render(): JSX.Element {
    const canDraw = this.canDraw();
    const next = drawNextPlayer(this.props.state);
    const pickupWait = this.pickupWaitSecs();

    const players: { [playerId: number]: Player } = {};
    let playerId = -1;
    this.props.state.propagated.players.forEach((p) => {
      players[p.id] = p;
      if (p.name === this.props.name) {
        playerId = p.id;
      }
    });

    const landlord = this.props.state.propagated.landlord;
    let trump: Trump | undefined;
    if (
      landlord !== null &&
      landlord !== undefined &&
      players[landlord] !== undefined
    ) {
      trump = {
        NoTrump: {
          number:
            players[landlord].level !== "NT" &&
            players[landlord].level !== undefined &&
            players[landlord].level !== null
              ? players[landlord].level
              : null,
        },
      };
    }
    const playersUI = (
      <Players
        players={this.props.state.propagated.players}
        observers={this.props.state.propagated.observers}
        landlord={landlord}
        next={next}
        name={this.props.name}
      />
    );
    const kittyUI = (
      <LabeledPlay
        className="kitty"
        cards={this.props.state.kitty}
        trump={{ NoTrump: {} }}
        label="底牌"
      />
    );
    const bidUI = (
      <BidArea
        board={playersUI}
        footer={kittyUI}
        bids={this.props.state.bids}
        autobid={this.props.state.autobid!}
        hands={this.props.state.hands}
        epoch={0}
        name={this.props.name}
        trump={trump}
        landlord={landlord!}
        players={this.props.state.propagated.players}
        bidPolicy={this.props.state.propagated.bid_policy!}
        bidReinforcementPolicy={
          this.props.state.propagated.bid_reinforcement_policy!
        }
        jokerBidPolicy={this.props.state.propagated.joker_bid_policy!}
        numDecks={this.props.state.num_decks}
        header={
          <>
            <h2>
              Bids ({this.props.state.deck.length} cards remaining in the deck)
            </h2>
            {showsBoard(this.props.part) &&
            this.props.state.removed_cards!.length > 0 ? (
              <p>
                Note:{" "}
                {this.props.state.removed_cards!.map((c) => (
                  <InlineCard key={c} card={c} />
                ))}{" "}
                have been removed from the deck
              </p>
            ) : null}
          </>
        }
        prefixButtons={
          <>
            <button
              onClick={(evt: React.SyntheticEvent) => {
                evt.preventDefault();
                this.drawCard();
              }}
              disabled={!canDraw}
              className="big"
            >
              Draw card
            </button>
            <label>
              auto-draw
              <input
                type="checkbox"
                name="autodraw"
                checked={this.state.autodraw || this.timed()}
                disabled={this.timed()}
                onChange={this.onAutodrawClicked}
              />
            </label>
          </>
        }
        suffixButtons={
          <>
            <button
              onClick={this.pickUpKitty}
              disabled={
                pickupWait > 0 ||
                this.props.state.deck.length > 0 ||
                (this.props.state.bids.length === 0 &&
                  this.props.state.autobid === null &&
                  !(
                    landlord !== null &&
                    landlord !== undefined &&
                    players[landlord].level === "NT"
                  )) ||
                (landlord !== null && landlord !== playerId) ||
                (landlord === null &&
                  ((this.props.state.propagated
                    .first_landlord_selection_policy === "ByWinningBid" &&
                    this.props.state.bids[this.props.state.bids.length - 1]
                      .id !== playerId) ||
                    (this.props.state.propagated
                      .first_landlord_selection_policy === "ByFirstBid" &&
                      this.props.state.bids[0].id !== playerId)))
              }
              className="big pickup-button"
            >
              Pick up cards from the bottom
              {/* A badge on the corner, so the countdown never changes
                      the button's width (which re-wrapped the row and moved
                      the hand). */}
              {pickupWait > 0 ? (
                <span className="pickup-wait">{pickupWait}s</span>
              ) : null}
            </button>
            <button
              onClick={this.revealCard}
              disabled={
                landlord === null ||
                landlord === undefined ||
                this.props.state.deck.length > 0 ||
                this.props.state.bids.length > 0 ||
                this.props.state.autobid !== null ||
                (this.props.state.revealed_cards || 0) >=
                  this.props.state.kitty.length ||
                (landlord !== null &&
                  landlord !== undefined &&
                  players[landlord].level === "NT")
              }
              className="big"
            >
              Reveal card from the bottom
            </button>
            <BeepButton />
          </>
        }
        bidTakeBacksEnabled={
          this.props.state.propagated.bid_takeback_policy === "AllowBidTakeback"
        }
      />
    );
    if (this.props.phone) {
      return bidUI;
    }
    return (
      <div>
        {showsBoard(this.props.part) && (
          <>
            <Header
              gameMode={this.props.state.game_mode}
              chatLink={this.props.state.propagated.chat_link}
            />
            {playersUI}
          </>
        )}
        {showsSeat(this.props.part) && bidUI}
        {showsFooter(this.props.part) && kittyUI}
      </div>
    );
  }
}

/// Reads the (possibly seat-bound) `send` from context and hands it to the
/// class component above.
const Draw = (props: IDrawProps): JSX.Element => {
  const { send } = React.useContext(WebsocketContext);
  const phone = usePhone();
  return <DrawInner {...props} send={send} phone={phone} />;
};

export default Draw;
