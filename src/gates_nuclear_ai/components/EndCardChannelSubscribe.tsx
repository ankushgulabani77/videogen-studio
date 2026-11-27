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

export interface EndCardChannelSubscribeProps {
  durationInFrames?: number;
}

/**
 * EndCardChannelSubscribe
 * Clean, cinematic end card that keeps ONLY the Dreams Untold channel logo
 * and a high-retention subscribe call-to-action.
 * - Displays authentic high-resolution Dreams Untold channel logo
 * - Zero video placeholder boxes (eliminates clutter over the NASA Earth orbit footage)
 * - Centered channel emblem with verified badge
 * - Interactive subscribe & notification bell animation
 * - 100% compliant with zero-shadows standard
 */
export const EndCardChannelSubscribe: React.FC<EndCardChannelSubscribeProps> = ({
  durationInFrames = 90,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const enterScale = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 100 },
  });
  const opacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  // Breathing pulse for channel emblem
  const pulseScale = 1 + Math.sin(frame * 0.08) * 0.02;

  // Interactive Subscribe click (frame 22 to 28)
  const isSubscribed = frame >= 26;
  const subBtnSquash = frame >= 23 && frame <= 29
    ? interpolate(frame, [23, 26, 29], [1, 0.88, 1])
    : 1;

  // Interactive Bell click (frame 44 to 50)
  const isBellActive = frame >= 47;
  const bellRingAngle = frame >= 46
    ? Math.sin((frame - 46) * 2.2) * 18 * Math.exp(-(frame - 46) * 0.12)
    : 0;

  // Soundwave ripple on bell ring
  const waveProgress = frame >= 46 ? (frame - 46) / 24 : 0;
  const waveRadius = interpolate(waveProgress, [0, 1], [18, 55], { extrapolateRight: 'clamp' });
  const waveOpacity = interpolate(waveProgress, [0, 0.25, 1], [0, 0.85, 0], { extrapolateRight: 'clamp' });

  // Cursor trajectory (glides in, clicks subscribe at f=24, moves to bell at f=44, clicks, glides away)
  const cursorX = interpolate(
    frame,
    [0, 22, 26, 42, 47, 65],
    [100, 28, 28, 92, 92, 160],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );
  const cursorY = interpolate(
    frame,
    [0, 22, 26, 42, 47, 65],
    [80, 22, 22, 22, 22, 80],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );
  const cursorScale = (frame >= 23 && frame <= 28) || (frame >= 44 && frame <= 49) ? 0.8 : 1;
  const cursorOpacity = interpolate(frame, [5, 15, 60, 70], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
          opacity,
          transform: `scale(${enterScale})`,
        }}
      >
        {/* AUTHENTIC CHANNEL LOGO EMBLEM */}
        <div
          style={{
            position: 'relative',
            width: 110,
            height: 110,
            borderRadius: '50%',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '3px solid rgba(255, 255, 255, 0.95)',
            transform: `scale(${pulseScale})`,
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

        {/* CHANNEL TITLE & VERIFIED BADGE */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                color: '#FFFFFF',
                fontWeight: 900,
                fontSize: 32,
                fontFamily: GATES_THEME.fonts.powerGrotesque,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                textShadow: 'none',
              }}
            >
              Dreams Untold
            </span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#38BDF8">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
          </div>

          <span
            style={{
              color: 'rgba(255, 255, 255, 0.85)',
              fontSize: 14,
              fontWeight: 600,
              fontFamily: GATES_THEME.fonts.monoData,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              textShadow: 'none',
            }}
          >
            Investigative Documentary Archive
          </span>
        </div>

        {/* CALL TO ACTION TEXT */}
        <p
          style={{
            margin: 0,
            color: 'rgba(255, 255, 255, 0.95)',
            fontSize: 18,
            fontFamily: GATES_THEME.fonts.editorialSerif,
            fontStyle: 'italic',
            letterSpacing: '0.04em',
            textShadow: 'none',
          }}
        >
          Subscribe to uncover the next investigation
        </p>

        {/* INTERACTIVE SUBSCRIBE & BELL PILL */}
        <div
          style={{
            position: 'relative',
            marginTop: 8,
            backgroundColor: 'rgba(255, 255, 255, 0.22)',
            backdropFilter: 'blur(30px) saturate(190%)',
            WebkitBackdropFilter: 'blur(30px) saturate(190%)',
            border: '1.5px solid rgba(255, 255, 255, 0.55)',
            borderRadius: 9999,
            padding: '10px 24px',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            boxShadow: 'none',
          }}
        >
          {/* Subscribe Button */}
          <div
            style={{
              transform: `scale(${subBtnSquash})`,
              padding: '10px 26px',
              borderRadius: 9999,
              backgroundColor: isSubscribed ? 'rgba(255, 255, 255, 0.35)' : '#DC2626',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: 15,
              letterSpacing: '0.08em',
              fontFamily: GATES_THEME.fonts.cleanSans,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              border: isSubscribed ? '1px solid rgba(255, 255, 255, 0.6)' : 'none',
              boxShadow: 'none',
            }}
          >
            {isSubscribed ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#10B981">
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
              width: 42,
              height: 42,
              borderRadius: '50%',
              backgroundColor: isBellActive ? 'rgba(255, 255, 255, 0.35)' : 'rgba(255, 255, 255, 0.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(255, 255, 255, 0.45)',
            }}
          >
            <svg
              width="20"
              height="20"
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
            {frame >= 46 && (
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
            <svg width="26" height="26" viewBox="0 0 24 24" fill="#FFFFFF">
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
    </div>
  );
};
