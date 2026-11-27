import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
  Img,
  staticFile,
} from 'remotion';

export interface SubscribeCalloutPillProps {
  durationInFrames?: number;
  promptText?: string;
}

/**
 * SubscribeCalloutPill
 * Elite documentary subscribe callout for Dreams Untold.
 * - Non-intrusive lower dock (strictly above 160px YouTube CC safe zone at bottom: 180px)
 * - Authentic glowing Dreams Untold channel emblem with channel_logo.png
 * - Animated cursor gliding in and clicking SUBSCRIBE -> SUBSCRIBED
 * - Notification bell ring with expanding acoustic soundwave ripples
 * - High-contrast frosted glass standard with Nvidia Emerald green accent
 * - Smooth spring entrance and clean exit
 */
export const SubscribeCalloutPill: React.FC<SubscribeCalloutPillProps> = ({
  durationInFrames = 120, // 4.0 seconds @ 30fps
  promptText = 'Investigative Tech Documentaries',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring (frames 0 to 20)
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  // Exit transition in final 16 frames
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(
    frame,
    [exitStart, durationInFrames],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.in(Easing.quad),
    }
  );

  const opacity = enterSpring * (1 - exitProgress);
  const translateY = (1 - enterSpring) * 35 + exitProgress * 40;

  // Subscribe button click animation (frame 30 to 36)
  const isSubscribed = frame >= 34;
  const subBtnSquash =
    frame >= 31 && frame <= 37
      ? interpolate(frame, [31, 34, 37], [1, 0.88, 1])
      : 1;

  // Bell click animation (frame 56 to 62)
  const isBellActive = frame >= 59;
  const bellRingAngle =
    frame >= 58
      ? Math.sin((frame - 58) * 2.2) * 16 * Math.exp(-(frame - 58) * 0.12)
      : 0;

  // Soundwave ripple on bell ring
  const waveProgress = frame >= 58 ? (frame - 58) / 22 : 0;
  const waveRadius = interpolate(waveProgress, [0, 1], [14, 45], {
    extrapolateRight: 'clamp',
  });
  const waveOpacity = interpolate(waveProgress, [0, 0.3, 1], [0, 0.85, 0], {
    extrapolateRight: 'clamp',
  });

  // Cursor trajectory:
  // Starts lower-right, glides to SUBSCRIBE at f=30, clicks, moves to Bell at f=56, clicks, glides away
  const cursorX = interpolate(
    frame,
    [0, 28, 34, 52, 58, 80],
    [520, 435, 435, 550, 550, 620],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );
  const cursorY = interpolate(
    frame,
    [0, 28, 34, 52, 58, 80],
    [90, 36, 36, 36, 36, 95],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );
  const cursorScale =
    (frame >= 31 && frame <= 36) || (frame >= 56 && frame <= 61) ? 0.82 : 1;
  const cursorOpacity = interpolate(
    frame,
    [6, 20, 75, 86],
    [0, 1, 1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180, // Strictly above 160px YouTube CC safe zone
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 80,
      }}
    >
      <div
        style={{
          position: 'relative',
          opacity,
          transform: `translateY(${translateY}px)`,
          backgroundColor: 'rgba(10, 15, 29, 0.94)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1.5px solid rgba(255, 255, 255, 0.22)',
          borderLeft: '5px solid #76B900', // Authentic Nvidia emerald accent
          borderRadius: 9999,
          padding: '12px 28px',
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
        }}
      >
        {/* Authentic Dreams Untold Channel Emblem */}
        <div
          style={{
            width: 50,
            height: 50,
            borderRadius: '50%',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            border: '2px solid rgba(255, 255, 255, 0.75)',
            backgroundColor: '#000000',
            boxShadow: '0 0 20px rgba(118, 185, 0, 0.4)',
          }}
        >
          <Img
            src={staticFile('nvidia_semiconductor/assets/images/channel_logo.png')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>

        {/* Channel Info & Prompt */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: 18,
                fontFamily: 'Inter, system-ui, sans-serif',
                letterSpacing: '0.02em',
              }}
            >
              Dreams Untold
            </span>
            {/* Verified Checkmark Badge */}
            <svg width="17" height="17" viewBox="0 0 24 24" fill="#76B900">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
          </div>
          <span
            style={{
              color: 'rgba(255, 255, 255, 0.85)',
              fontSize: 13,
              fontWeight: 500,
              fontFamily: 'Space Mono, monospace',
              letterSpacing: '0.03em',
            }}
          >
            {promptText}
          </span>
        </div>

        {/* Subscribe Button */}
        <div
          style={{
            transform: `scale(${subBtnSquash})`,
            padding: '9px 22px',
            borderRadius: 9999,
            backgroundColor: isSubscribed
              ? 'rgba(30, 41, 59, 0.95)'
              : '#EF4444',
            color: '#FFFFFF',
            fontWeight: 800,
            fontSize: 14,
            letterSpacing: '0.08em',
            fontFamily: 'Inter, system-ui, sans-serif',
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            border: isSubscribed
              ? '1.5px solid rgba(255, 255, 255, 0.35)'
              : 'none',
            boxShadow: isSubscribed ? 'none' : '0 4px 14px rgba(239, 68, 68, 0.5)',
            transition: 'background-color 0.2s ease',
          }}
        >
          {isSubscribed ? (
            <>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#76B900">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
              </svg>
              <span>SUBSCRIBED</span>
            </>
          ) : (
            <span>SUBSCRIBE</span>
          )}
        </div>

        {/* Bell Icon & Wave */}
        <div
          style={{
            position: 'relative',
            width: 38,
            height: 38,
            borderRadius: '50%',
            backgroundColor: isBellActive
              ? 'rgba(118, 185, 0, 0.25)'
              : 'rgba(255, 255, 255, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `rotate(${bellRingAngle}deg)`,
            border: isBellActive ? '1px solid #76B900' : 'none',
          }}
        >
          {/* Bell SVG */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill={isBellActive ? '#76B900' : 'rgba(255, 255, 255, 0.85)'}
          >
            <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z" />
          </svg>

          {/* Soundwave expanding ripple */}
          {frame >= 58 && (
            <div
              style={{
                position: 'absolute',
                width: waveRadius * 2,
                height: waveRadius * 2,
                borderRadius: '50%',
                border: '1.5px solid #76B900',
                opacity: waveOpacity,
                pointerEvents: 'none',
              }}
            />
          )}
        </div>

        {/* Realistic Click Cursor */}
        <div
          style={{
            position: 'absolute',
            left: cursorX,
            top: cursorY,
            transform: `scale(${cursorScale})`,
            opacity: cursorOpacity,
            pointerEvents: 'none',
            zIndex: 99,
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            style={{
              filter: 'drop-shadow(0 2px 5px rgba(0, 0, 0, 0.7))',
            }}
          >
            <path
              d="M3 3L10.07 20.97L13.58 13.58L20.97 10.07L3 3Z"
              fill="#FFFFFF"
              stroke="#000000"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
