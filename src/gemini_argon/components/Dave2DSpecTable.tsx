import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPR } from '../../shared/motion';
import { GoogleGLogo } from './BrandLogos';

export interface SpecRow {
  label: string;
  value: string;
  subvalue?: string;
  isHighlight?: boolean;
  competitorValue?: string;
}

export interface Dave2DSpecTableProps {
  title?: string;
  subtitle?: string;
  category?: string;
  rows: SpecRow[];
  startFrame?: number;
  durationInFrames?: number;
  columnAHeader?: string;
  columnBHeader?: string;
  isComparison?: boolean;
  style?: React.CSSProperties;
}

/**
 * Dave2DSpecTable
 * Transparent frosted Dave2D minimalist spec table.
 * Adheres strictly to the Anti-AI Design Doctrine and Anti-Covering Law (<20% screen area).
 * Features clean 1px hairline horizontal divider rules and staggered calm spring reveals.
 */
export const Dave2DSpecTable: React.FC<Dave2DSpecTableProps> = ({
  title = 'GEMINI 4 ARGON SPECIFICATION',
  subtitle,
  category = 'SYSTEM ARCHITECTURE',
  rows,
  startFrame = 0,
  durationInFrames = 130,
  columnAHeader = 'GEMINI 4 ARGON',
  columnBHeader = 'FRONTIER STANDARD',
  isComparison = false,
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // Header spring entrance
  const headerSpring = spring({
    frame: localFrame,
    fps,
    config: SPR.calm,
  });

  // Smooth exit slide & fade
  const exitProgress = interpolate(
    localFrame,
    [durationInFrames - 16, durationInFrames],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const tableOpacity = headerSpring * (1 - exitProgress);
  const tableTranslateY = interpolate(exitProgress, [0, 1], [0, -14]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: '50%',
        transform: `translateX(-50%) translateY(${tableTranslateY}px)`,
        width: isComparison ? 1220 : 1080,
        zIndex: 50,
        pointerEvents: 'none',
        opacity: tableOpacity,
        display: 'flex',
        flexDirection: 'column',
        background: 'rgba(8, 12, 22, 0.88)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: 16,
        padding: '24px 36px 20px 36px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        backdropFilter: 'blur(16px)',
        fontFamily: 'Inter, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Table Header Zone */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: 14,
          borderBottom: '1px solid rgba(255, 255, 255, 0.16)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <GoogleGLogo size={32} />
          <div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: '#8AB4F8',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              {category}
            </div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
              }}
            >
              {title}
            </div>
          </div>
        </div>

        {isComparison ? (
          <div style={{ display: 'flex', gap: 48, marginRight: 16 }}>
            <div
              style={{
                fontSize: 16,
                fontWeight: 800,
                color: '#8AB4F8',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                width: 220,
                textAlign: 'right',
              }}
            >
              {columnAHeader}
            </div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: '#64748B',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                width: 200,
                textAlign: 'right',
              }}
            >
              {columnBHeader}
            </div>
          </div>
        ) : subtitle ? (
          <div
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: '#94A3B8',
            }}
          >
            {subtitle}
          </div>
        ) : null}
      </div>

      {/* Table Rows with Staggered Calm Reveals */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {rows.map((row, index) => {
          const rowDelay = 4 + index * 4;
          const rowFrame = Math.max(0, localFrame - rowDelay);
          const rowSpring = spring({
            frame: rowFrame,
            fps,
            config: SPR.calm,
          });

          const isLast = index === rows.length - 1;

          return (
            <div
              key={index}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 0',
                borderBottom: isLast ? 'none' : '1px solid rgba(255, 255, 255, 0.08)',
                opacity: rowSpring,
                transform: `translateY(${interpolate(rowSpring, [0, 1], [10, 0])}px)`,
              }}
            >
              {/* Left Label */}
              <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                <span
                  style={{
                    fontSize: 24,
                    fontWeight: 700,
                    color: row.isHighlight ? '#FFFFFF' : '#CBD5E1',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {row.label}
                </span>
                {row.subvalue && (
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 500,
                      color: '#64748B',
                      marginTop: 2,
                    }}
                  >
                    {row.subvalue}
                  </span>
                )}
              </div>

              {/* Right Values */}
              {isComparison ? (
                <div style={{ display: 'flex', gap: 48, alignItems: 'center' }}>
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 900,
                      color: row.isHighlight ? '#34A853' : '#8AB4F8',
                      fontVariantNumeric: 'tabular-nums',
                      letterSpacing: '-0.02em',
                      width: 220,
                      textAlign: 'right',
                    }}
                  >
                    {row.value}
                  </div>
                  <div
                    style={{
                      fontSize: 26,
                      fontWeight: 700,
                      color: '#64748B',
                      fontVariantNumeric: 'tabular-nums',
                      width: 200,
                      textAlign: 'right',
                    }}
                  >
                    {row.competitorValue || '—'}
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    fontSize: 34,
                    fontWeight: 900,
                    color: row.isHighlight ? '#34A853' : '#FFFFFF',
                    fontVariantNumeric: 'tabular-nums',
                    letterSpacing: '-0.02em',
                    textShadow: '0 2px 10px rgba(0,0,0,0.6)',
                  }}
                >
                  {row.value}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
