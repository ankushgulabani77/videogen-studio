// src/components/motion/MoleculeOrbit.tsx
// REBUILT: Replaced spinning sci-fi orbit with a clean Vox-style kinetic stat card.
// BBC and Vox never use spinning 3D atoms. They show BIG numbers with clean context.
import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface MoleculeOrbitProps {
  startFrame: number;
  color?: string;
  accentColor?: string;
  label?: string;
  nodeCount?: number;
}

export const MoleculeOrbit: React.FC<MoleculeOrbitProps> = ({
  startFrame,
  color = '#4f948f',
  accentColor = '#c8a24d',
  label,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const driverFrame = Math.max(0, frame - startFrame);

  // Panel slides up from below — Vox style
  const panelSpring = spring({
    frame: driverFrame,
    fps,
    config: { damping: 34, stiffness: 160, mass: 1.0 },
  });
  const panelY = interpolate(panelSpring, [0, 1], [60, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panelOpacity = interpolate(panelSpring, [0, 0.5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Stat value: large, clean
  // Use the label as a big stat if it looks like a number (e.g. "214M" or "200M")
  // Otherwise show it as a headline
  const isNumberStat = label && /^[\d,.+MBK%]+/.test(label.trim());

  // Divider line draws across
  const lineWidth = interpolate(
    frame,
    [startFrame + 14, startFrame + 36],
    [0, 100],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );

  // Sub-label fades in
  const subOpacity = interpolate(
    frame,
    [startFrame + 28, startFrame + 44],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'flex-start',
        padding: '0 96px 88px 96px',
        pointerEvents: 'none',
      }}
    >
      {/* ── Bottom-left card — Vox lower-left placement ── */}
      <div
        style={{
          opacity: panelOpacity,
          transform: `translateY(${panelY}px)`,
          borderLeft: `6px solid ${accentColor}`,
          paddingLeft: 28,
          maxWidth: 720,
        }}
      >
        {/* Eyebrow label */}
        <div
          style={{
            fontFamily: '"IBM Plex Mono","Courier New",monospace',
            fontSize: 15,
            fontWeight: 700,
            color: color,
            letterSpacing: '4px',
            textTransform: 'uppercase',
            marginBottom: 10,
            opacity: 0.85,
          }}
        >
          AI BREAKTHROUGH
        </div>

        {/* Big stat or headline */}
        {isNumberStat ? (
          <div
            style={{
              fontFamily: '"Inter","Helvetica Neue",Arial,sans-serif',
              fontSize: 128,
              fontWeight: 900,
              color: '#ffffff',
              letterSpacing: '-4px',
              lineHeight: 0.88,
              marginBottom: 18,
            }}
          >
            {label}
          </div>
        ) : (
          <div
            style={{
              fontFamily: '"Inter","Helvetica Neue",Arial,sans-serif',
              fontSize: 62,
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '-1.5px',
              lineHeight: 1.1,
              marginBottom: 18,
            }}
          >
            {label}
          </div>
        )}

        {/* Thin divider line */}
        <div
          style={{
            height: 3,
            width: `${lineWidth}%`,
            backgroundColor: accentColor,
            marginBottom: 14,
          }}
        />

        {/* Sub-text */}
        <div
          style={{
            fontFamily: '"Inter","Helvetica Neue",Arial,sans-serif',
            fontSize: 22,
            fontWeight: 400,
            color: 'rgba(255,255,255,0.75)',
            lineHeight: 1.5,
            opacity: subOpacity,
          }}
        >
          AlphaFold Database · EMBL-EBI &amp; Google DeepMind
        </div>
      </div>
    </AbsoluteFill>
  );
};
