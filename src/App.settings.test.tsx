import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { App } from "./App";
import type { NotificationApi } from "./features/notifications/browserNotifications";

describe("settings and notifications", () => {
  it("persists approved settings and restores them", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App storage={localStorage} />);
    const input = screen.getByRole("spinbutton", { name: "集中時間（分）" });
    await user.clear(input);
    await user.type(input, "30");
    await user.click(screen.getByRole("button", { name: "設定を保存" }));
    await user.click(screen.getByRole("checkbox", { name: "通知音をミュート" }));
    unmount();

    render(<App storage={localStorage} />);
    expect(screen.getByRole("spinbutton", { name: "集中時間（分）" })).toHaveValue(30);
    expect(screen.getByRole("checkbox", { name: "通知音をミュート" })).toBeChecked();
  });

  it("requests browser permission from an explicit action", async () => {
    const requestPermission = vi.fn(async () => "granted" as NotificationPermission);
    const api: NotificationApi = {
      permission: "default",
      requestPermission,
      show: vi.fn()
    };
    const user = userEvent.setup();
    const audioFactory = vi.fn(() => {
      throw new Error("preview boundary");
    });
    render(<App notificationApi={api} audioFactory={audioFactory} />);

    await user.click(screen.getByRole("button", { name: "通知を有効にする" }));
    await waitFor(() =>
      expect(screen.getByText("ブラウザ通知：有効")).toBeInTheDocument()
    );
    expect(requestPermission).toHaveBeenCalledOnce();

    await user.click(screen.getByRole("button", { name: "通知音を試聴" }));
    expect(audioFactory).toHaveBeenCalledOnce();
  });
});
