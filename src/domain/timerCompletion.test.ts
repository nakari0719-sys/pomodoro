import { describe, expect, it } from "vitest";
import { createTimerState, pauseTimer, startTimer, tickTimer } from "./timerState";

describe("timer completion", () => {
  it("prepares a break without starting it after focus completion", () => {
    const running = startTimer(createTimerState(), 0);
    const result = tickTimer(running, 1_500_000);

    expect(result.completedMode).toBe("focus");
    expect(result.state).toMatchObject({
      mode: "break",
      status: "completed",
      remainingSeconds: 300,
      endAt: null
    });
  });

  it("prepares focus without starting it after break completion", () => {
    const initial = {
      ...createTimerState(),
      mode: "break" as const,
      remainingSeconds: 300
    };
    const result = tickTimer(startTimer(initial, 0), 300_000);

    expect(result.completedMode).toBe("break");
    expect(result.state).toMatchObject({
      mode: "focus",
      status: "completed",
      remainingSeconds: 1500
    });
  });

  it("leaves non-running states unchanged", () => {
    const idle = createTimerState();
    expect(tickTimer(idle, 10)).toEqual({ state: idle, completedMode: null });
    expect(pauseTimer(idle, 10)).toBe(idle);
  });

  it("does not start an already running timer", () => {
    const running = startTimer(createTimerState(), 0);
    expect(startTimer(running, 100)).toBe(running);
  });

  it("safely pauses a running state without an end timestamp", () => {
    const state = { ...createTimerState(), status: "running" as const, endAt: null };
    expect(pauseTimer(state, 10).remainingSeconds).toBe(0);
  });
});
