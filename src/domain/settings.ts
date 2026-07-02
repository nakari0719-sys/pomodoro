import { z } from "zod";
import { BreakMinutesSchema, FocusMinutesSchema } from "./timerSchemas";

export const SettingsSchema = z.object({
  focusMinutes: FocusMinutesSchema,
  breakMinutes: BreakMinutesSchema,
  muted: z.boolean()
});

export type Settings = z.infer<typeof SettingsSchema>;

export const DEFAULT_SETTINGS: Settings = {
  focusMinutes: 25,
  breakMinutes: 5,
  muted: false
};
