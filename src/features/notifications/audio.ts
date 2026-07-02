interface OscillatorLike {
  frequency: { value: number };
  onended: null | (() => void);
  connect: (node: unknown) => void;
  start: (when: number) => void;
  stop: (when: number) => void;
}

interface AudioContextLike {
  currentTime: number;
  destination: unknown;
  createOscillator: () => OscillatorLike;
  createGain: () => {
    gain: {
      setValueAtTime: (value: number, time: number) => void;
      exponentialRampToValueAtTime: (value: number, time: number) => void;
    };
    connect: (node: unknown) => void;
  };
  close: () => Promise<void>;
}

export type AudioFactory = () => AudioContextLike;

export const playCompletionTone = async (
  muted: boolean,
  createAudio: AudioFactory
): Promise<boolean> => {
  if (muted) return false;
  try {
    const context = createAudio();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = 660;
    gain.gain.setValueAtTime(0.4, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 1.5);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.onended = () => void context.close();
    oscillator.start(context.currentTime);
    oscillator.stop(context.currentTime + 1.5);
    return true;
  } catch {
    return false;
  }
};

export const createAudioContext = (): AudioContextLike =>
  new AudioContext() as unknown as AudioContextLike;
