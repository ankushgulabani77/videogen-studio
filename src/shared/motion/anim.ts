/**
 * Shared Motion Engine & Easing System (Cinetic Standard)
 * Adapted from Leonxlnx/cinetic for Dreams Untold Remotion Documentaries.
 * 
 * Provides:
 * - Named cubic-bezier curves (arrivals decay, exits accelerate)
 * - Critically damped & true impact spring presets
 * - Log-space zoom/scale interpolation (lmix)
 * - Mathematical impulse hit envelopes (hitPulse)
 * - Chromium vertical whole-pixel arrival snapping (arrive, arriveK)
 * - Deterministic seeded pseudo-randomness (rand)
 */
import { Easing, interpolate, spring, SpringConfig } from 'remotion';

export type Ease = (t: number) => number;

/**
 * True exponential ease-out, normalised to land exactly on 1: progress 1 - e^(-k t).
 * Re-centres text smoothly without linear stepping.
 */
const expOut = (k: number): Ease => {
  const n = 1 - Math.exp(-k);
  return (t) => (t <= 0 ? 0 : t >= 1 ? 1 : (1 - Math.exp(-k * t)) / n);
};

/** Easing tokens, named for how they feel. Entrances decay, exits accelerate; only the camera eases both ways. */
export const E = {
  out: Easing.bezier(0.16, 1, 0.3, 1), // expo-out: arrivals and reveals (never for fade-outs)
  outSoft: Easing.bezier(0.22, 1, 0.36, 1), // quint-out: gentle settles (Dave2D / Bloomberg default)
  in: Easing.bezier(0.7, 0, 0.84, 0), // expo-in: implosions and hard snaps out
  exit: Easing.bezier(0.55, 0.055, 0.675, 0.19), // cubic-in: exits into a cut, speed growing over the last 10-24 f
  inOut: Easing.bezier(0.87, 0, 0.13, 1), // expo-in-out: whips and lockup slides
  smooth: Easing.bezier(0.65, 0, 0.35, 1), // cubic-in-out: drifts and 10-14 f fades
  ui: Easing.bezier(0.4, 0, 0.2, 1), // small UI state changes
  cam: Easing.bezier(0.48, 0.1, 0, 0.9), // camera: slow start, peak at ~27%, long settle
  glide: Easing.bezier(0.47, 0.2, 0.15, 1), // 150-350 px HUD slide-ins with soft landing
  rest: Easing.bezier(0.45, 0, 0.1, 1), // zero-slope start, ends at rest: chains after another move
  contact: Easing.bezier(0.55, 0, 0.9, 0.55), // accelerates INTO an impact (ends with velocity)
  whip: Easing.bezier(0.6, 0, 0.15, 1), // feature-to-feature whips
  dolly: Easing.bezier(0.35, 0, 0.65, 1), // slow push through a hold
  type: Easing.bezier(0.5, 1, 0.89, 1), // quad-out: eased typewriter
  expo: expOut(6), // exponential glide of held text
  linear: (t: number) => t, // drift only
};

/**
 * Spring presets. Default to critical damping (damping >= 2*sqrt(stiffness*mass));
 * Overshoot is for impacts only.
 * NEVER put an overshooting spring on type: type eases in, or rides SPR.calm.
 */
export const SPR = {
  snap: { damping: 18, stiffness: 260, mass: 0.7 }, // locks into place, small overshoot
  pop: { damping: 11, stiffness: 180, mass: 0.6 }, // 14% overshoot: a true landing only (<= 2 per film)
  soft: { damping: 26, stiffness: 120, mass: 1 }, // weighty, no overshoot
  heavy: { damping: 30, stiffness: 90, mass: 1.4 }, // big objects
  firm: { damping: 24, stiffness: 140, mass: 1 }, // UI arrivals, no overshoot
  micro: { damping: 30, stiffness: 500, mass: 0.6 }, // chips, badges, small snaps
  land: { damping: 14.5, stiffness: 200, mass: 1 }, // ~15% overshoot: a true landing only
  word: { damping: 20, stiffness: 170, mass: 0.9 }, // words sliding in to lock
  detent: { damping: 24, stiffness: 380, mass: 0.6 }, // a reel or picker clicking home
  calm: { damping: 16, stiffness: 64, mass: 1 }, // critically damped, 97% settle, NO overshoot: the only spring for type
} satisfies Record<string, Partial<SpringConfig>>;

export type Spr = Partial<SpringConfig>;

/** Clamped tween between two frames. interpolate() extends past its range by default; this never does. */
export const tw = (
  frame: number,
  from: number,
  to: number,
  a: number,
  b: number,
  ease: Ease = E.out
) =>
  interpolate(frame, [from, to], [a, b], {
    easing: ease,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

/**
 * 0..1 progress between two frames. It is 0 ON `from`, so a change meant to show on a hit frame
 * starts at `cue - 1`.
 */
export const prog = (frame: number, from: number, to: number, ease: Ease = E.out) =>
  tw(frame, from, to, 0, 1, ease);

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Log-space mix for scale and zoom: equal ratios per frame, so a zoom never seems to artificially accelerate. */
export const lmix = (a: number, b: number, t: number) =>
  Math.exp(mix(Math.log(Math.max(1e-6, a)), Math.log(Math.max(1e-6, b)), t));

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

/** Spring helper starting at `start` frames. */
export const spr = (frame: number, start: number, fps = 30, cfg: Spr = SPR.snap) =>
  spring({ frame: frame - start, fps, config: cfg });

/**
 * Attack-decay envelope for every punch, HUD tick, and gauge spike, `t` frames after its cue:
 * rises over `attack` frames, then decays with time constant `tau`.
 * No velocity step at either end, unlike a half-sine on a hard window.
 */
export const hitPulse = (t: number, attack = 2, tau = 5, fps = 30) => {
  const u = (t * 60) / fps;
  return u <= 0 || u > attack + 6 * tau
    ? 0
    : u < attack
    ? Math.sin((u / attack) * (Math.PI / 2))
    : Math.exp(-(u - attack) / tau);
};

/**
 * Blur for an entrance at eased progress p (0..1), `px` at p = 0.
 * Gone by 60% of the move, while element is still travelling fast. Text lands sharp.
 */
export const blurIn = (p: number, px: number) => px * clamp(1 - p / 0.6);

/** Blur for an exit at eased progress q: only starts once element is already moving (q > 0.3). */
export const blurOut = (q: number, px: number) => px * clamp((q - 0.3) / 0.7);

/**
 * Vertical text moves: Chromium's headless shell snaps a text layer's vertical position to whole
 * pixels, so the slow tail of an ease-out renders as 1px stair-step ticks with holds between them.
 * `arrive` rescales eased progress so the move ends at `k` of its curve while it still travels ~0.5-1 px/f,
 * and then stops cleanly; `depart` does the same for the slow start of an exit.
 */
export const arrive = (p: number, k = 0.94) => clamp(p / k);
export const depart = (q: number, k = 0.06) => clamp((q - k) / (1 - k));

/**
 * The `k` for arrive() on a vertical move of `px` over `dur` frames on `ease`:
 * ensures the move stops from ~1 px/f at any travel and fps.
 */
export const arriveK = (px: number, dur: number, ease: Ease = E.out) => {
  const n = Math.max(1, Math.round(dur));
  for (let i = 1; i <= n; i++) {
    if (Math.abs(px) * (ease(i / n) - ease((i - 1) / n)) < 1) {
      return clamp(ease((i - 1) / n), 0.5, 1);
    }
  }
  return 1;
};

/** Contact squash for a landing, `t` frames after contact. Anchor it at the contact edge. */
export const squash = (t: number, fps = 30) => {
  const k = hitPulse(t, 1, 4, fps);
  return { along: 1 - 0.1 * k, across: 1 + 0.08 * k };
};

/** Deterministic pseudo-random in [0,1) from a seed (Math.random is banned in renders). */
export const rand = (seed: number | string) => {
  const s = String(seed);
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  h ^= h >>> 16;
  h = Math.imul(h, 2246822507);
  h ^= h >>> 13;
  h = Math.imul(h, 3266489909);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
};

/** Whole frame for discrete state (counters, carets, labels). */
export const fd = Math.round;

/** Stagger helper for groups of items. */
export const stagger = (i: number, n: number, span: number, ease: Ease = E.linear) =>
  n > 1 ? span * ease(clamp(i / (n - 1))) : 0;
