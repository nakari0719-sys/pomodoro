import { describe, expect, it } from "vitest";
import { getNotificationMessage } from "./messages";

describe("notification messages", () => {
  it("returns the approved focus message", () => {
    expect(getNotificationMessage("focus")).toEqual({
      title: "集中時間が終了しました",
      body: "おつかれさまでした。休憩を始めましょう。"
    });
  });

  it("returns the approved break message", () => {
    expect(getNotificationMessage("break")).toEqual({
      title: "休憩時間が終了しました",
      body: "次の集中を始める準備ができました。"
    });
  });
});
