import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface EditorialChyronProps {
  lines?: string[];
  category?: string;
  headline?: string;
  sourceTag?: string;
  delay?: number;
  duration?: number;
  align?: 'left' | 'right';
  theme?: 'charcoal' | 'cream';
  accentColor?: string;
  exitAtFrame?: number;
}

export const EditorialChyron: React.FC<EditorialChyronProps> = ({
  lines,
  category,
  headline,
  sourceTag,
  delay = 0,
  duration,
  align = 'left',
  theme = 'charcoal',
  accentColor = '#B91C1C', // Signature Wall Street / FT Oxblood Red
  exitAtFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Support both legacy `lines` prop and modern structured props
  const effectiveCategory = category || (lines && lines.length > 1 ? lines[lines.length - 1] : 'FINANCIAL INTELLIGENCE');
  const effectiveHeadline = headline || (lines && lines.length > 0 ? lines[0] : '');
  const effectiveSource = sourceTag || (lines && lines.length > 2 ? lines[1] : 'OFFICIAL FILINGS');

  const anim = spring({
    frame: frame - delay,
    fps,
    config: { damping: 18, stiffness: 160 },
  });

  const effDuration = duration || (exitAtFrame ? exitAtFrame - delay : 100);
  const exitStart = delay + effDuration - 14;
  const exitProgress = interpolate(frame, [exitStart, delay + effDuration], [0, 1], {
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
        maxWidth: 760,
        opacity,
        transform: `translateX(${translateX}px) translateY(${exitTranslateY}px)`,
        zIndex: 50,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Editorial Lower-Third: Solid FT / Bloomberg Newsprint Layout (Zero SaaS Blur) */}
      <div
        style={{
          backgroundColor: isCream ? '#FAF7F0' : '#14171F',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          padding: '16px 26px 18px 22px',
          border: isCream ? '1.5px solid #0A131F' : '1px solid rgba(255, 255, 255, 0.16)',
          borderLeft: isRight ? (isCream ? '1.5px solid #0A131F' : '1px solid rgba(255, 255, 255, 0.16)') : `4px solid ${accentColor}`,
          borderRight: isRight ? `4px solid ${accentColor}` : (isCream ? '1.5px solid #0A131F' : '1px solid rgba(255, 255, 255, 0.16)'),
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
            {effectiveCategory}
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
            {effectiveSource}
          </span>
        </div>

        {/* Headline: Classic Editorial Serif Typography */}
        <div
          style={{
            fontFamily: "'Playfair Display', 'Georgia', serif",
            fontSize: '22px',
            fontWeight: 700,
            color: isCream ? '#0A131F' : '#FAF7F0',
            lineHeight: 1.28,
            letterSpacing: '-0.2px',
            textShadow: isCream ? 'none' : '0 2px 8px rgba(0, 0, 0, 0.95)',
          }}
        >
          {effectiveHeadline}
        </div>
      </div>
    </div>
  );
};
