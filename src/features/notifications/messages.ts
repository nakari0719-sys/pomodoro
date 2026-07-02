import { z } from "zod";
import { type TimerMode } from "../../domain/timerSchemas";

const NotificationMessageSchema = z.object({
  title: z.string().min(1),
  body: z.string().min(1)
});

export type NotificationMessage = z.infer<typeof NotificationMessageSchema>;

const messages: Record<TimerMode, NotificationMessage> = {
  focus: {
    title: "集中時間が終了しました",
    body: "おつかれさまでした。休憩を始めましょう。"
  },
  break: {
    title: "休憩時間が終了しました",
    body: "次の集中を始める準備ができました。"
  }
};

export const getNotificationMessage = (mode: TimerMode): NotificationMessage =>
  NotificationMessageSchema.parse(messages[mode]);
