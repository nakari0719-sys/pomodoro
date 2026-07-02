import { z } from "zod";

export const TimerModeSchema = z.enum(["focus", "break"]);
export const TimerStatusSchema = z.enum(["idle", "running", "paused", "completed"]);
export const FocusMinutesSchema = z.number().int().min(1).max(180);
export const BreakMinutesSchema = z.number().int().min(1).max(60);

export const TimerStateSchema = z.object({
  mode: TimerModeSchema,
  status: TimerStatusSchema,
  focusMinutes: FocusMinutesSchema,
  breakMinutes: BreakMinutesSchema,
  remainingSeconds: z.number().int().nonnegative(),
  endAt: z.number().nullable()
});

export type TimerMode = z.infer<typeof TimerModeSchema>;
export type TimerState = z.infer<typeof TimerStateSchema>;
