import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { TOKENS } from '../types';

export interface DocumentaryMotionBackgroundProps {
  /** Optional frame override (defaults to useCurrentFrame()) */
  frame?: number;
  /** Accent color for center atmospheric glow */
  accentColor?: string;
  /** Subtle grid line color */
  gridColor?: string;
  /** Grid cell size in px (default 60) */
  gridSize?: number;
  /** Grid opacity (0 to 1, default 0.40) */
  gridOpacity?: number;
  /** Total number of floating amber/peach/coral dust motes (default 32) */
  dustCount?: number;
  /** Enable subtle vignette (strictly capped at 0.32 opacity per editorial rule) */
  showVignette?: boolean;
  /** Show subtle technical telemetry stamps in corners */
  showTelemetry?: boolean;
  /** Telemetry tag text */
  telemetryTag?: string;
  /** Child elements rendered over background */
  children?: React.ReactNode;
  /** Optional container style overrides */
  style?: React.CSSProperties;
}

interface DustMote {
  seedX: number;
  seedY: number;
  size: number;
  speedY: number;
  speedX: number;
  freq: number;
  color: string;
  baseOpacity: number;
}

export const DocumentaryMotionBackground: React.FC<DocumentaryMotionBackgroundProps> = ({
  frame: frameProp,
  accentColor = TOKENS.CYAN,
  gridColor = 'rgba(255, 255, 255, 0.04)',
  gridSize = 60,
  gridOpacity = 0.40,
  dustCount = 32,
  showVignette = true,
  showTelemetry = true,
  telemetryTag = 'SYSTEM // TELEMETRY TRACE 2026',
  children,
  style,
}) => {
  const currentFrameHook = useCurrentFrame();
  const videoConfig = useVideoConfig();

  const currentFrame = frameProp !== undefined ? frameProp : currentFrameHook;
  const { width = 1920, height = 1080 } = videoConfig;

  // Generate deterministic dust motes with varied sizes, speeds, and editorial palettes
  const motes = useMemo<DustMote[]>(() => {
    const colors = [
      TOKENS.CORAL,
      TOKENS.AMBER,
      TOKENS.CYAN,
      TOKENS.AGED_LINEN,
    ];

    const result: DustMote[] = [];
    for (let i = 0; i < dustCount; i++) {
      const seed1 = ((i * 137.5) % 1920) / 1920;
      const seed2 = ((i * 269.3) % 1080) / 1080;
      const sizeMod = (i % 4) + 1;
      const color = colors[i % colors.length];

      result.push({
        seedX: seed1 * width,
        seedY: seed2 * height,
        size: 1.8 + sizeMod * 0.75, // 2.55px to 4.8px
        speedY: 0.32 + (i % 5) * 0.10, // slow upward float
        speedX: Math.sin(i * 1.7) * 0.22, // gentle horizontal drift
        freq: 0.035 + (i % 3) * 0.015,
        color,
        baseOpacity: 0.25 + (i % 5) * 0.10, // 0.25 to 0.65
      });
    }
    return result;
  }, [dustCount, width, height]);

  // Subtle breathing pulse on the ambient atmospheric glow
  const glowPulse = 1 + Math.sin(currentFrame * 0.035) * 0.05;
  const glowTranslateY = Math.sin(currentFrame * 0.018) * 14;

  // Slow grid translation for continuous organic drift (never static)
  const gridShiftX = (currentFrame * 0.22) % gridSize;
  const gridShiftY = (currentFrame * 0.14) % gridSize;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'absolute',
        inset: 0,
        backgroundColor: TOKENS.OBSIDIAN_BASE,
        overflow: 'hidden',
        pointerEvents: 'none',
        ...style,
      }}
    >
      {/* Layer 1: Multi-stop Deep Obsidian and Deep Navy Radial Gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 35%, #0E1726 0%, #080D1A 45%, #050810 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Layer 2: Warm Atmospheric Center Glow (Breathing) */}
      <div
        style={{
          position: 'absolute',
          top: '15%',
          left: '25%',
          width: '50%',
          height: '50%',
          transform: `scale(${glowPulse}) translateY(${glowTranslateY}px)`,
          borderRadius: '50%',
          background: `radial-gradient(circle at center, ${accentColor}18 0%, rgba(245, 158, 11, 0.025) 45%, transparent 75%)`,
          filter: 'blur(65px)',
          pointerEvents: 'none',
        }}
      />

      {/* Layer 3: Secondary Horizon Wash */}
      <div
        style={{
          position: 'absolute',
          bottom: '-10%',
          right: '-5%',
          width: '45%',
          height: '45%',
          borderRadius: '50%',
          background:
            'radial-gradient(circle at center, rgba(56, 189, 248, 0.04) 0%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
        }}
      />

      {/* Layer 4: Procedural Vector Grid Texture with Crosshairs */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: gridOpacity,
        }}
      >
        <defs>
          <pattern
            id="googlebook-motion-grid"
            width={gridSize}
            height={gridSize}
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${gridShiftX}, ${gridShiftY})`}
          >
            {/* Fine grid hairline */}
            <path
              d={`M ${gridSize} 0 L 0 0 0 ${gridSize}`}
              fill="none"
              stroke={gridColor}
              strokeWidth="0.8"
            />
            {/* Corner coordinate crosshair dot */}
            <circle cx="0" cy="0" r="1.2" fill="rgba(255, 255, 255, 0.12)" />
            {/* Subtle mid-cell micro tick */}
            <circle
              cx={gridSize / 2}
              cy={gridSize / 2}
              r="0.6"
              fill="rgba(245, 158, 11, 0.15)"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#googlebook-motion-grid)" />
      </svg>

      {/* Layer 5: Floating Amber / Peach / Cyan Dust Motes */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
        }}
      >
        {motes.map((mote, i) => {
          const totalDistanceY = currentFrame * mote.speedY;
          const currentY =
            (mote.seedY - totalDistanceY + height * 10) % (height + 40) - 20;
          const swayX = Math.sin(currentFrame * mote.freq + i) * 16;
          const currentX = (mote.seedX + currentFrame * mote.speedX + swayX + width) % width;
          const twinkle = Math.sin(currentFrame * 0.08 + i * 1.5) * 0.20;
          const finalOpacity = Math.max(0.10, Math.min(0.85, mote.baseOpacity + twinkle));

          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: currentX,
                top: currentY,
                width: mote.size,
                height: mote.size,
                borderRadius: '50%',
                backgroundColor: mote.color,
                opacity: finalOpacity,
                filter: mote.size > 3.5 ? 'blur(0.5px)' : 'none',
                transform: 'translate(-50%, -50%)',
              }}
            />
          );
        })}
      </div>

      {/* Layer 6: Editorial Vignette (Strictly capped at 0.32 alpha per Rule 5) */}
      {showVignette && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at center, transparent 55%, rgba(5, 8, 16, 0.32) 100%)',
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Layer 7: Archival Forensics / Telemetry Corner Tags */}
      {showTelemetry && (
        <>
          <div
            style={{
              position: 'absolute',
              top: 28,
              left: 48,
              fontFamily: 'Space Mono, monospace',
              fontSize: 11,
              letterSpacing: '0.20em',
              color: 'rgba(255, 255, 255, 0.30)',
              textTransform: 'uppercase',
              pointerEvents: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: accentColor,
              }}
            />
            {telemetryTag}
          </div>
          <div
            style={{
              position: 'absolute',
              top: 28,
              right: 48,
              fontFamily: 'Space Mono, monospace',
              fontSize: 11,
              letterSpacing: '0.18em',
              color: 'rgba(255, 255, 255, 0.25)',
              pointerEvents: 'none',
            }}
          >
            DREAMS UNTOLD // INVESTIGATIVE REPOSITORY
          </div>
        </>
      )}

      {/* Render children if any */}
      {children && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 10,
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
};
