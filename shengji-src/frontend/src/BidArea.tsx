import * as React from "react";
import Cards from "./Cards";
import {
  Bid,
  Player,
  Hands,
  Trump,
  BidPolicy,
  BidReinforcementPolicy,
  JokerBidPolicy,
} from "./gen-types";
import { WebsocketContext } from "./WebsocketProvider";
import LabeledPlay from "./LabeledPlay";
import { useEngine } from "./useEngine";
import { orderBidsByArrival } from "./bidOrder";
import PhoneFrame from "./PhoneFrame";
import { usePhone } from "./phoneContext";

import type { JSX } from "react";

interface IBidAreaProps {
  bids: Bid[];
  autobid: Bid | null;
  trump?: Trump;
  epoch: number;
  name: string;
  landlord: number | null;
  players: Player[];
  header?: JSX.Element | JSX.Element[];
  prefixButtons?: JSX.Element | JSX.Element[];
  suffixButtons?: JSX.Element | JSX.Element[];
  bidTakeBacksEnabled: boolean;
  bidPolicy: BidPolicy;
  bidReinforcementPolicy: BidReinforcementPolicy;
  jokerBidPolicy: JokerBidPolicy;
  hands: Hands;
  numDecks: number;
  /// Phone layout: shown around the bids, which own the whole screen there.
  board?: JSX.Element;
  footer?: JSX.Element;
}

const BidArea = (props: IBidAreaProps): JSX.Element => {
  const { send } = React.useContext(WebsocketContext);
  const phone = usePhone();
  const engine = useEngine();
  const [validBids, setValidBids] = React.useState<Bid[]>([]);
  const [isLoadingBids, setIsLoadingBids] = React.useState<boolean>(false);
  const trump = props.trump == null ? { NoTrump: {} } : props.trump;

  const takeBackBid = (evt: React.SyntheticEvent): void => {
    evt.preventDefault();
    send({ Action: "TakeBackBid" });
  };

  const players: { [playerId: number]: Player } = {};
  let playerId = -1;
  props.players.forEach((p: Player): void => {
    players[p.id] = p;
    if (p.name === props.name) {
      playerId = p.id;
    }
  });

  // Load valid bids when player is not a spectator
  React.useEffect(() => {
    if (playerId >= 0) {
      setIsLoadingBids(true);
      engine
        .findValidBids({
          id: playerId,
          bids: props.bids,
          hands: props.hands,
          players: props.players,
          landlord: props.landlord,
          epoch: props.epoch,
          bid_policy: props.bidPolicy,
          bid_reinforcement_policy: props.bidReinforcementPolicy,
          joker_bid_policy: props.jokerBidPolicy,
          num_decks: props.numDecks,
        })
        .then((bids) => {
          setValidBids((shown) => orderBidsByArrival(shown, bids));
          setIsLoadingBids(false);
        })
        .catch((error) => {
          console.error("Error finding valid bids:", error);
          setValidBids([]);
          setIsLoadingBids(false);
        });
    }
  }, [
    playerId,
    props.bids,
    props.hands,
    props.players,
    props.landlord,
    props.epoch,
    props.bidPolicy,
    props.bidReinforcementPolicy,
    props.jokerBidPolicy,
    props.numDecks,
    engine,
  ]);

  if (playerId === null || playerId < 0) {
    // Spectator mode
    const bidsUI = (
      <>
        {props.header}
        {props.autobid !== null ? (
          <LabeledPlay
            label={`${players[props.autobid.id].name} (from bottom)`}
            trump={trump}
            cards={[props.autobid.card]}
          />
        ) : null}
        {props.bids.map((bid, idx) => {
          const name = players[bid.id].name;
          return (
            <LabeledPlay
              label={name}
              key={idx}
              trump={trump}
              cards={Array(bid.count).fill(bid.card)}
            />
          );
        })}
        {props.bids.length === 0 && props.autobid === null ? (
          <LabeledPlay trump={trump} label={"No bids yet..."} cards={["🂠"]} />
        ) : null}
      </>
    );
    return phone ? (
      <PhoneFrame title="Bids">
        {props.board}
        {bidsUI}
        {props.footer}
      </PhoneFrame>
    ) : (
      <div>{bidsUI}</div>
    );
  } else {
    const levelId =
      props.landlord !== null && props.landlord !== undefined
        ? props.landlord
        : playerId;

    const trump: any =
      props.trump !== null && props.trump !== undefined
        ? props.trump
        : {
            NoTrump: {
              number:
                players[levelId].level !== "NT" ? players[levelId].level : null,
            },
          };

    const bidsUI = (
      <>
        {props.header}
        {props.autobid !== null ? (
          <LabeledPlay
            label={`${players[props.autobid.id].name} (from bottom)`}
            cards={[props.autobid.card]}
            trump={trump}
          />
        ) : null}
        {props.bids.map((bid, idx) => {
          const name = players[bid.id].name;
          return (
            <LabeledPlay
              label={name}
              key={idx}
              trump={trump}
              cards={Array(bid.count).fill(bid.card)}
            />
          );
        })}
        {props.trump !== undefined &&
        "NoTrump" in props.trump &&
        props.trump?.NoTrump?.number === null ? (
          <>No bidding in no trump!</>
        ) : props.bids.length === 0 && props.autobid === null ? (
          <LabeledPlay trump={trump} label={"No bids yet..."} cards={["🂠"]} />
        ) : null}
      </>
    );
    const takeBackUI = (
      <>
        {props.bidTakeBacksEnabled ? (
          <button
            onClick={takeBackBid}
            disabled={
              props.bids.length === 0 ||
              props.bids[props.bids.length - 1].id !== playerId ||
              props.bids[props.bids.length - 1].epoch !== props.epoch
            }
            className="big"
          >
            Take back bid
          </button>
        ) : null}
      </>
    );
    const hintUI = (
      <>
        {validBids.length > 0 ? (
          <p>Click a bid option to bid</p>
        ) : isLoadingBids ? (
          <p>Loading bid options...</p>
        ) : (
          <p>No available bids!</p>
        )}
      </>
    );
    // The options stay up while the next list loads, so they do not blink
    // out (and everything below them jump) on every draw.
    const optionsUI = (
      <>
        {validBids.map((bid, idx) => {
          return (
            <LabeledPlay
              trump={trump}
              cards={Array(bid.count).fill(bid.card)}
              key={`${bid.card}|${bid.count}`}
              label={`Bid option ${idx + 1}`}
              onClick={() => {
                send({ Action: { Bid: [bid.card, bid.count] } });
              }}
            />
          );
        })}
      </>
    );

    if (phone) {
      return (
        <PhoneFrame
          title="Bids"
          actions={
            <>
              <div className="phone-bid-options">
                {validBids.length > 0 ? optionsUI : hintUI}
              </div>
              {takeBackUI}
              {props.suffixButtons}
            </>
          }
          hand={
            <Cards
              hands={props.hands}
              playerId={playerId}
              trump={trump}
              minRows={5}
            />
          }
        >
          {props.board}
          {bidsUI}
          <div>{props.prefixButtons}</div>
          {props.footer}
        </PhoneFrame>
      );
    }

    return (
      <div>
        <div>{bidsUI}</div>
        {props.prefixButtons}
        {takeBackUI}
        {props.suffixButtons}
        {hintUI}
        {optionsUI}
        <Cards hands={props.hands} playerId={playerId} trump={trump} />
      </div>
    );
  }
};

export default BidArea;
