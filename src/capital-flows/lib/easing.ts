// ─── Easing & Animation Utilities ────────────────────────────────────────────
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export function useStaggeredSpring(index: number, baseDelay = 4) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - index * baseDelay, fps, config: { damping: 18, stiffness: 100 } });
}

export function useEntranceSpring(delay = 0) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping: 22, stiffness: 90 } });
}

export function useFadeIn(delay = 0, duration = 15) {
  const frame = useCurrentFrame();
  return interpolate(frame, [delay, delay + duration], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
}

export function useFadeOut(startAt: number, duration = 10) {
  const frame = useCurrentFrame();
  return interpolate(frame, [startAt, startAt + duration], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
}

export function useSlideUp(delay = 0, distance = 40) {
  const spring_ = useEntranceSpring(delay);
  return interpolate(spring_, [0, 1], [distance, 0]);
}

export function useScaleIn(delay = 0) {
  const spring_ = useEntranceSpring(delay);
  return interpolate(spring_, [0, 1], [0.8, 1]);
}

export function formatUSD(value: number, compact = true): string {
  if (compact) {
    if (Math.abs(value) >= 1e9) return `$${(value / 1e9).toFixed(1)}B`;
    if (Math.abs(value) >= 1e6) return `$${(value / 1e6).toFixed(1)}M`;
    if (Math.abs(value) >= 1e3) return `$${(value / 1e3).toFixed(1)}K`;
    return `$${value.toFixed(0)}`;
  }
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

export function formatPct(value: number): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}

export function clamp(val: number, min: number, max: number) {
  return Math.min(max, Math.max(min, val));
}
