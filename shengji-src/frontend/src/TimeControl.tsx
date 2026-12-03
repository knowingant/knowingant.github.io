import * as React from "react";
import { WebsocketContext } from "./WebsocketProvider";
import { AppStateContext } from "./AppStateProvider";
import { isSpectator } from "./WatchHand";
import type {
  GameState,
  PropagatedState,
  StepKind,
  TimeControl,
} from "./gen-types";

import type { JSX } from "react";

const DEFAULT: TimeControl = {
  enabled: true,
  seconds_per_round: null,
  delay_seconds: 0,
};

const minutes = (secs: number): string =>
  secs % 60 === 0 ? `${secs / 60} min` : `${secs}s`;

/// The room setting, in the Tractor / 1v1 and Fight the Landlord lobbies.
export const TimeControlSelect = (props: {
  propagated: PropagatedState;
  disabled?: boolean;
}): JSX.Element => {
  const { send } = React.useContext(WebsocketContext);
  const tc = props.propagated.time_control ?? DEFAULT;
  const mode = props.propagated.player_mode;
  const ddz = mode === "DouDiZhu";
  const set = (patch: Partial<TimeControl>): void =>
    send({ Action: { SetTimeControl: { ...tc, ...patch } } });
  const choices = ddz ? [30, 60, 90, 120, 180] : [60, 120, 180, 300, 600];
  const fallback = ddz ? 60 : 120;
  return (
    <div>
      <label>
        Time controls:{" "}
        <select
          value={tc.enabled ? "on" : "off"}
          disabled={props.disabled}
          onChange={(evt) => set({ enabled: evt.target.value === "on" })}
        >
          <option value="on">On</option>
          <option value="off">Off</option>
        </select>
      </label>
      {tc.enabled && (
        <>
          {" "}
          <label>
            Time per round
            {mode === "OneVsOne" ? " (doubled in 1v1)" : ""}:{" "}
            <select
              value={tc.seconds_per_round ?? ""}
              disabled={props.disabled}
              onChange={(evt) =>
                set({
                  seconds_per_round:
                    evt.target.value === ""
                      ? null
                      : parseInt(evt.target.value, 10),
                })
              }
            >
              <option value="">{minutes(fallback)} (default)</option>
              {choices
                .filter((c) => c !== fallback)
                .map((c) => (
                  <option key={c} value={c}>
                    {minutes(c)}
                  </option>
                ))}
            </select>
          </label>{" "}
          <label>
            Delay per play:{" "}
            <select
              value={tc.delay_seconds ?? 0}
              disabled={props.disabled}
              onChange={(evt) =>
                set({ delay_seconds: parseInt(evt.target.value, 10) })
              }
            >
              {[0, 1, 2, 3, 5].map((d) => (
                <option key={d} value={d}>
                  {d}s{d === 0 ? " (default)" : ""}
                </option>
              ))}
            </select>
          </label>
        </>
      )}
    </div>
  );
};

const propagatedOf = (gameState: GameState): PropagatedState =>
  (Object.values(gameState)[0] as { propagated: PropagatedState }).propagated;

const clockText = (ms: number): string => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

const STEP_LABELS: { [k in StepKind]?: string } = {
  Pickup: "Bottom picked up",
  Exchange: "Exchanging",
  Overbid: "Overbids",
  DdzBid: "Bidding",
  DdzDouble: "Doubling",
  DdzRedouble: "Redoubling",
};

/// Everyone's time left, the step being waited on, and the pause button.
export const ClockBar = (props: {
  gameState: GameState;
}): JSX.Element | null => {
  const { send } = React.useContext(WebsocketContext);
  const { state } = React.useContext(AppStateContext);
  const propagated = propagatedOf(props.gameState);
  const clock = propagated.clock;
  const step = clock?.step ?? null;
  const serverNow = clock?.now_ms ?? 0;
  // Server time minus ours when this state arrived.
  const offset = React.useMemo(() => serverNow - Date.now(), [serverNow]);
  const [, setTick] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setTick((n) => n + 1), 250);
    return () => clearInterval(t);
  }, []);
  if (clock === undefined || step === null) {
    return null;
  }
  const paused =
    clock.paused_at_ms !== null && clock.paused_at_ms !== undefined;
  const now = paused ? clock.paused_at_ms! : Date.now() + offset;
  const delayMs = (propagated.time_control?.delay_seconds ?? 0) * 1000;
  const name = (id: number): string =>
    propagated.players.find((p) => p.id === id)?.name ?? "?";
  const banks = clock.banks ?? [];
  const label = STEP_LABELS[step.kind];
  const votes = clock.pause_votes?.length ?? 0;
  const spectator = isSpectator(props.gameState, state.seats?.playerIds ?? []);
  return (
    <div className={paused ? "clock-bar paused" : "clock-bar"}>
      {"⏱ "}
      {banks.map((b, i) => {
        const active = step.owner === b.owner;
        let left = b.remaining_ms;
        if (active) {
          left =
            b.remaining_ms > 0
              ? b.remaining_ms - Math.max(0, now - step.started_ms - delayMs)
              : step.deadline_ms - now;
        }
        return (
          <span key={b.owner} className={active ? "clock active" : "clock"}>
            {i > 0 ? " · " : ""}
            {b.owner}{" "}
            <span className={b.remaining_ms <= 0 ? "clock-out" : undefined}>
              {b.remaining_ms <= 0 && !active ? "out" : clockText(left)}
            </span>
          </span>
        );
      })}
      {label !== undefined && (
        <span className="clock-step">
          {banks.length > 0 ? " — " : ""}
          {label}
          {step.actors.length > 0
            ? ` (${step.actors.map(name).join(", ")})`
            : ""}
          : {clockText(step.deadline_ms - now)}
        </span>
      )}
      {paused && <strong> Paused</strong>}
      {!spectator && (
        <>
          {" "}
          <button
            className="normal"
            onClick={() => send({ Action: "VotePause" })}
          >
            {paused ? "Resume" : "Pause"}
            {votes > 0 ? ` (${votes}/2)` : ""}
          </button>
        </>
      )}
    </div>
  );
};
