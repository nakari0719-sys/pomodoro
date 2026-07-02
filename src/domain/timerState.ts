import {
  BreakMinutesSchema,
  FocusMinutesSchema,
  TimerStateSchema,
  type TimerMode,
  type TimerState
} from "./timerSchemas";

const secondsFor = (state: TimerState, mode: TimerMode) =>
  (mode === "focus" ? state.focusMinutes : state.breakMinutes) * 60;

export const createTimerState = (focusMinutes = 25, breakMinutes = 5): TimerState =>
  TimerStateSchema.parse({
    mode: "focus",
    status: "idle",
    focusMinutes,
    breakMinutes,
    remainingSeconds: focusMinutes * 60,
    endAt: null
  });

export const setTimerMinutes = (
  state: TimerState,
  mode: TimerMode,
  minutes: number
): TimerState => {
  const value =
    mode === "focus"
      ? FocusMinutesSchema.parse(minutes)
      : BreakMinutesSchema.parse(minutes);
  const next = { ...state, [`${mode}Minutes`]: value };

  return state.mode === mode && state.status !== "running"
    ? { ...next, remainingSeconds: value * 60 }
    : next;
};

export const startTimer = (state: TimerState, now: number): TimerState =>
  state.status === "running"
    ? state
    : {
        ...state,
        status: "running",
        endAt: now + state.remainingSeconds * 1000
      };

const remainingAt = (state: TimerState, now: number) =>
  Math.max(0, Math.ceil(((state.endAt ?? now) - now) / 1000));

export const pauseTimer = (state: TimerState, now: number): TimerState =>
  state.status !== "running"
    ? state
    : {
        ...state,
        status: "paused",
        remainingSeconds: remainingAt(state, now),
        endAt: null
      };

export const resetTimer = (state: TimerState): TimerState => ({
  ...state,
  status: "idle",
  remainingSeconds: secondsFor(state, state.mode),
  endAt: null
});

export const tickTimer = (
  state: TimerState,
  now: number
): { state: TimerState; completedMode: TimerMode | null } => {
  if (state.status !== "running") return { state, completedMode: null };
  const remainingSeconds = remainingAt(state, now);
  if (remainingSeconds > 0) {
    return { state: { ...state, remainingSeconds }, completedMode: null };
  }

  const completedMode = state.mode;
  const mode = completedMode === "focus" ? "break" : "focus";
  return {
    state: {
      ...state,
      mode,
      status: "completed",
      remainingSeconds: secondsFor(state, mode),
      endAt: null
    },
    completedMode
  };
};
