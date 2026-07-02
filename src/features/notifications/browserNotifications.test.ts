import { describe, expect, it, vi } from "vitest";
import {
  getPermissionState,
  createNotificationApi,
  requestBrowserPermission,
  showBrowserNotification,
  type NotificationApi
} from "./browserNotifications";

const createApi = (permission: NotificationPermission) => ({
  permission,
  requestPermission: vi.fn(async () => "granted" as NotificationPermission),
  show: vi.fn()
});

describe("browser notifications", () => {
  it("reports unsupported and supported permission states", () => {
    expect(getPermissionState()).toBe("unsupported");
    expect(getPermissionState(createApi("denied"))).toBe("denied");
  });

  it("requests permission only through the supplied API", async () => {
    expect(await requestBrowserPermission()).toBe("unsupported");
    expect(await requestBrowserPermission(createApi("default"))).toBe("granted");
  });

  it("shows approved content only when granted", () => {
    const granted = createApi("granted");
    expect(showBrowserNotification(granted, "focus")).toBe(true);
    expect(granted.show).toHaveBeenCalledWith("集中時間が終了しました", {
      body: "おつかれさまでした。休憩を始めましょう。"
    });

    expect(showBrowserNotification(createApi("denied"), "break")).toBe(false);
    expect(showBrowserNotification(undefined, "break")).toBe(false);
  });

  it("adapts the browser Notification constructor", async () => {
    const NotificationMock = vi.fn();
    Object.assign(NotificationMock, {
      permission: "granted",
      requestPermission: vi.fn(async () => "granted")
    });
    vi.stubGlobal("Notification", NotificationMock);
    const api = createNotificationApi();

    expect(api?.permission).toBe("granted");
    expect(await api?.requestPermission()).toBe("granted");
    api?.show("title", { body: "body" });
    expect(NotificationMock).toHaveBeenCalledWith("title", { body: "body" });
    vi.unstubAllGlobals();
  });

  it("contains permission and display failures", async () => {
    const api: NotificationApi = {
      permission: "default",
      requestPermission: vi.fn(async () => {
        throw new Error("blocked");
      }),
      show: vi.fn(() => {
        throw new Error("blocked");
      })
    };
    expect(await requestBrowserPermission(api)).toBe("default");

    api.permission = "granted";
    expect(showBrowserNotification(api, "focus")).toBe(false);
  });
});
