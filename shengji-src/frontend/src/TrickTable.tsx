import * as React from "react";
import classNames from "classnames";
import InlineCard from "./InlineCard";
import type {
  TableCell,
  TablePlay,
  TablePlayer,
  TableTrick,
} from "./trickTableData";

import type { JSX } from "react";

const PlayCards = (props: { play: TablePlay }): JSX.Element => {
  const { play } = props;
  if (play.units.length > 1) {
    // "AA + K"; a throw of singles only is spaced instead: "A K".
    const singles = play.units.every((unit) => unit.length === 1);
    return (
      <>
        {play.units.map((unit, ui) => (
          <React.Fragment key={ui}>
            <span className="tt-unit">
              {unit.map((card, i) => (
                // The plus stays on the line of the card it precedes.
                <span key={i}>
                  {!singles && ui > 0 && i === 0 ? "+" : null}
                  <InlineCard card={card} />
                </span>
              ))}
            </span>{" "}
          </React.Fragment>
        ))}
      </>
    );
  }
  return (
    <>
      {play.cards.map((card, i) => (
        <InlineCard card={card} key={i} />
      ))}
    </>
  );
};

interface IProps {
  players: TablePlayer[];
  tricks: TableTrick[];
  /// Replays: the cell of the current step, and how to go to a cell.
  current?: TableCell | null;
  onSelect?: (cell: TableCell) => void;
  /// Keep the newest trick in view (live games).
  follow?: boolean;
  /// The landlord's team, shaded as in the player list; a Finding Friends
  /// friend from the trick they joined in.
  team?: number[];
  /// The points column (not in Fight the Landlord).
  showPoints?: boolean;
}

/// The round so far as a table: a row per trick, a column per player. Long
/// throws wrap inside their cell, so rows get taller, never wider.
const TrickTable = (props: IProps): JSX.Element | null => {
  const scroller = React.useRef<HTMLDivElement | null>(null);
  const currentRef = React.useRef<HTMLTableCellElement | null>(null);
  const { tricks, players, current } = props;

  // Only when a play comes in, so it can be scrolled between rounds.
  const plays = tricks.reduce((n, t) => n + t.plays.length, 0);
  React.useEffect(() => {
    const el = scroller.current;
    if (el !== null && props.follow === true) {
      el.scrollTop = el.scrollHeight;
    }
  }, [plays, props.follow]);

  React.useEffect(() => {
    const cell = currentRef.current;
    const el = scroller.current;
    if (cell === null || el === null) {
      return;
    }
    const top = cell.offsetTop;
    const bottom = top + cell.offsetHeight;
    if (top < el.scrollTop + 24 || bottom > el.scrollTop + el.clientHeight) {
      el.scrollTop = top - el.clientHeight / 2;
    }
  }, [current?.trick, current?.player]);

  if (players.length === 0) {
    return null;
  }
  const team = props.team ?? [];
  const showPoints = props.showPoints !== false;
  const joinedAt: { [id: number]: number } = {};
  tricks.forEach((t, ti) =>
    t.joined.forEach((id) => {
      joinedAt[id] ??= ti;
    }),
  );
  const onTeam = (id: number, ti: number): boolean =>
    team.includes(id) && (joinedAt[id] ?? -1) <= ti;
  return (
    <div className="trick-table-scroll" ref={scroller}>
      <table className="trick-table">
        <colgroup>
          <col className="tt-num-col" />
          {players.map((p) => (
            <col key={p.id} />
          ))}
          {showPoints ? <col className="tt-pts-col" /> : null}
        </colgroup>
        <thead>
          <tr>
            <th />
            {players.map((p) => (
              <th
                key={p.id}
                title={p.name}
                className={classNames({ "tt-team": team.includes(p.id) })}
              >
                {p.name}
              </th>
            ))}
            {showPoints ? <th className="tt-pts">分</th> : null}
          </tr>
        </thead>
        <tbody>
          {tricks.map((t, ti) => (
            <tr
              key={ti}
              className={classNames({
                "tt-trick-start": t.startsTrick === true && ti > 0,
              })}
            >
              <td className="tt-num">
                {t.num !== undefined ? (t.num ?? "") : ti + 1}
              </td>
              {players.map((p) => {
                const play = t.plays.find((x) => x.id === p.id);
                const isCurrent =
                  current !== undefined &&
                  current !== null &&
                  current.trick === ti &&
                  current.player === p.id;
                return (
                  <td
                    key={p.id}
                    ref={isCurrent ? currentRef : undefined}
                    className={classNames({
                      "tt-team": onTeam(p.id, ti),
                      "tt-lead":
                        t.plays[0]?.id === p.id && t.startsTrick !== false,
                      "tt-won":
                        t.winner === p.id &&
                        (t.done ?? t.plays.length === players.length),
                      "tt-current": isCurrent,
                      "tt-clickable":
                        play !== undefined && props.onSelect !== undefined,
                    })}
                    onClick={
                      play !== undefined && props.onSelect !== undefined
                        ? () => props.onSelect!({ trick: ti, player: p.id })
                        : undefined
                    }
                  >
                    {play === undefined ? null : play.pass === true ? (
                      <span className="tt-pass">pass</span>
                    ) : (
                      <PlayCards play={play} />
                    )}
                  </td>
                );
              })}
              {showPoints ? (
                <td className="tt-pts">
                  {t.points !== null && t.points > 0 ? t.points : null}
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TrickTable;
