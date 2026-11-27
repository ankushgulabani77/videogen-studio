import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPR } from '../../shared/motion';
import {
  DeepMindLogo,
  GeminiEmblem,
  UnityLogo,
  UnrealEngineLogo,
} from './BrandLogos';

export interface NetcodeVsDiffusionCardProps {
  startFrame?: number;
  durationInFrames?: number;
  style?: React.CSSProperties;
}

interface ComparisonRow {
  label: string;
  deterministic: string;
  stochastic: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    label: 'SPATIAL PERMANENCE',
    deterministic: '100% Exact Coordinate State (Infinite)',
    stochastic: '30-60s Context Window (Drifts without Hybrid)',
  },
  {
    label: 'PHYSICS COLLISION',
    deterministic: 'Discrete Rigid-Body Ticks (Math Equations)',
    stochastic: 'Learned Neural Dynamics (Soft-Body Fluidity)',
  },
  {
    label: 'SEMANTIC PLASTICITY',
    deterministic: 'Rigid Meshes (Requires 3D Modeler Pipeline)',
    stochastic: 'Infinite Latent Freedom (Real-Time Morphing)',
  },
  {
    label: 'AUDIO ARCHITECTURE',
    deterministic: 'Triggered Soundbank Samples (.WAV Foley)',
    stochastic: 'Native Joint Waveforms (Simultaneous Video+Foley)',
  },
  {
    label: 'COMPUTE LATENCY',
    deterministic: 'Sub-15ms Authoritative Server Netcode',
    stochastic: '41.6ms Discrete Latency Floor (24 FPS Loop)',
  },
];

/**
 * NetcodeVsDiffusionCard
 * 
 * Head-to-Head Architectural Breakdown:
 * Deterministic Game Engine Netcode (Unreal/Source) vs Stochastic Pixel Sampling (Genie 4)
 * 
 * Rule Enforcement:
 * - Anti-AI Design Doctrine: ZERO neon glows, zero CSS filter:blur(), zero procedural lasers, zero emojis.
 * - Authentic vector logos: Unreal Engine, Unity, Google DeepMind, Gemini.
 * - Deep obsidian/slate backing: rgba(10, 15, 25, 0.92) with 1px border rgba(255, 255, 255, 0.12).
 * - Mobile readability: key section titles >= 32px, crisp high-contrast comparison specs.
 * - Docked at bottom: 180px, height ~410px, width 1340px.
 */
export const NetcodeVsDiffusionCard: React.FC<NetcodeVsDiffusionCardProps> = ({
  startFrame = 0,
  durationInFrames = 240, // 8.0s @ 30fps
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
        bottom: 180,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: 1340,
        height: 410,
        zIndex: 50,
        pointerEvents: 'none',
        opacity,
        background: 'rgba(10, 15, 25, 0.92)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: 24,
        padding: '24px 32px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontFamily: 'Inter, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Header Band */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255, 255, 255, 0.10)',
          paddingBottom: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
          <span
            style={{
              fontSize: 32,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '0.01em',
              lineHeight: 1,
            }}
          >
            NETCODE VS DIFFUSION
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
            DETERMINISTIC GAME ENGINES VS STOCHASTIC WORLD SIMULATION
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: 'rgba(255, 255, 255, 0.06)',
            padding: '4px 12px',
            borderRadius: 12,
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <span
            style={{
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              color: 'rgba(255, 255, 255, 0.75)',
              fontWeight: 600,
            }}
          >
            TECHNICAL ARCHITECTURE PARADIGM
          </span>
        </div>
      </div>

      {/* Main Grid: Track A (Deterministic) vs Track B (Stochastic Diffusion) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
          marginTop: 12,
          flex: 1,
        }}
      >
        {/* Track A: Deterministic Game Engines */}
        <div
          style={{
            backgroundColor: 'rgba(15, 22, 38, 0.75)',
            border: '1px solid rgba(255, 255, 255, 0.10)',
            borderRadius: 16,
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Column Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <UnrealEngineLogo size={28} />
              <UnityLogo size={28} />
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  letterSpacing: '0.04em',
                }}
              >
                DETERMINISTIC ENGINES
              </span>
            </div>
            <span
              style={{
                fontSize: 10,
                fontFamily: 'ui-monospace, monospace',
                color: 'rgba(255, 255, 255, 0.55)',
                fontWeight: 600,
              }}
            >
              UNREAL · SOURCE · UNITY
            </span>
          </div>

          {/* Rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {COMPARISON_ROWS.map((row, idx) => {
              const rowSpring = spring({
                frame: Math.max(0, localFrame - 6 - idx * 4),
                fps,
                config: SPR.calm,
              });
              return (
                <div
                  key={row.label}
                  style={{
                    opacity: rowSpring,
                    transform: `translateY(${interpolate(rowSpring, [0, 1], [8, 0])}px)`,
                    display: 'flex',
                    flexDirection: 'column',
                    borderBottom: idx < COMPARISON_ROWS.length - 1 ? '1px solid rgba(255, 255, 255, 0.06)' : 'none',
                    paddingBottom: 6,
                  }}
                >
                  <span
                    style={{
                      fontSize: 10,
                      fontFamily: 'ui-monospace, monospace',
                      color: 'rgba(255, 255, 255, 0.45)',
                      fontWeight: 700,
                      letterSpacing: '0.04em',
                    }}
                  >
                    {row.label}
                  </span>
                  <span
                    style={{
                      fontSize: 13,
                      color: '#E2E8F0',
                      fontWeight: 600,
                      marginTop: 1,
                    }}
                  >
                    {row.deterministic}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Track B: Stochastic World Model */}
        <div
          style={{
            backgroundColor: 'rgba(15, 22, 38, 0.75)',
            border: '1px solid rgba(66, 133, 244, 0.28)',
            borderRadius: 16,
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Column Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <DeepMindLogo size={28} />
              <GeminiEmblem size={28} />
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  letterSpacing: '0.04em',
                }}
              >
                STOCHASTIC WORLD MODEL
              </span>
            </div>
            <span
              style={{
                fontSize: 10,
                fontFamily: 'ui-monospace, monospace',
                color: '#8AB4F8',
                fontWeight: 700,
              }}
            >
              DEEPMIND GENIE 4
            </span>
          </div>

          {/* Rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {COMPARISON_ROWS.map((row, idx) => {
              const rowSpring = spring({
                frame: Math.max(0, localFrame - 8 - idx * 4),
                fps,
                config: SPR.calm,
              });
              return (
                <div
                  key={row.label}
                  style={{
                    opacity: rowSpring,
                    transform: `translateY(${interpolate(rowSpring, [0, 1], [8, 0])}px)`,
                    display: 'flex',
                    flexDirection: 'column',
                    borderBottom: idx < COMPARISON_ROWS.length - 1 ? '1px solid rgba(255, 255, 255, 0.06)' : 'none',
                    paddingBottom: 6,
                  }}
                >
                  <span
                    style={{
                      fontSize: 10,
                      fontFamily: 'ui-monospace, monospace',
                      color: 'rgba(138, 180, 248, 0.7)',
                      fontWeight: 700,
                      letterSpacing: '0.04em',
                    }}
                  >
                    {row.label}
                  </span>
                  <span
                    style={{
                      fontSize: 13,
                      color: '#93C5FD',
                      fontWeight: 600,
                      marginTop: 1,
                    }}
                  >
                    {row.stochastic}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer Verdict Bar */}
      <div
        style={{
          marginTop: 12,
          padding: '8px 16px',
          backgroundColor: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
        }}
      >
        <span
          style={{
            fontSize: 11,
            fontFamily: 'ui-monospace, monospace',
            color: '#34A853',
            fontWeight: 800,
            letterSpacing: '0.06em',
          }}
        >
          RAIA HADSELL VERDICT:
        </span>
        <span
          style={{
            fontSize: 12,
            color: 'rgba(255, 255, 255, 0.85)',
            fontWeight: 600,
            letterSpacing: '0.02em',
          }}
        >
          "The future is Hybrid: deterministic code backends for spatial persistence + neural diffusion for infinite physical realism."
        </span>
      </div>
    </div>
  );
};
