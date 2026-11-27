import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export interface LiveDemoPillProps {
  demoNumber: number;
  totalDemos?: number;
  title: string;
  subMetric: string;
  badgeColor?: string;
  durationInFrames?: number;
}

export const LiveDemoPill: React.FC<LiveDemoPillProps> = ({
  demoNumber,
  totalDemos = 4,
  title,
  subMetric,
  badgeColor = '#10B981',
  durationInFrames = 420,
}) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const isNarrow = width <= 1080;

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

  const translateY = interpolate(enterSpring, [0, 1], [40, 0]) - exitProgress * 20;
  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * (1 - exitProgress);

  // Pulsing live indicator
  const pulse = (Math.sin(frame / 6) + 1) / 2;

  return (
    <div
      style={{
        position: 'absolute',
        top: isNarrow ? 120 : 60,
        left: isNarrow ? '50%' : 80,
        transform: isNarrow
          ? `translateX(-50%) translateY(${translateY}px)`
          : `translateY(${translateY}px)`,
        width: isNarrow ? '92%' : 'auto',
        maxWidth: isNarrow ? 960 : 'none',
        opacity,
        display: 'flex',
        alignItems: 'center',
        gap: isNarrow ? 14 : 20,
        padding: isNarrow ? '12px 20px' : '16px 28px',
        backgroundColor: 'rgba(10, 15, 29, 0.88)',
        backdropFilter: 'blur(12px)',
        border: `1.5px solid rgba(255, 255, 255, 0.15)`,
        borderLeft: `5px solid ${badgeColor}`,
        borderRadius: 14,
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6)',
        zIndex: 50,
      }}
    >
      {/* Live Indicator Pill */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          backgroundColor: 'rgba(239, 68, 68, 0.2)',
          padding: '6px 14px',
          borderRadius: 20,
          border: '1px solid rgba(239, 68, 68, 0.4)',
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            backgroundColor: '#EF4444',
            opacity: 0.4 + pulse * 0.6,
          }}
        />
        <span
          style={{
            color: '#EF4444',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            fontWeight: 800,
            fontSize: 16,
            letterSpacing: '0.1em',
          }}
        >
          DEMO {demoNumber} OF {totalDemos}
        </span>
      </div>

      {/* Demo Name & Sub-metric */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span
          style={{
            color: '#FFFFFF',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontWeight: 800,
            fontSize: isNarrow ? 22 : 28,
            letterSpacing: '-0.01em',
          }}
        >
          {title}
        </span>
        <span
          style={{
            color: '#94A3B8',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            fontWeight: 600,
            fontSize: isNarrow ? 14 : 18,
            letterSpacing: '0.04em',
          }}
        >
          {subMetric}
        </span>
      </div>
    </div>
  );
};
