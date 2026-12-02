import * as React from "react";
import InlineCard from "./InlineCard";
import { WebsocketContext } from "./WebsocketProvider";
import type {
  Autocounter as Level,
  PropagatedState,
  UnseenGroup,
} from "./gen-types";

import type { JSX } from "react";

const SUITS: { [group: string]: JSX.Element } = {
  Spades: <span className="♤">♠</span>,
  Hearts: <span className="♡">♥</span>,
  Clubs: <span className="♧">♣</span>,
  Diamonds: <span className="♢">♦</span>,
};

const label = (group: string): JSX.Element | string => SUITS[group] ?? group;

/// The unseen cards the server counted for this viewer (`unseen` in the
/// Play and Ddz phases): counts only at `Medium`, the cards too at `High`.
const Autocounter = (props: {
  groups: UnseenGroup[] | null | undefined;
}): JSX.Element | null => {
  const groups = props.groups;
  if (
    groups === null ||
    groups === undefined ||
    groups.every((g) => g.count === 0)
  ) {
    return null;
  }
  const high = groups.some((g) => g.cards.length > 0);
  if (!high) {
    return (
      <table className="autocounter">
        <tbody>
          <tr>
            {groups.map((g) => (
              <th key={g.group}>{label(g.group)}</th>
            ))}
          </tr>
          <tr>
            {groups.map((g) => (
              <td key={g.group}>{g.count}</td>
            ))}
          </tr>
        </tbody>
      </table>
    );
  }
  return (
    <table className="autocounter high">
      <tbody>
        {groups.map((g) => (
          <tr key={g.group}>
            <th>{label(g.group)}</th>
            <td>{g.count}</td>
            <td>
              {g.cards.map((c, idx) => (
                <InlineCard key={idx} card={c} />
              ))}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

/// The room setting, in the Tractor / 1v1 and Fight the Landlord lobbies.
export const AutocounterSelect = (props: {
  propagated: PropagatedState;
}): JSX.Element => {
  const { send } = React.useContext(WebsocketContext);
  const level: Level =
    props.propagated.hide_played_cards === true
      ? "Off"
      : (props.propagated.autocounter ?? "Low");
  return (
    <label>
      Autocounter:{" "}
      <select
        value={level}
        onChange={(evt) =>
          send({ Action: { SetAutocounter: evt.target.value as Level } })
        }
      >
        <option value="Off">Off: hide played cards in chat</option>
        <option value="Low">Low: show played cards in chat</option>
        <option value="Medium">Medium: also count unseen cards</option>
        <option value="High">High: also show unseen cards</option>
      </select>
    </label>
  );
};

export default Autocounter;
