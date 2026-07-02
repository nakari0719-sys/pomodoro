import { BreakMinutesSchema, FocusMinutesSchema, type TimerMode } from "./timerSchemas";

type ParseResult = { success: true; value: number } | { success: false; error: string };

export const parseMinutes = (input: string, mode: TimerMode): ParseResult => {
  const value = Number(input);
  const schema = mode === "focus" ? FocusMinutesSchema : BreakMinutesSchema;
  const result = schema.safeParse(value);

  if (input.trim() === "" || !result.success) {
    const range = mode === "focus" ? "1〜180" : "1〜60";
    return { success: false, error: `${range}分の整数を入力してください。` };
  }

  return { success: true, value: result.data };
};
