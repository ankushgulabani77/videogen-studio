import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Img, staticFile } from 'remotion';

export const DreamsUntoldCornerReminder: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance slide in (frames 0 to 20)
  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  // Exit slide out (frames 155 to 180)
  const exit = spring({
    frame: frame - 155,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  // Click spring at frame 68
  const clickSpring = spring({
    frame: frame - 68,
    fps,
    config: { damping: 12, stiffness: 220 },
  });

  const isSubscribed = frame >= 70;
  const clickScale = frame >= 68 && frame < 82 ? interpolate(clickSpring, [0, 0.5, 1], [1.0, 0.90, 1.0]) : 1.0;

  // Bell ring wobble after subscribe (decaying sine wave)
  const bellWobble = isSubscribed
    ? Math.sin((frame - 70) * 0.85) * Math.max(0, 1 - (frame - 70) / 30) * 16
    : 0;

  // Opacity & Translation
  const opacity = interpolate(entrance, [0, 1], [0, 1]) * interpolate(exit, [0, 1], [1, 0]);
  const translateX = interpolate(entrance, [0, 1], [-80, 0]) + interpolate(exit, [0, 1], [0, -80]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 55,
        left: 60,
        transform: `translateX(${translateX}px) scale(${clickScale})`,
        opacity,
        zIndex: 50,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          padding: '8px 18px 8px 10px',
          borderRadius: 36,
          backgroundColor: 'rgba(7, 12, 22, 0.85)',
          backdropFilter: 'blur(25px) saturate(180%)',
          WebkitBackdropFilter: 'blur(25px) saturate(180%)',
          border: '1.5px solid rgba(255, 255, 255, 0.45)',
          borderLeft: '5px solid #FF6B4A',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.65)',
        }}
      >
        {/* Official Channel Logo & Brand Mark */}
        <div style={{ display: 'flex', alignItems: 'center', padding: '0 4px' }}>
          <Img
            src={staticFile('images/channel_watermark_tight.png')}
            style={{
              height: 40,
              width: 'auto',
              objectFit: 'contain',
              filter: 'drop-shadow(0 0 10px rgba(255, 107, 74, 0.55))',
            }}
          />
        </div>

        {/* Animated Subscribe Button */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: isSubscribed ? '7px 16px' : '7px 18px',
            borderRadius: 24,
            backgroundColor: isSubscribed ? 'rgba(255, 255, 255, 0.16)' : '#FF6B4A',
            border: isSubscribed ? '1.5px solid rgba(255, 255, 255, 0.55)' : '1.5px solid rgba(255, 255, 255, 0.85)',
            boxShadow: isSubscribed ? 'none' : '0 4px 16px rgba(255, 107, 74, 0.45)',
          }}
        >
          {isSubscribed ? (
            <>
              {/* Checkmark SVG */}
              <svg
                width="15"
                height="15"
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
                  color: '#FFFFFF',
                  fontSize: 13,
                  fontWeight: 900,
                  letterSpacing: '0.06em',
                  fontFamily: 'Space Mono, monospace',
                  textTransform: 'uppercase',
                }}
              >
                SUBSCRIBED
              </span>
              {/* Ringing Bell SVG */}
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="#FF6B4A"
                stroke="#FFFFFF"
                strokeWidth="1.8"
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
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span
                style={{
                  color: '#FFFFFF',
                  fontSize: 13,
                  fontWeight: 900,
                  letterSpacing: '0.06em',
                  fontFamily: 'Space Mono, monospace',
                  textTransform: 'uppercase',
                  textShadow: '0 1px 3px rgba(0,0,0,0.5)',
                }}
              >
                SUBSCRIBE
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
