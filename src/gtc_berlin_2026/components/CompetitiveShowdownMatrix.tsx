import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { NvidiaLogo, GoogleLogo, AwsLogo, AppleLogo } from './BrandLogos';
import { E, SPR } from '../../shared/motion';

export interface CompetitorColumn {
  name: string;
  logo: React.ReactNode;
  fp4Compute: string;
  interconnect: string;
  cloudFreedom: string;
  softwareEcosystem: string;
  isHero?: boolean;
}

const DEFAULT_COMPETITORS: CompetitorColumn[] = [
  {
    name: 'NVIDIA RUBIN NVL72',
    logo: <NvidiaLogo size={28} />,
    fp4Compute: '1.44 EXAFLOPS',
    interconnect: '3,600 GB/S NVLINK 6',
    cloudFreedom: 'ANY CLOUD + ON-PREM',
    softwareEcosystem: 'CUDA / OPENSHELL',
    isHero: true,
  },
  {
    name: 'GOOGLE TPU V6',
    logo: <GoogleLogo size={26} />,
    fp4Compute: '0.38 EXAFLOPS',
    interconnect: '4.8 TB/S ICI FABRIC',
    cloudFreedom: 'LOCKED TO GCP',
    softwareEcosystem: 'JAX / XLA COMPILER',
  },
  {
    name: 'AWS TRAINIUM 2',
    logo: <AwsLogo size={32} />,
    fp4Compute: '0.42 EXAFLOPS',
    interconnect: '800 GB/S EFA',
    cloudFreedom: 'LOCKED TO AWS EC2',
    softwareEcosystem: 'NEURON SDK',
  },
  {
    name: 'APPLE M-SERIES',
    logo: <AppleLogo size={24} />,
    fp4Compute: '0.05 EXAFLOPS',
    interconnect: 'ULTRAFUSION (ON-DIE)',
    cloudFreedom: 'LOCAL WORKSTATION',
    softwareEcosystem: 'MLX / COREML',
  },
];

export interface CompetitiveShowdownMatrixProps {
  durationInFrames?: number;
  competitors?: CompetitorColumn[];
  style?: React.CSSProperties;
}

/**
 * CompetitiveShowdownMatrix
 * Broadcast-grade split-screen comparison (NVIDIA Rubin NVL72 vs Google TPU v6 vs AWS Trainium 2 vs Apple M-series).
 * 
 * Rules Enforced:
 * - Anti-AI Design: Zero neon glows, zero CSS blur(), grounded matte shadow.
 * - Mobile-First Readability: Large bold metrics, authentic brand marks, labels at 16px-28px.
 * - Anti-Covering Law: Docked at bottom: 180px, Dave2D transparent minimalist spec table, keeping documentary footage visible.
 * - Tight Lifespan Discipline: 145f (4.83s) default, spring entrance and E.exit decay.
 * - Cinetic Motion: Spring entrance, staggered row arrivals, smooth exit.
 */
export const CompetitiveShowdownMatrix: React.FC<CompetitiveShowdownMatrixProps> = ({
  durationInFrames = 145,
  competitors = DEFAULT_COMPETITORS,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const enterSpring = spring({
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
  const cardY = interpolate(enterSpring, [0, 1], [30, 0]) + exitProgress * 30;

  const rows = [
    { label: 'PEAK FP4 COMPUTE', key: 'fp4Compute' as const },
    { label: 'INTERCONNECT SPEED', key: 'interconnect' as const },
    { label: 'DEPLOYMENT FREEDOM', key: 'cloudFreedom' as const },
    { label: 'SOFTWARE MATURITY', key: 'softwareEcosystem' as const },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: 80,
        right: 80,
        backgroundColor: 'rgba(8, 12, 22, 0.94)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderLeft: '6px solid #76B900',
        borderRadius: 12,
        padding: '24px 32px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        opacity: cardOpacity,
        transform: `translateY(${cardY}px)`,
        zIndex: 50,
        ...style,
      }}
    >
      {/* Title Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
          paddingBottom: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <NvidiaLogo size={28} />
          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 28,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
            }}
          >
            FRONTIER AI HARDWARE SHOWDOWN
          </span>
        </div>
        <span
          style={{
            fontFamily: 'Space Mono, monospace',
            fontSize: 16,
            fontWeight: 700,
            color: '#76B900',
            letterSpacing: '0.1em',
          }}
        >
          ACT 5 VERDICT MATRIX
        </span>
      </div>

      {/* Grid Table */}
      <div style={{ display: 'grid', gridTemplateColumns: '260px repeat(4, 1fr)', gap: 12, alignItems: 'center' }}>
        {/* Header Row: Logos & Names */}
        <div />
        {competitors.map((comp) => (
          <div
            key={comp.name}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 6,
              padding: '8px 12px',
              backgroundColor: comp.isHero ? 'rgba(118, 185, 0, 0.14)' : 'rgba(255, 255, 255, 0.04)',
              borderRadius: 8,
              border: comp.isHero ? '1px solid rgba(118, 185, 0, 0.4)' : '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            {comp.logo}
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 16,
                fontWeight: 800,
                color: comp.isHero ? '#76B900' : '#FFFFFF',
                letterSpacing: '0.02em',
                textAlign: 'center',
              }}
            >
              {comp.name}
            </span>
          </div>
        ))}

        {/* Metric Rows */}
        {rows.map((row, rIdx) => {
          const rowDelay = 8 + rIdx * 5;
          const rowProgress = interpolate(frame, [rowDelay, rowDelay + 12], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: E.outSoft,
          });

          return (
            <React.Fragment key={row.key}>
              {/* Row Label */}
              <div
                style={{
                  fontFamily: 'Space Mono, monospace',
                  fontSize: 16,
                  fontWeight: 700,
                  color: 'rgba(255, 255, 255, 0.8)',
                  letterSpacing: '0.06em',
                  opacity: rowProgress,
                }}
              >
                {row.label}
              </div>

              {/* Competitor Values */}
              {competitors.map((comp) => (
                <div
                  key={`${comp.name}-${row.key}`}
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 18,
                    fontWeight: comp.isHero ? 800 : 600,
                    color: comp.isHero ? '#76B900' : '#E2E8F0',
                    textAlign: 'center',
                    padding: '8px 4px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                    opacity: rowProgress,
                  }}
                >
                  {comp[row.key]}
                </div>
              ))}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
