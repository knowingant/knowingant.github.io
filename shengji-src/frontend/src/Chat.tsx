import * as React from "react";
import ChatInput from "./ChatInput";
import ChatMessage, { Message } from "./ChatMessage";
import { chatFilterRegex, visibleChat } from "./chatFilter";
import { WebsocketContext } from "./WebsocketProvider";
import { AppStateContext, SettingsContext } from "./AppStateProvider";
import LiveTrickTable, { useLiveTable } from "./LiveTrickTable";

import type { JSX } from "react";

interface IProps {
  messages: Message[];
  /// The phone layout's chat tab: the trick table has a tab of its own.
  phone?: boolean;
}

const ROUND_STARTS = ["StartingGame", "DdzMatchStarted", "DdzNextRound"];

/// The chat of the round that just ended: from its first line to the end,
/// or null when no round has ended yet.
const lastRound = (messages: Message[]): Message[] | null => {
  let start = -1;
  messages.forEach((m, i) => {
    const type = m.data?.variant.type;
    if (type !== undefined && ROUND_STARTS.includes(type)) {
      start = i;
    }
  });
  return start < 0 ? null : messages.slice(start);
};

/// Copy the rendered chat of a round (cards and suit colours as shown in
/// the game) to the clipboard and download it as text.
export const exportRound = (el: HTMLElement | null): void => {
  if (el === null) {
    return;
  }
  const selection = window.getSelection();
  if (selection !== null) {
    const range = document.createRange();
    range.selectNodeContents(el);
    selection.removeAllRanges();
    selection.addRange(range);
    document.execCommand("copy");
    selection.removeAllRanges();
  }
  const url = URL.createObjectURL(
    new Blob([el.innerText.trim() + "\n"], { type: "text/plain" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "round-chat.txt";
  a.click();
  URL.revokeObjectURL(url);
};

const Chat = (props: IProps): JSX.Element => {
  const anchor = React.useRef<HTMLDivElement | null>(null);
  const exportRef = React.useRef<HTMLDivElement | null>(null);
  const { send } = React.useContext(WebsocketContext);
  const settings = React.useContext(SettingsContext);
  const { state } = React.useContext(AppStateContext);
  const filter = React.useMemo(
    () =>
      settings.chatFilterEnabled ? chatFilterRegex(settings.chatFilter) : null,
    [settings.chatFilter, settings.chatFilterEnabled],
  );
  const gameState = state.gameState;
  // Between rounds: the lobby, or a Fight the Landlord round that is over.
  const roundOver =
    gameState !== null &&
    ("Initialize" in gameState ||
      ("Ddz" in gameState && gameState.Ddz.game.round.stage === "Finished"));
  const finished = roundOver ? lastRound(props.messages) : null;

  const { showTable } = useLiveTable();
  const chatMessages = showTable
    ? props.messages.filter((m) => {
        const type = m.data?.variant.type;
        return (
          type !== "PlayedCards" &&
          type !== "TookBackPlay" &&
          type !== "TrickWon" &&
          type !== "DdzPassed"
        );
      })
    : props.messages;

  React.useEffect(() => {
    if (anchor.current !== null) {
      const rect = anchor.current.getBoundingClientRect();
      const html = document.documentElement;
      const isVisible =
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || html.clientHeight) &&
        rect.right <= (window.innerWidth || html.clientWidth);
      if (isVisible) {
        anchor.current?.scrollIntoView({ block: "nearest", inline: "start" });
      }
    }
  }, [props.messages]);

  const messagesRef = React.useRef<HTMLDivElement | null>(null);
  React.useEffect(() => {
    if (props.phone === true && messagesRef.current !== null) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [props.messages, props.phone]);

  const handleSubmit = (message: string): void => send({ Message: message });

  return (
    <>
      {!settings.hideChatBox && (
        <div className={props.phone === true ? "chat-phone" : "chat"}>
          <div className="messages" ref={messagesRef}>
            {visibleChat(chatMessages, filter, settings.showBlockedNotice).map(
              (item) =>
                "blocked" in item ? (
                  <p className="message game-message" key={item.index}>
                    <span>GAME: </span>
                    {item.blocked} blocked message
                    {item.blocked === 1 ? "" : "s"}
                  </p>
                ) : (
                  <ChatMessage message={item.message} key={item.index} />
                ),
            )}
            <div className="chat-anchor" ref={anchor} />
          </div>
          {finished !== null ? (
            <div
              ref={exportRef}
              aria-hidden="true"
              style={{ position: "fixed", left: "-10000px", width: "40em" }}
            >
              {finished.map((m, i) => (
                <ChatMessage message={m} key={i} />
              ))}
            </div>
          ) : null}
          {finished !== null ? (
            <button
              type="button"
              className="normal"
              onClick={() => exportRound(exportRef.current)}
            >
              Export round
            </button>
          ) : null}
          <ChatInput onSubmit={handleSubmit} />
          {props.phone === true ? null : <LiveTrickTable className="tt-side" />}
        </div>
      )}
    </>
  );
};

export default Chat;
