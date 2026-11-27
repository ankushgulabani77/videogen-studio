import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { theme } from '../theme/designTokens';

interface GlitchTextProps {
  text: string;
  fontSize?: number;
  style?: React.CSSProperties;
}

export const GlitchText: React.FC<GlitchTextProps> = ({
  text,
  fontSize = 80,
  style,
}) => {
  const frame = useCurrentFrame();

  // RGB channel shift — high frequency glitch
  const shift = Math.sin(frame * 0.45) * 5 + Math.sin(frame * 1.1) * 2;
  const scanLine = (frame * 3) % 1920;

  // Reveal animation
  const revealProgress = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  const translateY = interpolate(revealProgress, [0, 1], [30, 0]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: theme.safeArea.sides,
        paddingRight: theme.safeArea.sides,
        ...style,
      }}
    >
      {/* Scan line */}
      <div style={{
        position: 'absolute',
        top: scanLine,
        left: 0,
        right: 0,
        height: 2,
        backgroundColor: `rgba(0,255,163,0.06)`,
        pointerEvents: 'none',
      }} />

      <h1
        style={{
          fontSize,
          fontWeight: 900,
          color: '#FAFAFA',
          textAlign: 'center',
          fontFamily: theme.fonts.display,
          letterSpacing: -2,
          lineHeight: 1.05,
          textShadow: `${shift}px 0 ${theme.colors.primary}, -${shift}px 0 ${theme.colors.accent}`,
          opacity,
          transform: `translateY(${translateY}px)`,
          margin: 0,
        }}
      >
        {text}
      </h1>
    </AbsoluteFill>
  );
};
