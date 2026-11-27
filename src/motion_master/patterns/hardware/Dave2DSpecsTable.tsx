import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';
import { SPR } from '../../shared/motion';

export interface SpecTableRow {
  category: string;
  competitorValue: string;
  competitorSub?: string;
  subjectValue: string;
  subjectSub?: string;
  isWinning?: boolean;
}

export interface Dave2DSpecsTableProps {
  theme?: MotionTheme;
  title?: string;
  subtitle?: string;
  competitorName?: string;
  competitorPrice?: string;
  subjectName?: string;
  subjectPrice?: string;
  rows?: SpecTableRow[];
  durationInFrames?: number;
  style?: React.CSSProperties;
}

const DEFAULT_ROWS: SpecTableRow[] = [
  {
    category: 'STARTING PRICE',
    competitorValue: '$1,999',
    competitorSub: '18GB Unified RAM Base',
    subjectValue: '$1,599',
    subjectSub: '32GB Unified RAM Base',
    isWinning: true,
  },
  {
    category: 'DISPLAY PANEL',
    competitorValue: 'Liquid Retina XDR',
    competitorSub: 'Mini-LED · 120Hz · 1000 nits',
    subjectValue: 'Tandem OLED XDR',
    subjectSub: 'Dual-Stack OLED · 1600 nits',
    isWinning: true,
  },
  {
    category: 'PEAK MEMORY BW',
    competitorValue: '150 GB/s',
    competitorSub: 'LPDDR5-6400 Subsystem',
    subjectValue: '300 GB/s',
    subjectSub: 'LPDDR5X-8533 Subsystem (2x)',
    isWinning: true,
  },
  {
    category: 'THUNDERBOLT I/O',
    competitorValue: 'Thunderbolt 4',
    competitorSub: '40 Gbps Bi-directional',
    subjectValue: 'Thunderbolt 5',
    subjectSub: '120 Gbps Boost Bandwidth',
    isWinning: true,
  },
  {
    category: 'BATTERY ENDURANCE',
    competitorValue: '18.2 Hours',
    competitorSub: 'Web & Video Playback',
    subjectValue: '24.5 Hours',
    subjectSub: 'Continuous Pro Workload',
    isWinning: true,
  },
];

export const Dave2DSpecsTable: React.FC<Dave2DSpecsTableProps> = ({
  theme = THEMES.dave2dMatte,
  title = 'DAVE2D SPECIFICATION MATRIX',
  subtitle = 'HEAD-TO-HEAD HARDWARE BENCHMARKS & VALUE VERDICT',
  competitorName = 'MacBook Pro M4',
  competitorPrice = '$1,999 Base',
  subjectName = 'MacBook Pro M5 Max',
  subjectPrice = '$1,599 Disruption',
  rows = DEFAULT_ROWS,
  durationInFrames = 135,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isLight = theme.isLight;

  // Master Entrance Spring
  const entrance = spring({
    frame,
    fps,
    config: SPR.smooth,
  });

  // Exit transition in final 14 frames (Anti-freeze rule)
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Continuous subtle camera push & drift
  const scale = interpolate(entrance, [0, 1], [0.94, 1.0]) * (1 + (frame / durationInFrames) * 0.02) * (1 - exitProgress * 0.04);
  const translateY = interpolate(entrance, [0, 1], [30, 0]) - (frame / durationInFrames) * 8 - exitProgress * 20;
  const opacity = interpolate(entrance, [0, 0.4, 1], [0, 0.8, 1]) * (1 - exitProgress);

  // Styling tokens
  const dividerColor = isLight ? 'rgba(0, 0, 0, 0.12)' : 'rgba(255, 255, 255, 0.14)';
  const headerBg = isLight ? 'rgba(0, 0, 0, 0.04)' : 'rgba(255, 255, 255, 0.04)';
  const winningPillBg = isLight ? 'rgba(0, 113, 227, 0.12)' : 'rgba(6, 182, 212, 0.15)';
  const winningPillBorder = isLight ? '1px solid rgba(0, 113, 227, 0.35)' : '1px solid rgba(6, 182, 212, 0.45)';

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: theme.bgGradient || theme.bg,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: theme.fontSans,
        color: theme.textPrimary,
        opacity,
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* Background Studio Ambient Lighting */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 1000,
          height: 600,
          background: isLight
            ? 'radial-gradient(circle, rgba(0, 113, 227, 0.08) 0%, transparent 70%)'
            : `radial-gradient(circle, ${theme.accentGlow || 'rgba(6, 182, 212, 0.18)'} 0%, transparent 75%)`,
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      {/* Main Dave2D Container: 100% Transparent / Frosted Minimalist Footprint */}
      <div
        style={{
          position: 'relative',
          width: 1320,
          transform: `scale(${scale}) translateY(${translateY}px)`,
          zIndex: 20,
        }}
      >
        {/* Table Header Pill & Title */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: 28,
            paddingBottom: 16,
            borderBottom: `2px solid ${dividerColor}`,
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: 6,
                  background: winningPillBg,
                  border: winningPillBorder,
                  fontSize: 12,
                  fontWeight: 800,
                  color: theme.accent,
                  letterSpacing: 1.5,
                }}
              >
                DAVE2D VERDICT
              </span>
              <span style={{ fontSize: 13, fontWeight: 700, color: theme.textMuted, letterSpacing: 1.2 }}>
                {subtitle}
              </span>
            </div>
            <div
              style={{
                fontSize: 38,
                fontWeight: 900,
                letterSpacing: -0.8,
                color: theme.textPrimary,
              }}
            >
              {title}
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: theme.textMuted, letterSpacing: 1.5 }}>
              MOBILE-FIRST 32PX+ SPEC RATIO
            </span>
          </div>
        </div>

        {/* 3-Column Header Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '360px 1fr 1fr',
            padding: '14px 24px',
            backgroundColor: headerBg,
            borderRadius: 12,
            marginBottom: 10,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: 1.5,
            color: theme.textMuted,
            textTransform: 'uppercase',
          }}
        >
          <div>SPECIFICATION</div>
          <div>
            {competitorName}{' '}
            <span style={{ fontSize: 13, fontWeight: 600, color: theme.textSecondary }}>
              ({competitorPrice})
            </span>
          </div>
          <div style={{ color: theme.accent, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>{subjectName}</span>
            <span
              style={{
                fontSize: 12,
                padding: '2px 8px',
                borderRadius: 4,
                backgroundColor: winningPillBg,
                border: winningPillBorder,
              }}
            >
              {subjectPrice}
            </span>
          </div>
        </div>

        {/* Staggered Rows (4-5 frames delay per row) */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {rows.map((row, index) => {
            const rowDelay = 8 + index * 5;
            const rowSpring = spring({
              frame: frame - rowDelay,
              fps,
              config: SPR.snappy,
            });

            const rowTranslateX = interpolate(rowSpring, [0, 1], [-25, 0]);
            const rowOpacity = interpolate(rowSpring, [0, 0.4, 1], [0, 0.8, 1]);

            return (
              <div
                key={row.category}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '360px 1fr 1fr',
                  alignItems: 'center',
                  padding: '18px 24px',
                  borderBottom: `1px solid ${dividerColor}`,
                  transform: `translateX(${rowTranslateX}px)`,
                  opacity: rowOpacity,
                }}
              >
                {/* Category Column */}
                <div>
                  <div
                    style={{
                      fontSize: 16,
                      fontWeight: 800,
                      color: theme.textSecondary,
                      letterSpacing: 1,
                      textTransform: 'uppercase',
                    }}
                  >
                    {row.category}
                  </div>
                </div>

                {/* Competitor Value Column */}
                <div>
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 800,
                      color: theme.textPrimary,
                      letterSpacing: -0.5,
                    }}
                  >
                    {row.competitorValue}
                  </div>
                  {row.competitorSub && (
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: theme.textMuted,
                        marginTop: 3,
                      }}
                    >
                      {row.competitorSub}
                    </div>
                  )}
                </div>

                {/* Subject Value Column (Highlighted in Accent) */}
                <div style={{ position: 'relative' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                    <span
                      style={{
                        fontSize: 34,
                        fontWeight: 900,
                        color: row.isWinning ? theme.accent : theme.textPrimary,
                        letterSpacing: -0.5,
                      }}
                    >
                      {row.subjectValue}
                    </span>
                    {row.isWinning && (
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 800,
                          padding: '2px 8px',
                          borderRadius: 4,
                          backgroundColor: winningPillBg,
                          border: winningPillBorder,
                          color: theme.accent,
                          letterSpacing: 1,
                        }}
                      >
                        WIN
                      </span>
                    )}
                  </div>
                  {row.subjectSub && (
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: row.isWinning ? theme.accentSecondary || theme.accent : theme.textMuted,
                        marginTop: 3,
                      }}
                    >
                      {row.subjectSub}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Dave2D Floating Matte Footer Telemetry */}
        <div
          style={{
            marginTop: 24,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 13,
            fontWeight: 700,
            color: theme.textMuted,
            letterSpacing: 1.2,
          }}
        >
          <span>1PX HAIRLINE MATRIX · ZERO VERTICAL BORDERS</span>
          <span style={{ color: theme.accent }}>TRANSPARENT MINIMALIST AESTHETIC</span>
        </div>
      </div>
    </div>
  );
};
