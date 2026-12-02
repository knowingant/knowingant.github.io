import { State, combineState } from "../State";
import {
  booleanLocalStorageState,
  JSONLocalStorageState,
  localStorageState,
  stringLocalStorageState,
} from "../localStorageState";

export interface Settings {
  fourColor: boolean;
  darkMode: boolean;
  showCardLabels: boolean;
  showLastTrick: boolean;
  beepOnTurn: boolean;
  reverseCardOrder: boolean;
  unsetAutoPlayWhenWinnerChanges: boolean;
  showTrickInPlayerOrder: boolean;
  separateCardsBySuit: boolean;
  disableSuitHighlights: boolean;
  svgCards: boolean;
  playDrawCardSound: boolean;
  suitColorOverrides: ISuitOverrides;
  showDebugInfo: boolean;
  showPlayerName: boolean;
  hideChatBox: boolean;
  /// Chat lines matching this regular expression are hidden. A line is
  /// `player: message`, so it can match the sender's name too.
  chatFilter: string;
  /// Turn the filter off without losing what is typed in it.
  chatFilterEnabled: boolean;
  /// Show "GAME: N blocked messages" where the filter hid lines.
  showBlockedNotice: boolean;
  showPointsAboveGame: boolean;
  pointCardIcon: string;
  trumpCardIcon: string;
  autodrawSpeedMs: number | null;
}

export interface ISuitOverrides {
  "♢"?: string;
  "♡"?: string;
  "♤"?: string;
  "♧"?: string;
  "🃟"?: string;
  "🃏"?: string;
  "🂠"?: string;
}

const fourColor: State<boolean> = booleanLocalStorageState("four_color");
const darkMode: State<boolean> = booleanLocalStorageState("dark_mode");
const svgCards: State<boolean> = booleanLocalStorageState("svg_cards");
const showCardLabels: State<boolean> =
  booleanLocalStorageState("show_card_labels");
const showLastTrick: State<boolean> =
  booleanLocalStorageState("show_last_trick");
const beepOnTurn: State<boolean> = booleanLocalStorageState("beep_on_turn");
const reverseCardOrder: State<boolean> =
  booleanLocalStorageState("reverse_card_order");
const unsetAutoPlayWhenWinnerChanges: State<boolean> = booleanLocalStorageState(
  "unset_autoplay_on_winner_change",
);
const showTrickInPlayerOrder: State<boolean> = booleanLocalStorageState(
  "show_trick_in_player_order",
  true,
);
const separateCardsBySuit: State<boolean> = booleanLocalStorageState(
  "separate_cards_by_suit",
);
const disableSuitHighlights: State<boolean> = booleanLocalStorageState(
  "disable_suit_highlights",
);
const suitColorOverrides: State<ISuitOverrides> = JSONLocalStorageState(
  "suit_color_overrides",
  {},
);
const playDrawCardSound: State<boolean> = booleanLocalStorageState(
  "play_draw_card_sound",
);
const showDebugInfo: State<boolean> =
  booleanLocalStorageState("show_debug_info");
const showPlayerName: State<boolean> = booleanLocalStorageState(
  "show_player_name_in_title",
);
const hideChatBox: State<boolean> = booleanLocalStorageState("hide_chat_box");
const chatFilter: State<string> = stringLocalStorageState("chat_filter");
const chatFilterEnabled: State<boolean> = booleanLocalStorageState(
  "chat_filter_enabled",
  true,
);
const showBlockedNotice: State<boolean> = booleanLocalStorageState(
  "show_blocked_notice",
);
const showPointsAboveGame: State<boolean> =
  booleanLocalStorageState("points_above_game");
export const DEFAULT_POINT_CARD_ICON: string = "💰";
const pointCardIcon: State<string> = stringLocalStorageState(
  "point_card_icon",
  DEFAULT_POINT_CARD_ICON,
);
export const DEFAULT_TRUMP_CARD_ICON: string = "👑";
const trumpCardIcon: State<string> = stringLocalStorageState(
  "trump_card_icon",
  DEFAULT_TRUMP_CARD_ICON,
);
// Default to the "fast" autodraw speed.
export const DEFAULT_AUTODRAW_SPEED_MS: number = 50;
// "fast" used to be 10 ms; a saved 10 now means the new fast.
const autodrawSpeedMs: State<number | null> = localStorageState(
  "autodrawSpeedMs",
  (value: any): number | null => {
    const ms =
      value != null && !isNaN(value)
        ? parseInt(value, 10)
        : DEFAULT_AUTODRAW_SPEED_MS;
    return ms < DEFAULT_AUTODRAW_SPEED_MS ? DEFAULT_AUTODRAW_SPEED_MS : ms;
  },
  (state: number | null) => state,
);
const settings: State<Settings> = combineState({
  fourColor,
  darkMode,
  showCardLabels,
  showLastTrick,
  beepOnTurn,
  reverseCardOrder,
  unsetAutoPlayWhenWinnerChanges,
  showTrickInPlayerOrder,
  svgCards,
  separateCardsBySuit,
  disableSuitHighlights,
  suitColorOverrides,
  playDrawCardSound,
  showDebugInfo,
  showPlayerName,
  hideChatBox,
  chatFilter,
  chatFilterEnabled,
  showBlockedNotice,
  showPointsAboveGame,
  pointCardIcon,
  trumpCardIcon,
  autodrawSpeedMs,
});

export default settings;
