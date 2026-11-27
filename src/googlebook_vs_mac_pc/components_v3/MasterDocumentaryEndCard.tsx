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

/**
 * MasterDocumentaryEndCard
 * Broadcast-prestige 1080p YouTube Outro End Card for Dreams Untold.
 * - Engineered specifically for YouTube's End Screen interactive element layout
 * - Displays authentic high-res Dreams Untold glowing amber brain emblem
 * - Verified Creator Badge & Channel Title in Bebas Neue / Inter
 * - Interactive Subscribe & Notification Bell click animation with soundwaves
 * - Clean Next Video placement targets (Left & Right 16:9 cards)
 * - 100% compliant with zero-void rule (rich dark ambient backdrop with warm amber/cyan aura)
 */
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

  // Cursor trajectory (glides in, clicks subscribe at f=32, moves to bell at f=55, clicks, glides away)
  const cursorX = interpolate(
    frame,
    [0, 26, 32, 48, 55, 76],
    [90, 26, 26, 88, 88, 160],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );
  const cursorY = interpolate(
    frame,
    [0, 26, 32, 48, 55, 76],
    [80, 22, 22, 22, 22, 85],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );
  const cursorScale =
    (frame >= 29 && frame <= 34) || (frame >= 52 && frame <= 57) ? 0.82 : 1;
  const cursorOpacity = interpolate(
    frame,
    [6, 16, 70, 82],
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
        inset: 0,
        backgroundColor: '#070D1B',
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
            'radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, rgba(245, 158, 11, 0.06) 50%, transparent 80%)',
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

      {/* =========================================================================
          TOP: CHANNEL BRANDING & CORE EMBLEM
         ========================================================================= */}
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
          }}
        >
          <Img
            src={staticFile('googlebook_vs_mac_pc/assets/images/channel_logo.png')}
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
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#38BDF8">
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
          The truth behind the machines shaping personal computing.
        </p>

        {/* =========================================================================
            CENTER: INTERACTIVE SUBSCRIBE BUTTON & BELL PILL
           ========================================================================= */}
        <div
          style={{
            position: 'relative',
            marginTop: 6,
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            border: '1.5px solid rgba(255, 255, 255, 0.35)',
            borderRadius: 9999,
            padding: '10px 26px',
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
              padding: '9px 24px',
              borderRadius: 9999,
              backgroundColor: isSubscribed
                ? 'rgba(255, 255, 255, 0.28)'
                : '#DC2626',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: 14,
              letterSpacing: '0.08em',
              fontFamily: 'Inter, system-ui, sans-serif',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              border: isSubscribed
                ? '1px solid rgba(255, 255, 255, 0.5)'
                : 'none',
              boxShadow: 'none',
            }}
          >
            {isSubscribed ? (
              <>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="#10B981">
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
                ? 'rgba(255, 255, 255, 0.28)'
                : 'rgba(255, 255, 255, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(255, 255, 255, 0.35)',
            }}
          >
            <svg
              width="18"
              height="18"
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

      {/* =========================================================================
          YOUTUBE END SCREEN INTERACTIVE PLACEMENT ZONES (LEFT & RIGHT)
         ========================================================================= */}
      {/* Left Video Zone: Previous Documentary */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: '50%',
          transform: 'translateY(-50%)',
          width: 380,
          height: 214,
          borderRadius: 8,
          border: '1.5px dashed rgba(255, 255, 255, 0.25)',
          backgroundColor: 'rgba(15, 23, 42, 0.45)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          opacity: interpolate(frame, [15, 30], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <span
          style={{
            fontFamily: 'Space Mono, monospace',
            fontSize: 12,
            letterSpacing: '0.12em',
            color: '#38BDF8',
            textTransform: 'uppercase',
          }}
        >
          [ WATCH PREVIOUS ]
        </span>
        <span
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 16,
            fontWeight: 700,
            color: '#FAF7F0',
            textAlign: 'center',
            padding: '0 20px',
          }}
        >
          NVIDIA vs AMD: The AI Agent Silicon War
        </span>
      </div>

      {/* Right Video Zone: Up Next */}
      <div
        style={{
          position: 'absolute',
          right: 80,
          top: '50%',
          transform: 'translateY(-50%)',
          width: 380,
          height: 214,
          borderRadius: 8,
          border: '1.5px dashed rgba(255, 255, 255, 0.25)',
          backgroundColor: 'rgba(15, 23, 42, 0.45)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          opacity: interpolate(frame, [15, 30], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <span
          style={{
            fontFamily: 'Space Mono, monospace',
            fontSize: 12,
            letterSpacing: '0.12em',
            color: '#10B981',
            textTransform: 'uppercase',
          }}
        >
          [ UP NEXT ]
        </span>
        <span
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 16,
            fontWeight: 700,
            color: '#FAF7F0',
            textAlign: 'center',
            padding: '0 20px',
          }}
        >
          The $2 Trillion AI Bubble: Truth Behind Data Centers
        </span>
      </div>

      {/* Fair Use Editorial Attribution Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 30,
          fontFamily: 'Space Mono, monospace',
          fontSize: 12,
          letterSpacing: '0.08em',
          color: 'rgba(255, 255, 255, 0.40)',
          textTransform: 'uppercase',
          textAlign: 'center',
          maxWidth: 1000,
        }}
      >
        Broadcast keynotes utilized under fair use (17 U.S.C. § 107) for critical commentary. Dreams Untold © 2026.
      </div>
    </div>
  );
};
