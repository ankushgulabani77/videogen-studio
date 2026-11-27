import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface KineticStatDuelBadgeProps {
  durationInFrames?: number;
}

export const KineticStatDuelBadge: React.FC<KineticStatDuelBadgeProps> = ({
  durationInFrames = 120, // 4.0s @ 30fps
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

  const translateY = interpolate(enterSpring, [0, 1], [40, 0]) - exitProgress * 15;
  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * (1 - exitProgress);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180, // Safe zone clearance
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        transform: `translateY(${translateY}px)`,
        opacity,
        zIndex: 55,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          padding: '20px 40px',
          backgroundColor: 'rgba(10, 15, 29, 0.92)',
          backdropFilter: 'blur(16px)',
          border: '1.5px solid rgba(255, 255, 255, 0.16)',
          borderRadius: 20,
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7)',
        }}
      >
        {/* Left: CPU Traditional Cluster */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                color: '#EF4444',
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: '0.1em',
              }}
            >
              TRADITIONAL CPU FARM
            </span>
          </div>
          <span
            style={{
              color: '#F87171',
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 38,
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
            }}
          >
            40,000 SERVERS · 35 MW
          </span>
        </div>

        {/* VS Divider */}
        <div
          style={{
            padding: '8px 16px',
            borderRadius: 20,
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.18)',
            color: '#E2E8F0',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            fontSize: 16,
            fontWeight: 800,
          }}
        >
          VS
        </div>

        {/* Right: cuLitho GPU Nodes */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                color: '#76B900',
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: '0.1em',
              }}
            >
              NVIDIA cuLitho (40X FASTER)
            </span>
          </div>
          <span
            style={{
              color: '#A3E635',
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 38,
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              textShadow: '0 0 20px rgba(163, 230, 53, 0.4)',
            }}
          >
            500 GPU NODES · 5 MW
          </span>
        </div>
      </div>
    </div>
  );
};
