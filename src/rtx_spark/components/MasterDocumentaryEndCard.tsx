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

export interface MasterDocumentaryEndCardProps {
  durationInFrames?: number;
}

export const MasterDocumentaryEndCard: React.FC<MasterDocumentaryEndCardProps> = ({
  durationInFrames = 150,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const enterScale = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 100 },
  });
  const opacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Breathing pulse on the channel emblem
  const pulseScale = 1 + Math.sin(frame * 0.08) * 0.02;

  // Interactive Subscribe click (frame 28 to 34)
  const isSubscribed = frame >= 32;
  const subBtnSquash =
    frame >= 29 && frame <= 35
      ? interpolate(frame, [29, 32, 35], [1, 0.88, 1])
      : 1;

  // Interactive Bell click (frame 52 to 58)
  const isBellActive = frame >= 55;
  const bellRingAngle =
    frame >= 54
      ? Math.sin((frame - 54) * 2.2) * 18 * Math.exp(-(frame - 54) * 0.12)
      : 0;

  // Soundwave ripple on bell ring
  const waveProgress = frame >= 54 ? (frame - 54) / 24 : 0;
  const waveRadius = interpolate(waveProgress, [0, 1], [18, 55], {
    extrapolateRight: 'clamp',
  });
  const waveOpacity = interpolate(waveProgress, [0, 0.25, 1], [0, 0.85, 0], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#020617',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        zIndex: 90,
      }}
    >
      {/* Ambient Radial Lighting Warmth */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '30%',
          width: '40%',
          height: '45%',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(118, 185, 0, 0.18) 0%, rgba(56, 189, 248, 0.08) 50%, transparent 80%)',
          pointerEvents: 'none',
        }}
      />

      {/* Grid line subtle texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          pointerEvents: 'none',
        }}
      />

      {/* TOP: CHANNEL BRANDING & CORE EMBLEM */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          opacity,
          transform: `scale(${enterScale})`,
          zIndex: 10,
        }}
      >
        {/* Authentic Glowing Brain-Circuit Emblem */}
        <div
          style={{
            position: 'relative',
            width: 96,
            height: 96,
            borderRadius: '50%',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2.5px solid rgba(255, 255, 255, 0.85)',
            transform: `scale(${pulseScale})`,
            backgroundColor: '#000000',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.1) inset',
          }}
        >
          <Img
            src={staticFile('rtx_spark/assets/images/channel_logo.png')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>

        {/* Channel Title & Verified Badge */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                color: '#FAF7F0',
                fontWeight: 900,
                fontSize: 34,
                fontFamily: 'Inter, system-ui, sans-serif',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              Dreams Untold
            </span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#76B900">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
          </div>

          <span
            style={{
              color: 'rgba(255, 255, 255, 0.75)',
              fontSize: 14,
              fontWeight: 600,
              fontFamily: 'Space Mono, monospace',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
            }}
          >
            Investigative Tech Documentary Series
          </span>
        </div>

        {/* Tagline */}
        <p
          style={{
            margin: 0,
            color: 'rgba(255, 255, 255, 0.90)',
            fontSize: 17,
            fontFamily: 'Georgia, serif',
            fontStyle: 'italic',
            letterSpacing: '0.03em',
          }}
        >
          The truth behind the frontier models reshaping computing.
        </p>

        {/* CENTER: INTERACTIVE SUBSCRIBE BUTTON & BELL PILL */}
        <div
          style={{
            position: 'relative',
            marginTop: 6,
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            border: '1.5px solid rgba(255, 255, 255, 0.35)',
            borderRadius: 9999,
            padding: '10px 26px',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.7)',
          }}
        >
          <div
            style={{
              backgroundColor: isSubscribed ? '#1E293B' : '#EF4444',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: 14,
              fontFamily: 'Inter, system-ui, sans-serif',
              letterSpacing: '0.08em',
              padding: '8px 20px',
              borderRadius: 9999,
              transform: `scale(${subBtnSquash})`,
              transition: 'background-color 0.2s ease',
            }}
          >
            {isSubscribed ? 'SUBSCRIBED' : 'SUBSCRIBE'}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 36,
              height: 36,
              borderRadius: '50%',
              backgroundColor: isBellActive ? 'rgba(118, 185, 0, 0.2)' : 'rgba(255, 255, 255, 0.08)',
              transform: `rotate(${bellRingAngle}deg)`,
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill={isBellActive ? '#76B900' : 'rgba(255, 255, 255, 0.8)'}
            >
              <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
