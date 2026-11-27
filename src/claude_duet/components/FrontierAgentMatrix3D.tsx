import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  ClaudeSparkLogo,
  GoogleGLogo,
  MetaInfinityLogo,
  OpenAILogo,
} from './BrandLogos';
import { E, SPR, tw } from '../../shared/motion';

export interface FrontierAgentMatrixRow {
  dimension: string;
  claudeValue: string;
  claudeHighlight?: boolean;
  openaiValue: string;
  metaValue: string;
  googleValue: string;
}

export interface FrontierAgentMatrix3DProps {
  /** Timeline frame when matrix becomes active */
  startFrame?: number;
  /** Lifespan in frames (115-125 frames @ 30fps) */
  durationInFrames?: number;
  /** Force local active state */
  forceActive?: boolean;
  /** Custom rows if needed */
  rows?: FrontierAgentMatrixRow[];
  /** Custom style overrides */
  style?: React.CSSProperties;
}

const DEFAULT_MATRIX_ROWS: FrontierAgentMatrixRow[] = [
  {
    dimension: 'EXECUTION ENGINE',
    claudeValue: 'Dedicated Cloud VM (24/7)',
    claudeHighlight: true,
    openaiValue: 'CUA Browser Sandbox',
    metaValue: 'Local Swarm + Memory',
    googleValue: 'Workspace Cloud Sandbox',
  },
  {
    dimension: 'PROACTIVITY',
    claudeValue: 'Autonomous Polling Swarm',
    claudeHighlight: true,
    openaiValue: 'Prompt-Triggered Only',
    metaValue: 'Device & Social Reactive',
    googleValue: 'Scheduled Email/Calendar',
  },
  {
    dimension: 'TOOL ECOSYSTEM',
    claudeValue: '6,000+ Native Connectors + MCP',
    claudeHighlight: true,
    openaiValue: 'Web DOM & Browser CUA',
    metaValue: 'Multi-Modal Device Sensors',
    googleValue: 'Google Workspace Only',
  },
  {
    dimension: 'SECURITY MODEL',
    claudeValue: 'Human Permission Gates',
    claudeHighlight: true,
    openaiValue: 'Ephemeral VM Teardown',
    metaValue: 'Device Sandbox Isolation',
    googleValue: 'Enterprise IAM Controls',
  },
];

/**
 * FrontierAgentMatrix3D
 * 
 * 2.5D/3D Tilted Comparison Matrix floating ON TOP of split-screen footage.
 * Compares the 4 Frontier Agent Architectures in Act 4:
 * 
 * 1. Claude Duet (Anthropic) - The Hero Model
 * 2. Operator (OpenAI)
 * 3. Muse Wonder (Meta)
 * 4. Gemini (Google)
 * 
 * Kinematics:
 * - CSS 3D Transforms: perspective(1500px) rotateX(8deg) rotateY(-8deg) translateZ(24px)
 * - Staggered row reveals via Cinetic spring physics
 * - High-contrast editorial typography, zero neon glow
 * - Screen occupancy ~21% (strictly <= 22% limit), docked at bottom: 180px
 */
export const FrontierAgentMatrix3D: React.FC<FrontierAgentMatrix3DProps> = ({
  startFrame = 0,
  durationInFrames = 120,
  forceActive = false,
  rows = DEFAULT_MATRIX_ROWS,
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Lifespan guard
  if (!forceActive && startFrame > 0) {
    if (currentFrame < startFrame || currentFrame >= startFrame + durationInFrames) {
      return null;
    }
  }

  const localFrame = forceActive || startFrame === 0 ? currentFrame : currentFrame - startFrame;

  // 1. Entrance Spring (Cinetic SPR.calm)
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 140, mass: 1 },
  });

  // 2. Smooth Exit Slide & Fade (last 14 frames)
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = tw(localFrame, exitStart, durationInFrames, 0, 1, E.exit);

  // 3. 3D Spatial Transforms
  const enterRotateX = interpolate(enterSpring, [0, 1], [15, 7]);
  const enterRotateY = interpolate(enterSpring, [0, 1], [-16, -7]);
  const enterTranslateZ = interpolate(enterSpring, [0, 1], [0, 24]);
  const enterTranslateY = interpolate(enterSpring, [0, 1], [50, 0]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, 32]);

  // Subtle organic float in 3D space
  const idleHoverY = Math.sin(localFrame * 0.08) * 1.5;
  const idleHoverZ = Math.cos(localFrame * 0.06) * 1.2;

  const opacity = enterSpring * (1 - exitProgress);

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        bottom: 180,
        transform: 'translateX(-50%)',
        perspective: 1500,
        zIndex: 50,
        pointerEvents: 'none',
        ...style,
      }}
    >
      <div
        style={{
          transformStyle: 'preserve-3d',
          transform: `translateY(${enterTranslateY + exitTranslateY + idleHoverY}px) translateZ(${
            enterTranslateZ + idleHoverZ
          }px) rotateX(${enterRotateX}deg) rotateY(${enterRotateY}deg)`,
          opacity,
          width: 1220,
          background: 'rgba(10, 14, 24, 0.88)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: 18,
          boxShadow:
            '0 28px 75px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
          padding: '22px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {/* Top Header: Matrix Title */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            paddingBottom: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: '0.06em',
                color: '#FFFFFF',
                textTransform: 'uppercase',
              }}
            >
              Frontier Autonomous Agent Architecture
            </span>
            <span
              style={{
                fontFamily: 'ui-monospace, monospace',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: '#D97757',
                backgroundColor: 'rgba(217, 119, 87, 0.16)',
                border: '1px solid rgba(217, 119, 87, 0.35)',
                borderRadius: 4,
                padding: '2px 8px',
              }}
            >
              Q4 2026 BENCHMARK
            </span>
          </div>

          <span
            style={{
              fontFamily: 'ui-monospace, monospace',
              fontSize: 11,
              color: '#64748B',
              letterSpacing: '0.05em',
            }}
          >
            ACT 4 HEAD-TO-HEAD SPECIFICATION
          </span>
        </div>

        {/* Column Headers with Authentic Brand Logos */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '190px 1fr 1fr 1fr 1fr',
            gap: 12,
            alignItems: 'center',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            paddingBottom: 10,
          }}
        >
          <div
            style={{
              fontFamily: 'ui-monospace, monospace',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: '#64748B',
              textTransform: 'uppercase',
            }}
          >
            DIMENSION
          </div>

          {/* Hero Column: Claude Duet */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 10px',
              backgroundColor: 'rgba(217, 119, 87, 0.12)',
              border: '1px solid rgba(217, 119, 87, 0.35)',
              borderRadius: 8,
            }}
          >
            <ClaudeSparkLogo size={22} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 14,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  lineHeight: 1.1,
                }}
              >
                Claude Duet
              </span>
              <span
                style={{
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 9,
                  fontWeight: 700,
                  color: '#D97757',
                  letterSpacing: '0.06em',
                }}
              >
                ANTHROPIC
              </span>
            </div>
          </div>

          {/* Column 2: OpenAI Operator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px' }}>
            <OpenAILogo size={22} color="#10A37F" />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 14,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.1,
                }}
              >
                Operator
              </span>
              <span
                style={{
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 9,
                  fontWeight: 700,
                  color: '#10A37F',
                  letterSpacing: '0.06em',
                }}
              >
                OPENAI
              </span>
            </div>
          </div>

          {/* Column 3: Meta Muse Wonder */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px' }}>
            <MetaInfinityLogo size={24} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 14,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.1,
                }}
              >
                Muse Wonder
              </span>
              <span
                style={{
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 9,
                  fontWeight: 700,
                  color: '#38BDF8',
                  letterSpacing: '0.06em',
                }}
              >
                META
              </span>
            </div>
          </div>

          {/* Column 4: Google Gemini */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px' }}>
            <GoogleGLogo size={20} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 14,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.1,
                }}
              >
                Gemini Agent
              </span>
              <span
                style={{
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 9,
                  fontWeight: 700,
                  color: '#4285F4',
                  letterSpacing: '0.06em',
                }}
              >
                GOOGLE
              </span>
            </div>
          </div>
        </div>

        {/* Rows with Staggered Springs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {rows.map((row, idx) => {
            const rowSpring = spring({
              frame: localFrame - (8 + idx * 5),
              fps,
              config: SPR.firm,
            });

            return (
              <div
                key={row.dimension}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '190px 1fr 1fr 1fr 1fr',
                  gap: 12,
                  alignItems: 'center',
                  padding: '8px 4px',
                  borderBottom:
                    idx < rows.length - 1 ? '1px solid rgba(255, 255, 255, 0.05)' : undefined,
                  opacity: rowSpring,
                  transform: `translateY(${interpolate(rowSpring, [0, 1], [12, 0])}px)`,
                }}
              >
                {/* Dimension Title */}
                <div
                  style={{
                    fontFamily: 'ui-monospace, monospace',
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: '0.06em',
                    color: '#94A3B8',
                  }}
                >
                  {row.dimension}
                </div>

                {/* Claude Value (Hero Pill) */}
                <div
                  style={{
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    fontSize: 13,
                    fontWeight: 800,
                    color: '#FFFFFF',
                    backgroundColor: 'rgba(217, 119, 87, 0.08)',
                    border: '1px solid rgba(217, 119, 87, 0.25)',
                    borderRadius: 6,
                    padding: '8px 10px',
                    lineHeight: 1.2,
                  }}
                >
                  {row.claudeValue}
                </div>

                {/* OpenAI Value */}
                <div
                  style={{
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    fontSize: 13,
                    fontWeight: 600,
                    color: '#CBD5E1',
                    padding: '8px 10px',
                    lineHeight: 1.2,
                  }}
                >
                  {row.openaiValue}
                </div>

                {/* Meta Value */}
                <div
                  style={{
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    fontSize: 13,
                    fontWeight: 600,
                    color: '#CBD5E1',
                    padding: '8px 10px',
                    lineHeight: 1.2,
                  }}
                >
                  {row.metaValue}
                </div>

                {/* Google Value */}
                <div
                  style={{
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    fontSize: 13,
                    fontWeight: 600,
                    color: '#CBD5E1',
                    padding: '8px 10px',
                    lineHeight: 1.2,
                  }}
                >
                  {row.googleValue}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
