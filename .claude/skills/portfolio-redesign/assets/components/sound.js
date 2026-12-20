// Tiny UI sound engine: procedural Web Audio synth (0 KB of assets),
// optional file overrides, mute persisted in localStorage, React hook.
import { useEffect, useState, useCallback } from "react";

const KEY = "sound:enabled";
const MASTER = 0.4;
let ctx = null;
let master = null;
let enabled = true;
const files = {}; // name -> { url, volume, buffer }
const lastPlayed = {};
const listeners = new Set();

function defaultEnabled() {
  if (typeof window === "undefined") return false;
  const stored = localStorage.getItem(KEY);
  if (stored !== null) return stored === "1";
  const touch = window.matchMedia("(hover: none)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return !touch && !reduced;
}

function ensureCtx() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = MASTER;
  master.connect(ctx.destination);
  // decode any registered files now that we have a context
  Object.keys(files).forEach(loadFile);
  return ctx;
}

async function loadFile(name) {
  const f = files[name];
  if (!f || f.buffer || !ctx) return;
  try {
    const res = await fetch(f.url);
    f.buffer = await ctx.decodeAudioData(await res.arrayBuffer());
  } catch {
    /* fall back to synth */
  }
}

export function initSound() {
  if (typeof window === "undefined") return;
  enabled = defaultEnabled();
  const unlock = () => {
    const c = ensureCtx();
    if (c && c.state === "suspended") c.resume();
    window.removeEventListener("pointerdown", unlock);
    window.removeEventListener("keydown", unlock);
  };
  window.addEventListener("pointerdown", unlock);
  window.addEventListener("keydown", unlock);
}

export function registerSoundFile(name, url, volume = 0.5) {
  files[name] = { url, volume, buffer: null };
  if (ctx) loadFile(name);
}

export function isSoundEnabled() {
  return enabled;
}
export function setSoundEnabled(v) {
  enabled = v;
  localStorage.setItem(KEY, v ? "1" : "0");
  listeners.forEach((fn) => fn(v));
}
export function subscribeSound(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

// ---------- synth primitives ----------
function tone({ freq = 440, to, type = "sine", dur = 0.06, vol = 0.5, delay = 0 }) {
  const t = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(master);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

function noise({ dur = 0.03, vol = 0.4, filter = 3000, q = 1, type = "bandpass", sweepTo }) {
  const t = ctx.currentTime;
  const len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const bq = ctx.createBiquadFilter();
  bq.type = type;
  bq.frequency.setValueAtTime(filter, t);
  if (sweepTo) bq.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
  bq.Q.value = q;
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(bq).connect(g).connect(master);
  src.start(t);
}

const SYNTH = {
  click: () => { noise({ dur: 0.025, vol: 0.6, filter: 2400, q: 2 }); tone({ freq: 1800, to: 900, type: "triangle", dur: 0.03, vol: 0.15 }); },
  tick: () => noise({ dur: 0.012, vol: 0.25, filter: 5000, q: 4 }),
  toggle: (o = {}) => {
    const up = o.on !== false;
    tone({ freq: up ? 520 : 780, type: "sine", dur: 0.07, vol: 0.35 });
    tone({ freq: up ? 780 : 520, type: "sine", dur: 0.09, vol: 0.35, delay: 0.06 });
  },
  whoosh: () => noise({ dur: 0.28, vol: 0.18, filter: 400, sweepTo: 3500, q: 0.8 }),
  pop: () => tone({ freq: 700, to: 250, type: "sine", dur: 0.09, vol: 0.35 }),
  success: () => { tone({ freq: 660, dur: 0.08, vol: 0.3 }); tone({ freq: 990, dur: 0.14, vol: 0.3, delay: 0.08 }); },
  error: () => tone({ freq: 140, type: "square", dur: 0.16, vol: 0.12 }),
};

export function playSound(name, opts = {}) {
  if (!enabled || typeof window === "undefined") return;
  const c = ensureCtx();
  if (!c || c.state !== "running") return;
  const now = performance.now();
  if (now - (lastPlayed[name] || 0) < (opts.throttle ?? 40)) return;
  lastPlayed[name] = now;

  const f = files[name];
  if (f?.buffer) {
    const src = ctx.createBufferSource();
    src.buffer = f.buffer;
    const g = ctx.createGain();
    g.gain.value = (opts.volume ?? f.volume) / MASTER;
    if (opts.rate) src.playbackRate.value = opts.rate;
    src.connect(g).connect(master);
    src.start();
    return;
  }
  SYNTH[name]?.(opts);
}

export function useSound() {
  const [on, setOn] = useState(() => (typeof window === "undefined" ? false : enabled));
  useEffect(() => {
    setOn(enabled);
    return subscribeSound(setOn);
  }, []);
  const toggle = useCallback(() => {
    const next = !enabled;
    setSoundEnabled(next);
    if (next) playSound("toggle", { on: true });
  }, []);
  return { enabled: on, toggle, play: playSound };
}
