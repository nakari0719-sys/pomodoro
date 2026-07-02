import { useState } from "react";
import { JapanClock } from "./features/clock/JapanClock";
import { createAudioContext, type AudioFactory } from "./features/notifications/audio";
import {
  createNotificationApi,
  type NotificationApi
} from "./features/notifications/browserNotifications";
import { NotificationControls } from "./features/notifications/NotificationControls";
import { useNotificationCenter } from "./features/notifications/useNotificationCenter";
import { TimerPanel } from "./features/timer/TimerPanel";

interface AppProps {
  now?: () => Date;
  storage?: Storage;
  notificationApi?: NotificationApi;
  audioFactory?: AudioFactory;
}

export const App = ({
  now = () => new Date(),
  storage = localStorage,
  notificationApi,
  audioFactory = createAudioContext
}: AppProps) => {
  const [defaultApi] = useState(() => createNotificationApi());
  const center = useNotificationCenter(notificationApi ?? defaultApi, audioFactory);

  return (
    <main className="app-shell">
      <div aria-hidden="true" className="ambient ambient-one" />
      <div aria-hidden="true" className="ambient ambient-two" />
      <header className="topbar">
        <div className="brand">
          <span aria-hidden="true" className="brand-mark">
            p
          </span>
          <div>
            <p className="eyebrow">FOCUS WITH INTENTION</p>
            <p className="brand-name">pomodoro-web</p>
          </div>
        </div>
        <JapanClock now={now} />
      </header>
      <div className="workspace">
        <TimerPanel
          now={() => now().getTime()}
          onComplete={center.notify}
          storage={storage}
        />
        <aside className="side-stack">
          {center.message && (
            <p className="completion-message" role="status">
              <span aria-hidden="true">✓</span>
              {center.message}
            </p>
          )}
          <NotificationControls
            onEnable={center.requestPermission}
            onPreview={center.preview}
            permission={center.permission}
          />
          <blockquote className="focus-note">
            <p>“Small steps, quiet mind.”</p>
            <footer>ひとつずつ、丁寧に。</footer>
          </blockquote>
        </aside>
      </div>
    </main>
  );
};
