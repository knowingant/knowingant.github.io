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
  enabled: false,
  seconds_per_round: null,
  delay_seconds: 0,
};

/// A whole number in `[min, max]`, sent when the field loses focus or on
/// Enter; anything else snaps back to the room's value.
const IntegerField = (props: {
  value: number;
  min: number;
  max: number;
  disabled?: boolean;
  onCommit: (n: number) => void;
}): JSX.Element => {
  const [text, setText] = React.useState(String(props.value));
  React.useEffect(() => setText(String(props.value)), [props.value]);
  const commit = (): void => {
    const n = Number(text);
    if (Number.isInteger(n) && n >= props.min && n <= props.max) {
      if (n !== props.value) {
        props.onCommit(n);
      }
    } else {
      setText(String(props.value));
    }
  };
  return (
    <input
      type="number"
      min={props.min}
      max={props.max}
      step={1}
      style={{ width: "4em" }}
      value={text}
      disabled={props.disabled}
      onChange={(evt) => setText(evt.target.value)}
      onBlur={commit}
      onKeyDown={(evt) => {
        if (evt.key === "Enter") {
          commit();
        }
      }}
    />
  );
};

/// The room setting, in the Tractor / 1v1 and Fight the Landlord lobbies.
export const TimeControlSelect = (props: {
  propagated: PropagatedState;
  disabled?: boolean;
}): JSX.Element => {
  const { send } = React.useContext(WebsocketContext);
  const tc = props.propagated.time_control ?? DEFAULT;
  const mode = props.propagated.player_mode;
  const set = (patch: Partial<TimeControl>): void =>
    send({ Action: { SetTimeControl: { ...tc, ...patch } } });
  const fallback = mode === "DouDiZhu" ? 60 : 120;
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
            Time per round (min{mode === "OneVsOne" ? ", doubled in 1v1" : ""}
            ):{" "}
            <IntegerField
              value={Math.round((tc.seconds_per_round ?? fallback) / 60)}
              min={1}
              max={60}
              disabled={props.disabled}
              onCommit={(n) => set({ seconds_per_round: n * 60 })}
            />
          </label>{" "}
          <label>
            Delay per play (s):{" "}
            <IntegerField
              value={tc.delay_seconds ?? 0}
              min={0}
              max={60}
              disabled={props.disabled}
              onCommit={(n) => set({ delay_seconds: n })}
            />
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
