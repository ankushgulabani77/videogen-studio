import React from 'react';
import { Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';

/**
 * Antigravity-themed Hook Subscribe Pill Toast
 * Matches authentic Google Antigravity dark chrome (#0E1015 matte surface, 1px hairline border, sky blue #60A5FA check).
 */
export const AgSubscribeToast: React.FC = () => {
  const frame = useCurrentFrame();

  const enterY = interpolate(frame, [4, 18], [32, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const enterOpacity = interpolate(frame, [4, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitOpacity = interpolate(frame, [108, 122], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = Math.min(enterOpacity, exitOpacity);
  const clickFrame = 46;
  const isSubscribed = frame >= clickFrame + 2;

  const sfxTracks = (
    <>
      <Sequence from={4} durationInFrames={14}>
        <Audio src={staticFile('ag_editor/assets/audio/sfx_whoosh_soft.wav')} volume={0.14} />
      </Sequence>
      <Sequence from={44} durationInFrames={6}>
        <Audio src={staticFile('ag_editor/assets/audio/sfx_ui_click.wav')} volume={0.26} />
      </Sequence>
    </>
  );

  if (opacity <= 0.01) return sfxTracks;

  const cursorOpacity =
    interpolate(frame, [22, 30], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) *
    interpolate(frame, [66, 78], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  const cursorX = interpolate(frame, [22, 42], [44, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const cursorY = interpolate(frame, [22, 42], [42, 0], {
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
            gap: 18,
            backgroundColor: '#FFFFFF',
            border: '2px solid #CBD5E1',
            borderRadius: 999,
            padding: '12px 16px 12px 14px',
            boxShadow: '0 20px 48px rgba(15, 23, 42, 0.35)',
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              overflow: 'hidden',
              flexShrink: 0,
              border: '2px solid #2563EB',
            }}
          >
            <Img
              src={staticFile('brand/dreams_untold_channel_logo.png')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 2, marginRight: 8 }}>
            <div
              style={{
                fontFamily: "'Inter', system-ui, sans-serif",
                fontSize: '24px',
                fontWeight: 800,
                letterSpacing: '0.02em',
                color: '#0F172A',
                lineHeight: 1.1,
              }}
            >
              DREAMS UNTOLD
            </div>
            <div
              style={{
                fontFamily: "'Inter', system-ui, sans-serif",
                fontSize: '16px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: '#475569',
                textTransform: 'uppercase',
              }}
            >
              FREE AI STUDIO
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <div
              style={{
                transform: `scale(${btnScale})`,
                backgroundColor: isSubscribed ? '#EFF6FF' : '#2563EB',
                border: isSubscribed
                  ? '2px solid #3B82F6'
                  : '2px solid #1D4ED8',
                borderRadius: 999,
                padding: '12px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              {isSubscribed ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 6L9 17L4 12"
                    stroke="#1D4ED8"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#FFFFFF' }}>
                  <path d="M12 22c1.1 0 2-.9 2-2h-4a2 2 0 0 0 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5S10.5 3.17 10.5 4v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
                </svg>
              )}
              <span
                style={{
                  fontFamily: "'Inter', system-ui, sans-serif",
                  fontSize: '19px',
                  fontWeight: 800,
                  letterSpacing: '0.05em',
                  color: isSubscribed ? '#1D4ED8' : '#FFFFFF',
                }}
              >
                {isSubscribed ? 'SUBSCRIBED' : 'SUBSCRIBE'}
              </span>
            </div>

            {cursorOpacity > 0.01 && (
              <div
                style={{
                  position: 'absolute',
                  right: 8,
                  bottom: -10,
                  opacity: cursorOpacity,
                  transform: `translate(${cursorX}px, ${cursorY}px)`,
                }}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 3L19 10.5L12.5 13L9.5 19.5L5 3Z"
                    fill="#FFFFFF"
                    stroke="#000000"
                    strokeWidth="1.8"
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
