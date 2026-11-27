import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface TactileStepBadgeProps {
  label: string;
  variant?: 'step' | 'alert' | 'success' | 'code';
  sublabel?: string;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center-top';
}

export const TactileStepBadge: React.FC<TactileStepBadgeProps> = ({
  label,
  variant = 'step',
  sublabel,
  position = 'top-left',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const getVariantStyles = () => {
    switch (variant) {
      case 'alert':
        return {
          bg: 'rgba(239, 68, 68, 0.18)',
          border: '1.5px solid rgba(239, 68, 68, 0.65)',
          color: '#EF4444',
          accent: '#EF4444',
        };
      case 'success':
        return {
          bg: 'rgba(16, 185, 129, 0.18)',
          border: '1.5px solid rgba(16, 185, 129, 0.65)',
          color: '#10B981',
          accent: '#10B981',
        };
      case 'code':
        return {
          bg: 'rgba(56, 189, 248, 0.18)',
          border: '1.5px solid rgba(56, 189, 248, 0.65)',
          color: '#38BDF8',
          accent: '#38BDF8',
        };
      default:
        return {
          bg: 'rgba(217, 119, 87, 0.18)',
          border: '1.5px solid rgba(217, 119, 87, 0.65)',
          color: '#D97757',
          accent: '#D97757',
        };
    }
  };

  const getPositionStyles = (): React.CSSProperties => {
    switch (position) {
      case 'top-right':
        return { top: 60, right: 80 };
      case 'bottom-left':
        return { bottom: 80, left: 80 };
      case 'bottom-right':
        return { bottom: 80, right: 80 };
      case 'center-top':
        return { top: 60, left: '50%', transform: 'translateX(-50%)' };
      default:
        return { top: 60, left: 80 };
    }
  };

  const vStyles = getVariantStyles();

  return (
    <div
      style={{
        position: 'absolute',
        ...getPositionStyles(),
        zIndex: 40,
        opacity: entrance,
        transform: `${getPositionStyles().transform || ''} translateY(${interpolate(entrance, [0, 1], [-20, 0])}px)`,
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif',
      }}
    >
      <div
        style={{
          background: 'rgba(10, 14, 25, 0.90)',
          border: vStyles.border,
          boxShadow: '0 12px 36px rgba(0, 0, 0, 0.80)',
          borderRadius: 14,
          padding: '14px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          backdropFilter: 'blur(12px)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: vStyles.accent,
              boxShadow: `0 0 10px ${vStyles.accent}`,
            }}
          />
          <span
            style={{
              fontSize: 20,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            {label}
          </span>
        </div>
        {sublabel && (
          <div
            style={{
              fontSize: 15,
              fontWeight: 600,
              color: vStyles.color,
              letterSpacing: '0.04em',
              paddingLeft: 20,
            }}
          >
            {sublabel}
          </div>
        )}
      </div>
    </div>
  );
};
