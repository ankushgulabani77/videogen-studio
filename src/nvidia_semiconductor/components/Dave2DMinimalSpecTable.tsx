import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { NvidiaLogo } from './BrandLogos';

export interface SpecRow {
  capability: string;
  traditional: string;
  aiDefined: string;
}

const DEFAULT_ROWS: SpecRow[] = [
  {
    capability: 'ATOMIC SIMULATION',
    traditional: 'Weeks (Brute CPU)',
    aiDefined: 'Milliseconds (cuPotential)',
  },
  {
    capability: 'MASK PREPARATION',
    traditional: '40,000 CPUs · 35 MW',
    aiDefined: '500 GPUs · 5 MW (40X)',
  },
  {
    capability: 'WAFER ETCH MODEL',
    traditional: 'Days of Compute',
    aiDefined: '30X Speedup (NanoVDB)',
  },
  {
    capability: 'DEFECT DETECTION',
    traditional: 'Manual Spot Checks',
    aiDefined: '>96% Accuracy (Cosmos)',
  },
  {
    capability: '3D-IC PACKAGING',
    traditional: 'Months of Iteration',
    aiDefined: '24 Hours (AuraStack)',
  },
];

export interface Dave2DMinimalSpecTableProps {
  rows?: SpecRow[];
  durationInFrames?: number;
}

export const Dave2DMinimalSpecTable: React.FC<Dave2DMinimalSpecTableProps> = ({
  rows = DEFAULT_ROWS,
  durationInFrames = 135, // 4.5 seconds @ 30fps
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Master entrance spring
  const masterSpring = spring({
    frame,
    fps,
    config: { stiffness: 200, damping: 20 },
  });

  // Graceful exit animation in final 16 frames
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, -15]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: masterSpring * exitOpacity,
        transform: `translateY(${exitTranslateY}px)`,
        pointerEvents: 'none',
        zIndex: 60,
      }}
    >
      <div
        style={{
          width: '1240px',
          padding: '36px 48px',
          backgroundColor: 'rgba(10, 15, 29, 0.92)',
          backdropFilter: 'blur(16px)',
          borderRadius: 24,
          border: '1.5px solid rgba(255, 255, 255, 0.16)',
          boxShadow: '0 30px 70px rgba(0, 0, 0, 0.75), 0 0 40px rgba(118, 185, 0, 0.2)',
        }}
      >
        {/* Table Header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '320px 420px 420px',
            paddingBottom: 20,
            borderBottom: '2px solid rgba(255, 255, 255, 0.2)',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              color: '#94A3B8',
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '0.12em',
            }}
          >
            CAPABILITY
          </span>
          <span
            style={{
              color: '#94A3B8',
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '0.12em',
            }}
          >
            TRADITIONAL FOUNDRY
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <NvidiaLogo size={24} />
            <span
              style={{
                color: '#76B900',
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                fontSize: 18,
                fontWeight: 900,
                letterSpacing: '0.12em',
              }}
            >
              AI-DEFINED FAB
            </span>
          </div>
        </div>

        {/* Rows staggered entrance */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {rows.map((row, i) => {
            const rowSpring = spring({
              frame: Math.max(0, frame - 8 - i * 5),
              fps,
              config: { stiffness: 220, damping: 18 },
            });

            return (
              <div
                key={row.capability}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '320px 420px 420px',
                  alignItems: 'center',
                  padding: '18px 0',
                  borderBottom: i === rows.length - 1 ? 'none' : '1px solid rgba(255, 255, 255, 0.10)',
                  opacity: rowSpring,
                  transform: `translateY(${interpolate(rowSpring, [0, 1], [15, 0])}px)`,
                }}
              >
                <span
                  style={{
                    color: '#E2E8F0',
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                    fontWeight: 700,
                    fontSize: 20,
                    letterSpacing: '0.04em',
                  }}
                >
                  {row.capability}
                </span>
                <span
                  style={{
                    color: '#94A3B8',
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    fontWeight: 600,
                    fontSize: 28,
                    letterSpacing: '-0.01em',
                  }}
                >
                  {row.traditional}
                </span>
                <span
                  style={{
                    color: '#A3E635',
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    fontWeight: 900,
                    fontSize: 30,
                    letterSpacing: '-0.01em',
                    textShadow: '0 0 15px rgba(163, 230, 53, 0.35)',
                  }}
                >
                  {row.aiDefined}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
