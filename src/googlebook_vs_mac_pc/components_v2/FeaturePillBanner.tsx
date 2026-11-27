import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  AppleLogo,
  GoogleGLogo,
  SnapdragonLogo,
  WindowsLogo,
  AndroidLogo,
} from '../components/BrandLogos';

export interface FeaturePillBannerProps {
  title: string;
  highlightMetric?: string;
  subtitle?: string;
  logo?: 'google' | 'apple' | 'windows' | 'snapdragon' | 'android' | 'none';
  iconType?: 'oled' | 'battery' | 'cpu' | 'touch' | 'none';
  accentColor?: string;
  position?: 'bottom-dock' | 'center' | 'top-dock';
}

// Clean Vector Icons for Hardware Features
const HardwareIcon: React.FC<{
  type: 'oled' | 'battery' | 'cpu' | 'touch' | 'none';
  color: string;
  size?: number;
}> = ({ type, color, size = 44 }) => {
  switch (type) {
    case 'oled':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
            fill={color}
          />
        </svg>
      );
    case 'battery':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect
            x="2"
            y="6"
            width="17"
            height="12"
            rx="3"
            stroke={color}
            strokeWidth="2.5"
          />
          <path
            d="M21 10v4"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M10 9l-2 3.5h3.5L9.5 15"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'cpu':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect
            x="5"
            y="5"
            width="14"
            height="14"
            rx="2.5"
            stroke={color}
            strokeWidth="2.2"
          />
          <rect x="9" y="9" width="6" height="6" rx="1" fill={color} />
          <path
            d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'touch':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="4" fill={color} />
          <circle
            cx="12"
            cy="12"
            r="8"
            stroke={color}
            strokeWidth="2"
            strokeDasharray="4 3"
          />
        </svg>
      );
    default:
      return null;
  }
};

/**
 * FeaturePillBanner — Ultra-Clean Floating Consumer Tech Pill
 * Mobile-First Hardware Spec Callout:
 * - Huge minimum font size: 32px for badges/subtitles, 44px–52px for punch specs
 * - Embedded authentic brand logos or vector hardware glyphs
 * - Frosted glassmorphism capsule with radiant border glow
 * - Strictly placed above the bottom 160px CC safe zone
 */
export const FeaturePillBanner: React.FC<FeaturePillBannerProps> = ({
  title = '120Hz TOUCH OLED · 500 NITS',
  highlightMetric,
  subtitle = 'NEXT-GEN HARDWARE ACCELERATION',
  logo = 'none',
  iconType = 'oled',
  accentColor = '#38BDF8',
  position = 'bottom-dock',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring physics
  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const scale = interpolate(entrance, [0, 1], [0.92, 1.0]);
  const translateY = interpolate(entrance, [0, 1], [30, 0]);

  // Subtle floating motion
  const floatY = Math.sin(frame * 0.045) * 4;

  // Compute position coordinates
  let topPosition: number | undefined;
  let bottomPosition: number | undefined;

  if (position === 'bottom-dock') {
    // 180px from bottom ensures YouTube CC & player safe zone (>160px)
    bottomPosition = 180;
  } else if (position === 'top-dock') {
    topPosition = 120;
  } else {
    // center
    topPosition = 480;
  }

  const renderLogo = () => {
    switch (logo) {
      case 'google':
        return <GoogleGLogo size={46} />;
      case 'apple':
        return <AppleLogo size={46} />;
      case 'windows':
        return <WindowsLogo size={46} />;
      case 'snapdragon':
        return <SnapdragonLogo size={46} />;
      case 'android':
        return <AndroidLogo size={46} color="#3DDC84" />;
      default:
        return null;
    }
  };

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: topPosition,
        bottom: bottomPosition,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 60,
        opacity,
        transform: `translateY(${translateY + floatY}px) scale(${scale})`,
      }}
    >
      {/* Outer Halo Glow */}
      <div
        style={{
          position: 'absolute',
          width: '70%',
          height: 120,
          background: `radial-gradient(ellipse at center, ${accentColor}30 0%, transparent 75%)`,
          filter: 'blur(35px)',
          borderRadius: 9999,
          zIndex: -1,
        }}
      />

      {/* Floating Capsule */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 24,
          padding: '20px 42px',
          background:
            'linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, rgba(10, 17, 32, 0.90) 100%)',
          backdropFilter: 'blur(28px)',
          WebkitBackdropFilter: 'blur(28px)',
          border: `2px solid ${accentColor}55`,
          borderRadius: 9999,
          boxShadow: `0 20px 50px rgba(0, 0, 0, 0.55), 0 0 30px ${accentColor}20, inset 0 1px 0 rgba(255, 255, 255, 0.35)`,
          maxWidth: 1500,
        }}
      >
        {/* Brand Logo or Vector Icon */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 10,
            background: 'rgba(255, 255, 255, 0.08)',
            borderRadius: '50%',
            border: '1px solid rgba(255, 255, 255, 0.20)',
          }}
        >
          {logo !== 'none' ? (
            renderLogo()
          ) : (
            <HardwareIcon type={iconType} color={accentColor} size={42} />
          )}
        </div>

        {/* Text Container */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {/* Main Title / Spec Metric */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            {highlightMetric && (
              <span
                style={{
                  fontFamily:
                    'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                  fontSize: 52,
                  fontWeight: 900,
                  color: accentColor,
                  lineHeight: 1.0,
                  letterSpacing: '-0.02em',
                }}
              >
                {highlightMetric}
              </span>
            )}
            <span
              style={{
                fontFamily:
                  'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                fontSize: 44,
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.0,
                letterSpacing: '-0.02em',
                textShadow: '0 2px 14px rgba(0,0,0,0.5)',
              }}
            >
              {highlightMetric && title.toLowerCase().startsWith(highlightMetric.toLowerCase())
                ? title.slice(highlightMetric.length).trim().replace(/^[·\s-]+/, '')
                : title}
            </span>
          </div>

          {/* Subtitle / Context Tag (Min 32px per rule) */}
          {subtitle && (
            <div
              style={{
                fontFamily:
                  'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'rgba(255, 255, 255, 0.75)',
              }}
            >
              {subtitle}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
