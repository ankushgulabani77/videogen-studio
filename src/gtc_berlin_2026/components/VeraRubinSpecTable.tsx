import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { NvidiaLogo } from './BrandLogos';
import { Roll, E, SPR } from '../../shared/motion';

export interface SpecRowData {
  category: string;
  metric: string;
  highlight?: boolean;
}

const DEFAULT_RUBIN_SPECS: SpecRowData[] = [
  {
    category: 'COMPUTE / GPU',
    metric: '20 PFLOPS NVFP4 TENSOR CORE',
    highlight: true,
  },
  {
    category: 'RACK COMPUTE (NVL72)',
    metric: '1.44 EXAFLOPS UNIFIED POOL',
    highlight: true,
  },
  {
    category: 'HIGH BANDWIDTH MEMORY',
    metric: '288GB HBM4 / GPU (20.7 TB RACK)',
  },
  {
    category: 'INTERCONNECT SPEED',
    metric: 'NVLINK 6 · 3,600 GB/S PER GPU',
  },
  {
    category: 'THERMAL DISSIPATION',
    metric: '100% DIRECT LIQUID-TO-CHIP',
  },
  {
    category: 'BACKPLANE CABLING',
    metric: 'ZERO COPPER CABLES · BLIND-MATE',
    highlight: true,
  },
];

export interface VeraRubinSpecTableProps {
  durationInFrames?: number;
  specs?: SpecRowData[];
  style?: React.CSSProperties;
}

/**
 * VeraRubinSpecTable — Dave2D Minimalist Architectural Spec Table
 * 
 * Rules Enforced:
 * - Anti-AI Design: Zero neon glows, zero CSS blur(), grounded matte shadow.
 * - Mobile-First Readability: Key metrics at 22px-44px, categories crisp 18px uppercase.
 * - Anti-Covering Law: Occupies < 25% screen area, transparent frosted backing (rgba(8, 12, 22, 0.94)).
 * - Tight Lifespan Discipline: 140f (4.67s) default, spring entrance and E.exit decay.
 * - Cinetic Motion: Staggered spring reveals with SPR.calm, mechanical <Roll> odometers.
 */
export const VeraRubinSpecTable: React.FC<VeraRubinSpecTableProps> = ({
  durationInFrames = 140,
  specs = DEFAULT_RUBIN_SPECS,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance physics
  const masterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120, mass: 1 },
  });

  // Graceful exit in final 16 frames
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: E.exit,
  });

  const cardOpacity = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' }) * (1 - exitProgress);
  const cardTranslateY = interpolate(masterSpring, [0, 1], [30, 0]) + exitProgress * 30;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: 80,
        width: 860,
        backgroundColor: 'rgba(8, 12, 22, 0.94)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderLeft: '6px solid #76B900',
        borderRadius: 12,
        padding: '24px 32px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        opacity: cardOpacity,
        transform: `translateY(${cardTranslateY}px)`,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        zIndex: 50,
        ...style,
      }}
    >
      {/* Header with authentic NVIDIA Brand Lockup */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255, 255, 255, 0.16)',
          paddingBottom: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <NvidiaLogo size={36} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span
              style={{
                fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
                fontSize: 32,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.04em',
                lineHeight: 1.1,
              }}
            >
              VERA RUBIN NVL72
            </span>
            <span
              style={{
                fontFamily: 'Space Mono, monospace, sans-serif',
                fontSize: 16,
                fontWeight: 700,
                color: '#76B900',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              ARCHITECTURAL BENCHMARK SPECIFICATION
            </span>
          </div>
        </div>

        {/* Live Status Indicator */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: 'rgba(118, 185, 0, 0.12)',
            padding: '6px 14px',
            borderRadius: 9999,
            border: '1px solid rgba(118, 185, 0, 0.3)',
          }}
        >
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#76B900' }} />
          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 15,
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: '0.08em',
            }}
          >
            PRODUCTION REVEAL
          </span>
        </div>
      </div>

      {/* Spec Rows with Staggered Arrivals */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {specs.map((row, idx) => {
          const rowDelay = 8 + idx * 4;
          const rowProgress = interpolate(frame, [rowDelay, rowDelay + 12], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: E.outSoft,
          });

          return (
            <div
              key={row.category}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '6px 0',
                borderBottom: idx < specs.length - 1 ? '1px solid rgba(255, 255, 255, 0.08)' : 'none',
                opacity: rowProgress,
                transform: `translateX(${interpolate(rowProgress, [0, 1], [-12, 0])}px)`,
              }}
            >
              <span
                style={{
                  fontFamily: 'Space Mono, monospace',
                  fontSize: 18,
                  fontWeight: 700,
                  color: 'rgba(255, 255, 255, 0.75)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                {row.category}
              </span>

              <span
                style={{
                  fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
                  fontSize: 22,
                  fontWeight: 800,
                  color: row.highlight ? '#76B900' : '#FFFFFF',
                  letterSpacing: '0.02em',
                }}
              >
                {row.metric}
              </span>
            </div>
          );
        })}
      </div>

      {/* Highlight Mechanical Counters Strip */}
      <div
        style={{
          marginTop: 6,
          backgroundColor: 'rgba(5, 8, 15, 0.85)',
          borderRadius: 8,
          padding: '12px 20px',
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <Roll
              from={0}
              to={20}
              start={12}
              dur={24}
              fontSize={44}
              fontWeight={900}
              color="#FFFFFF"
            />
            <span style={{ fontSize: 22, fontWeight: 800, color: '#76B900' }}>PFLOPS</span>
          </div>
          <span style={{ fontSize: 16, fontFamily: 'Space Mono, monospace', color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>
            PER GPU (NVFP4)
          </span>
        </div>

        <div style={{ width: 1, height: 40, backgroundColor: 'rgba(255, 255, 255, 0.15)' }} />

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <Roll
              from={0}
              to={144}
              start={16}
              dur={26}
              fontSize={44}
              fontWeight={900}
              color="#FFFFFF"
            />
            <span style={{ fontSize: 22, fontWeight: 800, color: '#76B900' }}>/ 100 EXAFLOPS</span>
          </div>
          <span style={{ fontSize: 16, fontFamily: 'Space Mono, monospace', color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>
            1.44 EXAFLOPS / RACK
          </span>
        </div>
      </div>
    </div>
  );
};
