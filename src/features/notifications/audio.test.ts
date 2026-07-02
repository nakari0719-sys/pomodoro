import { describe, expect, it, vi } from "vitest";
import { createAudioContext, playCompletionTone } from "./audio";

const createAudio = () => {
  const oscillator = {
    connect: vi.fn(),
    start: vi.fn(),
    stop: vi.fn(),
    frequency: { value: 0 },
    onended: null as null | (() => void)
  };
  const gain = {
    connect: vi.fn(),
    gain: { setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() }
  };
  const context = {
    currentTime: 10,
    destination: {},
    createOscillator: vi.fn(() => oscillator),
    createGain: vi.fn(() => gain),
    close: vi.fn(async () => undefined)
  };
  return { context, oscillator, gain };
};

describe("completion tone", () => {
  it("does nothing while muted", async () => {
    expect(await playCompletionTone(true, vi.fn())).toBe(false);
  });

  it("plays a short gentle tone at 40 percent", async () => {
    const { context, oscillator, gain } = createAudio();
    expect(await playCompletionTone(false, () => context)).toBe(true);
    expect(oscillator.frequency.value).toBe(660);
    expect(gain.gain.setValueAtTime).toHaveBeenCalledWith(0.4, 10);
    expect(oscillator.stop).toHaveBeenCalledWith(11.5);
    oscillator.onended?.();
    expect(context.close).toHaveBeenCalled();
  });

  it("fails safely when audio is unavailable", async () => {
    expect(
      await playCompletionTone(false, () => {
        throw new Error("blocked");
      })
    ).toBe(false);
  });

  it("creates the browser audio context", () => {
    const context = createAudio().context;
    const AudioContextMock = vi.fn(function () {
      return context;
    });
    vi.stubGlobal("AudioContext", AudioContextMock);
    expect(createAudioContext()).toBe(context);
    vi.unstubAllGlobals();
  });
});
