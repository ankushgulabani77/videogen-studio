import React from 'react';
import { Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';

/**
 * Sleek Bloomberg-style Documentary Hook Subscribe Pill Toast
 * Appears cleanly in the lower-right safe corner during the climax of the Act 1 Hook
 * without obstructing central visuals or interrupting narration velocity.
 */
export const HookSubscribeToast: React.FC = () => {
  const frame = useCurrentFrame();

  // Smooth cubic entrance & exit within a ~149f hook subshot
  const enterY = interpolate(frame, [6, 22], [32, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const enterOpacity = interpolate(frame, [6, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitOpacity = interpolate(frame, [130, 145], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = Math.min(enterOpacity, exitOpacity);

  // Cursor glide + tap timing (frames 34..62)
  const clickFrame = 56;
  const isSubscribed = frame >= clickFrame + 2;

  const sfxTracks = (
    <>
      <Sequence from={6} durationInFrames={14}>
        <Audio src={staticFile('gta6/assets/audio/sfx_whoosh_soft.wav')} volume={0.18} />
      </Sequence>
      <Sequence from={54} durationInFrames={6}>
        <Audio src={staticFile('gta6/assets/audio/sfx_ui_click.wav')} volume={0.30} />
      </Sequence>
    </>
  );

  if (opacity <= 0.01) return sfxTracks;

  const cursorOpacity =
    interpolate(frame, [30, 38], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) *
    interpolate(frame, [74, 86], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  const cursorX = interpolate(frame, [30, 52], [44, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const cursorY = interpolate(frame, [30, 52], [42, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const btnScale = interpolate(
    frame,
    [clickFrame - 3, clickFrame, clickFrame + 6],
    [1.0, 0.93, 1.0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  return (
    <>
      {sfxTracks}
      <div
        style={{
          position: 'absolute',
          bottom: 52,
          right: 60,
          zIndex: 55,
          opacity,
          transform: `translateY(${enterY}px)`,
          pointerEvents: 'none',
        }}
      >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          backgroundColor: 'rgba(10, 14, 22, 0.90)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          borderRadius: 999,
          padding: '10px 14px 10px 12px',
          boxShadow: '0 18px 42px rgba(0, 0, 0, 0.78)',
        }}
      >
        {/* Official Dreams Untold Circular Channel Mark */}
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: '50%',
            overflow: 'hidden',
            flexShrink: 0,
            border: '1px solid rgba(255, 122, 56, 0.4)',
          }}
        >
          <Img
            src={staticFile('brand/dreams_untold_channel_logo.png')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>

        {/* Channel Text Stack */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            marginRight: 6,
          }}
        >
          <div
            style={{
              fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              fontSize: '17px',
              fontWeight: 800,
              letterSpacing: '0.02em',
              color: '#FFFFFF',
              lineHeight: 1.15,
            }}
          >
            DREAMS UNTOLD
          </div>
          <div
            style={{
              fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              color: 'rgba(255, 255, 255, 0.65)',
              textTransform: 'uppercase',
            }}
          >
            DEEP-DIVE INVESTIGATIONS
          </div>
        </div>

        {/* Interactive-Looking Pro Subscribe Pill */}
        <div style={{ position: 'relative' }}>
          <div
            style={{
              transform: `scale(${btnScale})`,
              backgroundColor: isSubscribed
                ? 'rgba(255, 255, 255, 0.14)'
                : '#EF4444',
              border: isSubscribed
                ? '1px solid rgba(255, 255, 255, 0.24)'
                : '1px solid rgba(239, 68, 68, 0.85)',
              borderRadius: 999,
              padding: '10px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 7,
            }}
          >
            {isSubscribed ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path
                  d="M20 6L9 17L4 12"
                  stroke="#FF7A38"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.73 21a2 2 0 0 1-3.46 0"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            <span
              style={{
                fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
                fontSize: '14px',
                fontWeight: 800,
                letterSpacing: '0.07em',
                color: '#FFFFFF',
                textTransform: 'uppercase',
              }}
            >
              {isSubscribed ? 'SUBSCRIBED' : 'SUBSCRIBE'}
            </span>
          </div>

          {/* Crisp Pointer Cursor Tap */}
          {cursorOpacity > 0.02 && (
            <div
              style={{
                position: 'absolute',
                right: 14,
                bottom: -10,
                opacity: cursorOpacity,
                transform: `translate3d(${cursorX}px, ${cursorY}px, 0)`,
                filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.85))',
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 3L19 12L12.5 14L9 20.5L5 3Z"
                  fill="#FFFFFF"
                  stroke="#0A0E16"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}
        </div>
      </div>
    </div>
    </>
  );
};
