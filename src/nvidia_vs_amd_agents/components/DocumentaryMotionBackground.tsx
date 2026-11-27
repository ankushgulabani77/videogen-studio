import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';

export interface DocumentaryMotionBackgroundProps {
  /** Optional frame override (defaults to useCurrentFrame()) */
  frame?: number;
  /** Optional fps override (defaults to useVideoConfig().fps) */
  fps?: number;
  /** Canvas width (default 1920) */
  width?: number;
  /** Canvas height (default 1080) */
  height?: number;
  /** Ambient center glow accent color */
  glowColor?: string;
  /** Subtle grid line color */
  gridColor?: string;
  /** Grid cell size in px (default 60) */
  gridSize?: number;
  /** Grid opacity (0 to 1, default 0.45) */
  gridOpacity?: number;
  /** Total number of floating amber/peach dust motes (default 32) */
  dustCount?: number;
  /** Enable subtle vignette (capped at 0.32 opacity per editorial standard) */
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
  glowBlur: number;
  baseOpacity: number;
}

export const DocumentaryMotionBackground: React.FC<DocumentaryMotionBackgroundProps> = ({
  frame: frameProp,
  fps: fpsProp,
  width = 1920,
  height = 1080,
  glowColor = 'rgba(255, 107, 74, 0.09)',
  gridColor = 'rgba(255, 255, 255, 0.04)',
  gridSize = 60,
  gridOpacity = 0.45,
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
  const fps = fpsProp !== undefined ? fpsProp : videoConfig.fps;

  // Generate deterministic dust motes with varied sizes, speeds, and amber/peach palettes
  const motes = useMemo<DustMote[]>(() => {
    const colors = [
      '#FF8A65', // soft peach
      '#FACC15', // amber yellow
      '#FF6B4A', // signature coral
      '#FDE047', // luminous warm gold
    ];

    const result: DustMote[] = [];
    for (let i = 0; i < dustCount; i++) {
      // Deterministic pseudorandom values based on prime numbers
      const seed1 = ((i * 137.5) % 1920) / 1920;
      const seed2 = ((i * 269.3) % 1080) / 1080;
      const sizeMod = (i % 4) + 1; // 1 to 4
      const color = colors[i % colors.length];

      result.push({
        seedX: seed1 * width,
        seedY: seed2 * height,
        size: 1.8 + sizeMod * 0.75, // 2.55px to 4.8px
        speedY: 0.35 + (i % 5) * 0.12, // slow upward float
        speedX: (Math.sin(i * 1.7) * 0.25), // gentle horizontal drift
        freq: 0.035 + (i % 3) * 0.015,
        color,
        glowBlur: 4 + sizeMod * 2,
        baseOpacity: 0.3 + (i % 5) * 0.12, // 0.3 to 0.78
      });
    }
    return result;
  }, [dustCount, width, height]);

  // Subtle breathing pulse on the ambient glow
  const glowPulse = 1 + Math.sin(currentFrame * 0.04) * 0.06;
  const glowTranslateY = Math.sin(currentFrame * 0.02) * 15;

  // Slow horizontal grid translation for continuous organic drift
  const gridShiftX = (currentFrame * 0.25) % gridSize;
  const gridShiftY = (currentFrame * 0.15) % gridSize;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: '#070B14', // obsidian base
        overflow: 'hidden',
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

      {/* Layer 2: Warm Amber / Peach Atmospheric Center Glow (Breathing) */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '25%',
          width: '50%',
          height: '50%',
          transform: `scale(${glowPulse}) translateY(${glowTranslateY}px)`,
          borderRadius: '50%',
          background: `radial-gradient(circle at center, ${glowColor} 0%, rgba(250, 204, 21, 0.035) 45%, transparent 75%)`,
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      {/* Layer 3: Secondary Corner Cool Wash (Deep Cyan Horizon Accent) */}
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

      {/* Layer 4: Subtle Procedural Vector Grid Texture */}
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
            id="docu-motion-grid"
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
              fill="rgba(250, 204, 21, 0.15)"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#docu-motion-grid)" />
      </svg>

      {/* Layer 5: Gentle Floating Amber / Peach Dust Motes */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
        }}
      >
        {motes.map((mote, i) => {
          // Continuous upward floating with modulo wrap-around
          const totalDistanceY = currentFrame * mote.speedY;
          const currentY =
            (mote.seedY - totalDistanceY + height * 10) % (height + 40) - 20;

          // Sinusoidal horizontal sway
          const swayX = Math.sin(currentFrame * mote.freq + i) * 18;
          const currentX = (mote.seedX + currentFrame * mote.speedX + swayX + width) % width;

          // Natural twinkle / opacity breathing
          const twinkle = Math.sin(currentFrame * 0.08 + i * 1.5) * 0.25;
          const finalOpacity = Math.max(0.12, Math.min(0.9, mote.baseOpacity + twinkle));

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

      {/* Layer 7: Subtle Forensics / Archival Telemetry Tags */}
      {showTelemetry && (
        <>
          <div
            style={{
              position: 'absolute',
              top: 28,
              left: 48,
              fontFamily: '"Space Mono", monospace',
              fontSize: 10,
              letterSpacing: '0.22em',
              color: 'rgba(255, 255, 255, 0.25)',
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
                backgroundColor: '#FF6B4A',
              }}
            />
            {telemetryTag}
          </div>
          <div
            style={{
              position: 'absolute',
              top: 28,
              right: 48,
              fontFamily: '"Space Mono", monospace',
              fontSize: 10,
              letterSpacing: '0.18em',
              color: 'rgba(255, 255, 255, 0.20)',
              pointerEvents: 'none',
            }}
          >
            DREAMS UNTOLD // INVESTIGATIVE REPOSITORY
          </div>
        </>
      )}

      {/* Content Children */}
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
