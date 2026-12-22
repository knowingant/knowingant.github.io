import * as React from "react";
import classNames from "classnames";
import { AppStateContext, leaveRoom } from "./AppStateProvider";
import BeepButton from "./BeepButton";
import Chat from "./Chat";
import InlineCard from "./InlineCard";
import LiveTrickTable, { useLiveTable } from "./LiveTrickTable";
import { calculatePoints } from "./Points";
import RatedBanner from "./RatedBanner";
import ResetButton, { findRequester } from "./ResetButton";
import SettingsButton from "./SettingsButton";
import WatchHand, { isSpectator } from "./WatchHand";
import { ClockBar } from "./TimeControl";
import { GameState, Trump } from "./gen-types";
import { PhoneSeatContext, SeatSwitch } from "./PhoneSeats";
import { ddzInfo } from "./ddz/ddzInfo";
import preloadedCards from "./preloadedCards";

import type { JSX } from "react";

type Tab = "main" | "log" | "chat";

/// The open tab outlives the phase components, so it is kept in `Game`.
const PhoneTabContext = React.createContext<{
  tab: Tab;
  setTab: (tab: Tab) => void;
  unread: number;
}>({ tab: "main", setTab: () => {}, unread: 0 });

/// Also counts the chat messages from other people that arrived while the
/// chat was closed (not game lines, nor the history sent on joining).
export const PhoneTabProvider = (props: {
  children: React.ReactNode;
}): JSX.Element => {
  const { state } = React.useContext(AppStateContext);
  const [tab, setTab] = React.useState<Tab>("main");
  const [unread, setUnread] = React.useState(0);
  const { messages, name } = state;
  const previous = React.useRef(messages);
  React.useEffect(() => {
    const last = previous.current[previous.current.length - 1];
    previous.current = messages;
    if (tab === "chat") {
      setUnread(0);
      return;
    }
    if (last === undefined) {
      return;
    }
    let seen = messages.lastIndexOf(last);
    if (seen < 0) {
      // A reconnect replaces the lines with equal ones.
      const key = JSON.stringify(last);
      seen = messages.map((m) => JSON.stringify(m)).lastIndexOf(key);
    }
    if (seen < 0) {
      return;
    }
    const fresh = messages
      .slice(seen + 1)
      .filter((m) => m.from_game !== true && m.from !== name).length;
    if (fresh > 0) {
      setUnread((n) => n + fresh);
    }
  }, [messages, tab, name]);
  return (
    <PhoneTabContext.Provider value={{ tab, setTab, unread }}>
      {props.children}
    </PhoneTabContext.Provider>
  );
};

const TrumpLabel = (props: { trump: Trump }): JSX.Element => {
  const { trump } = props;
  if ("Standard" in trump) {
    const { suit, number: rank } = trump.Standard;
    const card = preloadedCards.find(
      (c) => c.typ === suit && c.number === rank,
    );
    return (
      <span>
        Trump: {card === undefined ? rank : <InlineCard card={card.value} />}
      </span>
    );
  }
  const rank = trump.NoTrump.number;
  return (
    <span>
      No trump{rank === undefined || rank === null ? "" : `, rank ${rank}`}
    </span>
  );
};

/// Trump, and the attacking team's points once the round is being played; the
/// stake in Fight the Landlord.
const Status = (props: { gameState: GameState }): JSX.Element | null => {
  const { gameState } = props;
  if ("Exchange" in gameState) {
    return <TrumpLabel trump={gameState.Exchange.trump} />;
  }
  if ("Play" in gameState) {
    const p = gameState.Play;
    const { nonLandlordPointsWithPenalties } = calculatePoints(
      p.propagated.players,
      p.landlords_team,
      p.points,
      p.penalties,
    );
    return (
      <>
        <TrumpLabel trump={p.trump} />
        <span>{nonLandlordPointsWithPenalties}分</span>
      </>
    );
  }
  if ("Ddz" in gameState) {
    return <span>{ddzInfo(gameState.Ddz.game.round).join(" · ")}</span>;
  }
  return null;
};

interface IProps {
  /// The name of the first tab, which shows `children`.
  title: string;
  children: React.ReactNode;
  /// The rest of the first tab, under the hands a spectator watches.
  more?: React.ReactNode;
  /// The buttons over the hand, always in reach.
  actions?: React.ReactNode;
  hand?: React.ReactNode;
}

/// The in-room screen of the phone layout: status and tabs at the top, the
/// open tab scrolling in the middle, buttons and the hand fixed below. Each
/// phase renders its own.
const PhoneFrame = (props: IProps): JSX.Element => {
  const { state } = React.useContext(AppStateContext);
  const { tab, setTab, unread } = React.useContext(PhoneTabContext);
  const { showTable } = useLiveTable();
  // The 1v1 seat that is not on screen: kept mounted for its buttons' state.
  const seat = React.useContext(PhoneSeatContext);
  const hidden = seat !== null && seat.self !== seat.shown;
  const gameState = state.gameState!;
  const inRound = !("Initialize" in gameState);
  const names = state.seats?.names ?? [state.name];
  const resetRequested = findRequester(gameState) !== undefined;
  const reset = inRound ? (
    <ResetButton state={gameState} name={state.name} names={names} />
  ) : null;

  const tabs: [Tab, string][] = [["main", props.title]];
  if (showTable) {
    tabs.push(["log", "Log"]);
  }
  if (!state.settings.hideChatBox) {
    tabs.push(["chat", unread > 0 ? `Chat (${unread})` : "Chat"]);
  }
  // A tab can go away (a setting changed) while it is open.
  const open = tabs.some(([t]) => t === tab) ? tab : "main";

  return (
    <div
      className="phone-frame"
      style={hidden ? { display: "none" } : undefined}
    >
      <div className="phone-top">
        <Status gameState={gameState} />
        <a
          className="phone-leave"
          href={window.location.pathname}
          onClick={(evt) => {
            evt.preventDefault();
            leaveRoom();
          }}
        >
          Leave room
        </a>
        <SettingsButton />
      </div>
      <ClockBar gameState={gameState} />
      <div className="phone-tabs">
        {tabs.map(([t, label]) => (
          <button
            key={t}
            type="button"
            className={classNames({ open: t === open })}
            onClick={() => setTab(t)}
          >
            {label}
          </button>
        ))}
      </div>
      {resetRequested ? reset : null}
      <div className="phone-middle" key={open}>
        {hidden ? null : open === "main" ? (
          <>
            {props.children}
            {isSpectator(gameState, state.seats?.playerIds ?? []) ? (
              <WatchHand gameState={gameState} />
            ) : null}
            {props.more}
            {inRound ? (
              <div className="phone-more">
                <RatedBanner />
                {resetRequested ? null : reset}
                <BeepButton />
              </div>
            ) : null}
          </>
        ) : open === "log" ? (
          <LiveTrickTable className="tt-phone" />
        ) : (
          <Chat messages={state.messages} phone />
        )}
      </div>
      <SeatSwitch gameState={gameState} />
      {props.actions !== undefined ? (
        <div className="phone-actions">{props.actions}</div>
      ) : null}
      {props.hand}
    </div>
  );
};

export default PhoneFrame;
