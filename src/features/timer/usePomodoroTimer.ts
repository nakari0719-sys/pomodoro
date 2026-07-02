import { useEffect, useRef, useState } from "react";
import {
  createTimerState,
  pauseTimer,
  resetTimer,
  setTimerMinutes,
  startTimer,
  tickTimer
} from "../../domain/timerState";
import { parseMinutes } from "../../domain/timerValidation";
import type { TimerMode } from "../../domain/timerSchemas";
import { loadSettings, saveSettings } from "../../lib/settingsStorage";

interface UseTimerOptions {
  storage: Storage;
  now: () => number;
  onComplete: (mode: TimerMode, muted: boolean) => void;
}

export const usePomodoroTimer = ({ storage, now, onComplete }: UseTimerOptions) => {
  const [saved] = useState(() => loadSettings(storage));
  const [timer, setTimer] = useState(() =>
    createTimerState(saved.focusMinutes, saved.breakMinutes)
  );
  const [inputs, setInputs] = useState({
    focus: String(saved.focusMinutes),
    break: String(saved.breakMinutes)
  });
  const [muted, setMuted] = useState(saved.muted);
  const [error, setError] = useState("");
  const notified = useRef<TimerMode | null>(null);
  const input = inputs[timer.mode];

  useEffect(() => {
    saveSettings(storage, {
      focusMinutes: timer.focusMinutes,
      breakMinutes: timer.breakMinutes,
      muted
    });
  }, [muted, storage, timer.breakMinutes, timer.focusMinutes]);

  useEffect(() => {
    if (timer.status !== "running") return;
    const interval = window.setInterval(
      () => setTimer((current) => tickTimer(current, now()).state),
      250
    );
    return () => window.clearInterval(interval);
  }, [now, timer.status]);

  useEffect(() => {
    if (timer.status !== "completed") return;
    const completedMode = timer.mode === "break" ? "focus" : "break";
    if (notified.current === completedMode) return;
    notified.current = completedMode;
    onComplete(completedMode, muted);
  }, [muted, onComplete, timer.mode, timer.status]);

  const applyInput = () => {
    const parsed = parseMinutes(input, timer.mode);
    if (!parsed.success) {
      setError(parsed.error);
      return false;
    }
    setTimer((current) => setTimerMinutes(current, current.mode, parsed.value));
    setError("");
    return true;
  };

  const start = () => {
    const parsed = parseMinutes(input, timer.mode);
    if (!parsed.success) {
      setError(parsed.error);
      return;
    }
    notified.current = null;
    setError("");
    setTimer((current) =>
      startTimer(setTimerMinutes(current, current.mode, parsed.value), now())
    );
  };

  return {
    timer,
    input,
    error,
    muted,
    setInput: (value: string) =>
      setInputs((current) => ({ ...current, [timer.mode]: value })),
    save: applyInput,
    start,
    pause: () => setTimer((current) => pauseTimer(current, now())),
    reset: () => setTimer((current) => resetTimer(current)),
    setMuted
  };
};
