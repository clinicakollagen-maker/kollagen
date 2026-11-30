/**
 * Web Audio sound engine. Fully synthesized — no audio files.
 *
 * The engine is inert until `resume()` is called from a user gesture (browser
 * autoplay policy). A module-level singleton keeps a single AudioContext and
 * one set of nodes regardless of how many components use the hook.
 */

const STORAGE_KEY = "aesthetica:sound-enabled";

type AmbientNodes = {
  master: GainNode;
  voices: { osc: OscillatorNode; lfo: OscillatorNode; lfoGain: GainNode }[];
  noiseSource: AudioBufferSourceNode;
  cleanupTimer: number;
};

let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let ambient: AmbientNodes | null = null;
let hoverEnabled = false;
let lastHoverAt = 0;

function ensureContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    masterGain = ctx.createGain();
    masterGain.gain.value = 1;
    masterGain.connect(ctx.destination);
  }
  return ctx;
}

/** Creates/resumes the AudioContext. Must be called from a user gesture. */
export async function resumeAudio(): Promise<void> {
  const c = ensureContext();
  if (!c) return;
  if (c.state === "suspended") {
    try {
      await c.resume();
    } catch {
      // Autoplay rejection — stays silent until the next gesture.
    }
  }
}

export function isAudioReady(): boolean {
  return ctx?.state === "running";
}

/** Warm soft-mallet "droplet" blip for hovers. Rate-limited and quiet. */
export function playHoverBlip(): void {
  if (!hoverEnabled || !ctx || !masterGain || ctx.state !== "running") return;
  const now = performance.now();
  if (now - lastHoverAt < 90) return;
  lastHoverAt = now;

  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  osc.type = "sine";
  // Slight random pitch drift so repeated hovers feel organic.
  const freq = 620 + Math.random() * 160;
  osc.frequency.setValueAtTime(freq, t);
  osc.frequency.exponentialRampToValueAtTime(freq * 1.5, t + 0.09);

  const partial = ctx.createOscillator();
  partial.type = "sine";
  partial.frequency.setValueAtTime(freq * 2.01, t);

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1800;
  filter.Q.value = 0.7;

  const env = ctx.createGain();
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(0.045, t + 0.012);
  env.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);

  const partialEnv = ctx.createGain();
  partialEnv.gain.setValueAtTime(0, t);
  partialEnv.gain.linearRampToValueAtTime(0.012, t + 0.01);
  partialEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);

  osc.connect(filter).connect(env).connect(masterGain);
  partial.connect(partialEnv).connect(masterGain);
  osc.start(t);
  partial.start(t);
  osc.stop(t + 0.35);
  partial.stop(t + 0.2);
}

/** Pentatonic-friendly pad chord (Hz) for the ambient bed. */
const PAD_FREQUENCIES = [110, 164.81, 220, 277.18, 329.63, 415.3];

export function startAmbient(): void {
  const c = ensureContext();
  if (!c || !masterGain || ambient) return;

  const master = c.createGain();
  master.gain.value = 0;
  master.gain.linearRampToValueAtTime(0.16, c.currentTime + 4);

  // Gentle stereo delay for the ethereal tail.
  const delayL = c.createDelay(2);
  const delayR = c.createDelay(2);
  delayL.delayTime.value = 0.45;
  delayR.delayTime.value = 0.62;
  const feedback = c.createGain();
  feedback.gain.value = 0.32;
  const delayFilter = c.createBiquadFilter();
  delayFilter.type = "lowpass";
  delayFilter.frequency.value = 1200;
  const wet = c.createGain();
  wet.gain.value = 0.35;
  const merge = c.createChannelMerger(2);
  delayL.connect(merge, 0, 0);
  delayR.connect(merge, 0, 1);
  merge.connect(delayFilter).connect(feedback);
  feedback.connect(wet).connect(master);
  feedback.connect(delayL);
  feedback.connect(delayR);

  const padFilter = c.createBiquadFilter();
  padFilter.type = "lowpass";
  padFilter.frequency.value = 700;
  padFilter.Q.value = 0.4;
  padFilter.connect(master);
  padFilter.connect(delayL);
  padFilter.connect(delayR);

  const voices = PAD_FREQUENCIES.map((freq, i) => {
    const osc = c.createOscillator();
    osc.type = i % 2 === 0 ? "sine" : "triangle";
    osc.frequency.value = freq;
    osc.detune.value = (Math.random() - 0.5) * 12;

    // Slow per-voice amplitude drift so the pad breathes.
    const voiceGain = c.createGain();
    voiceGain.gain.value = 0.05 / PAD_FREQUENCIES.length * 6;

    const lfo = c.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.03 + Math.random() * 0.06;
    const lfoGain = c.createGain();
    lfoGain.gain.value = voiceGain.gain.value * 0.8;
    lfo.connect(lfoGain).connect(voiceGain.gain);

    const panner = c.createStereoPanner();
    panner.pan.value = ((i % 3) - 1) * 0.45;

    osc.connect(voiceGain).connect(panner).connect(padFilter);
    osc.start();
    lfo.start();
    return { osc, lfo, lfoGain };
  });

  // Faint filtered noise "air".
  const noiseLength = 2 * c.sampleRate;
  const noiseBuffer = c.createBuffer(1, noiseLength, c.sampleRate);
  const channel = noiseBuffer.getChannelData(0);
  for (let i = 0; i < noiseLength; i++) channel[i] = (Math.random() * 2 - 1) * 0.5;
  const noiseSource = c.createBufferSource();
  noiseSource.buffer = noiseBuffer;
  noiseSource.loop = true;
  const noiseFilter = c.createBiquadFilter();
  noiseFilter.type = "bandpass";
  noiseFilter.frequency.value = 900;
  noiseFilter.Q.value = 0.3;
  const noiseGain = c.createGain();
  noiseGain.gain.value = 0.006;
  noiseSource.connect(noiseFilter).connect(noiseGain).connect(master);
  noiseSource.start();

  // Very slow filter sweep for evolution.
  const sweep = c.createOscillator();
  sweep.type = "sine";
  sweep.frequency.value = 0.02;
  const sweepGain = c.createGain();
  sweepGain.gain.value = 220;
  sweep.connect(sweepGain).connect(padFilter.frequency);
  sweep.start();

  const cleanupTimer = window.setInterval(() => {
    // Re-randomize drift rates occasionally so the texture never loops audibly.
    for (const v of voices) {
      v.lfo.frequency.setTargetAtTime(0.03 + Math.random() * 0.06, c.currentTime, 5);
    }
  }, 20_000);

  master.connect(masterGain);
  ambient = { master, voices, noiseSource, cleanupTimer };
  // sweep is never disconnected via voices; keep a ref for stop below.
  (ambient as AmbientNodes & { sweep?: OscillatorNode }).sweep = sweep;
}

export function stopAmbient(): void {
  if (!ctx || !ambient) return;
  const c = ctx;
  const a = ambient;
  ambient = null;
  a.master.gain.cancelScheduledValues(c.currentTime);
  a.master.gain.setValueAtTime(a.master.gain.value, c.currentTime);
  a.master.gain.linearRampToValueAtTime(0, c.currentTime + 1.5);
  const sweep = (a as AmbientNodes & { sweep?: OscillatorNode }).sweep;
  window.setTimeout(() => {
    for (const v of a.voices) {
      try {
        v.osc.stop();
        v.lfo.stop();
      } catch {
        // Already stopped.
      }
    }
    try {
      a.noiseSource.stop();
      sweep?.stop();
    } catch {
      // Already stopped.
    }
    window.clearInterval(a.cleanupTimer);
    a.master.disconnect();
  }, 1700);
}

/** Airy filtered-noise whoosh for page transitions. Subtle, gesture-gated. */
export function playWhoosh(): void {
  if (!ctx || !masterGain || ctx.state !== "running") return;
  const t = ctx.currentTime;
  const duration = 0.55;

  const length = Math.ceil(duration * ctx.sampleRate);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) channel[i] = Math.random() * 2 - 1;

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.value = 0.8;
  filter.frequency.setValueAtTime(300, t);
  filter.frequency.exponentialRampToValueAtTime(1400, t + duration * 0.6);
  filter.frequency.exponentialRampToValueAtTime(500, t + duration);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(0.05, t + 0.12);
  env.gain.linearRampToValueAtTime(0.0001, t + duration);

  source.connect(filter).connect(env).connect(masterGain);
  source.start(t);
  source.stop(t + duration);
}

/** Gentle two-tone confirmation chime after a booking is saved. */
export function playConfirmationChime(): void {
  if (!ctx || !masterGain || ctx.state !== "running") return;
  const c = ctx;
  const master = masterGain;
  const start = c.currentTime;

  [659.25, 987.77].forEach((freq, i) => {
    const at = start + i * 0.13;

    const osc = c.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, at);

    const partial = c.createOscillator();
    partial.type = "sine";
    partial.frequency.setValueAtTime(freq * 2, at);

    const env = c.createGain();
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(0.09, at + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, at + 0.9);

    const partialEnv = c.createGain();
    partialEnv.gain.setValueAtTime(0, at);
    partialEnv.gain.linearRampToValueAtTime(0.018, at + 0.01);
    partialEnv.gain.exponentialRampToValueAtTime(0.0001, at + 0.4);

    osc.connect(env).connect(master);
    partial.connect(partialEnv).connect(master);
    osc.start(at);
    partial.start(at);
    osc.stop(at + 1);
    partial.stop(at + 0.5);
  });
}

export function setHoverEnabled(enabled: boolean): void {
  hoverEnabled = enabled;
}

export function readStoredPreference(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "on";
  } catch {
    return false;
  }
}

export function writeStoredPreference(enabled: boolean): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    // Storage unavailable (private mode) — preference just won't persist.
  }
}
