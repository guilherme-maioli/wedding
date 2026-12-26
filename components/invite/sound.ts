// Paper and wax sounds for the envelope, synthesised with Web Audio (no audio
// files). Each sound is filtered noise shaped by "crinkle": short random spikes
// over a quiet bed, which is how paper friction sounds up close.

const KEY = "invite-sound";
let ctx: AudioContext | null = null;

export function soundEnabled() {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

export function setSoundEnabled(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {}
}

/** Must first be called from a tap or click, so the browser lets audio start. */
function audio(): AudioContext | null {
  if (typeof window === "undefined" || !soundEnabled()) return null;
  if (!ctx) {
    const C = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!C) return null;
    ctx = new C();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

/**
 * Paper noise: a softened (pinkish) bed that breathes slowly, plus crackles of
 * random size and length, some bright and some dull, as real fibres give way.
 */
function crinkle(c: AudioContext, dur: number, density: number, bed: number, ms = 6, punch = 0) {
  const sr = c.sampleRate;
  const n = Math.ceil(sr * dur);
  const buf = c.createBuffer(1, n, sr);
  const d = buf.getChannelData(0);
  const p = density / sr;
  let env = punch, decay = Math.exp(-1 / ((ms / 1000) * sr));
  let lp = 0, bright = 0.6, hp = 0; // per-crackle tone: 1 = crisp, 0 = muffled
  let wob = 1, wobTo = 1, wobLeft = 0;
  for (let i = 0; i < n; i++) {
    if (Math.random() < p) {
      env = Math.max(env, 0.15 + Math.random() ** 2 * 0.85);
      decay = Math.exp(-1 / (((ms * (0.4 + Math.random() * 1.6)) / 1000) * sr));
      bright = 0.25 + Math.random() * 0.7;
    }
    env *= decay;
    if (--wobLeft <= 0) {
      wobTo = 0.55 + Math.random() * 0.9;
      wobLeft = sr * (0.03 + Math.random() * 0.07);
    }
    wob += (wobTo - wob) * 0.0015;
    const w = Math.random() * 2 - 1;
    lp += (w - lp) * 0.18; // the bed: soft, no hiss
    hp += (w - hp) * bright; // crackle: tone set per crackle
    d[i] = lp * bed * 1.8 * wob + hp * env;
  }
  // Fade the ends so no buffer starts or stops with a click.
  const f = Math.min(n >> 2, Math.ceil(sr * 0.004));
  for (let i = 0; i < f; i++) {
    d[i] *= i / f;
    d[n - 1 - i] *= i / f;
  }
  return buf;
}

type Shape = { type: BiquadFilterType; freq: number; to?: number; q?: number };

/** Plays a buffer through a filter; gain glides smoothly through [time, level] points from `at`. */
function layer(c: AudioContext, buf: AudioBuffer, at: number, shape: Shape, points: [number, number][], out: AudioNode) {
  const src = c.createBufferSource();
  src.buffer = buf;
  src.playbackRate.value = 0.94 + Math.random() * 0.12; // never quite the same twice
  const f = c.createBiquadFilter();
  f.type = shape.type;
  f.Q.value = shape.q ?? 0.5;
  f.frequency.setValueAtTime(shape.freq, at);
  if (shape.to) f.frequency.exponentialRampToValueAtTime(shape.to, at + buf.duration);
  const g = c.createGain();
  g.gain.setValueAtTime(0, at);
  let prev = 0;
  for (const [t, v] of points) {
    // Ease towards each level instead of straight lines.
    g.gain.setTargetAtTime(v, at + prev, Math.max(0.004, (t - prev) / 3));
    prev = t;
  }
  src.connect(f).connect(g).connect(out);
  src.start(at);
  src.stop(at + buf.duration + 0.05);
}

/** A soft, dull knock made of muffled noise (no tone, so it reads as paper, not a drum). */
function tap(c: AudioContext, at: number, level: number, out: AudioNode, freq = 450) {
  layer(c, crinkle(c, 0.09, 0, 0.6, 6, 0.6), at, { type: "lowpass", freq, q: 0.4 }, [[0.006, level], [0.09, 0]], out);
}

function master(c: AudioContext, level = 0.5) {
  const g = c.createGain();
  g.gain.value = level;
  // Warm the top end: real paper heard in a room has little above 5 kHz.
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 5200;
  lp.Q.value = 0.3;
  // A gentle compressor keeps the snap of the seal from jumping out.
  const comp = c.createDynamicsCompressor();
  comp.threshold.value = -24;
  comp.ratio.value = 3;
  comp.attack.value = 0.003;
  comp.release.value = 0.2;
  g.connect(lp).connect(comp).connect(c.destination);
  return g;
}

/** Timed to the opening in invite.css: seal, flap, inner flap, card out, card settles. */
export function playOpening() {
  const c = audio();
  if (!c) return;
  const out = master(c);
  const t0 = c.currentTime + 0.05;

  // 0.05s the wax seal gives: a small dull snap and a couple of tiny after-cracks.
  layer(c, crinkle(c, 0.1, 90, 0.05, 3, 0.8), t0, { type: "bandpass", freq: 1700, q: 0.6 }, [[0.003, 0.35], [0.1, 0]], out);
  layer(c, crinkle(c, 0.04, 0, 0, 2, 0.7), t0 + 0.03, { type: "bandpass", freq: 2400, q: 0.6 }, [[0.002, 0.12], [0.04, 0]], out);
  tap(c, t0, 0.25, out, 380);

  // 0.1s the flap lifts away: a light rustle.
  layer(c, crinkle(c, 0.45, 55, 0.1), t0 + 0.09, { type: "bandpass", freq: 1300, to: 2300, q: 0.5 }, [[0.08, 0.18], [0.28, 0.12], [0.45, 0]], out);

  // 0.44s the lined inner flap swings up: mostly air.
  layer(c, crinkle(c, 0.6, 14, 0.25), t0 + 0.42, { type: "lowpass", freq: 1100, to: 500, q: 0.4 }, [[0.15, 0.1], [0.6, 0]], out);

  // 0.9s the card slides out: a long, soft paper-on-paper sweep.
  layer(c, crinkle(c, 1.4, 30, 0.28, 7), t0 + 0.88, { type: "bandpass", freq: 1500, to: 2100, q: 0.45 }, [[0.4, 0.13], [0.95, 0.09], [1.4, 0]], out);
  layer(c, crinkle(c, 1.2, 6, 0.3), t0 + 0.95, { type: "lowpass", freq: 600, q: 0.4 }, [[0.45, 0.08], [1.2, 0]], out);

  // 2.5s the card comes to rest over the envelope.
  tap(c, t0 + 2.5, 0.12, out);
}

/** The gatefold doors swing open (GateReveal: 1s delay, 1.7s long). */
export function playGate() {
  const c = audio();
  if (!c) return;
  const out = master(c, 0.45);
  const t0 = c.currentTime + 0.95;
  layer(c, crinkle(c, 0.3, 45, 0.08), t0, { type: "bandpass", freq: 1600, q: 0.5 }, [[0.05, 0.12], [0.3, 0]], out);
  layer(c, crinkle(c, 1.6, 10, 0.28), t0 + 0.05, { type: "lowpass", freq: 1200, to: 450, q: 0.4 }, [[0.45, 0.11], [1.6, 0]], out);
}
