import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPR } from '../../shared/motion';
import {
  AudioWaveIcon,
  DeepMindLogo,
  GoogleGLogo,
  LatencyClockIcon,
  SynthIdShieldIcon,
} from './BrandLogos';

export interface WorldModelTelemetryHUDProps {
  startFrame?: number;
  durationInFrames?: number;
  fpsValue?: number;
  latencyMs?: number;
  statusText?: string;
  style?: React.CSSProperties;
}

/**
 * WorldModelTelemetryHUD
 * 
 * Lower-third production telemetry banner for Google DeepMind Genie 4:
 * "GENIE 4 · 24 FPS · 41.6ms LATENCY · JOINT AUDIO ACTIVE"
 * 
 * Rule Enforcement:
 * - Docked at bottom: 180px, strictly clearing the 160px YouTube Closed Caption zone.
 * - Screen occupancy < 15% (height 138px, width 1200px), leaving 85%+ of footage visible.
 * - Deep obsidian/slate backing: rgba(10, 15, 25, 0.85) with 1px border rgba(255, 255, 255, 0.12).
 * - High-contrast mobile typography: metrics 52px, punch headlines >= 32px.
 * - Zero neon glows, zero CSS blur, zero procedural lasers, zero emojis.
 */
export const WorldModelTelemetryHUD: React.FC<WorldModelTelemetryHUDProps> = ({
  startFrame = 0,
  durationInFrames = 150, // 5.0s @ 30fps
  fpsValue = 24.0,
  latencyMs = 41.6,
  statusText = 'JOINT AUDIO ACTIVE',
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // 1. Entrance Spring (Cinetic SPR.calm: crisp settle, no overshoot on type)
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: SPR.calm,
  });

  // 2. Exit slide & fade (final 16 frames)
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(localFrame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const opacity = enterSpring * (1 - exitProgress);
  const translateY =
    interpolate(enterSpring, [0, 1], [30, 0]) + interpolate(exitProgress, [0, 1], [0, 20]);

  // Animated subtle audio waveform bars
  const bar1Height = 8 + Math.abs(Math.sin(localFrame * 0.35)) * 14;
  const bar2Height = 10 + Math.abs(Math.sin(localFrame * 0.42 + 1.2)) * 18;
  const bar3Height = 12 + Math.abs(Math.sin(localFrame * 0.28 + 2.1)) * 22;
  const bar4Height = 9 + Math.abs(Math.sin(localFrame * 0.48 + 0.8)) * 16;
  const bar5Height = 7 + Math.abs(Math.sin(localFrame * 0.38 + 1.7)) * 12;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: 1200,
        height: 138,
        zIndex: 50,
        pointerEvents: 'none',
        opacity,
        background: 'rgba(10, 15, 25, 0.88)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: 20,
        padding: '16px 28px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.82), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        display: 'grid',
        gridTemplateColumns: '1.25fr 1fr 1fr 1.35fr',
        alignItems: 'center',
        gap: 20,
        fontFamily: 'Inter, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Zone 1: DeepMind Brand & Model Identifier */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          borderRight: '1px solid rgba(255, 255, 255, 0.12)',
          paddingRight: 20,
          height: '100%',
        }}
      >
        <DeepMindLogo size={46} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                fontSize: 32,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.02em',
                lineHeight: 1,
              }}
            >
              GENIE 4
            </span>
          </div>
          <span
            style={{
              fontSize: 12,
              fontFamily: 'ui-monospace, monospace',
              fontWeight: 700,
              color: '#8AB4F8',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            OMNI FLASH WORLD MODEL
          </span>
          <span
            style={{
              fontSize: 10,
              fontFamily: 'ui-monospace, monospace',
              color: 'rgba(255, 255, 255, 0.5)',
              letterSpacing: '0.04em',
            }}
          >
            GOOGLE DEEPMIND · OCT 2026
          </span>
        </div>
      </div>

      {/* Zone 2: Real-Time Frame Rate (FPS) */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          borderRight: '1px solid rgba(255, 255, 255, 0.12)',
          paddingRight: 16,
          height: '100%',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
          <span
            style={{
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              fontWeight: 700,
              color: 'rgba(255, 255, 255, 0.6)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            FRAME RATE
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
          <span
            style={{
              fontSize: 52,
              fontWeight: 900,
              fontFamily: 'ui-monospace, monospace',
              color: '#FFFFFF',
              lineHeight: 1,
              letterSpacing: '-0.02em',
            }}
          >
            {fpsValue.toFixed(1)}
          </span>
          <span
            style={{
              fontSize: 20,
              fontWeight: 800,
              fontFamily: 'ui-monospace, monospace',
              color: '#8AB4F8',
            }}
          >
            FPS
          </span>
        </div>
        <span
          style={{
            fontSize: 11,
            fontFamily: 'ui-monospace, monospace',
            color: '#34A853',
            fontWeight: 700,
            letterSpacing: '0.04em',
            marginTop: 2,
          }}
        >
          STABLE REAL-TIME
        </span>
      </div>

      {/* Zone 3: Input Latency Window */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          borderRight: '1px solid rgba(255, 255, 255, 0.12)',
          paddingRight: 16,
          height: '100%',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
          <LatencyClockIcon size={14} color="#8AB4F8" />
          <span
            style={{
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              fontWeight: 700,
              color: 'rgba(255, 255, 255, 0.6)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            INPUT LATENCY
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
          <span
            style={{
              fontSize: 52,
              fontWeight: 900,
              fontFamily: 'ui-monospace, monospace',
              color: '#FFFFFF',
              lineHeight: 1,
              letterSpacing: '-0.02em',
            }}
          >
            {latencyMs.toFixed(1)}
          </span>
          <span
            style={{
              fontSize: 20,
              fontWeight: 800,
              fontFamily: 'ui-monospace, monospace',
              color: '#8AB4F8',
            }}
          >
            MS
          </span>
        </div>
        <span
          style={{
            fontSize: 11,
            fontFamily: 'ui-monospace, monospace',
            color: 'rgba(255, 255, 255, 0.55)',
            fontWeight: 600,
            letterSpacing: '0.04em',
            marginTop: 2,
          }}
        >
          DISCRETE INTERRUPT LOOP
        </span>
      </div>

      {/* Zone 4: Joint Audio Active & SynthID Verification */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingLeft: 4,
          height: '100%',
        }}
      >
        {/* Status Line with Animated Waveform */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 24 }}>
            <div style={{ width: 3, height: bar1Height, backgroundColor: '#60A5FA', borderRadius: 1.5 }} />
            <div style={{ width: 3, height: bar2Height, backgroundColor: '#60A5FA', borderRadius: 1.5 }} />
            <div style={{ width: 3, height: bar3Height, backgroundColor: '#93C5FD', borderRadius: 1.5 }} />
            <div style={{ width: 3, height: bar4Height, backgroundColor: '#60A5FA', borderRadius: 1.5 }} />
            <div style={{ width: 3, height: bar5Height, backgroundColor: '#60A5FA', borderRadius: 1.5 }} />
          </div>

          <span
            style={{
              fontSize: 20,
              fontWeight: 900,
              color: '#60A5FA',
              letterSpacing: '0.04em',
              lineHeight: 1,
            }}
          >
            {statusText}
          </span>
        </div>

        <span
          style={{
            fontSize: 11,
            fontFamily: 'ui-monospace, monospace',
            color: 'rgba(255, 255, 255, 0.7)',
            fontWeight: 600,
            letterSpacing: '0.06em',
            marginBottom: 6,
          }}
        >
          SIMULTANEOUS FOLEY + SPEECH + AMBIENCE
        </span>

        {/* SynthID Cryptographic Watermark Badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            background: 'rgba(52, 168, 83, 0.14)',
            border: '1px solid rgba(52, 168, 83, 0.35)',
            borderRadius: 8,
            padding: '3px 8px',
            width: 'fit-content',
          }}
        >
          <SynthIdShieldIcon size={14} color="#34A853" />
          <span
            style={{
              fontSize: 10,
              fontFamily: 'ui-monospace, monospace',
              color: '#34A853',
              fontWeight: 800,
              letterSpacing: '0.06em',
            }}
          >
            SYNTHID™ WATERMARK EMBEDDED
          </span>
        </div>
      </div>
    </div>
  );
};
