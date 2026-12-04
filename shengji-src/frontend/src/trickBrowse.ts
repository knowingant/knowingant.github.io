import * as React from "react";
import type { Trick } from "./gen-types";

/// While someone steps back through the live trick table with the arrow
/// keys: what to show on the board instead of the live one (null when
/// live). Tractor: the trick; Fight the Landlord: each seat's latest action
/// in the trick, by seat (cards, empty for a pass, null for none yet).
export const TrickBrowseContext = React.createContext<{
  trick: Trick | null;
  ddzTable: (string[] | null)[] | null;
}>({
  trick: null,
  ddzTable: null,
});
