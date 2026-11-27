import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  COLOR_BORDER,
  COLOR_CARD,
  COLOR_CYAN,
  COLOR_MUTED,
  COLOR_WHITE,
} from '../constants';

export const BottomCard: React.FC<{
  category: string;
  headline: string;
  body?: string;
  metric?: string;
  metricLabel?: string;
  accentColor?: string;
  delay?: number;
  exitFrame?: number;
}> = ({
  category,
  headline,
  body,
  metric,
  metricLabel,
  accentColor = COLOR_CYAN,
  delay = 5,
  exitFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < delay) return null;
  if (exitFrame && frame > exitFrame + 15) return null;

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 18,
      stiffness: 120,
      mass: 0.8,
    },
  });

  const exitProgress = exitFrame
    ? interpolate(frame, [exitFrame, exitFrame + 15], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  const translateY = interpolate(entrance, [0, 1], [40, 0]) + exitProgress * 30;
  const opacity = interpolate(entrance, [0, 1], [0, 1]) * (1 - exitProgress);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 175,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        opacity,
        width: '90%',
        maxWidth: 820,
        backgroundColor: COLOR_CARD,
        backdropFilter: 'blur(20px)',
        borderRadius: 16,
        border: `1px solid ${COLOR_BORDER}`,
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.5)',
        padding: '20px 28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 24,
        zIndex: 40,
      }}
    >
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div
          style={{
            fontFamily: 'Space Mono, monospace',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: '1.5px',
            color: accentColor,
            textTransform: 'uppercase',
          }}
        >
          {category}
        </div>
        <div
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 20,
            fontWeight: 800,
            color: COLOR_WHITE,
            lineHeight: 1.25,
          }}
        >
          {headline}
        </div>
        {body && (
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 14,
              fontWeight: 400,
              color: COLOR_MUTED,
              lineHeight: 1.4,
            }}
          >
            {body}
          </div>
        )}
      </div>

      {metric && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            borderLeft: `1px solid rgba(255,255,255,0.1)`,
            paddingLeft: 24,
            minWidth: 140,
          }}
        >
          <div
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 26,
              fontWeight: 800,
              color: accentColor,
              letterSpacing: '-0.5px',
            }}
          >
            {metric}
          </div>
          {metricLabel && (
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 11,
                fontWeight: 600,
                color: COLOR_MUTED,
                textTransform: 'uppercase',
                letterSpacing: '0.8px',
                textAlign: 'right',
              }}
            >
              {metricLabel}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
