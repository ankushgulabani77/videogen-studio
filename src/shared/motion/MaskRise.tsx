import React from 'react';
import { useCurrentFrame } from 'remotion';
import { arrive, arriveK, blurIn, depart, E, Ease, prog } from './anim';

export interface MaskRiseProps {
  /** The text string to reveal (use \n for line breaks) */
  text: string;
  /** Sequence start frame (local) */
  start?: number;
  /** Reveal granularity: 'line' for entire phrase, 'word' for staggered words */
  by?: 'word' | 'line';
  /** Stagger frames between words/lines (default 6 frames @ 30fps) */
  stagger?: number;
  /** Duration in frames of each unit's rise (default 18 frames @ 30fps) */
  dur?: number;
  /** Easing curve for arrival (default E.out) */
  ease?: Ease;
  /** Exit frame (optional) */
  exitFrame?: number;
  /** Duration of exit transition (default 14 frames @ 30fps) */
  exitDur?: number;
  /** Initial blur in px at start of rise (0 = off, recommended <= 4px) */
  blur?: number;
  /** Font size in px */
  fontSize?: number;
  /** Font family */
  fontFamily?: string;
  /** Font weight */
  fontWeight?: React.CSSProperties['fontWeight'];
  /** Text color */
  color?: string;
  /** Text alignment */
  align?: 'left' | 'center' | 'right';
  /** Custom container styles */
  style?: React.CSSProperties;
}

/**
 * MaskRise — Professional Baseline-Masked Kinetic Typography
 * 
 * Each line or word sits inside its own overflow-hidden mask.
 * Words rise from behind their baseline, stopping at whole-pixel precision via `arriveK`.
 * 
 * Rules Enforced:
 * - ZERO Per-Letter Bounce: Words arrive as coherent units, preventing cheap "AI template" bounce.
 * - ZERO Glyph Shaving: Mask padding (pad.t, pad.b) preserves ascenders and descenders.
 * - Motion Decay: Entrances decelerate naturally on E.out; exits accelerate out on E.in.
 */
export const MaskRise: React.FC<MaskRiseProps> = ({
  text,
  start = 0,
  by,
  stagger = 6,
  dur = 18,
  ease = E.out,
  exitFrame,
  exitDur = 14,
  blur = 0,
  fontSize = 48,
  fontFamily = 'Inter, -apple-system, sans-serif',
  fontWeight = 700,
  color = '#FFFFFF',
  align = 'left',
  style,
}) => {
  const currentFrame = useCurrentFrame();

  const wordsTotal = text.split(/\s+/).filter(Boolean).length;
  const unit = by ?? (wordsTotal <= 3 ? 'line' : 'word');

  const pad = { t: 0.15, b: 0.25, x: 0.08 };
  const travel = 1.0 + pad.t + pad.b;
  const ka = arriveK(travel * fontSize, dur, ease);

  const lines = text.split('\n').map((l) => l.split(' '));
  let unitIndex = -1;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        textAlign: align,
        fontFamily,
        fontSize,
        fontWeight,
        color,
        lineHeight: 1.15,
        ...style,
      }}
    >
      {lines.map((words, li) => {
        const units =
          unit === 'word'
            ? words.map((w, wi) => (wi < words.length - 1 ? w + ' ' : w))
            : [words.join(' ')];

        const unitStates = units.map(() => {
          unitIndex++;
          const s = start + unitIndex * stagger;
          const o = exitFrame === undefined ? Infinity : exitFrame + unitIndex * (stagger / 2);
          return {
            p: prog(currentFrame, s, s + dur, ease),
            q: exitFrame === undefined ? 0 : prog(currentFrame, o, o + exitDur, E.in),
          };
        });

        return (
          <div
            key={li}
            style={{
              overflow: 'hidden',
              padding: `${pad.t}em ${pad.x}em ${pad.b}em`,
              margin: `-${pad.t}em -${pad.x}em -${pad.b}em`,
            }}
          >
            <span style={{ display: 'inline-block', whiteSpace: 'pre' }}>
              {units.map((u, ui) => {
                const { p, q } = unitStates[ui];
                const y = (1 - arrive(p, ka)) * travel - depart(q) * travel;
                const b = blur > 0 ? blurIn(p, blur) : 0;

                return (
                  <span
                    key={ui}
                    style={{
                      display: 'inline-block',
                      whiteSpace: 'pre',
                      transform: `translateY(${y.toFixed(4)}em)`,
                      filter: b > 0.05 ? `blur(${b.toFixed(2)}px)` : undefined,
                      visibility: p <= 0 || q >= 1 ? 'hidden' : undefined,
                    }}
                  >
                    {u}
                  </span>
                );
              })}
            </span>
          </div>
        );
      })}
    </div>
  );
};
