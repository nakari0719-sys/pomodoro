import { describe, expect, it } from "vitest";
import {
  createTimerState,
  pauseTimer,
  resetTimer,
  setTimerMinutes,
  startTimer,
  tickTimer
} from "./timerState";

describe("timer state", () => {
  it("creates the approved defaults", () => {
    expect(createTimerState()).toEqual({
      mode: "focus",
      status: "idle",
      focusMinutes: 25,
      breakMinutes: 5,
      remainingSeconds: 1500,
      endAt: null
    });
  });

  it("sets the visible mode duration while idle", () => {
    const state = setTimerMinutes(createTimerState(), "focus", 30);
    expect(state.focusMinutes).toBe(30);
    expect(state.remainingSeconds).toBe(1800);
  });

  it("stores an inactive mode duration without changing remaining time", () => {
    const state = setTimerMinutes(createTimerState(), "break", 10);
    expect(state.breakMinutes).toBe(10);
    expect(state.remainingSeconds).toBe(1500);
  });

  it("starts, ticks, pauses, resumes, and resets", () => {
    const running = startTimer(createTimerState(), 1_000);
    expect(running).toMatchObject({ status: "running", endAt: 1_501_000 });

    const ticking = tickTimer(running, 2_000);
    expect(ticking.state.remainingSeconds).toBe(1499);
    expect(ticking.completedMode).toBeNull();

    const paused = pauseTimer(ticking.state, 3_000);
    expect(paused).toMatchObject({
      status: "paused",
      remainingSeconds: 1498,
      endAt: null
    });

    const resumed = startTimer(paused, 4_000);
    expect(resumed.endAt).toBe(1_502_000);
    expect(resetTimer(resumed)).toMatchObject({
      status: "idle",
      remainingSeconds: 1500,
      endAt: null
    });
  });
});
