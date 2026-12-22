import * as React from "react";
import { AppStateContext } from "./AppStateProvider";
import Landing from "./Landing";
import Game from "./Game";
import AccountPage from "./AccountPage";
import Leaderboard from "./Leaderboard";
import Matches from "./Matches";
import Replay from "./Replay";
import Credits from "./Credits";
import TitleHandler from "./TitleHandler";

import { PhoneContext, usePhoneScreen } from "./phoneContext";
import { useDeviceWidth } from "./useDeviceWidth";
import { propagatedOf } from "./RatedBanner";
import { GameState } from "./gen-types";

import type { JSX } from "react";

/// The username of the `#user/<username>` route, or null for every other
/// hash (a room code, or nothing).
export const accountRouteUsername = (hash: string): string | null => {
  const trimmed = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!trimmed.startsWith("user/")) {
    return null;
  }
  const username = decodeURIComponent(trimmed.slice("user/".length)).trim();
  return username.length > 0 ? username : null;
};

/// Whether the hash is the `#leaderboard` page.
export const isLeaderboardRoute = (hash: string): boolean => {
  const trimmed = hash.startsWith("#") ? hash.slice(1) : hash;
  return trimmed === "leaderboard";
};

/// The player of the `#matches/<username>` route ("" for `#matches`), or
/// null for every other hash.
export const matchesRouteUser = (hash: string): string | null => {
  const trimmed = hash.startsWith("#") ? hash.slice(1) : hash;
  if (trimmed === "matches") {
    return "";
  }
  if (!trimmed.startsWith("matches/")) {
    return null;
  }
  return decodeURIComponent(trimmed.slice("matches/".length)).trim();
};

/// The id of the `#replay/<id>` route, or null for every other hash.
export const replayRouteId = (hash: string): string | null => {
  const trimmed = hash.startsWith("#") ? hash.slice(1) : hash;
  return trimmed.startsWith("replay/")
    ? decodeURIComponent(trimmed.slice("replay/".length)).trim()
    : null;
};

/// `window.location.hash`, kept up to date as the user follows in-page
/// links (`#user/<name>`, "back to the lobby") and uses the back button.
const useHash = (): string => {
  const [hash, setHash] = React.useState<string>(() => window.location.hash);
  React.useEffect(() => {
    const onHashChange = (): void => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);
  return hash;
};

/// Rooms with a phone layout: not Fight the Landlord, and 1v1 (two hands on
/// screen) only between rounds.
const hasPhoneLayout = (gameState: GameState): boolean => {
  const mode = propagatedOf(gameState)?.player_mode;
  return (
    mode !== "DouDiZhu" && (mode !== "OneVsOne" || "Initialize" in gameState)
  );
};

/// Shows its children in the phone layout, at the phone's own width, while
/// `phone` is set. It stays mounted either way, so turning the phone does not
/// reset the page.
const PhonePage = (props: {
  phone: boolean;
  children: React.ReactNode;
}): JSX.Element => {
  const { phone } = props;
  useDeviceWidth(phone);
  // Dialogs are rendered outside this subtree, so the body is marked too.
  React.useEffect(() => {
    document.body.classList.toggle("phone-page", phone);
    return () => document.body.classList.remove("phone-page");
  }, [phone]);
  return (
    <PhoneContext.Provider value={phone}>
      <div className={phone ? "phone" : undefined}>{props.children}</div>
    </PhoneContext.Provider>
  );
};

/// Top-level switch between the landing page (sign-in / join room), an
/// account page, the leaderboards and the in-room game view. Everything
/// shared (header messages, dark mode) lives here.
const Root = (): JSX.Element => {
  const { state } = React.useContext(AppStateContext);
  const hash = useHash();
  const phone = usePhoneScreen();
  const accountUsername = accountRouteUsername(hash);
  const matchesUser = matchesRouteUser(hash);

  const [previousHeaderMessages, setPreviousHeaderMessages] = React.useState<
    string[]
  >([]);
  const [showHeaderMessages, setShowHeaderMessages] = React.useState<boolean>(
    state.headerMessages.length > 0,
  );
  React.useEffect(() => {
    if (
      state.headerMessages.length > 0 &&
      (previousHeaderMessages.length !== state.headerMessages.length ||
        !previousHeaderMessages.every((m, i) => state.headerMessages[i] === m))
    ) {
      setShowHeaderMessages(true);
    } else if (state.headerMessages.length === 0) {
      setShowHeaderMessages(false);
    }
    setPreviousHeaderMessages(state.headerMessages);
  }, [state.headerMessages]);

  React.useEffect(() => {
    if (state.settings.darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }

    return () => {
      document.body.classList.remove("dark-mode");
    };
  }, [state.settings.darkMode]);

  const headerMessages = showHeaderMessages ? (
    <div
      className="header-message"
      onClick={() => setShowHeaderMessages(false)}
    >
      {state.headerMessages.map((msg, idx) => (
        <p key={idx}>{msg}</p>
      ))}
    </div>
  ) : null;

  const replayId = replayRouteId(hash);
  if (replayId !== null) {
    return (
      <div>
        {headerMessages}
        <Replay id={replayId} />
        <hr />
        <Credits />
        <TitleHandler playerName={state.name} />
      </div>
    );
  }

  if (isLeaderboardRoute(hash)) {
    return (
      <div>
        {headerMessages}
        <Leaderboard />
        <hr />
        <Credits />
        <TitleHandler playerName={state.name} />
      </div>
    );
  }

  if (matchesUser !== null) {
    return (
      <div>
        {headerMessages}
        <Matches initialUser={matchesUser} />
        <hr />
        <Credits />
        <TitleHandler playerName={state.name} />
      </div>
    );
  }

  if (accountUsername !== null) {
    return (
      <div>
        {headerMessages}
        <AccountPage username={accountUsername} />
        <hr />
        <Credits />
        <TitleHandler playerName={state.name} />
      </div>
    );
  }

  if (state.gameState !== null && state.roomName.length === 16) {
    if (state.connected) {
      return (
        <PhonePage phone={phone && hasPhoneLayout(state.gameState)}>
          <Game headerMessages={headerMessages} />
        </PhonePage>
      );
    }
    return (
      <>
        <p>
          It looks like you got disconnected from the server, please refresh! If
          the game is still ongoing, you should be able to re-join with the same
          account and pick up where you left off.
        </p>
      </>
    );
  } else {
    return (
      <PhonePage phone={phone}>
        {headerMessages}
        <Landing />
        <hr />
        <Credits />
        <TitleHandler playerName={state.name} />
      </PhonePage>
    );
  }
};

export default Root;
