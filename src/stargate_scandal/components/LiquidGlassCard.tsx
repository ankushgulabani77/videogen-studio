import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { TOKENS } from '../types';

interface LiquidGlassCardProps {
  category?: string;
  badge?: string;
  title: string;
  subtitle?: string;
  metrics?: { label: string; value: string; color?: string }[];
  children?: React.ReactNode;
  top?: number;
  left?: number;
  width?: number;
  delay?: number;
}

export const LiquidGlassCard: React.FC<LiquidGlassCardProps> = ({
  category,
  badge,
  title,
  subtitle,
  metrics,
  children,
  top = 80,
  left = 90,
  width = 680,
  delay = 10,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 130 },
  });

  if (frame < delay) return null;

  const translateY = interpolate(entrance, [0, 1], [30, 0]);
  const scale = interpolate(entrance, [0, 1], [0.96, 1]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left,
        width,
        backgroundColor: TOKENS.GLASS_BG,
        backdropFilter: 'blur(30px) saturate(190%)',
        WebkitBackdropFilter: 'blur(30px) saturate(190%)',
        border: TOKENS.GLASS_BORDER,
        borderLeft: '6px solid ' + TOKENS.PEACH,
        borderRadius: 16,
        padding: '26px 32px',
        transform: 'translateY(' + translateY + 'px) scale(' + scale + ')',
        opacity,
        boxShadow: 'none',
        zIndex: 10,
      }}
    >
      {/* Category Pills Header */}
      {(category || badge) && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          {category && (
            <span
              style={{
                backgroundColor: TOKENS.PEACH,
                color: TOKENS.TEXT_WHITE,
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: '1px',
                padding: '4px 12px',
                borderRadius: 20,
                textTransform: 'uppercase',
                textShadow: '0 1px 4px rgba(0,0,0,0.5)',
              }}
            >
              {category}
            </span>
          )}
          {badge && (
            <span
              style={{
                backgroundColor: TOKENS.GLASS_PILL,
                color: TOKENS.TEXT_WHITE,
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.8px',
                padding: '4px 12px',
                borderRadius: 20,
                border: '1px solid rgba(255, 255, 255, 0.4)',
                textShadow: '0 1px 4px rgba(0,0,0,0.5)',
              }}
            >
              {badge}
            </span>
          )}
        </div>
      )}

      {/* Main Title */}
      <h1
        style={{
          margin: 0,
          color: TOKENS.TEXT_WHITE,
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          fontSize: 38,
          fontWeight: 900,
          letterSpacing: '-0.5px',
          lineHeight: 1.15,
          textShadow: '0 2px 12px rgba(0,0,0,0.85)',
        }}
      >
        {title}
      </h1>

      {/* Subtitle */}
      {subtitle && (
        <p
          style={{
            margin: '12px 0 0 0',
            color: TOKENS.TEXT_MUTED,
            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
            fontSize: 18,
            fontWeight: 500,
            lineHeight: 1.45,
            textShadow: '0 2px 8px rgba(0,0,0,0.75)',
          }}
        >
          {subtitle}
        </p>
      )}

      {/* Optional Metrics Grid */}
      {metrics && metrics.length > 0 && (
        <div
          style={{
            marginTop: 20,
            paddingTop: 16,
            borderTop: '1px solid rgba(255, 255, 255, 0.25)',
            display: 'grid',
            gridTemplateColumns: 'repeat(' + metrics.length + ', 1fr)',
            gap: 16,
          }}
        >
          {metrics.map((m, idx) => (
            <div key={idx}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: 'rgba(255, 255, 255, 0.7)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.8px',
                }}
              >
                {m.label}
              </div>
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 900,
                  color: m.color || TOKENS.TEXT_WHITE,
                  fontFamily: 'Inter, sans-serif',
                  marginTop: 2,
                  textShadow: '0 2px 10px rgba(0,0,0,0.8)',
                }}
              >
                {m.value}
              </div>
            </div>
          ))}
        </div>
      )}

      {children}
    </div>
  );
};

