import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';

const Scene2Content: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // --- Entrance Flash (Frames 0-15) ---
  const flashOpacity = interpolate(frame, [0, 15], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // --- Card Entrance Spring (Starts Frame 20) ---
  const cardSpring = spring({
    frame: frame - 20,
    fps,
    config: { damping: 14, stiffness: 180 },
  });
  const cardScale = interpolate(cardSpring, [0, 1], [0.8, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cardOpacity = interpolate(cardSpring, [0, 0.3, 1], [0, 0.5, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // --- Avatar Pulse Glow ---
  const avatarPulse = 0.4 + 0.6 * Math.sin(frame * 0.1);

  // --- Subscriber Glitch Logic ---
  let subCount = '0';
  if (frame < 100) {
    // Alternate every 5 frames (approx 5 times per second at 24fps)
    subCount = frame % 10 > 5 ? '1' : '0';
  }

  // --- Grid Animation ---
  const gridDrift = (frame * 0.15) % 20;

  return (
    <AbsoluteFill style={{ background: '#FAFAFA', width, height, overflow: 'hidden' }}>
      {/* --- Background Cyan Dot Grid --- */}
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          transform: `translate(${-gridDrift}px, ${-gridDrift}px)`,
          pointerEvents: 'none',
          opacity: 0.08,
        }}
      >
        <defs>
          <pattern id="gridPatternWhite" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="0.75" fill="#00F3FF" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gridPatternWhite)" />
      </svg>

      {/* --- Centerpiece Card --- */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: `translate(-50%, -50%) scale(${cardScale})`,
          opacity: cardOpacity,
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 28,
          padding: '28px 40px',
          background: '#11131A',
          borderRadius: 16,
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 20px 50px rgba(0, 243, 255, 0.15)',
          pointerEvents: 'none',
        }}
      >
        {/* Avatar */}
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            background: '#00FF66',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexShrink: 0,
            boxShadow: `0 0 ${20 + 30 * avatarPulse}px #00FF66, 0 0 ${40 + 60 * avatarPulse}px #00FF66`,
          }}
        >
          <span
            style={{
              fontFamily: 'Impact, "Arial Black", sans-serif',
              fontSize: 36,
              fontWeight: 900,
              color: '#FFFFFF',
              lineHeight: 1,
              textShadow: '0 0 10px rgba(0,0,0,0.3)',
            }}
          >
            N
          </span>
        </div>

        {/* Text Column */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 6 }}>
          <span
            style={{
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              fontSize: 32,
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: '-0.01em',
              lineHeight: 1.2,
            }}
          >
            New Channel
          </span>
          <span
            style={{
              fontFamily: '"JetBrains Mono", "Fira Code", monospace',
              fontSize: 24,
              fontWeight: 500,
              color: '#888888',
              lineHeight: 1.2,
              whiteSpace: 'nowrap',
            }}
          >
            {subCount} Subscribers
          </span>
        </div>
      </div>

      {/* --- Flash Overlay (Top Layer) --- */}
      <AbsoluteFill
        style={{
          background: '#FFFFFF',
          opacity: flashOpacity,
          pointerEvents: 'none',
          zIndex: 100,
        }}
      />
    </AbsoluteFill>
  );
};

export const Scene2 = Scene2Content;
