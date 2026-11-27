import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface EditorialChyronProps {
  category: string;
  headline: string;
  sourceTag?: string;
  delay?: number;
  duration?: number;
  align?: 'left' | 'right';
  theme?: 'charcoal' | 'cream';
  accentColor?: string;
}

export const EditorialChyron: React.FC<EditorialChyronProps> = ({
  category,
  headline,
  sourceTag = 'INVESTIGATIVE DOSSIER',
  delay = 10,
  duration = 105,
  align = 'left',
  theme = 'charcoal',
  accentColor = '#B91C1C', // Signature Wall Street / FT Oxblood Red
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < delay) return null;

  const anim = spring({
    frame: frame - delay,
    fps,
    config: { damping: 18, stiffness: 160 },
  });

  const exitStart = delay + duration - 14;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateX = interpolate(anim, [0, 1], [align === 'right' ? 30 : -30, 0]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, -10]);
  const opacity = interpolate(anim, [0, 1], [0, 1]) * interpolate(exitProgress, [0, 1], [1, 0]);

  // Pulsing live indicator
  const pulseScale = 1 + Math.sin(frame * 0.18) * 0.15;
  const isRight = align === 'right';
  const isCream = theme === 'cream';

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180, // strictly above YouTube CC and player UI (safe zone > 160px)
        left: isRight ? 'auto' : 80,
        right: isRight ? 80 : 'auto',
        maxWidth: 680,
        opacity,
        transform: `translateX(${translateX}px) translateY(${exitTranslateY}px)`,
        zIndex: 50,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Editorial Lower-Third: Solid FT / Bloomberg Newsprint Layout (Zero SaaS Fade) */}
      <div
        style={{
          backgroundColor: isCream ? '#FAF7F0' : '#14171F',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          padding: '16px 26px 18px 22px',
          border: isCream ? '1.5px solid #0A131F' : '1px solid rgba(255, 255, 255, 0.18)',
          borderLeft: isRight ? (isCream ? '1.5px solid #0A131F' : '1px solid rgba(255, 255, 255, 0.18)') : `4px solid ${accentColor}`,
          borderRight: isRight ? `4px solid ${accentColor}` : (isCream ? '1.5px solid #0A131F' : '1px solid rgba(255, 255, 255, 0.18)'),
          boxShadow: isCream
            ? '0 16px 40px rgba(0, 0, 0, 0.55), 0 2px 8px rgba(0, 0, 0, 0.15)'
            : '0 18px 45px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
          display: 'flex',
          flexDirection: 'column',
          gap: '7px',
          textAlign: isRight ? 'right' : 'left',
          alignItems: isRight ? 'flex-end' : 'flex-start',
        }}
      >
        {/* Top Monospace Metadata Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flexDirection: isRight ? 'row-reverse' : 'row',
            borderBottom: isCream ? '1px solid rgba(10, 19, 31, 0.15)' : '1px solid rgba(255, 255, 255, 0.12)',
            paddingBottom: '6px',
            width: '100%',
          }}
        >
          {/* Live broadcast dot */}
          <div
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              backgroundColor: '#DC2626',
              transform: `scale(${pulseScale})`,
              boxShadow: '0 0 8px #DC2626',
            }}
          />

          <span
            style={{
              fontFamily: "'Space Mono', 'Courier New', monospace",
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '2px',
              color: isCream ? '#B91C1C' : '#D97706',
              textTransform: 'uppercase',
            }}
          >
            {category}
          </span>

          <span style={{ color: isCream ? 'rgba(10, 19, 31, 0.3)' : 'rgba(255, 255, 255, 0.3)', fontSize: '10px' }}>//</span>

          <span
            style={{
              fontFamily: "'Space Mono', 'Courier New', monospace",
              color: isCream ? '#78716C' : 'rgba(255, 255, 255, 0.75)',
              fontSize: '10px',
              fontWeight: 700,
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
            }}
          >
            {sourceTag}
          </span>
        </div>

        {/* Headline: Classic Editorial Serif Typography */}
        <div
          style={{
            fontFamily: "'Playfair Display', 'Georgia', serif",
            fontSize: '23px',
            fontWeight: 700,
            color: isCream ? '#0A131F' : '#FAF7F0',
            lineHeight: 1.25,
            letterSpacing: '-0.25px',
            textShadow: isCream ? 'none' : '0 2px 8px rgba(0, 0, 0, 0.95)',
          }}
        >
          {headline}
        </div>
      </div>
    </div>
  );
};
