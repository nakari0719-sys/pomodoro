import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";

describe("timer interactions", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-07-02T03:00:00Z"));
  });
  afterEach(() => vi.useRealTimers());

  const setup = () => {
    render(<App now={() => new Date(Date.now())} storage={localStorage} />);
  };

  it("starts, pauses, resumes, and resets focus", () => {
    setup();
    expect(screen.getByRole("heading", { name: "集中タイマー" })).toBeInTheDocument();
    expect(screen.getByText("25:00")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "開始" }));
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByText("24:59")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "一時停止" }));
    act(() => vi.advanceTimersByTime(2000));
    expect(screen.getByText("24:59")).toBeInTheDocument();
    expect(screen.getByRole("spinbutton", { name: "集中時間（分）" })).toBeDisabled();
    expect(screen.getByText("一時停止中です")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "再開" }));
    fireEvent.click(screen.getByRole("button", { name: "リセット" }));
    expect(screen.getByText("25:00")).toBeInTheDocument();
  });

  it("rejects invalid durations without starting", () => {
    setup();
    const input = screen.getByRole("spinbutton", { name: "集中時間（分）" });
    fireEvent.change(input, { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: "開始" }));

    expect(screen.getByRole("alert")).toHaveTextContent("1〜180分の整数");
    expect(screen.queryByRole("button", { name: "一時停止" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "設定を保存" }));
    expect(screen.getByRole("alert")).toHaveTextContent("1〜180分の整数");
  });
});
