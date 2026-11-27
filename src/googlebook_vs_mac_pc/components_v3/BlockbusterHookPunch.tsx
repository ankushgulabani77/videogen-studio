import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AppleLogo, GoogleGLogo, SnapdragonLogo, WindowsLogo } from '../components/BrandLogos';

export interface BlockbusterHookPunchProps {
  headline?: string;
  highlightText?: string;
  subtitle?: string;
  eyebrow?: string;
  durationInFrames?: number;
  accentColor?: string;
  primaryLogo?: 'google' | 'snapdragon' | 'apple' | 'windows';
  secondaryLogo?: 'snapdragon' | 'google' | 'apple' | 'windows' | 'none';
}

/**
 * BlockbusterHookPunch — High-Energy Kinetic Hook Title
 * Designed for elite consumer tech reviews (Dave2D, MKBHD, Just Josh style):
 * - Hits hard at 0:01 in the hook
 * - Massive 76px typography with rapid spring slam (stiffness 250, damping 18)
 * - Clear subtitle at 32px (120Hz TOUCH OLED · 16GB RAM STANDARD · 22-HR BATTERY)
 * - Dynamic exit dissolve before next narrative beat
 * - Mobile-first readability, zero emojis, authentic vector brand marks
 * - Zero Apple logo in opening 5 seconds: 100% focused on Google & Snapdragon hardware disruption
 */
export const BlockbusterHookPunch: React.FC<BlockbusterHookPunchProps> = ({
  headline = 'GOOGLEBOOK 14: THE $899 DISRUPTION',
  highlightText = 'THE $899 DISRUPTION',
  subtitle = '120Hz TOUCH OLED · 16GB RAM STANDARD · 22-HR BATTERY',
  eyebrow = "GOOGLE'S $899 HARDWARE REVOLUTION",
  durationInFrames = 105, // 3.5 seconds at 30fps
  accentColor = '#38BDF8',
  primaryLogo = 'google',
  secondaryLogo = 'snapdragon',
}) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const isNarrow = width <= 1080;

  // 1. Kinetic Spring Slam Entrance (Stiffness 250, Damping 18)
  const enterSpring = spring({
    frame,
    fps,
    config: {
      stiffness: 250,
      damping: 18,
      mass: 0.8,
    },
  });

  // Entrance transforms: rapid scale slam from 1.25 down to 1.0
  const enterScale = interpolate(enterSpring, [0, 1], [1.25, 1.0]);
  const enterOpacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // 2. Graceful Exit Animation (last 16 frames of lifespan)
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitOpacity = 1 - exitProgress;
  const exitScale = interpolate(exitProgress, [0, 1], [1.0, 1.04]);
  const exitBlur = interpolate(exitProgress, [0, 1], [0, 10]);

  // Combined master values
  const currentOpacity = enterOpacity * exitOpacity;
  const currentScale = enterScale * exitScale;

  // Render logo helper
  const renderBrandMark = (logoType: string | undefined, size: number) => {
    switch (logoType) {
      case 'google':
        return <GoogleGLogo size={size} />;
      case 'snapdragon':
        return <SnapdragonLogo size={size} />;
      case 'apple':
        return <AppleLogo size={size} style={{ filter: 'brightness(1.1)' }} />;
      case 'windows':
        return <WindowsLogo size={size} />;
      default:
        return null;
    }
  };

  // Render highlighted text with custom accent color
  const renderFormattedHeadline = () => {
    if (!highlightText || !headline.includes(highlightText)) {
      return headline;
    }
    const parts = headline.split(highlightText);
    return (
      <>
        {parts[0]}
        <span
          style={{
            color: accentColor,
            textShadow: `0 0 35px ${accentColor}66, 0 0 70px ${accentColor}33`,
            fontWeight: 900,
          }}
        >
          {highlightText}
        </span>
        {parts[1]}
      </>
    );
  };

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
      {/* Subtle radial scrim behind typography so footage stays visible while text pops */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at center, rgba(6, 12, 26, 0.45) 0%, rgba(6, 12, 26, 0.78) 75%)',
          opacity: currentOpacity,
          filter: `blur(${exitBlur}px)`,
        }}
      />

      {/* Main Kinetic Content Wrapper */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          maxWidth: isNarrow ? '92%' : 1560,
          padding: isNarrow ? '0 16px' : '0 40px',
          opacity: currentOpacity,
          transform: `scale(${currentScale})`,
          filter: `blur(${exitBlur}px)`,
        }}
      >
        {/* Eyebrow Pill with Authentic Logos (Google 'G' + Qualcomm Snapdragon) */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            padding: '10px 26px',
            borderRadius: 9999,
            backgroundColor: 'rgba(6, 12, 26, 0.88)',
            border: `1.5px solid ${accentColor}66`,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
            marginBottom: 24,
          }}
        >
          {renderBrandMark(primaryLogo, 26)}

          {secondaryLogo !== 'none' && (
            <>
              <div
                style={{
                  width: 1,
                  height: 20,
                  backgroundColor: 'rgba(255, 255, 255, 0.25)',
                }}
              />
              {renderBrandMark(secondaryLogo, 24)}
            </>
          )}

          <span
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
            }}
          >
            {eyebrow}
          </span>
        </div>

        {/* Massive 76px Main Title */}
        <h1
          style={{
            margin: 0,
            padding: 0,
            fontFamily:
              'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
            fontSize: isNarrow ? 48 : 76,
            lineHeight: 1.05,
            fontWeight: 900,
            letterSpacing: '-0.035em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
            textShadow:
              '0 8px 30px rgba(0, 0, 0, 0.90), 0 2px 10px rgba(0, 0, 0, 0.95)',
          }}
        >
          {renderFormattedHeadline()}
        </h1>

        {/* High-Readability Subtitle Pill (20px on mobile, 32px on desktop) */}
        <div
          style={{
            marginTop: isNarrow ? 16 : 28,
            display: 'inline-flex',
            alignItems: 'center',
            padding: isNarrow ? '10px 22px' : '14px 36px',
            borderRadius: 9999,
            backgroundColor: 'rgba(6, 12, 26, 0.90)',
            border: `1.5px solid ${accentColor}55`,
            boxShadow: `0 8px 30px rgba(0, 0, 0, 0.65), 0 0 24px ${accentColor}25`,
          }}
        >
          <span
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: isNarrow ? 20 : 32,
              fontWeight: 700,
              letterSpacing: '0.04em',
              color: '#FFFFFF',
            }}
          >
            {subtitle}
          </span>
        </div>
      </div>
    </div>
  );
};
