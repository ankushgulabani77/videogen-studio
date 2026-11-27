import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AppleLogo, GoogleGLogo } from '../components/BrandLogos';

export interface KineticPriceDuelBadgeProps {
  durationInFrames?: number;
  applePrice?: string;
  appleSpec?: string;
  googlePrice?: string;
  googleSpec?: string;
  accentColor?: string;
}

/**
 * KineticPriceDuelBadge — Fast Side-by-Side Price Clash
 * - Hits dynamically during pricing comparisons (lasts ~3.5s)
 * - Left: Apple logo + "MACBOOK AIR" + "$999 (8GB RAM)"
 * - Right: Google 'G' logo + "GOOGLEBOOK 14" + "$899 (16GB RAM)" with glowing cyan ring
 * - Dynamic kinetic slide-in clash and graceful spring exit
 * - Bottom dock placed safely at bottom: 180px (strictly clearing the 160px CC zone)
 * - Mobile-first typography (price numbers at 64px, labels at 26px-30px)
 */
export const KineticPriceDuelBadge: React.FC<KineticPriceDuelBadgeProps> = ({
  durationInFrames = 105, // 3.5 seconds
  applePrice = '$999',
  appleSpec = '8GB RAM · 256GB SSD',
  googlePrice = '$899',
  googleSpec = '16GB RAM · 512GB SSD',
  accentColor = '#38BDF8',
}) => {
  const frame = useCurrentFrame();
  const { width, fps } = useVideoConfig();
  const isNarrow = width <= 1080;

  // 1. Entrance spring collision (stiffness 240, damping 20)
  const enterSpring = spring({
    frame,
    fps,
    config: { stiffness: 240, damping: 20, mass: 0.8 },
  });

  const leftTranslateX = interpolate(enterSpring, [0, 1], [isNarrow ? -60 : -140, 0]);
  const rightTranslateX = interpolate(enterSpring, [0, 1], [isNarrow ? 60 : 140, 0]);
  const enterOpacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Center VS burst impact
  const vsScale = interpolate(enterSpring, [0, 1], [0.4, 1.0]);

  // 2. Exit animation (last 16 frames of lifespan)
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitOpacity = 1 - exitProgress;
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, 32]);
  const exitScale = interpolate(exitProgress, [0, 1], [1.0, 0.94]);

  const currentOpacity = enterOpacity * exitOpacity;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: isNarrow ? 200 : 180, // Strictly clears CC zone
        left: 0,
        right: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: isNarrow ? 10 : 20,
        pointerEvents: 'none',
        zIndex: 45,
        opacity: currentOpacity,
        transform: `translateY(${exitTranslateY}px) scale(${exitScale})`,
      }}
    >
      {/* LEFT CARD: Apple MacBook Air ($999) */}
      <div
        style={{
          width: isNarrow ? 430 : 480,
          padding: isNarrow ? '18px 22px' : '24px 32px',
          borderRadius: 24,
          backgroundColor: 'rgba(6, 12, 26, 0.90)',
          border: '1.5px solid rgba(255, 255, 255, 0.18)',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.65)',
          backdropFilter: 'blur(20px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          transform: `translateX(${leftTranslateX}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: isNarrow ? 8 : 12,
          }}
        >
          <AppleLogo size={isNarrow ? 24 : 28} />
          <span
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: isNarrow ? 22 : 26,
              fontWeight: 700,
              letterSpacing: '0.04em',
              color: 'rgba(255, 255, 255, 0.85)',
              textTransform: 'uppercase',
            }}
          >
            MacBook Air
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: isNarrow ? 10 : 14,
          }}
        >
          <span
            style={{
              fontFamily:
                'system-ui, -apple-system, "SF Pro Display", sans-serif',
              fontSize: isNarrow ? 52 : 64,
              fontWeight: 900,
              lineHeight: 1,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
            }}
          >
            {applePrice}
          </span>
          <span
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: isNarrow ? 18 : 22,
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.55)',
            }}
          >
            BASE TIER
          </span>
        </div>

        <div
          style={{
            marginTop: isNarrow ? 6 : 10,
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: isNarrow ? 22 : 26,
            fontWeight: 600,
            color: 'rgba(255, 255, 255, 0.70)',
          }}
        >
          {appleSpec}
        </div>
      </div>

      {/* CENTER CLASH BADGE: VS */}
      <div
        style={{
          width: isNarrow ? 48 : 58,
          height: isNarrow ? 48 : 58,
          borderRadius: '50%',
          backgroundColor: 'rgba(15, 23, 42, 0.95)',
          border: '2px solid rgba(255, 255, 255, 0.30)',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.80)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${vsScale})`,
          zIndex: 2,
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: isNarrow ? 18 : 22,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: '0.05em',
          }}
        >
          VS
        </span>
      </div>

      {/* RIGHT CARD: Googlebook 14 ($899) with Glowing Cyan Ring */}
      <div
        style={{
          width: isNarrow ? 440 : 510,
          padding: isNarrow ? '18px 22px' : '24px 32px',
          borderRadius: 24,
          backgroundColor: 'rgba(6, 12, 26, 0.94)',
          border: `2px solid ${accentColor}`,
          boxShadow: `0 0 35px ${accentColor}44, 0 16px 40px rgba(0, 0, 0, 0.75)`,
          backdropFilter: 'blur(20px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          transform: `translateX(${rightTranslateX}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            marginBottom: isNarrow ? 8 : 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <GoogleGLogo size={isNarrow ? 24 : 28} />
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: isNarrow ? 22 : 26,
                fontWeight: 800,
                letterSpacing: '0.04em',
                color: accentColor,
                textTransform: 'uppercase',
              }}
            >
              Googlebook 14
            </span>
          </div>

          <div
            style={{
              padding: isNarrow ? '4px 10px' : '6px 14px',
              borderRadius: 9999,
              backgroundColor: `${accentColor}25`,
              border: `1px solid ${accentColor}66`,
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: isNarrow ? 15 : 18,
              fontWeight: 800,
              color: accentColor,
              letterSpacing: '0.05em',
            }}
          >
            $100 LESS
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: isNarrow ? 10 : 14,
          }}
        >
          <span
            style={{
              fontFamily:
                'system-ui, -apple-system, "SF Pro Display", sans-serif',
              fontSize: isNarrow ? 52 : 64,
              fontWeight: 900,
              lineHeight: 1,
              color: accentColor,
              letterSpacing: '-0.02em',
              textShadow: `0 0 25px ${accentColor}66`,
            }}
          >
            {googlePrice}
          </span>
          <span
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: isNarrow ? 18 : 22,
              fontWeight: 800,
              color: '#10B981',
              letterSpacing: '0.04em',
            }}
          >
            2X RAM
          </span>
        </div>

        <div
          style={{
            marginTop: isNarrow ? 6 : 10,
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: isNarrow ? 22 : 26,
            fontWeight: 700,
            color: '#FFFFFF',
          }}
        >
          {googleSpec}
        </div>
      </div>
    </div>
  );
};
