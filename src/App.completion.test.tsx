import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";
import type { AudioFactory } from "./features/notifications/audio";
import type { NotificationApi } from "./features/notifications/browserNotifications";

describe("timer completion", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(0);
  });
  afterEach(() => vi.useRealTimers());

  it("notifies and prepares a manual break", () => {
    const show = vi.fn();
    const notificationApi: NotificationApi = {
      permission: "granted",
      requestPermission: vi.fn(async () => "granted" as NotificationPermission),
      show
    };
    const audioFactory = vi.fn(() => {
      throw new Error("test audio boundary");
    }) as AudioFactory;
    render(<App notificationApi={notificationApi} audioFactory={audioFactory} />);

    const input = screen.getByRole("spinbutton", { name: "集中時間（分）" });
    fireEvent.change(input, { target: { value: "1" } });
    fireEvent.click(screen.getByRole("button", { name: "開始" }));
    act(() => vi.advanceTimersByTime(60_000));

    expect(screen.getByRole("status")).toHaveTextContent("集中時間が終了しました");
    expect(screen.getByRole("heading", { name: "休憩タイマー" })).toBeInTheDocument();
    expect(screen.getByText("05:00")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "休憩を開始" })).toBeInTheDocument();
    expect(show).toHaveBeenCalledWith("集中時間が終了しました", expect.any(Object));

    fireEvent.click(screen.getByRole("button", { name: "休憩を開始" }));
    act(() => vi.advanceTimersByTime(300_000));
    expect(screen.getByRole("status")).toHaveTextContent("休憩時間が終了しました");
    expect(screen.getByRole("button", { name: "集中を開始" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("checkbox", { name: "通知音をミュート" }));
    expect(show).toHaveBeenCalledTimes(2);
  });
});
