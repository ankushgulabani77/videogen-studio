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
import { GATES_THEME } from '../types';

export interface HookSubscribeCardProps {
  durationInFrames?: number;
}

/**
 * HookSubscribeCard
 * Top-tier creator subscribe call-to-action designed specifically for documentary hooks.
 * - Uses the authentic Dreams Untold channel logo
 * - Non-intrusive lower dock (strictly above the 160px YouTube safe zone)
 * - Animated vector cursor gliding in and clicking SUBSCRIBE -> SUBSCRIBED
 * - Notification bell ring with expanding soundwaves
 * - Zero shadows, clean frosted glass standard
 */
export const HookSubscribeCard: React.FC<HookSubscribeCardProps> = ({
  durationInFrames = 130,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring (frames 0 to 20)
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  // Exit transition (last 18 frames)
  const exitProgress = interpolate(
    frame,
    [durationInFrames - 18, durationInFrames],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.in(Easing.quad),
    }
  );

  const opacity = enterSpring * (1 - exitProgress);
  const translateY = (1 - enterSpring) * 30 + exitProgress * 40;

  // Subscribe button click animation (frame 28 to 34)
  const isSubscribed = frame >= 32;
  const subBtnSquash = frame >= 29 && frame <= 35
    ? interpolate(frame, [29, 32, 35], [1, 0.88, 1])
    : 1;

  // Bell click animation (frame 52 to 58)
  const isBellActive = frame >= 55;
  const bellRingAngle = frame >= 54
    ? Math.sin((frame - 54) * 2.2) * 16 * Math.exp(-(frame - 54) * 0.12)
    : 0;

  // Soundwave ripple on bell ring
  const waveProgress = frame >= 54 ? (frame - 54) / 22 : 0;
  const waveRadius = interpolate(waveProgress, [0, 1], [14, 45], { extrapolateRight: 'clamp' });
  const waveOpacity = interpolate(waveProgress, [0, 0.3, 1], [0, 0.8, 0], { extrapolateRight: 'clamp' });

  // Cursor trajectory (glides to subscribe at f=28, clicks, moves to bell at f=52, clicks, then glides away)
  const cursorX = interpolate(
    frame,
    [0, 28, 33, 50, 55, 75],
    [320, 220, 220, 268, 268, 340],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );
  const cursorY = interpolate(
    frame,
    [0, 28, 33, 50, 55, 75],
    [90, 36, 36, 36, 36, 90],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );
  const cursorScale = (frame >= 29 && frame <= 34) || (frame >= 52 && frame <= 57) ? 0.8 : 1;
  const cursorOpacity = interpolate(frame, [5, 18, 70, 80], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180, // Strictly above 160px YouTube player & CC zone
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 60,
      }}
    >
      <div
        style={{
          position: 'relative',
          opacity,
          transform: `translateY(${translateY}px)`,
          backgroundColor: 'rgba(255, 255, 255, 0.24)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: `5px solid ${GATES_THEME.peach}`,
          borderRadius: 9999,
          padding: '10px 24px',
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          boxShadow: 'none',
        }}
      >
        {/* Authentic Dreams Untold Channel Logo */}
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: '50%',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            border: '2px solid rgba(255, 255, 255, 0.85)',
            backgroundColor: '#000000',
          }}
        >
          <Img
            src={staticFile('gates_nuclear_ai/assets/images/channel_logo.png')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>

        {/* Channel Info & Hook Subtitle */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: 16,
                fontFamily: GATES_THEME.fonts.cleanSans,
                letterSpacing: '0.02em',
                textShadow: 'none',
              }}
            >
              Dreams Untold
            </span>
            {/* Verified Checkmark Badge */}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="#38BDF8">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
          </div>
          <span
            style={{
              color: 'rgba(255, 255, 255, 0.88)',
              fontSize: 12,
              fontWeight: 500,
              fontFamily: GATES_THEME.fonts.monoData,
              letterSpacing: '0.04em',
              textShadow: 'none',
            }}
          >
            Subscribe to uncover the full investigation
          </span>
        </div>

        {/* Subscribe Button */}
        <div
          style={{
            transform: `scale(${subBtnSquash})`,
            padding: '8px 20px',
            borderRadius: 9999,
            backgroundColor: isSubscribed ? 'rgba(255, 255, 255, 0.35)' : '#DC2626',
            color: '#FFFFFF',
            fontWeight: 800,
            fontSize: 13,
            letterSpacing: '0.08em',
            fontFamily: GATES_THEME.fonts.cleanSans,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            border: isSubscribed ? '1px solid rgba(255, 255, 255, 0.6)' : 'none',
            boxShadow: 'none',
          }}
        >
          {isSubscribed ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#10B981">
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
            width: 36,
            height: 36,
            borderRadius: '50%',
            backgroundColor: isBellActive ? 'rgba(255, 255, 255, 0.35)' : 'rgba(255, 255, 255, 0.18)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid rgba(255, 255, 255, 0.45)',
          }}
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill={isBellActive ? '#F59E0B' : '#FFFFFF'}
            style={{
              transform: `rotate(${bellRingAngle}deg)`,
              transformOrigin: 'top center',
            }}
          >
            <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z" />
          </svg>

          {/* Soundwave expanding ripple */}
          {frame >= 54 && (
            <div
              style={{
                position: 'absolute',
                width: waveRadius * 2,
                height: waveRadius * 2,
                borderRadius: '50%',
                border: '1.5px solid #F59E0B',
                opacity: waveOpacity,
                pointerEvents: 'none',
              }}
            />
          )}
        </div>

        {/* Animated Vector Cursor */}
        <div
          style={{
            position: 'absolute',
            left: cursorX,
            top: cursorY,
            opacity: cursorOpacity,
            transform: `scale(${cursorScale})`,
            pointerEvents: 'none',
            zIndex: 100,
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#FFFFFF">
            <path
              d="M3 3l7.5 18 2.5-6.5L19.5 12 3 3z"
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
