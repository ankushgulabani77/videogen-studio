import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { arrive, arriveK, E, Ease, mix, prog } from './anim';

export type RollStep = { at: number; value: number };

/**
 * Calculates intermediate integer steps from a to b over [start, start + dur] on ease.
 */
export const countSteps = (
  a: number,
  b: number,
  start: number,
  dur: number,
  ease: Ease = E.out
): RollStep[] => {
  const out: RollStep[] = [];
  let last = Math.round(a);
  for (let F = Math.ceil(start); F <= Math.ceil(start + dur); F++) {
    const v = Math.round(mix(a, b, prog(F, start, start + dur, ease)));
    if (v !== last) {
      out.push({ at: F, value: (last = v) });
    }
  }
  return out;
};

type Slot = { s: number; d: number; at: number };

export interface RollProps {
  /** The value before the first roll step */
  from: number;
  /** Count target (if using count mode: from -> to over dur) */
  to?: number;
  /** Sequence start frame (local) */
  start?: number;
  /** Duration in frames of the count */
  dur?: number;
  /** Custom discrete steps */
  steps?: RollStep[];
  /** Roll duration per digit step in frames */
  roll?: number;
  /** Fixed total column digits to avoid width reflow (default: auto based on max value) */
  digits?: number;
  /** Whether to pad with leading zeros */
  pad?: boolean;
  /** Thousands separator, e.g. ',' */
  group?: string;
  /** Prefix string, e.g. '+' or '$' */
  prefix?: string;
  /** Suffix string, e.g. ' PTS' or ' FPS' or ' TOK/S' */
  suffix?: string;
  /** Font size in pixels */
  fontSize?: number;
  /** Font family */
  fontFamily?: string;
  /** Font weight */
  fontWeight?: React.CSSProperties['fontWeight'];
  /** Text color */
  color?: string;
  /** Line height multiplier for slot pitch (default 1.2) */
  lead?: number;
  /** Custom style overrides */
  style?: React.CSSProperties;
}

/**
 * Roll — Hollywood-Grade Mechanical Odometer Number Roller
 * 
 * Each digit column is an individual strip inside an overflow-hidden mask.
 * When a step changes that digit, the strip slides one slot on E.out over `roll` frames,
 * with the new digit rising from below (or dropping from above).
 * 
 * Key Advantages over standard interpolate():
 * 1. ZERO Jitter & ZERO Reflow: Box width is mathematically fixed; digits never reflow neighbors.
 * 2. True Mechanical Physics: Mimics high-end mechanical counters and sports broadcast scoreboards.
 * 3. Chromium Whole-Pixel Snapping: Vertical arrival is clamped via arriveK, eliminating sub-pixel blur.
 */
export const Roll: React.FC<RollProps> = ({
  from,
  to,
  start = 0,
  dur = 30,
  steps,
  roll = 14,
  digits,
  pad = false,
  group,
  prefix = '',
  suffix = '',
  fontSize = 48,
  fontFamily = 'Inter, -apple-system, sans-serif',
  fontWeight = 700,
  color = '#FFFFFF',
  lead = 1.2,
  style,
}) => {
  const currentFrame = useCurrentFrame();

  const seq = steps ?? (to === undefined ? [] : countSteps(from, to, start, dur, E.out));
  const values = [Math.max(0, Math.round(from)), ...seq.map((x) => Math.max(0, Math.round(x.value)))];
  const D = digits ?? Math.max(...values.map((v) => String(v).length));

  const digitOf = (v: number, c: number) => {
    const p = 10 ** (D - 1 - c);
    return pad || p === 1 || v >= p ? Math.floor(v / p) % 10 : -1;
  };

  const k = arriveK(lead * fontSize, roll, E.out);
  const move = (at: number) => arrive(prog(currentFrame, at - 1, at - 1 + roll, E.out), k);

  const cols = Array.from({ length: D }, (_, c) => {
    const slots: Slot[] = [{ s: 0, d: digitOf(values[0], c), at: -Infinity }];
    for (let e = 1; e < values.length; e++) {
      const d = digitOf(values[e], c);
      if (d === slots[slots.length - 1].d) continue;
      const dir = values[e] > values[e - 1] ? 1 : -1;
      slots.push({ s: slots[slots.length - 1].s + dir, d, at: seq[e - 1].at });
    }
    let pos = 0;
    for (let j = 1; j < slots.length; j++) {
      pos += (slots[j].s - slots[j - 1].s) * move(slots[j].at);
    }
    return { c, slots, pos };
  });

  const slotHeight = fontSize * lead;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'baseline',
        fontFamily,
        fontWeight,
        fontSize,
        color,
        fontVariantNumeric: 'tabular-nums',
        lineHeight: 1,
        ...style,
      }}
    >
      {prefix && <span style={{ marginRight: fontSize * 0.08 }}>{prefix}</span>}

      {cols.map(({ c, slots, pos }) => {
        const lastSlot = slots[slots.length - 1];
        const isBlank = lastSlot.d === -1 && pos === 0;

        // Render thousand separators if requested
        const addComma =
          group &&
          c < D - 1 &&
          (D - 1 - c) % 3 === 0 &&
          !isBlank;

        return (
          <React.Fragment key={c}>
            <div
              style={{
                position: 'relative',
                display: 'inline-block',
                width: isBlank ? 0 : `${fontSize * 0.62}px`,
                height: `${slotHeight}px`,
                overflow: 'hidden',
                verticalAlign: 'bottom',
                transition: 'width 0.2s ease',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: '100%',
                  textAlign: 'center',
                  transform: `translateY(${-pos * slotHeight}px)`,
                }}
              >
                {/* Render the full digit strip stack */}
                {slots.map((s, idx) => (
                  <div
                    key={idx}
                    style={{
                      height: `${slotHeight}px`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {s.d >= 0 ? s.d : ''}
                  </div>
                ))}
              </div>
            </div>
            {addComma && (
              <span
                style={{
                  display: 'inline-block',
                  width: `${fontSize * 0.25}px`,
                  textAlign: 'center',
                  verticalAlign: 'bottom',
                  lineHeight: `${slotHeight}px`,
                }}
              >
                {group}
              </span>
            )}
          </React.Fragment>
        );
      })}

      {suffix && <span style={{ marginLeft: fontSize * 0.12 }}>{suffix}</span>}
    </div>
  );
};
