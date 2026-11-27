// src/ai-cancer-detection/components/ClockTickOverlay.tsx
// Persistent stopwatch + accelerating tick sound during tension beats

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { AI_CANCER } from '../AIDetectionDesignSystem';

export const ClockTickOverlay: React.FC<{
  showTimecode?: boolean;
  tension?: 'normal' | 'rising' | 'critical'; // controls tick speed
  color?: string;
}> = ({ showTimecode = true, tension = 'normal', color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tickColor = color || (tension === 'critical' ? AI_CANCER.colors.criticalRed : AI_CANCER.colors.lifeGreen);

  // Tick interval shrinks as tension rises = classic thriller countdown-accelerate
  const tickInterval = {
    normal: fps,           // 1 tick/sec
    rising: Math.floor(fps * 0.6),   // faster
    critical: Math.floor(fps * 0.3), // very fast, anxious
  }[tension];

  const isTickFrame = frame % tickInterval < 1;
  const framesSinceTick = frame % tickInterval;
  const pulse = interpolate(framesSinceTick, [0, 2, tickInterval], [1, 0.3, 0], {
    extrapolateRight: 'clamp',
  });

  const totalSeconds = Math.floor(frame / fps);
  const ms = Math.floor(((frame % fps) / fps) * 100);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 999 }}>
      {isTickFrame && (
        <div
          data-sfx={tension === 'critical' ? 'clock_tick_fast' : 'clock_tick_mechanical'}
          data-time={(frame / fps).toFixed(2)}
          style={{ opacity: 0 }}
        />
      )}

      {showTimecode && (
        <div
          style={{
            position: 'absolute',
            bottom: 24,
            right: 24,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'rgba(5,7,10,0.75)',
            padding: '8px 16px',
            borderRadius: 8,
            border: `1px solid ${tickColor}55`,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: tickColor,
              opacity: 0.4 + pulse * 0.6,
              boxShadow: `0 0 ${6 + pulse * 14}px ${tickColor}`,
              transform: `scale(${1 + pulse * 0.7})`,
            }}
          />
          <div
            style={{
              fontFamily: AI_CANCER.fonts.data,
              fontSize: 15,
              letterSpacing: '0.05em',
              color: tickColor,
              fontWeight: 700,
            }}
          >
            {String(Math.floor(totalSeconds / 60)).padStart(2, '0')}:
            {String(totalSeconds % 60).padStart(2, '0')}.{String(ms).padStart(2, '0')}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
