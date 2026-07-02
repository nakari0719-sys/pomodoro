import { describe, expect, it } from "vitest";
import { BreakMinutesSchema, FocusMinutesSchema, TimerStateSchema } from "./timerSchemas";

describe("timer schemas", () => {
  it.each([1, 25, 180])("accepts valid focus minutes: %s", (minutes) => {
    expect(FocusMinutesSchema.parse(minutes)).toBe(minutes);
  });

  it.each([0, 181, 1.5, "25"])("rejects invalid focus minutes: %s", (minutes) => {
    expect(FocusMinutesSchema.safeParse(minutes).success).toBe(false);
  });

  it.each([1, 5, 60])("accepts valid break minutes: %s", (minutes) => {
    expect(BreakMinutesSchema.parse(minutes)).toBe(minutes);
  });

  it.each([0, 61, 1.5, "5"])("rejects invalid break minutes: %s", (minutes) => {
    expect(BreakMinutesSchema.safeParse(minutes).success).toBe(false);
  });

  it("rejects an inconsistent timer shape", () => {
    expect(
      TimerStateSchema.safeParse({
        mode: "focus",
        status: "idle",
        focusMinutes: 25,
        breakMinutes: 5,
        remainingSeconds: -1,
        endAt: null
      }).success
    ).toBe(false);
  });
});
