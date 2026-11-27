import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const BroadcastEndScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  const subtleDrift = interpolate(frame, [0, 240], [1.0, 1.03], {
    extrapolateRight: 'clamp',
  });

  // Cursor click animation at frame 50
  const clickSpring = spring({
    frame: frame - 45,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const isClicked = frame >= 50;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(5, 7, 13, 0.88)',
        backdropFilter: 'blur(20px)',
        transform: `scale(${subtleDrift})`,
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif',
        zIndex: 50,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          opacity: entrance,
          transform: `translateY(${interpolate(entrance, [0, 1], [30, 0])}px)`,
        }}
      >
        {/* Channel Emblem */}
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #D97757 0%, #10B981 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 20px 50px rgba(217, 119, 87, 0.40)',
            marginBottom: 24,
            fontSize: 48,
            fontWeight: 900,
            color: '#FFFFFF',
          }}
        >
          DU
        </div>

        <h1 style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF', margin: '0 0 8px 0', letterSpacing: '-0.02em' }}>
          DREAMS UNTOLD
        </h1>

        <p style={{ fontSize: 24, color: 'rgba(255, 255, 255, 0.65)', margin: '0 0 36px 0', letterSpacing: '0.04em' }}>
          Forensic Tech Breakdowns · Hardware & AI Deep Dives
        </p>

        {/* Subscribe Button & Bell */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              background: isClicked ? 'rgba(255, 255, 255, 0.15)' : '#EF4444',
              color: '#FFFFFF',
              fontSize: 24,
              fontWeight: 800,
              padding: '18px 48px',
              borderRadius: 40,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              boxShadow: isClicked ? 'none' : '0 12px 35px rgba(239, 68, 68, 0.50)',
              transform: `scale(${isClicked ? 0.96 : 1.0})`,
              transition: 'all 0.15s ease',
            }}
          >
            {isClicked ? '✓ SUBSCRIBED' : 'SUBSCRIBE'}
          </div>

          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              color: '#FBBF24',
            }}
          >
            🔔
          </div>
        </div>

        {/* Channel handle badge */}
        <div
          style={{
            marginTop: 32,
            fontSize: 18,
            fontWeight: 600,
            color: 'rgba(255, 255, 255, 0.45)',
            letterSpacing: '0.08em',
          }}
        >
          @DREAMSUNTOLDYT · NEW BREAKDOWNS WEEKLY
        </div>
      </div>
    </div>
  );
};
