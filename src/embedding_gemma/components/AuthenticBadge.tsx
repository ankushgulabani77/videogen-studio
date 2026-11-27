import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { COLOR_BORDER, COLOR_WHITE } from '../constants';

export const AuthenticBadge: React.FC<{
  label: string;
  dotColor?: string;
  sourceDate?: string;
}> = ({
  label,
  dotColor = '#10B981',
  sourceDate = 'OCTOBER 6, 2026',
}) => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.12) * 0.3 + 0.7;

  return (
    <div
      style={{
        position: 'absolute',
        top: 44,
        left: 56,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '9px 18px',
        backgroundColor: 'rgba(6, 12, 26, 0.82)',
        backdropFilter: 'blur(16px)',
        borderRadius: 24,
        border: `1px solid ${COLOR_BORDER}`,
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        zIndex: 50,
      }}
    >
      <div
        style={{
          width: 9,
          height: 9,
          borderRadius: '50%',
          backgroundColor: dotColor,
          opacity: pulse,
          boxShadow: `0 0 12px ${dotColor}`,
        }}
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: '1.2px',
            color: COLOR_WHITE,
            textTransform: 'uppercase',
          }}
        >
          {label}
        </span>
        {sourceDate && (
          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 10,
              fontWeight: 500,
              letterSpacing: '0.8px',
              color: '#38BDF8',
            }}
          >
            {sourceDate}
          </span>
        )}
      </div>
    </div>
  );
};
