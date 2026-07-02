import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TimerActions } from "./TimerActions";

describe("TimerActions", () => {
  it("labels a prepared focus session", async () => {
    const onStart = vi.fn();
    const user = userEvent.setup();
    render(
      <TimerActions
        mode="focus"
        onPause={vi.fn()}
        onReset={vi.fn()}
        onStart={onStart}
        status="completed"
      />
    );

    await user.click(screen.getByRole("button", { name: "集中を開始" }));
    expect(onStart).toHaveBeenCalledOnce();
  });
});
