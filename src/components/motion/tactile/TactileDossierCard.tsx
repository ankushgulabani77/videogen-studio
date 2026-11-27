import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

interface TactileDossierCardProps {
  category?: string;
  title: string;
  metric?: string;
  subtitle?: string;
  stamp?: string; // e.g. "OFFICIAL RECORD" or "INTERNAL MEMO"
  stampColor?: string;
  startFrame?: number;
  lifespanFrames?: number; // Capped to 3.5s - 4.5s (105-135 frames)
  theme?: 'linen' | 'navy' | 'slate';
  width?: number;
  style?: React.CSSProperties;
}

/**
 * Archival Tactile Dossier Card
 * Physical paper document feel with contact drop shadow, overshoot slam, and mobile-first typography.
 */
export const TactileDossierCard: React.FC<TactileDossierCardProps> = ({
  category = 'INTERNAL DISCLOSURE',
  title,
  metric,
  subtitle,
  stamp = 'VERIFIED PROOF',
  stampColor = '#D32F2F',
  startFrame = 0,
  lifespanFrames = 120, // 4.0 seconds @ 30fps
  theme = 'linen',
  width = 720,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);

  // Entrance spring: snappy slam with gentle overshoot
  const entrance = spring({
    frame: localFrame,
    fps,
    config: {
      stiffness: 220,
      damping: 18,
      mass: 0.9,
    },
  });

  // Exit spring: activates in final 14 frames
  const exitStart = lifespanFrames - 14;
  const exitProgress = spring({
    frame: Math.max(0, localFrame - exitStart),
    fps,
    config: {
      stiffness: 260,
      damping: 24,
    },
  });

  const translateY =
    interpolate(entrance, [0, 1], [60, 0]) -
    interpolate(exitProgress, [0, 1], [0, 30]);

  const scale =
    interpolate(entrance, [0, 1], [0.94, 1.0]) *
    interpolate(exitProgress, [0, 1], [1.0, 0.96]);

  const opacity =
    interpolate(entrance, [0, 0.4], [0, 1]) * (1 - exitProgress);

  // Stamp entrance: slams in 12 frames after card
  const stampEntrance = spring({
    frame: Math.max(0, localFrame - 14),
    fps,
    config: {
      stiffness: 280,
      damping: 14, // Bouncy slam
      mass: 0.6,
    },
  });
  const stampScale = interpolate(stampEntrance, [0, 1], [1.8, 1.0]);
  const stampOpacity = stampEntrance;

  // Theme palettes
  const palettes = {
    linen: {
      bg: '#FAF7F0',
      text: '#0A131F',
      subtext: '#334155',
      rule: '#0A131F',
      border: 'rgba(10, 19, 31, 0.15)',
    },
    navy: {
      bg: '#0A131F',
      text: '#FFFFFF',
      subtext: '#94A3B8',
      rule: 'rgba(255, 255, 255, 0.3)',
      border: 'rgba(255, 255, 255, 0.15)',
    },
    slate: {
      bg: '#1E293B',
      text: '#F8FAFC',
      subtext: '#CBD5E1',
      rule: 'rgba(255, 255, 255, 0.25)',
      border: 'rgba(255, 255, 255, 0.1)',
    },
  };
  const colors = palettes[theme];

  return (
    <div
      style={{
        position: 'relative',
        width,
        padding: '36px 44px',
        backgroundColor: colors.bg,
        border: `1px solid ${colors.border}`,
        borderRadius: 4,
        boxShadow: `
          0 35px 70px rgba(10, 19, 31, 0.35),
          0 10px 25px rgba(10, 19, 31, 0.18),
          0 0 0 1px rgba(0, 0, 0, 0.05)
        `,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        transformStyle: 'preserve-3d',
        fontFamily: "'Inter', sans-serif",
        ...style,
      }}
    >
      {/* Category Eyebrow & Stamp Row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
        }}
      >
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: colors.subtext,
          }}
        >
          {category}
        </span>

        {/* Tactile Ink Stamp */}
        {stamp && (
          <div
            style={{
              padding: '6px 14px',
              border: `3px solid ${stampColor}`,
              borderRadius: 3,
              color: stampColor,
              fontFamily: "'Bebas Neue', 'Impact', sans-serif",
              fontSize: 22,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              transform: `rotate(-7deg) scale(${stampScale})`,
              opacity: stampOpacity,
              maskImage: 'radial-gradient(circle, black 70%, rgba(0,0,0,0.7) 100%)',
              userSelect: 'none',
            }}
          >
            {stamp}
          </div>
        )}
      </div>

      {/* Horizontal Divider Rule */}
      <div
        style={{
          width: '100%',
          height: 2,
          backgroundColor: colors.rule,
          marginBottom: 20,
          opacity: 0.85,
        }}
      />

      {/* Main Single-Punch Headline */}
      <div
        style={{
          fontFamily: "'Bebas Neue', 'Impact', sans-serif",
          fontSize: 52,
          lineHeight: 1.05,
          letterSpacing: '0.02em',
          textTransform: 'uppercase',
          color: colors.text,
          marginBottom: metric || subtitle ? 14 : 0,
        }}
      >
        {title}
      </div>

      {/* Optional Large Proof Metric */}
      {metric && (
        <div
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 34,
            fontWeight: 700,
            color: '#D32F2F',
            marginBottom: 10,
          }}
        >
          {metric}
        </div>
      )}

      {/* Narrative Subtitle / Citation */}
      {subtitle && (
        <div
          style={{
            fontSize: 18,
            lineHeight: 1.4,
            color: colors.subtext,
            fontWeight: 500,
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};
