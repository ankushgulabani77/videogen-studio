import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

export const StatCounter: React.FC<{
  endValue: number;
  prefix?: string;
  suffix?: string;
  label: string;
  from?: number;
}> = ({ endValue, prefix = '', suffix = '', label, from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const value = interpolate(localFrame, [0, 40], [0, endValue], { extrapolateRight: 'clamp' }) as unknown as number;
  const appear = spring({ frame: localFrame, fps, config: { damping: 18, stiffness: 200 } });

  return (
    <div
      style={{
        position: 'absolute',
        top: 70,
        right: 80,
        zIndex: 20,
        transform: `scale(${appear}) translateY(${(1 - appear) * -16}px)`,
        opacity: appear,
        backgroundColor: 'rgba(255, 255, 255, 0.22)',
        backdropFilter: 'blur(30px) saturate(190%)',
        WebkitBackdropFilter: 'blur(30px) saturate(190%)',
        borderRadius: 20,
        padding: '20px 32px',
        boxShadow: 'none',
        border: '2px solid rgba(255, 255, 255, 0.65)',
        borderLeft: '6px solid #FF6B4A',
        textAlign: 'left',
        minWidth: 280,
      }}
    >
      <div
        style={{
          fontFamily: 'Inter, -apple-system, sans-serif',
          fontWeight: 900,
          fontSize: 58,
          color: '#FFFFFF',
          letterSpacing: '-0.02em',
          lineHeight: 1.1,
          textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)',
        }}
      >
        <span style={{ color: '#FF6B4A' }}>{prefix}{value.toFixed(0)}</span>{suffix}
      </div>
      <div
        style={{
          fontFamily: 'Inter, -apple-system, sans-serif',
          fontWeight: 900,
          fontSize: 22,
          color: '#FFFFFF',
          marginTop: 6,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          textShadow: '0 1px 4px rgba(0, 0, 0, 0.5)',
        }}
      >
        {label}
      </div>
    </div>
  );
};
