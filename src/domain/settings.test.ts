import { describe, expect, it } from "vitest";
import { DEFAULT_SETTINGS, SettingsSchema } from "./settings";

describe("settings schema", () => {
  it("accepts approved settings", () => {
    expect(
      SettingsSchema.parse({ focusMinutes: 30, breakMinutes: 10, muted: true })
    ).toEqual({
      focusMinutes: 30,
      breakMinutes: 10,
      muted: true
    });
  });

  it.each([
    { focusMinutes: 0, breakMinutes: 5, muted: false },
    { focusMinutes: 25, breakMinutes: 61, muted: false },
    { focusMinutes: 25, breakMinutes: 5, muted: "no" }
  ])("rejects invalid settings", (settings) => {
    expect(SettingsSchema.safeParse(settings).success).toBe(false);
  });

  it("exposes the approved defaults", () => {
    expect(DEFAULT_SETTINGS).toEqual({ focusMinutes: 25, breakMinutes: 5, muted: false });
  });
});
