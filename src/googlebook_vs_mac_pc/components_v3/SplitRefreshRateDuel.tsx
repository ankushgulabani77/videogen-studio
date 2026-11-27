import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AppleLogo, GoogleGLogo } from '../components/BrandLogos';

export interface SplitRefreshRateDuelProps {
  durationInFrames?: number;
  appleLabel?: string;
  appleSub?: string;
  googleLabel?: string;
  googleSub?: string;
  cyanAccent?: string;
}

/**
 * SplitRefreshRateDuel — High-Impact Split Refresh Rate Demonstration
 * Modeled after Dave2D and Just Josh display refresh rate showdowns:
 * - Left: "60Hz STANDARD LCD · APPLE" with stepped stutter simulation
 * - Right: "120Hz TOUCH OLED · GOOGLE" with silky 2X ultra-fluid sweep
 * - Docks cleanly at bottom: 180px (strictly clearing the 160px CC zone)
 * - Snappy entrance spring AND graceful exit dissolve
 * - 100% authentic vector SVGs, mobile-first typography
 */
export const SplitRefreshRateDuel: React.FC<SplitRefreshRateDuelProps> = ({
  durationInFrames = 120, // 4.0 seconds at 30fps
  appleLabel = '60Hz STANDARD LCD',
  appleSub = 'MACBOOK AIR · 16.6ms FRAME INTERVAL',
  googleLabel = '120Hz TOUCH OLED',
  googleSub = 'GOOGLEBOOK 14 · 8.3ms ULTRA-FLUID',
  cyanAccent = '#38BDF8',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Snappy Spring Entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { stiffness: 230, damping: 19, mass: 0.8 },
  });

  const enterTranslateY = interpolate(enterSpring, [0, 1], [50, 0]);
  const enterOpacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // 2. Graceful Spring Exit (last 16 frames of lifespan)
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitOpacity = 1 - exitProgress;
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, 28]);
  const exitScale = interpolate(exitProgress, [0, 1], [1.0, 0.95]);

  const currentOpacity = enterOpacity * exitOpacity;
  const currentTranslateY = enterTranslateY + exitTranslateY;

  // 3. Motion Simulation:
  // 60Hz: stepped updates (quantized to every 2 frames)
  const steppedFrame = Math.floor(frame / 2) * 2;
  const cycle60 = (steppedFrame % 40) / 40; // 0 to 1
  const pos60 = Math.sin(cycle60 * Math.PI * 2) * 0.5 + 0.5; // 0 to 1 smooth sine quantized

  // 120Hz: ultra-smooth continuous sweep every single frame with 2x frequency
  const cycle120 = (frame % 20) / 20; // 2x faster cycle
  const pos120 = Math.sin(cycle120 * Math.PI * 2) * 0.5 + 0.5;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180, // Strictly above the 160px CC zone
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 45,
        opacity: currentOpacity,
        transform: `translateY(${currentTranslateY}px) scale(${exitScale})`,
      }}
    >
      {/* Split Duel Dual-Card Container */}
      <div
        style={{
          width: 1220,
          display: 'grid',
          gridTemplateColumns: '1fr 50px 1fr',
          alignItems: 'center',
          backgroundColor: 'rgba(6, 12, 26, 0.93)',
          border: '1.5px solid rgba(255, 255, 255, 0.16)',
          borderRadius: 24,
          padding: '24px 32px',
          boxShadow: '0 16px 48px rgba(0, 0, 0, 0.75)',
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* LEFT: 60Hz Apple MacBook Air */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            paddingRight: 24,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <AppleLogo size={26} />
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  color: 'rgba(255, 255, 255, 0.65)',
                  textTransform: 'uppercase',
                }}
              >
                Apple Display
              </span>
            </div>

            <div
              style={{
                padding: '4px 12px',
                borderRadius: 9999,
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.20)',
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 18,
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.70)',
              }}
            >
              60 FPS CAP
            </div>
          </div>

          <div
            style={{
              fontFamily:
                'system-ui, -apple-system, "SF Pro Display", sans-serif',
              fontSize: 36,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.01em',
              color: '#FFFFFF',
            }}
          >
            {appleLabel}
          </div>

          <div
            style={{
              marginTop: 4,
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 22,
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.55)',
            }}
          >
            {appleSub}
          </div>

          {/* 60Hz Motion Bar Simulation */}
          <div
            style={{
              marginTop: 18,
              height: 12,
              width: '100%',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              borderRadius: 6,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: `${pos60 * 85}%`,
                width: '15%',
                backgroundColor: 'rgba(255, 255, 255, 0.45)',
                borderRadius: 6,
              }}
            />
          </div>
        </div>

        {/* CENTER DIVIDER: VS */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              backgroundColor: 'rgba(15, 23, 42, 0.90)',
              border: '1.5px solid rgba(255, 255, 255, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 18,
              fontWeight: 900,
              color: '#FFFFFF',
            }}
          >
            VS
          </div>
        </div>

        {/* RIGHT: 120Hz Googlebook Touch OLED */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            paddingLeft: 24,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <GoogleGLogo size={26} />
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  color: cyanAccent,
                  textTransform: 'uppercase',
                }}
              >
                Googlebook Display
              </span>
            </div>

            <div
              style={{
                padding: '4px 12px',
                borderRadius: 9999,
                backgroundColor: `${cyanAccent}22`,
                border: `1px solid ${cyanAccent}66`,
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 18,
                fontWeight: 800,
                color: cyanAccent,
              }}
            >
              2X REFRESH RATE
            </div>
          </div>

          <div
            style={{
              fontFamily:
                'system-ui, -apple-system, "SF Pro Display", sans-serif',
              fontSize: 36,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.01em',
              color: cyanAccent,
              textShadow: `0 0 20px ${cyanAccent}55`,
            }}
          >
            {googleLabel}
          </div>

          <div
            style={{
              marginTop: 4,
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 22,
              fontWeight: 700,
              color: '#10B981',
            }}
          >
            {googleSub}
          </div>

          {/* 120Hz Ultra-Fluid Sweep Motion Bar */}
          <div
            style={{
              marginTop: 18,
              height: 12,
              width: '100%',
              backgroundColor: 'rgba(56, 189, 248, 0.12)',
              borderRadius: 6,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: `${pos120 * 85}%`,
                width: '15%',
                backgroundColor: cyanAccent,
                boxShadow: `0 0 16px ${cyanAccent}`,
                borderRadius: 6,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
