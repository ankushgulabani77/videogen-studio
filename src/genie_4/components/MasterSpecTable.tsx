import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPR } from '../../shared/motion';
import { DeepMindLogo, GoogleGLogo } from './BrandLogos';

export interface SpecRow {
  id: string;
  category: string;
  genie3: string;
  genie4: string;
  isBreakthrough?: boolean;
}

export interface MasterSpecTableProps {
  startFrame?: number;
  durationInFrames?: number;
  title?: string;
  subtitle?: string;
  style?: React.CSSProperties;
}

const DEFAULT_SPEC_ROWS: SpecRow[] = [
  {
    id: 'visual',
    category: 'VISUAL FIDELITY',
    genie3: 'Gamified, cartoonish low-poly 3D textures',
    genie4: 'Photoreal 35mm film grain & material optics',
    isBreakthrough: true,
  },
  {
    id: 'audio',
    category: 'AUDIO GENERATION',
    genie3: '100% Silent (Zero audio synthesis)',
    genie4: 'Native Joint Multimodal (Foley + Ambience + Speech)',
    isBreakthrough: true,
  },
  {
    id: 'cognition',
    category: 'COGNITIVE DIRECTOR',
    genie3: 'None (Standalone diffusion model)',
    genie4: 'Gemini 3.8 Flash & 4 Argon supervisory loop',
    isBreakthrough: true,
  },
  {
    id: 'control',
    category: 'INTERACTION MODE',
    genie3: '3rd-person toy avatar only',
    genie4: 'Egocentric 1st-person hands + 6-DoF camera',
  },
  {
    id: 'latency',
    category: 'LATENCY & FPS',
    genie3: '~15-20 FPS (Variable latency)',
    genie4: '24.0 FPS stable real-time (41.6ms input loop)',
  },
  {
    id: 'robotics',
    category: 'SIM-TO-REAL ROBOTICS',
    genie3: 'Passive synthetic training data',
    genie4: 'Active on-board policy simulator (Apptronik Apollo)',
  },
  {
    id: 'safety',
    category: 'PROVENANCE & SAFETY',
    genie3: 'Basic container metadata',
    genie4: 'Cryptographic SynthID™ for video AND audio',
  },
];

/**
 * MasterSpecTable
 * 
 * Dave2D-style Minimalist Transparent Spec Table comparing Genie 3 vs Genie 4:
 * - Subtle dark frosted backing: rgba(10, 15, 25, 0.88) with 1px border rgba(255, 255, 255, 0.12).
 * - Crisp 1px hairline horizontal divider rules, ZERO vertical box lines.
 * - Staggered row reveals using Cinetic SPR.calm physics (4 frames delay per row).
 * - Mobile readability: main titles >= 32px, bold legible spec comparisons, high contrast.
 * - Disciplined footprint docked at bottom: 160px.
 */
export const MasterSpecTable: React.FC<MasterSpecTableProps> = ({
  startFrame = 0,
  durationInFrames = 240, // 8.0s @ 30fps
  title = 'DEEPMIND WORLD MODEL GENERATION MATRIX',
  subtitle = 'GENIE 3 (JANUARY 2026) VS GENIE 4 (OCTOBER 2026)',
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // 1. Master Entrance Spring (Cinetic SPR.calm: crisp settle, no overshoot on type)
  const masterSpring = spring({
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

  const opacity = masterSpring * (1 - exitProgress);
  const translateY =
    interpolate(masterSpring, [0, 1], [30, 0]) + interpolate(exitProgress, [0, 1], [0, 20]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 140,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: 1360,
        zIndex: 55,
        pointerEvents: 'none',
        opacity,
        background: 'rgba(10, 15, 25, 0.90)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: 24,
        padding: '24px 32px 20px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'Inter, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Table Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
          paddingBottom: 14,
          marginBottom: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
          <span
            style={{
              fontSize: 32,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '0.01em',
              lineHeight: 1,
            }}
          >
            {title}
          </span>
          <span
            style={{
              fontSize: 12,
              fontFamily: 'ui-monospace, monospace',
              color: '#8AB4F8',
              fontWeight: 700,
              letterSpacing: '0.08em',
            }}
          >
            {subtitle}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <DeepMindLogo size={24} />
          <GoogleGLogo size={24} />
          <span
            style={{
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              color: 'rgba(255, 255, 255, 0.75)',
              fontWeight: 600,
            }}
          >
            OFFICIAL BENCHMARK EVALUATION
          </span>
        </div>
      </div>

      {/* Column Headers */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '260px 480px 1fr',
          gap: 20,
          padding: '4px 12px 10px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
        }}
      >
        <span
          style={{
            fontSize: 11,
            fontFamily: 'ui-monospace, monospace',
            fontWeight: 800,
            color: 'rgba(255, 255, 255, 0.5)',
            letterSpacing: '0.1em',
          }}
        >
          CAPABILITY / ARCHITECTURE
        </span>

        <span
          style={{
            fontSize: 11,
            fontFamily: 'ui-monospace, monospace',
            fontWeight: 800,
            color: 'rgba(255, 255, 255, 0.5)',
            letterSpacing: '0.1em',
          }}
        >
          GENIE 3 (BASELINE)
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span
            style={{
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              fontWeight: 900,
              color: '#60A5FA',
              letterSpacing: '0.1em',
            }}
          >
            GENIE 4 (HERO BREAKTHROUGH)
          </span>
        </div>
      </div>

      {/* Spec Rows */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {DEFAULT_SPEC_ROWS.map((row, idx) => {
          const rowSpring = spring({
            frame: Math.max(0, localFrame - 4 - idx * 3),
            fps,
            config: SPR.calm,
          });

          return (
            <div
              key={row.id}
              style={{
                opacity: rowSpring,
                transform: `translateY(${interpolate(rowSpring, [0, 1], [8, 0])}px)`,
                display: 'grid',
                gridTemplateColumns: '260px 480px 1fr',
                gap: 20,
                alignItems: 'center',
                padding: '9px 12px',
                borderBottom:
                  idx < DEFAULT_SPEC_ROWS.length - 1
                    ? '1px solid rgba(255, 255, 255, 0.08)'
                    : 'none',
                backgroundColor: row.isBreakthrough ? 'rgba(66, 133, 244, 0.04)' : 'transparent',
              }}
            >
              {/* Category */}
              <span
                style={{
                  fontSize: 12,
                  fontFamily: 'ui-monospace, monospace',
                  fontWeight: 700,
                  color: row.isBreakthrough ? '#8AB4F8' : 'rgba(255, 255, 255, 0.65)',
                  letterSpacing: '0.04em',
                }}
              >
                {row.category}
              </span>

              {/* Genie 3 Baseline */}
              <span
                style={{
                  fontSize: 13,
                  color: 'rgba(255, 255, 255, 0.55)',
                  fontWeight: 500,
                }}
              >
                {row.genie3}
              </span>

              {/* Genie 4 Hero */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {row.isBreakthrough && (
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      backgroundColor: '#34A853',
                      flexShrink: 0,
                    }}
                  />
                )}
                <span
                  style={{
                    fontSize: 13,
                    color: row.isBreakthrough ? '#FFFFFF' : '#E2E8F0',
                    fontWeight: row.isBreakthrough ? 800 : 600,
                    letterSpacing: '0.01em',
                  }}
                >
                  {row.genie4}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
