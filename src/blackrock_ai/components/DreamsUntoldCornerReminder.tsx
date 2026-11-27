import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, spring, Img, staticFile } from 'remotion';

export const DreamsUntoldCornerReminder: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  // Entrance (0-20 frames), Hold (20-155 frames), Exit (155-180 frames)
  const slideX = interpolate(localFrame, [0, 20, 155, 180], [-80, 0, 0, -80], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(localFrame, [0, 16, 155, 178], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subscribe button click animation at frame 65
  const isSubscribed = localFrame >= 72;
  const clickSpring = spring({
    frame: Math.max(0, localFrame - 68),
    fps,
    config: { damping: 12, stiffness: 220 },
  });
  const buttonScale = localFrame >= 68 && localFrame < 82 ? interpolate(clickSpring, [0, 0.5, 1], [1.0, 0.90, 1.0]) : 1.0;

  // Bell ring wobble after subscribe
  const bellWobble = isSubscribed
    ? Math.sin((localFrame - 72) * 0.8) * Math.max(0, 1 - (localFrame - 72) / 25) * 16
    : 0;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 52,
        left: 52,
        zIndex: 50,
        opacity,
        transform: `translateX(${slideX}px)`,
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          padding: '14px 32px 14px 18px',
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(32px) saturate(200%)',
          WebkitBackdropFilter: 'blur(32px) saturate(200%)',
          border: '2px solid rgba(255, 255, 255, 0.65)',
          borderLeft: '6px solid #FF6B4A',
          borderRadius: 999,
          boxShadow: 'none',
        }}
      >
        {/* Channel Logo */}
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: '50%',
            overflow: 'hidden',
            border: '3px solid #FF6B4A',
            boxShadow: '0 0 18px rgba(255, 107, 74, 0.65)',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#000000',
          }}
        >
          <Img
            src={staticFile('blackrock/images/dreams_untold_logo.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Channel Info */}
        <div style={{ display: 'flex', flexDirection: 'column', marginRight: 10 }}>
          <div
            style={{
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 22,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.8)',
            }}
          >
            Dreams Untold
          </div>
          <div
            style={{
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 700,
              fontSize: 18,
              color: '#E2E8F0',
              letterSpacing: '0.01em',
              marginTop: 3,
              textShadow: '0 1px 4px rgba(0, 0, 0, 0.7)',
            }}
          >
            Support Deep-Dive Investigations
          </div>
        </div>

        {/* Animated Subscribe Button (Pure Vector SVG, No Emojis) */}
        <div
          style={{
            transform: `scale(${buttonScale})`,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: isSubscribed ? '12px 26px' : '13px 30px',
            backgroundColor: isSubscribed ? 'rgba(255, 255, 255, 0.25)' : '#FF6B4A',
            border: isSubscribed ? '2px solid rgba(255, 255, 255, 0.65)' : '2px solid rgba(255, 255, 255, 0.80)',
            borderRadius: 999,
            transition: 'background-color 0.25s ease',
            cursor: 'pointer',
            boxShadow: isSubscribed ? 'none' : '0 4px 20px rgba(255, 107, 74, 0.50)',
          }}
        >
          {isSubscribed ? (
            <>
              {/* SVG Checkmark */}
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span
                style={{
                  fontFamily: 'Inter, -apple-system, sans-serif',
                  fontWeight: 900,
                  fontSize: 19,
                  color: '#FFFFFF',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                Subscribed
              </span>
              {/* SVG Bell with subtle wobble */}
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="#FF6B4A"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                style={{ transform: `rotate(${bellWobble}deg)`, transformOrigin: 'top center', marginLeft: 2 }}
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </>
          ) : (
            <>
              <span
                style={{
                  fontFamily: 'Inter, -apple-system, sans-serif',
                  fontWeight: 900,
                  fontSize: 19,
                  color: '#FFFFFF',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                }}
              >
                Subscribe
              </span>
              {/* SVG Bell */}
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
