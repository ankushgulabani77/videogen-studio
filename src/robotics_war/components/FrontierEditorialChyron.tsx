import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface FrontierEditorialChyronProps {
  category: string;
  headline: string;
  sourceTag?: string;
  accentColor?: string;
  delay?: number;
  duration?: number;
  theme?: 'glass' | 'cream';
}

export const FrontierEditorialChyron: React.FC<FrontierEditorialChyronProps> = ({
  category,
  headline,
  sourceTag,
  accentColor = '#FACC15', // Default Electric Amber, supports #B91C1C / #FF6B4A
  delay = 25,
  duration = 180,
  theme = 'glass',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = frame - delay;
  if (relFrame < 0 || relFrame > duration) return null;

  // Spring entrance: snappy settle with high precision
  const enterSpring = spring({
    frame: relFrame,
    fps,
    config: { damping: 16, stiffness: 150 },
  });

  // Smooth exit fade and micro-lift in final 18 frames
  const exitStart = Math.max(0, duration - 18);
  const exitProgress = interpolate(relFrame, [exitStart, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateX = interpolate(enterSpring, [0, 1], [-36, 0]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, -10]);
  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * interpolate(exitProgress, [0, 1], [1, 0]);

  // Live broadcast pulsating dot
  const pulseScale = 1 + Math.sin(frame * 0.2) * 0.16;
  const isCream = theme === 'cream';

  // Accent resolution
  const effectiveAccent =
    accentColor === '#B91C1C' || accentColor === '#DC2626'
      ? '#EF4444'
      : accentColor === '#FF6B4A'
      ? '#FF6B4A'
      : '#FACC15';

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180, // strict compliance: safely above bottom 160px safe zone
        left: 80,
        maxWidth: 780,
        opacity,
        transform: `translateX(${translateX}px) translateY(${exitTranslateY}px)`,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Playfair+Display:ital,wght@0,600;0,700;1,400;1,600&family=Space+Mono:ital,wght@0,400;0,700;1,400;1,700&display=swap');
      `}</style>

      <div
        style={{
          background: isCream
            ? '#FAF7F0'
            : 'linear-gradient(135deg, rgba(10, 16, 26, 0.82) 0%, rgba(15, 23, 42, 0.72) 100%)',
          backdropFilter: 'blur(28px) saturate(190%)',
          WebkitBackdropFilter: 'blur(28px) saturate(190%)',
          border: isCream ? '1.5px solid #0A131F' : '1.5px solid rgba(255, 255, 255, 0.22)',
          borderLeft: `5px solid ${effectiveAccent}`,
          borderRadius: 14,
          padding: '16px 24px 18px 22px',
          boxShadow: isCream
            ? '0 20px 50px rgba(0, 0, 0, 0.65), 0 2px 8px rgba(0, 0, 0, 0.15)'
            : '0 20px 50px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.20), 0 0 25px rgba(250, 204, 21, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          gap: 9,
        }}
      >
        {/* Top Eyebrow / Docket Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: isCream
              ? '1px solid rgba(10, 19, 31, 0.15)'
              : '1px solid rgba(255, 255, 255, 0.14)',
            paddingBottom: 7,
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            {/* Live pulsating recording indicator */}
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                backgroundColor: effectiveAccent,
                transform: `scale(${pulseScale})`,
                boxShadow: `0 0 10px ${effectiveAccent}`,
              }}
            />
            {/* Category Badge Pill */}
            <span
              style={{
                backgroundColor: isCream
                  ? 'rgba(10, 19, 31, 0.08)'
                  : 'rgba(250, 204, 21, 0.15)',
                border: isCream
                  ? '1px solid rgba(10, 19, 31, 0.25)'
                  : '1px solid rgba(250, 204, 21, 0.45)',
                color: isCream ? '#0A131F' : '#FACC15',
                padding: '2px 8px',
                borderRadius: 4,
                fontFamily: "'Space Mono', monospace",
                fontSize: 10.5,
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              {category}
            </span>
          </div>

          {/* Documentary Audit Stamp */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              opacity: 0.9,
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={isCream ? '#0A131F' : '#FACC15'} strokeWidth="2.5">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
            </svg>
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 9.5,
                fontWeight: 700,
                letterSpacing: '0.10em',
                color: isCream ? '#0A131F' : '#F1F5F9',
                textTransform: 'uppercase',
              }}
            >
              OFFICIAL EVIDENCE
            </span>
          </div>
        </div>

        {/* Punch Header: Bebas Neue / Anton Standard */}
        <div
          style={{
            fontFamily: "'Bebas Neue', 'Anton', sans-serif",
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            color: isCream ? '#0A131F' : '#FFFFFF',
            lineHeight: 1.15,
            textShadow: isCream ? 'none' : '0 2px 10px rgba(0, 0, 0, 0.85)',
          }}
        >
          {headline}
        </div>

        {/* Source Byline / Archival Tag Footer */}
        {sourceTag && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginTop: 2,
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={isCream ? '#0A131F' : '#FACC15'} strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 10.5,
                fontWeight: 700,
                color: isCream ? 'rgba(10, 19, 31, 0.75)' : '#E2E8F0',
                letterSpacing: '0.10em',
                textTransform: 'uppercase',
                textShadow: isCream ? 'none' : '0 1px 4px rgba(0, 0, 0, 0.8)',
              }}
            >
              {sourceTag}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
