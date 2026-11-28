import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

// Mobile-First High-Contrast Antigravity Badge (>= 30px label / 22px sublabel)
// Readable cleanly on both smartphone screens and desktop, over light White Theme UI and dark B-roll.

interface AgMobileBadgeProps {
  label: string;
  sublabel?: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  color?: string;
}

export const AgMobileBadge: React.FC<AgMobileBadgeProps> = ({
  label,
  sublabel,
  position = 'bottom-left',
  color = '#FFFFFF',
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });

  const posStyle: React.CSSProperties =
    position === 'bottom-right'
      ? { bottom: 42, right: 54, textAlign: 'right', alignItems: 'flex-end' }
      : position === 'bottom-left'
      ? { bottom: 42, left: 54, textAlign: 'left', alignItems: 'flex-start' }
      : position === 'top-left'
      ? { top: 44, left: 54, textAlign: 'left', alignItems: 'flex-start' }
      : { top: 196, right: 54, textAlign: 'right', alignItems: 'flex-end' };

  return (
    <div
      style={{
        position: 'absolute',
        zIndex: 45,
        opacity,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        ...posStyle,
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(15, 23, 42, 0.90)',
          border: '2px solid rgba(59, 130, 246, 0.55)',
          borderRadius: 14,
          padding: '12px 22px',
          boxShadow: '0 14px 34px rgba(2, 6, 23, 0.42)',
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        <div
          style={{
            fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
            fontSize: '30px',
            fontWeight: 800,
            letterSpacing: '0.04em',
            color,
            textTransform: 'uppercase',
            lineHeight: 1.12,
          }}
        >
          {label}
        </div>
        {sublabel && (
          <div
            style={{
              fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              fontSize: '21px',
              fontWeight: 600,
              letterSpacing: '0.04em',
              color: '#93C5FD',
              textTransform: 'uppercase',
              lineHeight: 1.15,
            }}
          >
            {sublabel}
          </div>
        )}
      </div>
    </div>
  );
};
