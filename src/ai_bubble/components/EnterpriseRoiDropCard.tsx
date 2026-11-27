import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill } from 'remotion';

export interface EnterpriseRoiDropCardProps {
  enterFrame?: number;
}

const CORAL = '#FF6B4A';
const PEACH = '#FF8A65';
const WHITE = '#FFFFFF';
const RED = '#EF4444';

export const EnterpriseRoiDropCard: React.FC<EnterpriseRoiDropCardProps> = ({ enterFrame = 0 }) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = Math.max(0, rawFrame - enterFrame);

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 120 },
  });

  const translateY = interpolate(cardSpring, [0, 1], [40, 0]);
  const opacity = interpolate(cardSpring, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          bottom: 180,
          left: 80,
          right: 80,
          height: 240,
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: `6px solid ${CORAL}`,
          borderRadius: 20,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transform: `translateY(${translateY}px)`,
          opacity,
          padding: '20px 36px',
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span
              style={{
                backgroundColor: CORAL,
                color: WHITE,
                fontSize: 12,
                fontWeight: 900,
                letterSpacing: '0.12em',
                padding: '4px 12px',
                borderRadius: 6,
              }}
            >
              ENTERPRISE SOFTWARE AUDIT · 2026
            </span>
            <span
              style={{
                color: '#E2E8F0',
                fontSize: 13,
                fontWeight: 600,
                textShadow: '0 1px 4px rgba(0,0,0,0.8)',
              }}
            >
              GARTNER ENTERPRISE AI ADOPTION & ROI DISILLUSIONMENT
            </span>
          </div>
          <div
            style={{
              fontSize: 12,
              color: 'rgba(255, 255, 255, 0.75)',
              fontWeight: 700,
            }}
          >
            SOURCE: GARTNER GLOBAL ENTERPRISE SURVEY [2026]
          </div>
        </div>

        {/* 3 Columns */}
        <div style={{ display: 'flex', gap: 24, alignItems: 'stretch', flex: 1, marginTop: 10 }}>
          {/* Spend */}
          <div
            style={{
              flex: 1,
              backgroundColor: 'rgba(6, 12, 26, 0.70)',
              borderRadius: 12,
              padding: '12px 18px',
              border: '1.5px solid rgba(255, 255, 255, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 4,
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 900, color: '#93C5FD', letterSpacing: '0.05em' }}>
              2026 WORLDWIDE AI SPENDING
            </div>
            <div style={{ fontSize: 26, fontWeight: 900, color: WHITE, textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}>
              $2.5 TRILLION
            </div>
            <div style={{ fontSize: 11, color: '#E2E8F0', fontWeight: 600 }}>
              Hardware, Cloud &amp; Software Budgets
            </div>
          </div>

          {/* Success Rate */}
          <div
            style={{
              flex: 1,
              backgroundColor: 'rgba(239, 68, 68, 0.28)',
              borderRadius: 12,
              padding: '12px 18px',
              border: '1.5px solid rgba(239, 68, 68, 0.65)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 4,
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 900, color: '#FECACA', letterSpacing: '0.05em' }}>
              PROJECTS MEETING ROI TARGETS
            </div>
            <div style={{ fontSize: 26, fontWeight: 900, color: '#FF4D4D', textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}>
              ONLY 24%
            </div>
            <div style={{ fontSize: 11, color: '#FEE2E2', fontWeight: 600 }}>
              76% fail or stalled in pilot stages
            </div>
          </div>

          {/* Market Phase */}
          <div
            style={{
              flex: 1.2,
              backgroundColor: 'rgba(255, 107, 74, 0.28)',
              borderRadius: 12,
              padding: '12px 20px',
              border: '1.5px solid rgba(255, 107, 74, 0.65)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 4,
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 900, color: PEACH, letterSpacing: '0.05em' }}>
              GARTNER HYPE CYCLE STATUS
            </div>
            <div style={{ fontSize: 22, fontWeight: 900, color: CORAL, textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}>
              TROUGH OF DISILLUSIONMENT
            </div>
            <div style={{ fontSize: 11, color: WHITE, fontWeight: 700 }}>
              CIOs canceling $30/mo proprietary seats for local open-source models
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            borderRadius: 8,
            padding: '6px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            border: '1px solid rgba(255, 255, 255, 0.2)',
          }}
        >
          <span style={{ fontSize: 11, fontWeight: 800, color: WHITE }}>
            SOFTWARE COMMODITIZATION:
          </span>
          <span style={{ fontSize: 11, fontWeight: 600, color: '#E2E8F0' }}>
            Inference costs down 80% · Proprietary software vendors losing pricing power
          </span>
          <span style={{ fontSize: 11, fontWeight: 900, color: CORAL }}>
            ZERO SOFTWARE PRICING POWER
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
