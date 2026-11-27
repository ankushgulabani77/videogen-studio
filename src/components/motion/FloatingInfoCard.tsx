import React from 'react';
import {
  useCurrentFrame,
  interpolate,
  spring,
  Easing,
} from 'remotion';

interface FloatingInfoCardProps {
  icon?: string;
  value: string;
  label: string;
  sublabel?: string;
  accentColor?: string;
  position?: 'left' | 'right' | 'center';
  startFrame: number;
  theme?: 'dark' | 'light';
}

export const FloatingInfoCard: React.FC<FloatingInfoCardProps> = ({
  icon,
  value,
  label,
  sublabel,
  accentColor = '#4f948f',
  position = 'right',
  startFrame,
  theme = 'dark',
}) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - startFrame);

  const hexToRgb = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `${r},${g},${b}`;
  };
  const accentRgb = hexToRgb(accentColor);

  // ── Entry spring ──
  const entrySpring = spring({
    frame: localFrame,
    fps: 30,
    config: { damping: 18, stiffness: 140, mass: 0.8 },
  });

  const entryOpacity = interpolate(entrySpring, [0, 0.2], [0, 1]);
  const entryY = interpolate(entrySpring, [0, 1], [40, 0]);
  const entryScale = interpolate(entrySpring, [0, 1], [0.9, 1.0]);

  // ── Continuous float ──
  const floatY = Math.sin(localFrame / 45) * 7;
  const floatRotate = Math.sin(localFrame / 60) * 0.6;

  // ── Border glow pulse ──
  const borderPulse = 0.25 + 0.1 * Math.sin(localFrame / 28);

  // ── Shimmer sweep every 90 frames ──
  const shimmerCycle = localFrame % 90;
  const shimmerX = interpolate(
    shimmerCycle,
    [0, 60],
    [-200, 800],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── Value shimmer ──
  const valueShimmerX = interpolate(
    frame % 80,
    [0, 60],
    [-200, 600],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── Position styles ──
  const positionStyle: React.CSSProperties =
    position === 'left'
      ? { position: 'absolute', left: 90, top: '50%' }
      : position === 'right'
      ? { position: 'absolute', right: 90, top: '50%' }
      : { position: 'absolute', left: '50%', top: '50%' };

  const positionTransform =
    position === 'center'
      ? `translate(-50%, calc(-50% + ${entryY + floatY}px)) scale(${entryScale}) rotate(${floatRotate}deg)`
      : `translateY(calc(-50% + ${entryY + floatY}px)) scale(${entryScale}) rotate(${floatRotate}deg)`;

  // ── Card styles by theme ──
  const cardStyle: React.CSSProperties =
    theme === 'dark'
      ? {
          background: 'rgba(12,18,32,0.88)',
          border: `1px solid rgba(${accentRgb},${borderPulse})`,
          borderRadius: 16,
          padding: '28px 40px',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          boxShadow: [
            '0 8px 60px rgba(0,0,0,0.7)',
            `0 0 0 1px rgba(${accentRgb},0.1) inset`,
            `0 0 30px rgba(${accentRgb},${borderPulse * 0.5})`,
          ].join(', '),
        }
      : {
          background: 'rgba(255,255,255,0.92)',
          border: `1px solid rgba(${accentRgb},${borderPulse + 0.05})`,
          borderRadius: 16,
          padding: '28px 40px',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          boxShadow: [
            '0 8px 40px rgba(0,0,0,0.12)',
            `0 0 20px rgba(${accentRgb},${borderPulse * 0.4})`,
          ].join(', '),
        };

  const labelColor = theme === 'dark' ? '#f0f4f8' : '#1a1a2e';
  const sublabelColor = theme === 'dark' ? '#8a9ab0' : '#666666';

  return (
    <div
      style={{
        ...positionStyle,
        transform: positionTransform,
        opacity: entryOpacity,
        zIndex: 10,
      }}
    >
      <div
        style={{
          ...cardStyle,
          position: 'relative',
          overflow: 'hidden',
          minWidth: 260,
          maxWidth: 480,
        }}
      >
        {/* ── Shimmer sweep overlay ── */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(
              105deg,
              transparent 30%,
              rgba(255,255,255,0.12) 50%,
              transparent 70%
            )`,
            backgroundSize: '400px 100%',
            backgroundPositionX: `${shimmerX}px`,
            borderRadius: 'inherit',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        {/* ── Content ── */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          {icon && (
            <div style={{ fontSize: 40, marginBottom: 8 }}>{icon}</div>
          )}

          {/* Value with shimmer */}
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <div
              style={{
                fontSize: 72,
                fontWeight: 900,
                color: accentColor,
                fontFamily: "'Inter', sans-serif",
                lineHeight: 1,
              }}
            >
              {value}
            </div>
            {/* Value shimmer span */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                fontSize: 72,
                fontWeight: 900,
                fontFamily: "'Inter', sans-serif",
                lineHeight: 1,
                background: `linear-gradient(
                  105deg,
                  transparent 25%,
                  rgba(255,255,255,0.3) 50%,
                  transparent 75%
                )`,
                backgroundSize: '400px 100%',
                backgroundPositionX: `${valueShimmerX}px`,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                pointerEvents: 'none',
              }}
            >
              {value}
            </div>
          </div>

          <div
            style={{
              fontSize: 24,
              fontWeight: 600,
              color: labelColor,
              fontFamily: "'Inter', sans-serif",
              marginTop: 8,
            }}
          >
            {label}
          </div>

          {sublabel && (
            <div
              style={{
                fontSize: 18,
                color: sublabelColor,
                fontFamily: "'Inter', sans-serif",
                marginTop: 6,
              }}
            >
              {sublabel}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
