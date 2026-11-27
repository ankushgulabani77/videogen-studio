import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLORS } from '../../lib/constants';

interface Props {
  title:    string;
  subtitle?: string;
  delay?:   number;
  accent?:  string;
}

export const SectionTitle: React.FC<Props> = ({ title, subtitle, delay = 0, accent = COLORS.accent }) => {
  const frame   = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p       = spring({ frame: frame - delay, fps, config: { damping: 18, stiffness: 80 } });
  const slideX  = interpolate(p, [0, 1], [-60, 0]);
  const scaleX  = interpolate(p, [0, 1], [0, 1]);

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: 6,
      transform: `translateX(${slideX}px)`, opacity: p,
    }}>
      {/* Animated underline */}
      <div style={{
        width: 220 * scaleX, height: 2, background: accent,
        borderRadius: 1, marginBottom: 4,
        boxShadow: `0 0 12px ${accent}`,
      }} />

      <h2 style={{
        fontFamily: 'Space Grotesk, sans-serif',
        fontSize: 34, fontWeight: 800, color: COLORS.text,
        letterSpacing: '-0.02em', margin: 0, lineHeight: 1.1,
        textTransform: 'uppercase',
      }}>
        {title}
      </h2>

      {subtitle && (
        <p style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 12, color: COLORS.textMuted,
          letterSpacing: '0.08em', margin: 0,
        }}>
          {subtitle}
        </p>
      )}
    </div>
  );
};
