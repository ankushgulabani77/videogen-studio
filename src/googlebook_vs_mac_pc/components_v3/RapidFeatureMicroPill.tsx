import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  AppleLogo,
  GoogleGLogo,
  SnapdragonLogo,
  AndroidLogo,
} from '../components/BrandLogos';

export interface RapidFeatureMicroPillProps {
  title: string;
  subtitle?: string;
  badgeText?: string;
  logo?: 'google' | 'apple' | 'snapdragon' | 'android' | 'display' | 'battery' | 'none';
  accentColor?: string;
  durationInFrames?: number;
  bottomOffset?: number;
}

// Vector Screen Refresh Icon
const DisplayVectorIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 32,
  color = '#38BDF8',
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="2"
      y="3"
      width="20"
      height="14"
      rx="2"
      stroke={color}
      strokeWidth="2.2"
    />
    <path
      d="M8 21h8M12 17v4"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M7 10l3-3 3 3M17 10l-3 3-3-3"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Vector High-Endurance Battery Icon
const BatteryVectorIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 32,
  color = '#10B981',
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="2"
      y="6"
      width="18"
      height="12"
      rx="2"
      stroke={color}
      strokeWidth="2.2"
    />
    <path
      d="M22 10v4"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M11 9l-3 4h4l-1 4"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * RapidFeatureMicroPill — Ultra-Sleek Floating Bottom Micro-Pill
 * Designed for agile callouts during fast hardware review b-roll:
 * - Lifespan: ~3.0s - 3.5s (90 to 110 frames)
 * - Dynamic snappy spring entrance AND graceful exit dissolve
 * - Never covers the screen; docks at bottom: 180px (clearing 160px CC zone)
 * - Mobile-first typography: 34px main punch, 28px sub-labels
 * - 100% authentic vector logos, zero emojis
 */
export const RapidFeatureMicroPill: React.FC<RapidFeatureMicroPillProps> = ({
  title,
  subtitle,
  badgeText,
  logo = 'google',
  accentColor = '#38BDF8',
  durationInFrames = 95, // ~3.15 seconds at 30fps
  bottomOffset = 180, // strictly above 160px CC zone
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Snappy Spring Entrance (stiffness 260, damping 20)
  const enterSpring = spring({
    frame,
    fps,
    config: { stiffness: 260, damping: 20, mass: 0.8 },
  });

  const enterTranslateY = interpolate(enterSpring, [0, 1], [40, 0]);
  const enterScale = interpolate(enterSpring, [0, 1], [0.92, 1.0]);
  const enterOpacity = interpolate(frame, [0, 5], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // 2. Graceful Spring Exit (last 14 frames)
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitOpacity = 1 - exitProgress;
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, 24]);
  const exitScale = interpolate(exitProgress, [0, 1], [1.0, 0.94]);

  const currentOpacity = enterOpacity * exitOpacity;
  const currentTranslateY = enterTranslateY + exitTranslateY;
  const currentScale = enterScale * exitScale;

  const renderLogo = () => {
    switch (logo) {
      case 'google':
        return <GoogleGLogo size={32} />;
      case 'apple':
        return <AppleLogo size={30} />;
      case 'snapdragon':
        return <SnapdragonLogo size={32} />;
      case 'android':
        return <AndroidLogo size={32} color="#3DDC84" />;
      case 'display':
        return <DisplayVectorIcon size={32} color={accentColor} />;
      case 'battery':
        return <BatteryVectorIcon size={32} color="#10B981" />;
      case 'none':
      default:
        return null;
    }
  };

  return (
    <div
      style={{
        position: 'absolute',
        bottom: bottomOffset,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 45,
        opacity: currentOpacity,
        transform: `translateY(${currentTranslateY}px) scale(${currentScale})`,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 20,
          padding: '14px 34px',
          borderRadius: 9999,
          backgroundColor: 'rgba(6, 12, 26, 0.92)',
          border: `1.5px solid ${accentColor}66`,
          boxShadow: `0 12px 36px rgba(0, 0, 0, 0.75), 0 0 24px ${accentColor}25`,
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* Authentic Vector Logo */}
        {logo !== 'none' && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {renderLogo()}
          </div>
        )}

        {/* Text Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              fontFamily:
                'system-ui, -apple-system, "SF Pro Display", sans-serif',
              fontSize: 34,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.01em',
              color: '#FFFFFF',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.80)',
            }}
          >
            {title}
          </div>

          {subtitle && (
            <div
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 24,
                fontWeight: 600,
                color: 'rgba(255, 255, 255, 0.65)',
                letterSpacing: '0.02em',
                marginTop: 2,
              }}
            >
              {subtitle}
            </div>
          )}
        </div>

        {/* Optional Highlight Badge Tag */}
        {badgeText && (
          <div
            style={{
              marginLeft: 10,
              padding: '6px 16px',
              borderRadius: 9999,
              backgroundColor: `${accentColor}22`,
              border: `1px solid ${accentColor}55`,
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 22,
              fontWeight: 800,
              color: accentColor,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              flexShrink: 0,
            }}
          >
            {badgeText}
          </div>
        )}
      </div>
    </div>
  );
};
