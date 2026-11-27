import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';

export interface TechAmbientBackdropProps {
  primaryAccent?: string;
  secondaryAccent?: string;
  gridOpacity?: number;
  particleCount?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

interface BokehParticle {
  x: number;
  y: number;
  size: number;
  color: string;
  speedY: number;
  driftX: number;
  freq: number;
  baseOpacity: number;
}

/**
 * TechAmbientBackdrop — Ultra-Clean Consumer Tech Visual Atmosphere
 * Replaces dark forensic/dossier voids with a radiant, premium consumer-tech stage:
 * - Deep futuristic navy/obsidian gradient
 * - Luminous dual-tone chromatic radial glows (breathing softly)
 * - Ultra-fine modern dot/grid matrix
 * - Soft luminous floating bokeh photons
 */
export const TechAmbientBackdrop: React.FC<TechAmbientBackdropProps> = ({
  primaryAccent = '#38BDF8', // Cyan / Electric Blue
  secondaryAccent = '#6366F1', // Indigo / Purple
  gridOpacity = 0.22,
  particleCount = 24,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const { width = 1920, height = 1080 } = useVideoConfig();

  // Floating bokeh particles
  const particles = useMemo<BokehParticle[]>(() => {
    const palette = [primaryAccent, secondaryAccent, '#10B981', '#FFFFFF'];
    const list: BokehParticle[] = [];
    for (let i = 0; i < particleCount; i++) {
      const seedX = ((i * 163.7) % 1920) / 1920;
      const seedY = ((i * 281.3) % 1080) / 1080;
      list.push({
        x: seedX * width,
        y: seedY * height,
        size: 3 + (i % 4) * 2.5, // 3px to 10.5px
        color: palette[i % palette.length],
        speedY: 0.25 + (i % 4) * 0.08,
        driftX: Math.cos(i * 1.5) * 0.35,
        freq: 0.02 + (i % 3) * 0.015,
        baseOpacity: 0.25 + (i % 5) * 0.12,
      });
    }
    return list;
  }, [particleCount, primaryAccent, secondaryAccent, width, height]);

  // Breathing light pulse
  const pulse = 1 + Math.sin(frame * 0.03) * 0.06;
  const pulseSecondary = 1 + Math.cos(frame * 0.025) * 0.05;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        backgroundColor: '#060A14',
        overflow: 'hidden',
        pointerEvents: 'none',
        ...style,
      }}
    >
      {/* 1. Deep Futuristic Base Radial Gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 25%, #0B1528 0%, #060B16 50%, #03060C 100%)',
        }}
      />

      {/* 2. Primary Radiant Atmosphere Wash (Top Center) */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          left: '20%',
          width: '60%',
          height: '60%',
          borderRadius: '50%',
          background: `radial-gradient(circle at center, ${primaryAccent}25 0%, ${secondaryAccent}15 45%, transparent 75%)`,
          filter: 'blur(80px)',
          transform: `scale(${pulse})`,
          opacity: 0.85,
        }}
      />

      {/* 3. Secondary Rim Glow (Bottom Right) */}
      <div
        style={{
          position: 'absolute',
          bottom: '-10%',
          right: '5%',
          width: '45%',
          height: '45%',
          borderRadius: '50%',
          background: `radial-gradient(circle at center, ${secondaryAccent}20 0%, ${primaryAccent}10 50%, transparent 80%)`,
          filter: 'blur(90px)',
          transform: `scale(${pulseSecondary})`,
          opacity: 0.7,
        }}
      />

      {/* 4. Sleek Modern Tech Dot Matrix Pattern */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: gridOpacity,
        }}
      >
        <defs>
          <pattern
            id="tech-dots"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.2" fill="rgba(255, 255, 255, 0.35)" />
            <circle cx="26" cy="26" r="0.8" fill="rgba(56, 189, 248, 0.3)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#tech-dots)" />
      </svg>

      {/* 5. Floating Bokeh Light Particles */}
      <div style={{ position: 'absolute', inset: 0 }}>
        {particles.map((p, idx) => {
          const curY = (p.y - frame * p.speedY + height * 5) % height;
          const curX =
            (p.x + Math.sin(frame * p.freq + idx) * 20 + width) % width;
          const shimmer = Math.sin(frame * 0.05 + idx) * 0.15;
          const opacity = Math.max(0.1, Math.min(0.9, p.baseOpacity + shimmer));

          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: curX,
                top: curY,
                width: p.size,
                height: p.size,
                borderRadius: '50%',
                backgroundColor: p.color,
                opacity,
                filter: p.size > 5 ? 'blur(1.5px)' : 'none',
                boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
              }}
            />
          );
        })}
      </div>

      {/* Render children if supplied */}
      {children && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 10 }}>
          {children}
        </div>
      )}
    </div>
  );
};
