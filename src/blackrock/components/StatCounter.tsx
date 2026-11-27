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

  const value = interpolate(localFrame, [0, 40], [0, endValue], { extrapolateRight: 'clamp' });
  const appear = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 180 } });

  return (
    <div
      style={{
        position: 'absolute',
        top: 70,
        right: 80,
        zIndex: 20,
        transform: `scale(${appear}) translateY(${(1 - appear) * -20}px)`,
        opacity: appear,
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: '20px 32px',
        boxShadow: '0 14px 40px -8px rgba(0, 0, 0, 0.2), 0 2px 8px rgba(0,0,0,0.06)',
        border: '1px solid rgba(37, 99, 235, 0.15)',
        borderTop: '4px solid #2563EB',
        textAlign: 'right',
        minWidth: 280,
      }}
    >
      <div
        style={{
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          fontWeight: 900,
          fontSize: 54,
          color: '#2563EB',
          letterSpacing: '-0.03em',
          lineHeight: 1.1,
        }}
      >
        {prefix}{value.toFixed(0)}{suffix}
      </div>
      <div
        style={{
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          fontWeight: 600,
          fontSize: 16,
          color: '#64748B',
          marginTop: 6,
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
        }}
      >
        {label}
      </div>
    </div>
  );
};
