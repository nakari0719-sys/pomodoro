import type { TimerMode, TimerState } from "../../domain/timerSchemas";

interface TimerActionsProps {
  mode: TimerMode;
  status: TimerState["status"];
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}

export const TimerActions = ({
  mode,
  status,
  onStart,
  onPause,
  onReset
}: TimerActionsProps) => {
  const startLabel =
    status === "paused"
      ? "再開"
      : status === "completed"
        ? `${mode === "focus" ? "集中" : "休憩"}を開始`
        : "開始";

  return (
    <div className="timer-actions">
      {status === "running" ? (
        <button className="primary-button" onClick={onPause} type="button">
          一時停止
        </button>
      ) : (
        <button className="primary-button" onClick={onStart} type="button">
          {startLabel}
        </button>
      )}
      <button className="ghost-button" onClick={onReset} type="button">
        リセット
      </button>
    </div>
  );
};
