import * as React from "react";
import ChatInput from "./ChatInput";
import ChatMessage, { Message } from "./ChatMessage";
import { exportHtml, exportPlain } from "./chatExport";
import { chatFilterRegex, visibleChat } from "./chatFilter";
import { WebsocketContext } from "./WebsocketProvider";
import { AppStateContext, SettingsContext } from "./AppStateProvider";

import type { JSX } from "react";

interface IProps {
  messages: Message[];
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

const exportRound = (messages: Message[], fourColor: boolean): void => {
  const lines = messages.map(
    (m) => `${m.from_game ? "GAME" : m.from}: ${m.message}`,
  );
  const text = exportPlain(lines);
  // Rich copy (suit colours) for pasting into docs and chat apps; the plain
  // flavour is the same text.
  try {
    void navigator.clipboard
      .write([
        new ClipboardItem({
          "text/html": new Blob([exportHtml(lines, fourColor)], {
            type: "text/html",
          }),
          "text/plain": new Blob([text], { type: "text/plain" }),
        }),
      ])
      .catch(() => undefined);
  } catch {
    // Clipboard unavailable: the download below still works.
  }
  const url = URL.createObjectURL(
    new Blob([text + "\n"], { type: "text/plain" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "round-chat.txt";
  a.click();
  URL.revokeObjectURL(url);
};

const Chat = (props: IProps): JSX.Element => {
  const anchor = React.useRef<HTMLDivElement | null>(null);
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

  const handleSubmit = (message: string): void => send({ Message: message });

  return (
    <>
      {!settings.hideChatBox && (
        <div className="chat">
          <div className="messages">
            {visibleChat(
              props.messages,
              filter,
              settings.showBlockedNotice,
            ).map((item) =>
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
            <button
              type="button"
              className="normal"
              onClick={() => exportRound(finished, settings.fourColor)}
            >
              Export round
            </button>
          ) : null}
          <ChatInput onSubmit={handleSubmit} />
        </div>
      )}
    </>
  );
};

export default Chat;
