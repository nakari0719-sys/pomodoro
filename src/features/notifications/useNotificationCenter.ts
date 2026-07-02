import { useCallback, useState } from "react";
import type { TimerMode } from "../../domain/timerSchemas";
import { type AudioFactory, playCompletionTone } from "./audio";
import {
  getPermissionState,
  requestBrowserPermission,
  showBrowserNotification,
  type NotificationApi
} from "./browserNotifications";
import { getNotificationMessage } from "./messages";

export const useNotificationCenter = (
  api: NotificationApi | undefined,
  audioFactory: AudioFactory
) => {
  const [permission, setPermission] = useState(() => getPermissionState(api));
  const [message, setMessage] = useState("");

  const requestPermission = useCallback(async () => {
    setPermission(await requestBrowserPermission(api));
  }, [api]);

  const notify = useCallback(
    (mode: TimerMode, muted: boolean) => {
      void playCompletionTone(muted, audioFactory);
      showBrowserNotification(api, mode);
      setMessage(getNotificationMessage(mode).title);
    },
    [api, audioFactory]
  );

  const preview = useCallback(() => {
    void playCompletionTone(false, audioFactory);
  }, [audioFactory]);

  return { permission, message, requestPermission, notify, preview };
};
