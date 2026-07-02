import { type TimerMode } from "../../domain/timerSchemas";
import { getNotificationMessage } from "./messages";

export type PermissionState = NotificationPermission | "unsupported";

export interface NotificationApi {
  permission: NotificationPermission;
  requestPermission: () => Promise<NotificationPermission>;
  show: (title: string, options: NotificationOptions) => void;
}

export const getPermissionState = (api?: NotificationApi): PermissionState =>
  api?.permission ?? "unsupported";

export const requestBrowserPermission = async (
  api?: NotificationApi
): Promise<PermissionState> => {
  if (!api) return "unsupported";
  try {
    return await api.requestPermission();
  } catch {
    return api.permission;
  }
};

export const showBrowserNotification = (
  api: NotificationApi | undefined,
  mode: TimerMode
): boolean => {
  if (api?.permission !== "granted") return false;
  const { title, body } = getNotificationMessage(mode);
  try {
    api.show(title, { body });
    return true;
  } catch {
    return false;
  }
};

export const createNotificationApi = (): NotificationApi | undefined => {
  if (!("Notification" in globalThis)) return undefined;
  return {
    get permission() {
      return Notification.permission;
    },
    requestPermission: () => Notification.requestPermission(),
    show: (title, options) => {
      new Notification(title, options);
    }
  };
};
