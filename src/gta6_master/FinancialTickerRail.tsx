import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';

interface FinancialTickerRailProps {
  tag: string;
  entity: string;
  primary_metric: string;
  delta: string;
  delta_positive?: boolean;
  rows: { label: string; value: string; accent?: boolean }[];
  footer_banner?: string;
}

/**
 * Bloomberg Markets Split-Screen Left Ticker Rail
 * Modeled directly on b_380.png ("Bloomberg Tech: Intraday Take-Two Interactive")
 */
export const FinancialTickerRail: React.FC<FinancialTickerRailProps> = ({
  tag,
  entity,
  primary_metric,
  delta,
  delta_positive = true,
  rows,
  footer_banner,
}) => {
  const frame = useCurrentFrame();

  const slideX = interpolate(frame, [0, 14], [-420, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const opacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 48,
        bottom: footer_banner ? 110 : 48,
        left: 48,
        width: 440,
        zIndex: 55,
        opacity,
        transform: `translateX(${slideX}px)`,
        pointerEvents: 'none',
        backgroundColor: 'rgba(17, 21, 29, 0.94)',
        borderTop: '4px solid #EF4444',
        borderRight: '1px solid rgba(255, 255, 255, 0.14)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
        borderLeft: '1px solid rgba(255, 255, 255, 0.14)',
        boxShadow: '0 24px 56px rgba(0, 0, 0, 0.78)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '28px 30px',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Tag Header */}
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: '0.1em',
            color: 'rgba(255, 255, 255, 0.85)',
            textTransform: 'uppercase',
          }}
        >
          {tag}
        </div>

        {/* Entity Highlighter Block (Bloomberg Amber/Sunset Orange Header) */}
        <div
          style={{
            background: 'linear-gradient(90deg, #D97706 0%, #EA580C 100%)',
            padding: '14px 18px',
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 32,
            fontWeight: 900,
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            color: '#090D15',
            textTransform: 'uppercase',
          }}
        >
          {entity}
        </div>

        {/* Primary Number */}
        <div
          style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 64,
            fontWeight: 900,
            letterSpacing: '-0.03em',
            color: '#FFFFFF',
            fontVariantNumeric: 'tabular-nums',
            lineHeight: 1.0,
            marginTop: 8,
          }}
        >
          {primary_metric}
        </div>

        {/* Delta Indicator */}
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 28,
            fontWeight: 800,
            color: delta_positive ? '#22C55E' : '#EF4444',
            paddingBottom: 18,
            borderBottom: '1px solid rgba(255, 255, 255, 0.15)',
          }}
        >
          {delta}
        </div>

        {/* Breakdown Metric Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 6 }}>
          {rows.map((r) => (
            <div
              key={r.label}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                paddingBottom: 12,
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 18,
                  fontWeight: 700,
                  color: 'rgba(255, 255, 255, 0.72)',
                  textTransform: 'uppercase',
                }}
              >
                {r.label}
              </span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 22,
                  fontWeight: 800,
                  color: r.accent ? '#FF9E64' : '#FFFFFF',
                }}
              >
                {r.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Strip */}
      {footer_banner && (
        <div
          style={{
            backgroundColor: '#E5E7EB',
            color: '#090D15',
            padding: '10px 14px',
            fontFamily: "'Inter', sans-serif",
            fontSize: 18,
            fontWeight: 900,
            letterSpacing: '0.03em',
            textTransform: 'uppercase',
            borderLeft: '6px solid #10B981',
          }}
        >
          {footer_banner}
        </div>
      )}
    </div>
  );
};
