import type { TimerMode, TimerState } from "../../domain/timerSchemas";
import { DurationField } from "./DurationField";
import { formatDuration } from "./formatDuration";
import { TimerActions } from "./TimerActions";
import { usePomodoroTimer } from "./usePomodoroTimer";

interface TimerPanelProps {
  storage: Storage;
  now: () => number;
  onComplete: (mode: TimerMode, muted: boolean) => void;
}

export const TimerPanel = ({ storage, now, onComplete }: TimerPanelProps) => {
  const controller = usePomodoroTimer({ storage, now, onComplete });
  const { timer } = controller;
  const modeLabel = timer.mode === "focus" ? "集中" : "休憩";
  const captions: Record<TimerState["status"], string> = {
    idle: "準備ができたら始めましょう",
    running: "今、この時間だけに集中しましょう",
    paused: "一時停止中です",
    completed: `${modeLabel}を始める準備ができました`
  };

  return (
    <section aria-labelledby="timer-title" className={`timer-card mode-${timer.mode}`}>
      <div className="session-heading">
        <p className="session-kicker">
          {timer.mode === "focus" ? "Focus session" : "Break session"}
        </p>
        <span className="session-badge">{modeLabel}</span>
      </div>
      <h1 className="timer-title" id="timer-title">
        {modeLabel}タイマー
      </h1>
      <p
        aria-label={`残り時間 ${formatDuration(timer.remainingSeconds)}`}
        className="timer-display"
      >
        {formatDuration(timer.remainingSeconds)}
      </p>
      <p className="timer-caption">{captions[timer.status]}</p>
      <DurationField
        disabled={timer.status === "running" || timer.status === "paused"}
        error={controller.error}
        mode={timer.mode}
        onChange={controller.setInput}
        onSave={controller.save}
        value={controller.input}
      />
      <TimerActions
        mode={timer.mode}
        onPause={controller.pause}
        onReset={controller.reset}
        onStart={controller.start}
        status={timer.status}
      />
      <label className="mute-control">
        <input
          checked={controller.muted}
          onChange={(event) => controller.setMuted(event.target.checked)}
          type="checkbox"
        />
        <span>通知音をミュート</span>
      </label>
    </section>
  );
};
