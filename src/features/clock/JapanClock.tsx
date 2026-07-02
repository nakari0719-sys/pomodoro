import { useEffect, useState } from "react";
import { formatJapanTime } from "./clock";

interface JapanClockProps {
  now?: () => Date;
}

export const JapanClock = ({ now = () => new Date() }: JapanClockProps) => {
  const [time, setTime] = useState(() => formatJapanTime(now()));

  useEffect(() => {
    const interval = window.setInterval(() => setTime(formatJapanTime(now())), 1000);
    return () => window.clearInterval(interval);
  }, [now]);

  return (
    <section aria-labelledby="japan-clock-title" className="clock-card">
      <span aria-hidden="true" className="live-dot" />
      <div>
        <p className="clock-label" id="japan-clock-title">
          日本の現在時刻
        </p>
        <time className="clock-time" dateTime={time}>
          {time}
        </time>
      </div>
    </section>
  );
};
