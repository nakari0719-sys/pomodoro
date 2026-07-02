import { describe, expect, it, vi } from "vitest";
import { DEFAULT_SETTINGS } from "../domain/settings";
import { loadSettings, saveSettings } from "./settingsStorage";

describe("settings storage", () => {
  it("loads valid saved settings", () => {
    localStorage.setItem(
      "pomodoro-settings",
      JSON.stringify({ focusMinutes: 45, breakMinutes: 8, muted: true })
    );
    expect(loadSettings(localStorage)).toEqual({
      focusMinutes: 45,
      breakMinutes: 8,
      muted: true
    });
  });

  it.each(["not-json", '{"focusMinutes":0}'])("falls back for invalid data", (value) => {
    localStorage.setItem("pomodoro-settings", value);
    expect(loadSettings(localStorage)).toEqual(DEFAULT_SETTINGS);
  });

  it("falls back when storage throws", () => {
    const storage = {
      getItem: vi.fn(() => {
        throw new Error("blocked");
      })
    } as unknown as Storage;
    expect(loadSettings(storage)).toEqual(DEFAULT_SETTINGS);
  });

  it("saves settings and reports failures", () => {
    expect(saveSettings(localStorage, DEFAULT_SETTINGS)).toBe(true);
    expect(JSON.parse(localStorage.getItem("pomodoro-settings") ?? "")).toEqual(
      DEFAULT_SETTINGS
    );

    const storage = {
      setItem: vi.fn(() => {
        throw new Error("full");
      })
    } as unknown as Storage;
    expect(saveSettings(storage, DEFAULT_SETTINGS)).toBe(false);
  });
});
