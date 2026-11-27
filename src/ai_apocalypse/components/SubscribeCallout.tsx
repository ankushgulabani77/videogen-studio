import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, spring, Img, staticFile } from 'remotion';

interface SubscribeCalloutProps {
  enterFrame?: number;
  durationInFrames?: number;
}

export const SubscribeCallout: React.FC<SubscribeCalloutProps> = ({
  enterFrame = 0,
  durationInFrames = 120,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rel = frame - enterFrame;

  if (rel < 0 || rel > durationInFrames) {
    return null;
  }

  // Entrance Spring (0-16 frames): slides up smoothly from bottom
  const enterSpring = spring({
    frame: rel,
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  const translateY = interpolate(enterSpring, [0, 1], [40, 0]);
  const enterOpacity = interpolate(rel, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Exit Dissolve (last 16 frames): slides down and fades out
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitOpacity = interpolate(rel, [exitStart, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitTranslate = interpolate(rel, [exitStart, durationInFrames], [0, 20], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const finalOpacity = enterOpacity * exitOpacity;
  const finalTranslateY = translateY + exitTranslate;

  // Subscribe Click Event at relative frame 42 (~1.4s in)
  const clickFrame = 42;
  const isSubscribed = rel >= clickFrame;

  // Snappy button push scale on click
  const clickSpring = spring({
    frame: Math.max(0, rel - clickFrame),
    fps,
    config: { damping: 12, stiffness: 260 },
  });
  const buttonScale =
    rel >= clickFrame && rel < clickFrame + 14
      ? interpolate(clickSpring, [0, 0.5, 1], [1.0, 0.9, 1.0])
      : 1.0;

  // Bell ring wobble after subscribe (decaying sine wave)
  const bellWobble = isSubscribed
    ? Math.sin((rel - clickFrame) * 0.85) * Math.max(0, 1 - (rel - clickFrame) / 28) * 18
    : 0;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 185, // Safely clear of YouTube 160px bottom safe zone
        left: '50%',
        transform: `translateX(-50%) translateY(${finalTranslateY}px)`,
        opacity: finalOpacity,
        zIndex: 100,
        pointerEvents: 'none',
      }}
    >
      {/* Liquid Glass Pill Container */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          padding: '12px 28px 12px 16px',
          backgroundColor: 'rgba(6, 12, 26, 0.85)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: '5px solid #FF6B4A',
          borderRadius: 999,
          boxShadow: '0 12px 36px rgba(0, 0, 0, 0.75)',
        }}
      >
        {/* Official Dreams Untold Glowing Brain/Circuit Logo */}
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: '50%',
            overflow: 'hidden',
            border: '2px solid #FF6B4A',
            boxShadow: '0 0 16px rgba(255, 107, 74, 0.65)',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#000000',
          }}
        >
          <Img
            src={staticFile('images/channel_logo.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Channel Typography */}
        <div style={{ display: 'flex', flexDirection: 'column', marginRight: 8 }}>
          <div
            style={{
              fontFamily: "'Impact', 'Bebas Neue', 'Inter', sans-serif",
              fontWeight: 900,
              fontSize: 20,
              color: '#FFFFFF',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.85)',
            }}
          >
            Dreams Untold
          </div>
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontWeight: 700,
              fontSize: 11,
              color: '#D97706',
              letterSpacing: '1.5px',
              marginTop: 2,
              textTransform: 'uppercase',
              textShadow: '0 1px 4px rgba(0, 0, 0, 0.8)',
            }}
          >
            Investigative Documentaries
          </div>
        </div>

        {/* Animated Subscribe Button (Pure Vector SVG) */}
        <div
          style={{
            transform: `scale(${buttonScale})`,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: isSubscribed ? '10px 22px' : '11px 26px',
            backgroundColor: isSubscribed ? 'rgba(255, 255, 255, 0.18)' : '#FF6B4A',
            border: isSubscribed
              ? '1.5px solid rgba(255, 255, 255, 0.60)'
              : '1.5px solid rgba(255, 255, 255, 0.85)',
            borderRadius: 999,
            transition: 'background-color 0.2s ease',
            boxShadow: isSubscribed ? 'none' : '0 4px 18px rgba(255, 107, 74, 0.45)',
          }}
        >
          {isSubscribed ? (
            <>
              {/* SVG Checkmark */}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 900,
                  fontSize: 14,
                  color: '#FFFFFF',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                }}
              >
                Subscribed
              </span>
              {/* SVG Bell with ringing wobble */}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="#FF6B4A"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                style={{
                  transform: `rotate(${bellWobble}deg)`,
                  transformOrigin: 'top center',
                  marginLeft: 2,
                }}
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </>
          ) : (
            <>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 900,
                  fontSize: 14,
                  color: '#FFFFFF',
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                }}
              >
                Subscribe
              </span>
              {/* SVG Bell */}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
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
