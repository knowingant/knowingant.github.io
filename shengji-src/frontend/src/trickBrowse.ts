import * as React from "react";
import type { Trick } from "./gen-types";

/// While someone steps back through the live trick table with the arrow
/// keys: the trick to show on the board instead of the live one (null when
/// live).
export const TrickBrowseContext = React.createContext<{ trick: Trick | null }>({
  trick: null,
});
