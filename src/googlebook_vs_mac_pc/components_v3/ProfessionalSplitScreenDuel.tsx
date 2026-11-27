import React from 'react';
import {
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Video,
} from 'remotion';
import {
  AppleLogo,
  GoogleGLogo,
  SnapdragonLogo,
  WindowsLogo,
} from '../components/BrandLogos';

export interface ProfessionalSplitScreenDuelProps {
  leftVideoSrc: string;
  rightVideoSrc: string;
  leftTitle?: string;
  leftMetric?: string;
  leftLogo?: 'apple' | 'windows';
  rightTitle?: string;
  rightMetric?: string;
  rightLogo?: 'google' | 'snapdragon';
  durationInFrames?: number;
  accentColor?: string;
  leftCategory?: string;
  rightCategory?: string;
}

/**
 * ProfessionalSplitScreenDuel — Broadcast-Grade Dual Video Comparison
 * Modeled directly after Dave2D, MKBHD, and Just Josh head-to-head hardware shootouts:
 * - Dual active synchronized live <Video> feeds side-by-side (50% left, 50% right)
 * - 2px hairline laser divider with dynamic vertical spring draw and subtle neon bloom
 * - Central kinetic "VS" chip at divider midpoint with subtle pulse
 * - Broadcast glassmorphic header cards with authentic vector logos
 * - Mobile-first typography: Titles >= 32px, metrics >= 24px
 * - Bottom 160px YouTube CC safe zone strictly clear
 * - Snappy side slide-in spring entrance + graceful exit dissolve during final 14 frames
 */
export const ProfessionalSplitScreenDuel: React.FC<
  ProfessionalSplitScreenDuelProps
> = ({
  leftVideoSrc,
  rightVideoSrc,
  leftTitle = 'M3 MACBOOK AIR',
  leftMetric = '60Hz LCD · 8GB RAM',
  leftLogo = 'apple',
  rightTitle = 'GOOGLEBOOK 14',
  rightMetric = '120Hz TOUCH OLED · 16GB RAM',
  rightLogo = 'google',
  durationInFrames = 150,
  accentColor = '#38BDF8',
  leftCategory = 'REFERENCE HARDWARE',
  rightCategory = '2026 DISRUPTOR',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Helper to safely resolve staticFile or direct URL
  const resolveVideoSrc = (src: string) => {
    if (!src) return '';
    if (
      src.startsWith('http://') ||
      src.startsWith('https://') ||
      src.startsWith('blob:') ||
      src.startsWith('data:') ||
      src.startsWith('/')
    ) {
      return src;
    }
    return staticFile(src);
  };

  const resolvedLeftSrc = resolveVideoSrc(leftVideoSrc);
  const resolvedRightSrc = resolveVideoSrc(rightVideoSrc);

  // 1. Entrance Animations:
  // Left pane slides in smoothly from left
  const leftSlideSpring = spring({
    frame,
    fps,
    config: { stiffness: 180, damping: 20, mass: 0.8 },
  });
  const leftTranslateX = interpolate(leftSlideSpring, [0, 1], [-80, 0]);

  // Right pane slides in smoothly from right
  const rightSlideSpring = spring({
    frame,
    fps,
    config: { stiffness: 180, damping: 20, mass: 0.8 },
  });
  const rightTranslateX = interpolate(rightSlideSpring, [0, 1], [80, 0]);

  // Master fade-in
  const enterOpacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Vertical laser divider spring (animates height from 0 to 1080px)
  const dividerSpring = spring({
    frame,
    fps,
    config: { stiffness: 190, damping: 22 },
  });
  const dividerHeight = interpolate(dividerSpring, [0, 1], [0, 1080]);

  // Center "VS" chip spring entrance (slight 4-frame delay)
  const vsSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { stiffness: 230, damping: 16, mass: 0.65 },
  });
  const vsScaleBase = interpolate(vsSpring, [0, 1], [0, 1]);
  // Subtle ambient pulse for the VS badge once settled
  const vsPulse = 1 + Math.sin(frame * 0.12) * 0.03;
  const vsScale = vsScaleBase * (vsSpring > 0.95 ? vsPulse : 1);

  // 2. Graceful Exit Dissolve (final 14 frames)
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = interpolate(
    frame,
    [exitStart, durationInFrames],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );
  const exitOpacity = 1 - exitProgress;
  const exitScale = interpolate(exitProgress, [0, 1], [1.0, 0.98]);

  const masterOpacity = enterOpacity * exitOpacity;

  // Neon laser pulse calculation
  const laserPulse = Math.sin(frame * 0.14) * 0.15 + 0.85;

  // Render vector brand marks
  const renderLeftLogoMark = () => {
    if (leftLogo === 'windows') {
      return <WindowsLogo size={34} />;
    }
    return <AppleLogo size={34} />;
  };

  const renderRightLogoMark = () => {
    if (rightLogo === 'snapdragon') {
      return <SnapdragonLogo size={34} />;
    }
    return <GoogleGLogo size={34} />;
  };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width: 1920,
        height: 1080,
        overflow: 'hidden',
        backgroundColor: '#060B18',
        opacity: masterOpacity,
        transform: `scale(${exitScale})`,
        pointerEvents: 'none',
        zIndex: 35,
      }}
    >
      {/* ========================================================
          LEFT PANE (50% WIDTH: 0 to 960px)
         ======================================================== */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 960,
          height: 1080,
          overflow: 'hidden',
          transform: `translateX(${leftTranslateX}px)`,
        }}
      >
        {/* Active Left Video Stream */}
        {resolvedLeftSrc ? (
          <Video
            src={resolvedLeftSrc}
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
            loop
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: '#090E1D',
            }}
          />
        )}

        {/* Top Scrim for Text Contrast */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 300,
            background:
              'linear-gradient(to bottom, rgba(4, 8, 18, 0.90) 0%, rgba(4, 8, 18, 0.50) 65%, transparent 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Bottom Scrim keeping bottom 160px CC zone strictly clear and readable */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 220,
            background:
              'linear-gradient(to top, rgba(4, 8, 18, 0.94) 0%, rgba(4, 8, 18, 0.55) 60%, transparent 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Left Header Card */}
        <div
          style={{
            position: 'absolute',
            top: 48,
            left: 48,
            right: 48,
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'rgba(6, 12, 26, 0.88)',
            border: '1.5px solid rgba(255, 255, 255, 0.16)',
            borderRadius: 24,
            padding: '22px 30px',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.70)',
            backdropFilter: 'blur(24px)',
          }}
        >
          {/* Card Top Row: Logo & Category */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {renderLeftLogoMark()}
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 20,
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  color: 'rgba(255, 255, 255, 0.65)',
                  textTransform: 'uppercase',
                }}
              >
                {leftCategory}
              </span>
            </div>

            <div
              style={{
                padding: '4px 14px',
                borderRadius: 9999,
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.18)',
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: '0.06em',
                color: 'rgba(255, 255, 255, 0.70)',
                textTransform: 'uppercase',
              }}
            >
              BASELINE
            </div>
          </div>

          {/* Left Title: >= 32px Mobile Rule */}
          <div
            style={{
              fontFamily:
                'system-ui, -apple-system, "SF Pro Display", sans-serif',
              fontSize: 36,
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.015em',
              color: '#FFFFFF',
              marginBottom: 14,
            }}
          >
            {leftTitle}
          </div>

          {/* Left Metric Pill: >= 24px Mobile Rule */}
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '8px 22px',
                borderRadius: 9999,
                backgroundColor: 'rgba(255, 255, 255, 0.10)',
                border: '1.2px solid rgba(255, 255, 255, 0.22)',
                fontFamily:
                  'system-ui, -apple-system, "SF Pro Text", sans-serif',
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: '0.01em',
                color: 'rgba(255, 255, 255, 0.88)',
              }}
            >
              {leftMetric}
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          RIGHT PANE (50% WIDTH: 960 to 1920px)
         ======================================================== */}
      <div
        style={{
          position: 'absolute',
          left: 960,
          top: 0,
          width: 960,
          height: 1080,
          overflow: 'hidden',
          transform: `translateX(${rightTranslateX}px)`,
        }}
      >
        {/* Active Right Video Stream */}
        {resolvedRightSrc ? (
          <Video
            src={resolvedRightSrc}
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
            loop
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: '#090E1D',
            }}
          />
        )}

        {/* Top Scrim for Text Contrast */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 300,
            background:
              'linear-gradient(to bottom, rgba(4, 8, 18, 0.90) 0%, rgba(4, 8, 18, 0.50) 65%, transparent 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Bottom Scrim keeping bottom 160px CC zone strictly clear and readable */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 220,
            background:
              'linear-gradient(to top, rgba(4, 8, 18, 0.94) 0%, rgba(4, 8, 18, 0.55) 60%, transparent 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Right Header Card */}
        <div
          style={{
            position: 'absolute',
            top: 48,
            left: 48,
            right: 48,
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'rgba(6, 12, 26, 0.88)',
            border: `1.5px solid ${accentColor}55`,
            borderRadius: 24,
            padding: '22px 30px',
            boxShadow: `0 16px 40px rgba(0, 0, 0, 0.70), 0 0 35px ${accentColor}25`,
            backdropFilter: 'blur(24px)',
          }}
        >
          {/* Card Top Row: Logo & Category */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {renderRightLogoMark()}
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 20,
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  color: accentColor,
                  textTransform: 'uppercase',
                }}
              >
                {rightCategory}
              </span>
            </div>

            <div
              style={{
                padding: '4px 14px',
                borderRadius: 9999,
                backgroundColor: `${accentColor}1A`,
                border: `1px solid ${accentColor}66`,
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: '0.06em',
                color: accentColor,
                textTransform: 'uppercase',
              }}
            >
              CHALLENGER
            </div>
          </div>

          {/* Right Title: >= 32px Mobile Rule */}
          <div
            style={{
              fontFamily:
                'system-ui, -apple-system, "SF Pro Display", sans-serif',
              fontSize: 36,
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.015em',
              color: '#FFFFFF',
              marginBottom: 14,
            }}
          >
            {rightTitle}
          </div>

          {/* Right Metric Pill with Glowing Cyan Badge: >= 24px Mobile Rule */}
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '8px 22px',
                borderRadius: 9999,
                backgroundColor: `${accentColor}22`,
                border: `1.5px solid ${accentColor}88`,
                boxShadow: `0 0 20px ${accentColor}44`,
                fontFamily:
                  'system-ui, -apple-system, "SF Pro Text", sans-serif',
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: '0.01em',
                color: accentColor,
              }}
            >
              {rightMetric}
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          CENTER DIVIDER: 2PX GLOWING LASER HAIRLINE
         ======================================================== */}
      <div
        style={{
          position: 'absolute',
          left: 960,
          top: (1080 - dividerHeight) / 2,
          width: 2,
          height: dividerHeight,
          transform: 'translateX(-50%)',
          backgroundColor: '#FFFFFF',
          boxShadow: `0 0 10px #FFFFFF, 0 0 20px ${accentColor}, 0 0 40px ${accentColor}99, 0 0 70px ${accentColor}44`,
          opacity: laserPulse,
          zIndex: 40,
        }}
      />

      {/* ========================================================
          CENTRAL KINETIC "VS" BADGE AT DIVIDER MIDPOINT
         ======================================================== */}
      <div
        style={{
          position: 'absolute',
          left: 960,
          top: 540,
          transform: `translate(-50%, -50%) scale(${vsScale})`,
          width: 72,
          height: 72,
          borderRadius: '50%',
          backgroundColor: '#070D1B',
          border: '2px solid rgba(255, 255, 255, 0.40)',
          boxShadow: `0 8px 32px rgba(0, 0, 0, 0.85), 0 0 24px ${accentColor}66, inset 0 0 16px ${accentColor}22`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 45,
        }}
      >
        <span
          style={{
            fontFamily:
              'system-ui, -apple-system, "SF Pro Display", sans-serif',
            fontSize: 24,
            fontWeight: 900,
            letterSpacing: '0.08em',
            color: '#FFFFFF',
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.8)',
          }}
        >
          VS
        </span>
      </div>
    </div>
  );
};
