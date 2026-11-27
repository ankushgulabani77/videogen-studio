import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';

// Conforms strictly to ankushskillmg + Bloomberg Originals Vice Sunset palette
// Masked upward slide-in + crisp editorial rule. ZERO boxes, ZERO bounce/shake.

interface DirectFootageTitleProps {
  white: string;
  accent?: string;
  subtitle?: string;
  accentColor?: string;
  useSunsetGradient?: boolean;
  position?: 'bottom-left' | 'top-left';
}

export const DirectFootageTitle: React.FC<DirectFootageTitleProps> = ({
  white,
  accent,
  subtitle,
  accentColor = '#EF4444',
  useSunsetGradient = false,
  position = 'bottom-left',
}) => {
  const frame = useCurrentFrame();

  const ruleWidth = interpolate(frame, [0, 12], [0, 68], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const whiteY = interpolate(frame, [0, 11], [105, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const accentY = interpolate(frame, [3, 14], [105, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const subOpacity = interpolate(frame, [6, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const subY = interpolate(frame, [6, 15], [14, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const isTop = position === 'top-left';

  return (
    <div
      style={{
        position: 'absolute',
        top: isTop ? 80 : undefined,
        bottom: !isTop ? 80 : undefined,
        left: 70,
        maxWidth: 1400,
        zIndex: 50,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
      }}
    >
      {/* Editorial Hairline Rule */}
      <div
        style={{
          width: ruleWidth,
          height: 4,
          background: useSunsetGradient
            ? 'linear-gradient(90deg, #FF5E3A 0%, #FF9E64 100%)'
            : accentColor,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.85)',
        }}
      />

      {/* 1. Masked Direct Punch Line */}
      <h1
        style={{
          fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
          fontSize: '72px',
          fontWeight: 900,
          letterSpacing: '-0.03em',
          lineHeight: 1.05,
          margin: 0,
          color: '#FFFFFF',
          textTransform: 'uppercase',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'baseline',
          gap: 16,
          textShadow: '0 2px 8px rgba(0, 0, 0, 0.95), 0 4px 24px rgba(0, 0, 0, 0.85)',
        }}
      >
        <span style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: 4 }}>
          <span style={{ display: 'inline-block', transform: `translateY(${whiteY}%)` }}>
            {white}
          </span>
        </span>
        {accent && (
          <span style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: 4 }}>
            <span
              style={{
                display: 'inline-block',
                color: useSunsetGradient ? '#FF7A38' : accentColor,
                textShadow:
                  '0 2px 10px rgba(0, 0, 0, 0.98), 0 4px 24px rgba(0, 0, 0, 0.9)',
                transform: `translateY(${accentY}%)`,
              }}
            >
              {accent}
            </span>
          </span>
        )}
      </h1>

      {/* 2. Subtitle */}
      {subtitle && (
        <p
          style={{
            fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
            fontSize: '23px',
            fontWeight: 700,
            letterSpacing: '0.07em',
            margin: 0,
            color: 'rgba(255, 255, 255, 0.94)',
            textTransform: 'uppercase',
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.95), 0 4px 20px rgba(0, 0, 0, 0.8)',
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
