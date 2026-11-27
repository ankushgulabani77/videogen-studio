import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { NvidiaLogo, AsmlLogo, TsmcLogo } from './BrandLogos';

export interface BlockbusterHookPunchProps {
  headline?: string;
  highlightText?: string;
  subtitle?: string;
  eyebrow?: string;
  durationInFrames?: number;
  accentColor?: string;
}

export const BlockbusterHookPunch: React.FC<BlockbusterHookPunchProps> = ({
  headline = 'THE AI-DEFINED FAB',
  highlightText = 'AI-DEFINED FAB',
  subtitle = 'ATOMIC SIMULATION · 40X LITHOGRAPHY · 96% DEFECT VISION',
  eyebrow = 'NVIDIA FULL-STACK SEMICONDUCTOR PLATFORM',
  durationInFrames = 110, // ~3.67 seconds @ 30fps
  accentColor = '#76B900', // NVIDIA signature green
}) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const isNarrow = width <= 1080;

  // Kinetic Spring Slam Entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { stiffness: 240, damping: 18, mass: 0.8 },
  });

  const enterScale = interpolate(enterSpring, [0, 1], [1.18, 1.0]);
  const enterOpacity = interpolate(frame, [0, 6], [0, 1], { extrapolateRight: 'clamp' });

  // Graceful Exit Animation in final 16 frames
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitScale = interpolate(exitProgress, [0, 1], [1.0, 0.96]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, -18]);

  const scale = enterScale * exitScale;
  const opacity = enterOpacity * exitOpacity;

  // Split headline to highlight the key phrase
  const parts = headline.split(highlightText);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 60,
      }}
    >
      <div
        style={{
          transform: `scale(${scale}) translateY(${exitTranslateY}px)`,
          opacity,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          padding: isNarrow ? '28px 24px' : '40px 60px',
          borderRadius: 24,
          background: 'radial-gradient(ellipse at center, rgba(10, 15, 29, 0.88) 0%, rgba(5, 7, 15, 0.94) 100%)',
          backdropFilter: 'blur(16px)',
          border: '1.5px solid rgba(255, 255, 255, 0.14)',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.7), 0 0 40px rgba(118, 185, 0, 0.25)',
          maxWidth: isNarrow ? '92%' : '1360px',
        }}
      >
        {/* Eyebrow with Official Brand SVGs */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: isNarrow ? 10 : 16,
            padding: isNarrow ? '6px 16px' : '8px 24px',
            borderRadius: 30,
            backgroundColor: 'rgba(255, 255, 255, 0.06)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            marginBottom: isNarrow ? 14 : 20,
          }}
        >
          <NvidiaLogo size={isNarrow ? 24 : 32} />
          <div style={{ width: 1, height: 16, backgroundColor: 'rgba(255, 255, 255, 0.25)' }} />
          <span
            style={{
              color: '#94A3B8',
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              fontSize: isNarrow ? 13 : 18,
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            {eyebrow}
          </span>
          <div style={{ width: 1, height: 16, backgroundColor: 'rgba(255, 255, 255, 0.25)' }} />
          <AsmlLogo size={isNarrow ? 20 : 24} />
          <TsmcLogo size={isNarrow ? 18 : 22} />
        </div>

        {/* Master Headline (48px on mobile, 76px on desktop) */}
        <h1
          style={{
            margin: 0,
            fontSize: isNarrow ? 48 : 76,
            fontWeight: 900,
            fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            color: '#FFFFFF',
            letterSpacing: '-0.03em',
            lineHeight: 1.08,
            textShadow: '0 10px 30px rgba(0, 0, 0, 0.8)',
          }}
        >
          {parts[0]}
          <span
            style={{
              color: accentColor,
              textShadow: `0 0 35px ${accentColor}80`,
            }}
          >
            {highlightText}
          </span>
          {parts[1]}
        </h1>

        {/* High-Readability Subtitle */}
        <div
          style={{
            marginTop: isNarrow ? 14 : 22,
            fontSize: isNarrow ? 20 : 32,
            fontWeight: 700,
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            color: '#E2E8F0',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          {subtitle}
        </div>
      </div>
    </div>
  );
};
