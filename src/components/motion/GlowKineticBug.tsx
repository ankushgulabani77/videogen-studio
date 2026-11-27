import React from 'react';
import {
  useCurrentFrame,
  interpolate,
  spring,
  Easing,
} from 'remotion';

interface GlowKineticBugProps {
  text: string;
  startFrame: number;
  endFrame: number;
  accentColor?: string;
}

// 6 directions: every 60° around the center
const PARTICLE_ANGLES = [0, 60, 120, 180, 240, 300];

export const GlowKineticBug: React.FC<GlowKineticBugProps> = ({
  text,
  startFrame,
  endFrame,
  accentColor = '#38d9c0',
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  // ── Visibility gate ──
  if (frame < startFrame || frame > endFrame) return null;

  // ── Phase 1: Entry (0–20) ──

  // Scan line: width 0→100% over frames 0–8
  const scanWidth = interpolate(
    localFrame,
    [0, 8],
    [0, 100],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Text clip reveal: frames 5–18
  const textClip = interpolate(
    localFrame,
    [5, 18],
    [100, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Border opacity: 0–8
  const borderOpacityEntry = interpolate(
    localFrame,
    [0, 8],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Flash: frames 0–3
  const flashOpacity = interpolate(
    localFrame,
    [0, 1, 3],
    [0.3, 0.3, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── Phase 2: Idle pulse ──
  const borderIdlePulse = 0.4 + 0.2 * Math.sin(frame / 18);
  const scaleBreath = 1 + 0.008 * Math.sin(frame / 22);
  const shadowSize = 8 + 8 * Math.sin(frame / 16);

  // ── Phase 3: Exit (endFrame-12 → endFrame) ──
  const exitLocalFrame = frame - (endFrame - 12);
  const exitClip = interpolate(
    exitLocalFrame,
    [0, 12],
    [0, 100],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const exitOpacity = interpolate(
    exitLocalFrame,
    [0, 12],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── Determine active phase ──
  const isExiting = frame > endFrame - 12;
  const isIdle = localFrame >= 20 && !isExiting;

  // ── Combined clip path ──
  let clipPathValue = `inset(0 ${textClip}% 0 0)`;
  if (isExiting) {
    clipPathValue = `inset(0 0 0 ${exitClip}%)`;
  } else if (isIdle) {
    clipPathValue = 'inset(0 0% 0 0)';
  }

  // ── Combined opacity ──
  const opacity = isExiting ? exitOpacity : borderOpacityEntry;

  // ── Border ──
  const borderOpacity = isIdle ? borderIdlePulse : borderOpacityEntry;

  // ── Particle burst — active at localFrame 8–28 ──
  const burstLocalFrame = localFrame - 8;
  const showParticles = burstLocalFrame >= 0 && burstLocalFrame <= 28;

  // ── Helper: hex to rgb ──
  const hexToRgb = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `${r},${g},${b}`;
  };
  const accentRgb = hexToRgb(accentColor);

  return (
    <div
      style={{
        position: 'absolute',
        top: 110,
        right: 90,
        zIndex: 15,
        opacity,
      }}
    >
      {/* ── Particle burst (absolute relative to bug center) ── */}
      {showParticles && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            pointerEvents: 'none',
            zIndex: 20,
          }}
        >
          {PARTICLE_ANGLES.map((angleDeg, i) => {
            const angleRad = (angleDeg * Math.PI) / 180;
            const particleFrame = Math.max(0, burstLocalFrame - i * 0.5);

            const radius = interpolate(
              particleFrame,
              [0, 20],
              [0, 40],
              {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.out(Easing.cubic),
              }
            );

            const particleOpacity = interpolate(
              particleFrame,
              [0, 4, 20],
              [0, 1, 0],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );

            const px = Math.cos(angleRad) * radius;
            const py = Math.sin(angleRad) * radius;

            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  width: 4,
                  height: 4,
                  borderRadius: '50%',
                  background: accentColor,
                  opacity: particleOpacity,
                  transform: `translate(calc(-50% + ${px}px), calc(-50% + ${py}px))`,
                  boxShadow: `0 0 6px ${accentColor}`,
                }}
              />
            );
          })}
        </div>
      )}

      {/* ── Main bug container ── */}
      <div
        style={{
          position: 'relative',
          background: 'rgba(0,0,0,0.6)',
          borderRadius: 6,
          padding: '6px 18px',
          border: `1px solid rgba(${accentRgb},${borderOpacity})`,
          boxShadow: `0 0 ${shadowSize}px rgba(${accentRgb},0.25)`,
          transform: `scale(${isIdle ? scaleBreath : 1})`,
          overflow: 'hidden',
        }}
      >
        {/* ── Entry flash ── */}
        {localFrame < 4 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: '#ffffff',
              opacity: flashOpacity,
              pointerEvents: 'none',
              zIndex: 10,
            }}
          />
        )}

        {/* ── Scan line ── */}
        {localFrame < 12 && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              height: 2,
              width: `${scanWidth}%`,
              background: accentColor,
              boxShadow: `0 0 8px ${accentColor}`,
              zIndex: 5,
            }}
          />
        )}

        {/* ── Text ── */}
        <span
          style={{
            display: 'block',
            clipPath: clipPathValue,
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 22,
            fontWeight: 700,
            color: accentColor,
            letterSpacing: 2,
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};
