import { describe, expect, it } from "vitest";
import { parseMinutes } from "./timerValidation";

describe("parseMinutes", () => {
  it.each([
    ["1", "focus", 1],
    ["180", "focus", 180],
    ["5", "break", 5],
    ["60", "break", 60]
  ] as const)("parses %s for %s", (input, mode, expected) => {
    expect(parseMinutes(input, mode)).toEqual({ success: true, value: expected });
  });

  it.each([
    ["", "focus"],
    ["abc", "focus"],
    ["1.5", "focus"],
    ["0", "focus"],
    ["181", "focus"],
    ["0", "break"],
    ["61", "break"]
  ] as const)("returns a useful error for %s in %s mode", (input, mode) => {
    const result = parseMinutes(input, mode);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toMatch(/整数/);
    }
  });
});
