import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

// Conforms strictly to ankushskillmg: Pattern 2 (Clean Corner Attribution)
// ZERO BOXES. ZERO BOUNCE/SHAKE. ZERO HEAVY SHADOWS. PURE ROCK-SOLID TYPOGRAPHY.

interface DirectFootageBadgeProps {
  label: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  color?: string;
  sublabel?: string;
}

export const DirectFootageBadge: React.FC<DirectFootageBadgeProps> = ({
  label,
  position = 'bottom-right',
  color = '#FFFFFF',
  sublabel,
}) => {
  const frame = useCurrentFrame();

  // Clean rock-solid linear fade (no bouncy spring or translateY shake)
  const opacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Clean corner placement
  const posStyle: React.CSSProperties =
    position === 'bottom-right'
      ? { bottom: 50, right: 60, textAlign: 'right' }
      : position === 'bottom-left'
      ? { bottom: 50, left: 60, textAlign: 'left' }
      : position === 'top-left'
      ? { top: 50, left: 60, textAlign: 'left' }
      : { top: 195, right: 53, textAlign: 'right' }; // Docks cleanly 13px below Channel Bug

  return (
    <div
      style={{
        position: 'absolute',
        zIndex: 45,
        opacity,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        ...posStyle,
      }}
    >
      <div
        style={{
          fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
          fontSize: '20px',
          fontWeight: 800,
          letterSpacing: '0.08em',
          color,
          textTransform: 'uppercase',
          lineHeight: 1.15,
          textShadow: '0 2px 8px rgba(0, 0, 0, 0.9), 0 4px 20px rgba(0, 0, 0, 0.7)',
        }}
      >
        {label}
      </div>

      {sublabel && (
        <div
          style={{
            fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
            fontSize: '15px',
            fontWeight: 600,
            letterSpacing: '0.06em',
            color: 'rgba(255, 255, 255, 0.85)',
            textTransform: 'uppercase',
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.9), 0 4px 20px rgba(0, 0, 0, 0.7)',
          }}
        >
          {sublabel}
        </div>
      )}
    </div>
  );
};
