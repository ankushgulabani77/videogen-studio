import React from 'react';
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { AppleLogo, NvidiaLogo } from './BrandLogos';

export interface SpecRowData {
  metric: string;
  sparkN1x: string;
  m5Pro: string;
  m5Max: string;
  highlightSpark?: boolean;
}

const DEFAULT_SPEC_ROWS: SpecRowData[] = [
  {
    metric: 'ARCHITECTURE',
    sparkN1x: 'ARM X925 + Blackwell RTX',
    m5Pro: '14-Core CPU · 20-Core GPU',
    m5Max: '18-Core CPU · 40-Core GPU',
    highlightSpark: true,
  },
  {
    metric: 'MEMORY POOL',
    sparkN1x: '128GB Unified LPDDR5X (Base)',
    m5Pro: '36GB / 48GB Unified',
    m5Max: '64GB / 128GB (+$800 Fee)',
    highlightSpark: true,
  },
  {
    metric: 'LOCAL 70B AI',
    sparkN1x: '68.4 Tokens/s (Zero Swap)',
    m5Pro: 'Out Of Memory / Swap Stall',
    m5Max: '41.2 Tokens/s (Max Config)',
    highlightSpark: true,
  },
  {
    metric: 'CYBERPUNK 1600P',
    sparkN1x: '112 FPS (Full RT + DLSS 4)',
    m5Pro: '34 FPS (Rosetta 2 Stutter)',
    m5Max: '58 FPS (Medium RT Shader)',
    highlightSpark: true,
  },
  {
    metric: 'WEB BATTERY',
    sparkN1x: '24.5 Hours (Fanless ARM)',
    m5Pro: '18.0 Hours (Single Fan)',
    m5Max: '14.5 Hours (Dual Fans)',
    highlightSpark: true,
  },
  {
    metric: 'FLAGSHIP PRICE',
    sparkN1x: '$1,799 (128GB All-Inclusive)',
    m5Pro: '$2,499 (36GB Base Tier)',
    m5Max: '$3,999 (128GB Upgrade)',
    highlightSpark: true,
  },
];

export interface Dave2DSparkSpecTableProps {
  rows?: SpecRowData[];
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * Dave2DSparkSpecTable
 * Dave2D-style minimalist benchmark comparison table for NVIDIA RTX Spark (N1X).
 * 
 * Design Standards:
 * - Clean transparent dark frosted backing (rgba(10, 15, 25, 0.85))
 * - 1px horizontal divider lines (rgba(255, 255, 255, 0.16)), ZERO vertical box borders
 * - ZERO full-screen dark vignetting (keeps live B-roll footage crisp and visible)
 * - 4 Columns: SPEC / METRIC | NVIDIA RTX SPARK (N1X) | APPLE M5 PRO | APPLE M5 MAX
 * - Authentic vector brand logos in headers
 * - Staggered row reveals by 5-6 frames
 * - Lifespan: 125 frames with graceful exit in final 14 frames
 */
export const Dave2DSparkSpecTable: React.FC<Dave2DSparkSpecTableProps> = ({
  rows = DEFAULT_SPEC_ROWS,
  durationInFrames = 125,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Master Entrance Spring
  const masterSpring = spring({
    frame,
    fps,
    config: { stiffness: 210, damping: 20 },
  });

  // 2. Graceful exit in final 14 frames
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, -18]);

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
        zIndex: 65,
        ...style,
      }}
    >
      {/* Table Container: Clean transparent dark frosted backing with zero vertical box lines */}
      <div
        style={{
          position: 'relative',
          width: 1380,
          backgroundColor: 'rgba(10, 15, 25, 0.85)',
          borderRadius: 16,
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow:
            '0 24px 60px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
          padding: '22px 34px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Table Header: 4 Columns with Authentic Vector Logos */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '260px 410px 320px 320px',
            alignItems: 'center',
            paddingBottom: 16,
            borderBottom: '1px solid rgba(255, 255, 255, 0.18)',
          }}
        >
          {/* Col 1: Spec / Metric Title */}
          <div>
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 18,
                fontWeight: 900,
                letterSpacing: '0.12em',
                color: 'rgba(255, 255, 255, 0.60)',
                textTransform: 'uppercase',
              }}
            >
              SPEC / METRIC
            </span>
          </div>

          {/* Col 2: NVIDIA RTX SPARK (N1X) - Hero Column */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <NvidiaLogo size={32} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
                  fontSize: 21,
                  fontWeight: 900,
                  letterSpacing: '0.04em',
                  color: '#76B900',
                  lineHeight: 1.1,
                }}
              >
                RTX SPARK (N1X)
              </span>
              <span
                style={{
                  fontFamily: 'monospace',
                  fontSize: 12,
                  fontWeight: 800,
                  color: '#A3E635',
                  letterSpacing: '0.06em',
                }}
              >
                128GB UNIFIED SOC
              </span>
            </div>
          </div>

          {/* Col 3: Apple M5 Pro */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <AppleLogo size={20} color="#CBD5E1" />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
                  fontSize: 20,
                  fontWeight: 800,
                  color: '#CBD5E1',
                  lineHeight: 1.1,
                }}
              >
                APPLE M5 PRO
              </span>
              <span
                style={{
                  fontFamily: 'monospace',
                  fontSize: 12,
                  color: 'rgba(255, 255, 255, 0.50)',
                  letterSpacing: '0.04em',
                }}
              >
                36GB / 48GB TIER
              </span>
            </div>
          </div>

          {/* Col 4: Apple M5 Max */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <AppleLogo size={20} color="#94A3B8" />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
                  fontSize: 20,
                  fontWeight: 800,
                  color: '#94A3B8',
                  lineHeight: 1.1,
                }}
              >
                APPLE M5 MAX
              </span>
              <span
                style={{
                  fontFamily: 'monospace',
                  fontSize: 12,
                  color: 'rgba(255, 255, 255, 0.50)',
                  letterSpacing: '0.04em',
                }}
              >
                64GB / 128GB TIER
              </span>
            </div>
          </div>
        </div>

        {/* Table Rows: Staggered Entrance by 5 frames */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {rows.map((row, index) => {
            const rowDelay = index * 5;
            const rowSpring = spring({
              frame: frame - rowDelay,
              fps,
              config: { stiffness: 220, damping: 19 },
            });

            const rowOpacity = interpolate(rowSpring, [0, 1], [0, 1]);
            const rowTranslateX = interpolate(rowSpring, [0, 1], [-18, 0]);

            return (
              <div
                key={row.metric}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '260px 410px 320px 320px',
                  alignItems: 'center',
                  padding: '15px 0',
                  borderBottom:
                    index === rows.length - 1
                      ? 'none'
                      : '1px solid rgba(255, 255, 255, 0.14)', // 1px hairline horizontal rule, ZERO vertical box lines
                  opacity: rowOpacity,
                  transform: `translateX(${rowTranslateX}px)`,
                }}
              >
                {/* Metric Label */}
                <div>
                  <span
                    style={{
                      fontFamily: 'system-ui, -apple-system, sans-serif',
                      fontSize: 16,
                      fontWeight: 800,
                      color: 'rgba(255, 255, 255, 0.75)',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {row.metric}
                  </span>
                </div>

                {/* Hero Column: RTX Spark (N1X) */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span
                    style={{
                      fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
                      fontSize: 21,
                      fontWeight: 900,
                      color: '#76B900',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {row.sparkN1x}
                  </span>
                </div>

                {/* Apple M5 Pro */}
                <div>
                  <span
                    style={{
                      fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
                      fontSize: 18,
                      fontWeight: 600,
                      color: 'rgba(255, 255, 255, 0.70)',
                    }}
                  >
                    {row.m5Pro}
                  </span>
                </div>

                {/* Apple M5 Max */}
                <div>
                  <span
                    style={{
                      fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
                      fontSize: 18,
                      fontWeight: 600,
                      color: 'rgba(255, 255, 255, 0.60)',
                    }}
                  >
                    {row.m5Max}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
