import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';

interface EditorialStatCalloutProps {
  prefix?: string;
  target: number;
  decimals?: number;
  suffix?: string;
  label: string;
}

/**
 * Direct-on-Footage Editorial Stat Counter (ankushskillmg Standard)
 * - ZERO floating cards, ZERO glass containers, ZERO neon glow
 * - Razor-sharp tabular numbers counting up over 22 frames
 */
export const EditorialStatCallout: React.FC<EditorialStatCalloutProps> = ({
  prefix = '',
  target,
  decimals = 0,
  suffix = '',
  label,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const progress = interpolate(frame, [2, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const currentVal = target * progress;
  const formatted =
    decimals > 0
      ? currentVal.toFixed(decimals)
      : Math.round(currentVal).toLocaleString('en-US');

  return (
    <div
      style={{
        position: 'absolute',
        top: 68,
        left: 70,
        zIndex: 55,
        opacity,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
      }}
    >
      <div
        style={{
          fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
          fontSize: '86px',
          fontWeight: 900,
          lineHeight: 0.95,
          letterSpacing: '-0.03em',
          fontVariantNumeric: 'tabular-nums',
          color: '#FFFFFF',
          textShadow: '0 2px 10px rgba(0, 0, 0, 0.95), 0 6px 28px rgba(0, 0, 0, 0.85)',
        }}
      >
        <span>{prefix}</span>
        <span>{formatted}</span>
        {suffix && <span style={{ color: '#EF4444' }}>{suffix}</span>}
      </div>

      <div
        style={{
          width: 240,
          height: 1,
          backgroundColor: 'rgba(255, 255, 255, 0.35)',
        }}
      />

      <div
        style={{
          fontFamily: "'JetBrains Mono', 'Inter', monospace",
          fontSize: '21px',
          fontWeight: 700,
          letterSpacing: '0.08em',
          color: 'rgba(255, 255, 255, 0.92)',
          textTransform: 'uppercase',
          textShadow: '0 2px 8px rgba(0, 0, 0, 0.95)',
        }}
      >
        {label}
      </div>
    </div>
  );
};
