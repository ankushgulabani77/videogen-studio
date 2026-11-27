import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

export const ClockTickOverlay: React.FC<{
  showTimecode?: boolean;
  tickColor?: string;
}> = ({ showTimecode = true, tickColor = '#00E5A0' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalSeconds = Math.floor(frame / fps);
  const ms = Math.floor(((frame % fps) / fps) * 100);
  const secondsIntoCurrentTick = frame % fps;

  // Tick pulse: sharp flash on every whole second, decays fast
  const tickPulse = interpolate(secondsIntoCurrentTick, [0, 3, fps], [1, 0.3, 0], {
    extrapolateRight: 'clamp',
  });

  // Frame data marker fires a "sfx" hook every exact second
  const isExactTickFrame = frame % fps === 0;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 999 }}>
      {isExactTickFrame && (
        <div data-sfx="clock_tick_mechanical" data-time={totalSeconds} style={{ opacity: 0 }} />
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
            background: 'rgba(5,7,10,0.85)',
            backdropFilter: 'blur(12px)',
            padding: '8px 16px',
            borderRadius: 8,
            border: `1px solid ${tickColor}55`,
            boxShadow: `0 8px 24px rgba(0,0,0,0.6), 0 0 15px ${tickColor}20`,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: tickColor,
              opacity: 0.4 + tickPulse * 0.6,
              boxShadow: `0 0 ${6 + tickPulse * 12}px ${tickColor}`,
              transform: `scale(${1 + tickPulse * 0.6})`,
            }}
          />
          <div
            style={{
              fontFamily: '"JetBrains Mono", "Courier New", monospace',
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
