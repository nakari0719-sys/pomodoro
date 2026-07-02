import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { JapanClock } from "./JapanClock";

describe("JapanClock", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("shows Japan time and updates every second", () => {
    let date = new Date("2026-07-02T03:34:56.000Z");
    render(<JapanClock now={() => date} />);
    expect(screen.getByText("12:34:56")).toBeInTheDocument();

    date = new Date("2026-07-02T03:34:57.000Z");
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByText("12:34:57")).toBeInTheDocument();
  });

  it("uses the current date by default", () => {
    vi.setSystemTime(new Date("2026-07-02T03:34:56.000Z"));
    const { unmount } = render(<JapanClock />);
    expect(screen.getByText("12:34:56")).toBeInTheDocument();
    unmount();
  });
});
