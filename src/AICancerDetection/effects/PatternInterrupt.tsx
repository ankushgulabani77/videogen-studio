// effects/PatternInterrupt.tsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SECTION 6 — Pattern Interrupt System
// Insert one every 15–20 seconds. Five types available.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { GDS } from '../GlobalDesignSystem';
import { CameraShake } from './CameraShake';
import { NumberCounter } from './NumberCounter';

type InterruptType = 'A' | 'B' | 'C' | 'D_green' | 'D_red' | 'E';

interface PatternInterruptProps {
  type: InterruptType;
  /** For type B: the rhetorical question */
  question?: string;
  /** For type C: stat values */
  statStart?: number;
  statEnd?: number;
  statPrefix?: string;
  statSuffix?: string;
  statLabel?: string;
  /** For type D: tint color */
  tintColor?: string;
  /** Duration this interrupt is visible (frames) */
  durationFrames?: number;
}

export const PatternInterrupt: React.FC<PatternInterruptProps> = ({
  type,
  question = 'WHAT WOULD YOU DO?',
  statStart = 0,
  statEnd = 412,
  statPrefix = '',
  statSuffix = '+',
  statLabel = 'Hospitals Using AI Right Now',
  tintColor = GDS.colors.red,
  durationFrames = 45,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appear = spring({ frame, fps, config: GDS.easing.punchIn });
  const localT = frame / fps;

  // ── TYPE A — Direct Address Punch-In ─────────
  if (type === 'A') {
    return (
      <AbsoluteFill style={{
        background: 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 200,
      }}>
        {/* Vignette pulse */}
        <div style={{
          position: 'absolute', inset: 0,
          boxShadow: `inset 0 0 ${80 + Math.sin(localT * 2) * 20}px rgba(0,245,255,0.18)`,
          pointerEvents: 'none',
        }} />
      </AbsoluteFill>
    );
  }

  // ── TYPE B — Rhetorical Question ─────────────
  if (type === 'B') {
    return (
      <CameraShake intensity={8} decaySeconds={0.5}>
        <AbsoluteFill style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 200, pointerEvents: 'none',
        }}>
          <div style={{
            background: 'rgba(0,0,0,0.85)',
            backdropFilter: 'blur(20px)',
            border: `2px solid ${GDS.colors.cyan}`,
            padding: '28px 56px',
            borderRadius: 12,
            transform: `scale(${appear})`,
            opacity: appear,
            boxShadow: GDS.glow.cyan,
          }}>
            <div style={{
              fontFamily: GDS.fonts.headline,
              fontSize: 56,
              fontWeight: 900,
              color: GDS.colors.white,
              letterSpacing: GDS.letterSpacing.broadcast,
              textTransform: 'uppercase',
              textAlign: 'center',
              textShadow: GDS.glow.cyan,
            }}>
              {question}
            </div>
          </div>
          <div data-sfx={GDS.audio.patternInterrupt} style={{ display: 'none' }} />
        </AbsoluteFill>
      </CameraShake>
    );
  }

  // ── TYPE C — Statistic Bomb ──────────────────
  if (type === 'C') {
    return (
      <AbsoluteFill style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 200, pointerEvents: 'none',
        background: 'rgba(0,0,0,0.92)',
        opacity: appear,
      }}>
        <div style={{ transform: `scale(${appear})`, textAlign: 'center' }}>
          <NumberCounter
            startValue={statStart}
            endValue={statEnd}
            durationFrames={durationFrames - 10}
            prefix={statPrefix}
            suffix={statSuffix}
            fontSize={140}
            color={GDS.colors.cyan}
            glowColor={GDS.colors.cyan}
            label={statLabel}
            easing="easeOut_extreme"
          />
        </div>
      </AbsoluteFill>
    );
  }

  // ── TYPE D — Color Palette Flip ───────────────
  if (type === 'D_green' || type === 'D_red') {
    const color = type === 'D_green' ? GDS.colors.green : GDS.colors.red;
    // Hard flash — no fade
    const flashOpacity = frame <= 3 ? 0.4 : 0;
    return (
      <AbsoluteFill style={{ background: color, opacity: flashOpacity, zIndex: 500, pointerEvents: 'none' }}>
        <div data-sfx={GDS.audio.colorFlipToRed} style={{ display: 'none' }} />
      </AbsoluteFill>
    );
  }

  // ── TYPE E — Silence Drop ─────────────────────
  if (type === 'E') {
    return (
      <AbsoluteFill style={{ zIndex: 200, pointerEvents: 'none' }}>
        {/* Audio marker only — no visual element */}
        <div data-sfx={GDS.audio.silenceDrop} data-duck-volume="-40dB" data-duck-duration="1.8s" style={{ display: 'none' }} />
        {/* Subtle focus vignette during silence */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.5) 100%)',
          opacity: interpolate(frame, [0, 6, durationFrames - 6, durationFrames], [0, 0.8, 0.8, 0], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          }),
        }} />
      </AbsoluteFill>
    );
  }

  return null;
};
