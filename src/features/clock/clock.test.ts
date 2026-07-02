import { describe, expect, it } from "vitest";
import { formatJapanTime } from "./clock";

describe("formatJapanTime", () => {
  it("formats an instant explicitly in Japan time", () => {
    expect(formatJapanTime(new Date("2026-07-02T03:34:56.000Z"))).toBe("12:34:56");
  });
});
