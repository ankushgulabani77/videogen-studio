// src/components/motion/LockAndKeyDiagram.tsx
// REBUILT: BBC editorial two-panel comparison — replaces sci-fi HUD scanner.
// BBC/Vox show simple before/after comparisons with clean typography, not HUD text.
import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface LockAndKeyProps {
  startFrame: number;
}

export const LockAndKeyDiagram: React.FC<LockAndKeyProps> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const driverFrame = Math.max(0, frame - startFrame);

  // Title wipes in
  const titleWipe = interpolate(
    frame,
    [startFrame, startFrame + 22],
    [0, 100],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.exp) }
  );

  // Left panel slides in from left
  const leftSpring = spring({
    frame: driverFrame,
    fps,
    config: { damping: 36, stiffness: 180, mass: 0.9 },
  });
  const leftX = interpolate(leftSpring, [0, 1], [-80, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const leftOpacity = interpolate(leftSpring, [0, 0.5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Right panel slides in from right, slightly delayed
  const rightDriver = Math.max(0, frame - (startFrame + 8));
  const rightSpring = spring({
    frame: rightDriver,
    fps,
    config: { damping: 36, stiffness: 180, mass: 0.9 },
  });
  const rightX = interpolate(rightSpring, [0, 1], [80, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rightOpacity = interpolate(rightSpring, [0, 0.5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // VS divider draws
  const vsOpacity = interpolate(
    frame,
    [startFrame + 16, startFrame + 26],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Bottom rows stagger in
  const rows = [
    { label: 'Method', before: 'X-ray crystallography', after: 'AlphaFold AI model', delay: 20 },
    { label: 'Time per structure', before: '5–10 years', after: '< 1 second', delay: 30 },
    { label: 'Cost', before: '$100 million+', after: '$0.001', delay: 40 },
    { label: 'Structures mapped', before: '170,000', after: '214,000,000', delay: 50 },
  ];

  const RED = '#b5453a';
  const GREEN = '#4f948f';

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 80px',
        pointerEvents: 'none',
      }}
    >
      {/* ── Translucent background panel — editorial card ── */}
      <div
        style={{
          position: 'absolute',
          inset: '6% 4%',
          background: 'rgba(8, 9, 14, 0.82)',
          backdropFilter: 'blur(2px)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          width: '100%',
          maxWidth: 1480,
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* ── Title ── */}
        <div
          style={{
            fontFamily: '"IBM Plex Mono","Courier New",monospace',
            fontSize: 18,
            fontWeight: 700,
            color: '#c8a24d',
            letterSpacing: '5px',
            textTransform: 'uppercase',
            marginBottom: 36,
            clipPath: `inset(0 ${100 - titleWipe}% 0 0)`,
          }}
        >
          PROTEIN STRUCTURE PREDICTION
        </div>

        {/* ── Two column headers ── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 80px 1fr',
            gap: '0 0',
            marginBottom: 12,
          }}
        >
          {/* Before header */}
          <div
            style={{
              opacity: leftOpacity,
              transform: `translateX(${leftX}px)`,
              borderBottom: `4px solid ${RED}`,
              paddingBottom: 16,
            }}
          >
            <div style={{ fontFamily: '"IBM Plex Mono",monospace', fontSize: 13, fontWeight: 700, color: RED, letterSpacing: '4px', textTransform: 'uppercase', marginBottom: 6 }}>
              Old Method
            </div>
            <div style={{ fontFamily: '"Inter","Helvetica Neue",Arial,sans-serif', fontSize: 32, fontWeight: 800, color: '#f0f4f8', letterSpacing: '-0.5px' }}>
              50 Years of Science
            </div>
          </div>

          {/* VS */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              paddingBottom: 16,
              opacity: vsOpacity,
            }}
          >
            <span style={{ fontFamily: '"IBM Plex Mono",monospace', fontSize: 20, fontWeight: 900, color: 'rgba(255,255,255,0.3)', letterSpacing: '2px' }}>VS</span>
          </div>

          {/* After header */}
          <div
            style={{
              opacity: rightOpacity,
              transform: `translateX(${rightX}px)`,
              borderBottom: `4px solid ${GREEN}`,
              paddingBottom: 16,
            }}
          >
            <div style={{ fontFamily: '"IBM Plex Mono",monospace', fontSize: 13, fontWeight: 700, color: GREEN, letterSpacing: '4px', textTransform: 'uppercase', marginBottom: 6 }}>
              With AlphaFold AI
            </div>
            <div style={{ fontFamily: '"Inter","Helvetica Neue",Arial,sans-serif', fontSize: 32, fontWeight: 800, color: '#f0f4f8', letterSpacing: '-0.5px' }}>
              48 Hours
            </div>
          </div>
        </div>

        {/* ── Data rows ── */}
        {rows.map((row, i) => {
          const rowDriver = Math.max(0, frame - (startFrame + row.delay));
          const rowSpring = spring({ frame: rowDriver, fps, config: { damping: 44, stiffness: 200, mass: 0.8 } });
          const rowOpacity = interpolate(rowSpring, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const rowY = interpolate(rowSpring, [0, 1], [10, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

          return (
            <div
              key={i}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 80px 1fr',
                padding: '18px 0',
                borderBottom: i < rows.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                opacity: rowOpacity,
                transform: `translateY(${rowY}px)`,
              }}
            >
              {/* Before value */}
              <div style={{ fontFamily: '"Inter",Helvetica,Arial,sans-serif', fontSize: 30, fontWeight: 700, color: RED, letterSpacing: '-0.5px' }}>
                {row.before}
              </div>
              {/* Metric label — center */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontFamily: '"IBM Plex Mono",monospace', fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.35)', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', lineHeight: 1.4 }}>
                  {row.label}
                </div>
              </div>
              {/* After value */}
              <div style={{ fontFamily: '"Inter",Helvetica,Arial,sans-serif', fontSize: 30, fontWeight: 700, color: GREEN, letterSpacing: '-0.5px' }}>
                {row.after}
              </div>
            </div>
          );
        })}

        {/* ── Source attribution ── */}
        <div
          style={{
            fontFamily: '"IBM Plex Mono",monospace',
            fontSize: 12,
            color: 'rgba(255,255,255,0.28)',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            marginTop: 20,
            opacity: interpolate(frame, [startFrame + 60, startFrame + 74], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          }}
        >
          SOURCE: Jumper et al., Nature Vol. 596, 2021 · AlphaFold DB, EMBL-EBI &amp; Google DeepMind (CC-BY 4.0)
        </div>
      </div>
    </AbsoluteFill>
  );
};
