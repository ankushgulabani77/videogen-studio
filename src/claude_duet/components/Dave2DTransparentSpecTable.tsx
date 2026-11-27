import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { E, Roll, SPR } from '../../shared/motion';
import { ClaudeSparkLogo, OpenAILogo } from './BrandLogos';

export interface SpecTableRow {
  label: string;
  duetValue?: string;
  value?: string;
  competitorValue?: string;
  highlightDuet?: boolean;
  isHighlight?: boolean;
}

export interface SpecItem {
  label: string;
  value: string;
  isHighlight?: boolean;
}

export interface Dave2DTransparentSpecTableProps {
  startFrame?: number;
  durationInFrames?: number;
  title?: string;
  columnAHeader?: string;
  columnBHeader?: string;
  rows?: SpecTableRow[];
  specs?: SpecItem[];
  style?: React.CSSProperties;
}

/**
 * Dave2DTransparentSpecTable
 * 
 * PRO YOUTUBER SPEC STANDARD (Dave2D Minimalist Spec Table):
 * - Clean dark frosted backing (<18% screen area).
 * - Crisp 1px hairline horizontal divider rules.
 * - Staggered row reveals using calm spring physics.
 * - Supports both 2-column Key-Value Specs and 3-column Head-to-Head Comparison.
 */
export const Dave2DTransparentSpecTable: React.FC<Dave2DTransparentSpecTableProps> = ({
  startFrame = 0,
  durationInFrames: propDuration,
  title = 'FRONTIER AGENT ARCHITECTURE',
  columnAHeader,
  columnBHeader,
  rows,
  specs,
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps, durationInFrames: configDuration } = useVideoConfig();

  const durationInFrames = propDuration ?? configDuration;

  if (currentFrame < startFrame || currentFrame >= startFrame + durationInFrames) {
    return null;
  }

  const localFrame = currentFrame - startFrame;

  // Header spring entrance
  const headerSpring = spring({
    frame: localFrame,
    fps,
    config: SPR.calm,
  });

  const exitProgress = interpolate(
    localFrame,
    [durationInFrames - 14, durationInFrames],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const tableOpacity = interpolate(headerSpring, [0, 1], [0, 1]) * (1 - exitProgress);
  const tableY = interpolate(exitProgress, [0, 1], [0, -16]);

  // Normalize data into render items
  const isKeyValueMode = !!specs || (!columnBHeader && rows && rows.every(r => !r.competitorValue));
  const items = specs || (rows?.map(r => ({
    label: r.label,
    value: r.value || r.duetValue || '',
    isHighlight: r.isHighlight || r.highlightDuet,
  })) ?? []);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: '50%',
        transform: `translateX(-50%) translateY(${tableY}px)`,
        width: isKeyValueMode ? 1080 : 1240,
        zIndex: 50,
        pointerEvents: 'none',
        opacity: tableOpacity,
        display: 'flex',
        flexDirection: 'column',
        background: 'rgba(8, 12, 22, 0.88)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.16)',
        borderRadius: 16,
        padding: '20px 28px',
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.75)',
        ...style,
      }}
    >
      {/* Table Title Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255, 255, 255, 0.28)',
          paddingBottom: 8,
          marginBottom: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ClaudeSparkLogo size={20} />
          <span
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#FFFFFF',
            }}
          >
            {title}
          </span>
        </div>
        <span
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#D97757',
            background: 'rgba(217, 119, 87, 0.15)',
            border: '1px solid rgba(217, 119, 87, 0.35)',
            padding: '4px 10px',
            borderRadius: 6,
          }}
        >
          OFFICIAL ANTHROPIC API METRICS
        </span>
      </div>

      {/* Render Key-Value Rows */}
      {isKeyValueMode ? (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {items.map((item, idx) => {
            const rowSpring = spring({
              frame: localFrame - idx * 3,
              fps,
              config: SPR.calm,
            });
            const rowOpacity = interpolate(rowSpring, [0, 1], [0, 1]);

            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 0',
                  borderBottom: idx < items.length - 1 ? '1px solid rgba(255, 255, 255, 0.10)' : 'none',
                  opacity: rowOpacity,
                }}
              >
                <span
                  style={{
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    fontSize: 16,
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                    color: 'rgba(255, 255, 255, 0.70)',
                    textTransform: 'uppercase',
                  }}
                >
                  {item.label}
                </span>
                <span
                  style={{
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    fontSize: 18,
                    fontWeight: item.isHighlight ? 900 : 700,
                    letterSpacing: '0.02em',
                    color: item.isHighlight ? '#00F0FF' : '#FFFFFF',
                  }}
                >
                  {item.value}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        /* Render 3-Column Comparison */
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.2fr 1fr 1fr',
              padding: '6px 0',
              borderBottom: '1px solid rgba(255, 255, 255, 0.18)',
              color: 'rgba(255, 255, 255, 0.50)',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            <span>CAPABILITY</span>
            <span style={{ color: '#D97757' }}>{columnAHeader || 'CLAUDE SONNET 3.5'}</span>
            <span>{columnBHeader || 'OPENAI OPERATOR'}</span>
          </div>
          {rows?.map((row, idx) => {
            const rowSpring = spring({
              frame: localFrame - idx * 3,
              fps,
              config: SPR.calm,
            });
            const rowOpacity = interpolate(rowSpring, [0, 1], [0, 1]);

            return (
              <div
                key={idx}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.2fr 1fr 1fr',
                  padding: '9px 0',
                  borderBottom: idx < rows.length - 1 ? '1px solid rgba(255, 255, 255, 0.08)' : 'none',
                  opacity: rowOpacity,
                  fontSize: 16,
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                }}
              >
                <span style={{ fontWeight: 700, color: 'rgba(255, 255, 255, 0.85)' }}>{row.label}</span>
                <span style={{ fontWeight: 800, color: '#00F0FF' }}>{row.duetValue || row.value}</span>
                <span style={{ color: 'rgba(255, 255, 255, 0.65)' }}>{row.competitorValue || '—'}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
