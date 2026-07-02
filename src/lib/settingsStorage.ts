import { DEFAULT_SETTINGS, SettingsSchema, type Settings } from "../domain/settings";

const STORAGE_KEY = "pomodoro-settings";

export const loadSettings = (storage: Storage): Settings => {
  try {
    const saved = storage.getItem(STORAGE_KEY);
    if (saved === null) return DEFAULT_SETTINGS;
    const result = SettingsSchema.safeParse(JSON.parse(saved));
    return result.success ? result.data : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
};

export const saveSettings = (storage: Storage, settings: Settings): boolean => {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(SettingsSchema.parse(settings)));
    return true;
  } catch {
    return false;
  }
};
