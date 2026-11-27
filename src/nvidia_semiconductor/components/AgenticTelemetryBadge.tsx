import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface AgenticTelemetryBadgeProps {
  primaryMetric: string;
  subLabel: string;
  badgeTag?: string;
  accentColor?: string;
  durationInFrames?: number;
}

export const AgenticTelemetryBadge: React.FC<AgenticTelemetryBadgeProps> = ({
  primaryMetric,
  subLabel,
  badgeTag = 'AI ACCELERATED',
  accentColor = '#76B900', // NVIDIA green
  durationInFrames = 105, // 3.5s @ 30fps
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const enterSpring = spring({
    frame,
    fps,
    config: { stiffness: 220, damping: 18 },
  });

  // Exit interpolation in final 14 frames
  const exitProgress = interpolate(
    frame,
    [durationInFrames - 14, durationInFrames],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const translateY = interpolate(enterSpring, [0, 1], [35, 0]) - exitProgress * 15;
  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * (1 - exitProgress);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180, // Strictly clears 160px YouTube CC safe zone!
        left: 80,
        transform: `translateY(${translateY}px)`,
        opacity,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 24,
        padding: '18px 32px',
        backgroundColor: 'rgba(10, 15, 29, 0.90)',
        backdropFilter: 'blur(14px)',
        border: '1.5px solid rgba(255, 255, 255, 0.16)',
        borderLeft: `6px solid ${accentColor}`,
        borderRadius: 16,
        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.65), 0 0 30px rgba(118, 185, 0, 0.15)',
        zIndex: 55,
      }}
    >
      {/* Active Pulse Pill */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          backgroundColor: `${accentColor}18`,
          padding: '8px 16px',
          borderRadius: 24,
          border: `1px solid ${accentColor}40`,
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            backgroundColor: accentColor,
            boxShadow: `0 0 10px ${accentColor}`,
          }}
        />
        <span
          style={{
            color: accentColor,
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            fontWeight: 800,
            fontSize: 16,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          {badgeTag}
        </span>
      </div>

      {/* Main Metric & Sub-label */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span
          style={{
            color: '#FFFFFF',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontWeight: 900,
            fontSize: 34,
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
          }}
        >
          {primaryMetric}
        </span>
        <span
          style={{
            color: '#94A3B8',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            fontWeight: 600,
            fontSize: 18,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          {subLabel}
        </span>
      </div>
    </div>
  );
};
