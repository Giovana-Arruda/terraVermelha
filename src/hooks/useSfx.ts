import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "linha-morta:mudo";

let audioContext: AudioContext | null = null;

const getContext = (): AudioContext | null => {
  if (typeof window === "undefined") return null;

  if (!audioContext) {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    audioContext = new Ctor();
  }

  if (audioContext.state === "suspended") void audioContext.resume();
  return audioContext;
};

interface ToneOptions {
  from: number;
  to?: number;
  type?: OscillatorType;
  duration: number;
  delay?: number;
  gain?: number;
}

const tone = (ctx: AudioContext, options: ToneOptions) => {
  const { from, to, type = "sine", duration, delay = 0, gain = 0.05 } = options;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, start + duration);

  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain, start + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.03);
};

export type SfxName = "recebida" | "enviada" | "evidencia" | "alerta" | "acusacao";

const playSfx = (ctx: AudioContext, name: SfxName) => {
  switch (name) {
    case "recebida":
      tone(ctx, { from: 1046, to: 784, duration: 0.09, gain: 0.045 });
      tone(ctx, { from: 1318, to: 988, duration: 0.12, delay: 0.08, gain: 0.035 });
      break;
    case "enviada":
      tone(ctx, { from: 320, to: 480, type: "triangle", duration: 0.07, gain: 0.03 });
      break;
    case "evidencia":
      tone(ctx, { from: 160, to: 90, duration: 0.22, gain: 0.07 });
      tone(ctx, { from: 1568, duration: 0.06, delay: 0.1, type: "triangle", gain: 0.028 });
      break;
    case "alerta":
      tone(ctx, { from: 880, type: "square", duration: 0.05, gain: 0.03 });
      tone(ctx, { from: 880, type: "square", duration: 0.05, delay: 0.11, gain: 0.03 });
      tone(ctx, { from: 660, type: "square", duration: 0.08, delay: 0.22, gain: 0.03 });
      break;
    case "acusacao":
      tone(ctx, { from: 180, to: 55, type: "sawtooth", duration: 0.9, gain: 0.055 });
      break;
    default:
      break;
  }
};

export const useSfx = () => {
  const [muted, setMuted] = useState(
    () => typeof window !== "undefined" && window.localStorage.getItem(STORAGE_KEY) === "1",
  );

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, muted ? "1" : "0");
  }, [muted]);

  const play = useCallback(
    (name: SfxName) => {
      if (muted) return;
      const ctx = getContext();
      if (!ctx) return;
      playSfx(ctx, name);
    },
    [muted],
  );

  const toggleMuted = useCallback(() => setMuted((value) => !value), []);

  return { muted, toggleMuted, play };
};
