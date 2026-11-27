import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_PRESETS } from '../../components/motion/library/palette';
import { NvidiaLogo } from './OfficialLogos';

export interface OlympusSpecsCardProps {
  /** Optional frame override (defaults to useCurrentFrame()) */
  frame?: number;
  /** Optional fps override (defaults to useVideoConfig().fps) */
  fps?: number;
  /** Canvas width (default 1920) */
  width?: number;
  /** Canvas height (default 1080) */
  height?: number;
  /** Entrance animation delay in frames (default 0) */
  delay?: number;
  /** Total visible duration in frames (default 180) */
  durationInFrames?: number;
  /** Bottom dock offset in px (default 180, strictly above 160px YouTube CC safe zone) */
  bottom?: number;
  /** Left offset in px (default 80) */
  left?: number;
  /** Right offset in px (default 80) */
  right?: number;
  /** Card height in px (default 185) */
  cardHeight?: number;
  /** When true (default), anchors at bottom 180px */
  elevateAboveCc?: boolean;
}

/**
 * OlympusSpecsCard (Human Broadcast Editorial Masterpiece)
 * Handcrafted for Dreams Untold documentary standards (Vox / Bloomberg / Frontline).
 *
 * Eliminates all AI tropes:
 * - NO miniature glowing green wireframe box
 * - NO microscopic 9px monospace fonts or cyber HUD dots
 * - Commands the screen width with bold, broadcast-grade statistical punch
 * - Massive readable metric typography (32px numbers, clear plain-English labels)
 * - Official vector NVIDIA branding
 * - 100% compliant with YouTube CC 160px safe zone
 */
export const OlympusSpecsCard: React.FC<OlympusSpecsCardProps> = ({
  frame: frameProp,
  fps: fpsProp,
  delay = 0,
  durationInFrames = 180,
  bottom = 180,
  left = 80,
  right = 80,
  cardHeight = 225,
  elevateAboveCc = true,
}) => {
  const currentFrameHook = useCurrentFrame();
  const videoConfig = useVideoConfig();

  const currentFrame = frameProp !== undefined ? frameProp : currentFrameHook;
  const fps = fpsProp !== undefined ? fpsProp : videoConfig.fps;
  const localFrame = Math.max(0, currentFrame - delay);

  // Entrance spring animation
  const entrance = spring({
    frame: localFrame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  // Staggered springs for the 3 forensic spec metric badges
  const specSpring1 = spring({
    frame: Math.max(0, localFrame - 4),
    fps,
    config: { stiffness: 260, damping: 20 },
  });
  const specSpring2 = spring({
    frame: Math.max(0, localFrame - 8),
    fps,
    config: { stiffness: 260, damping: 20 },
  });
  const specSpring3 = spring({
    frame: Math.max(0, localFrame - 12),
    fps,
    config: { stiffness: 260, damping: 20 },
  });

  // Exit transition
  const exitStart = durationInFrames - 16;
  const exitProgress = interpolate(localFrame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, 20]);

  const translateY = interpolate(entrance, [0, 1], [35, 0]) + exitTranslateY;
  const opacity = interpolate(entrance, [0, 1], [0, 1]) * exitOpacity;

  const effectiveBottom = elevateAboveCc ? Math.max(bottom, 180) : bottom;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: effectiveBottom,
        left,
        right,
        height: cardHeight,
        zIndex: 50,
        pointerEvents: 'none',
        opacity,
        transform: `translateY(${translateY}px)`,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* ── CARD SHELL: SOLID OBSIDIAN EDITORIAL BROADCAST PANEL ─────────── */}
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(10, 16, 28, 0.96)',
          border: '1.5px solid rgba(255, 255, 255, 0.16)',
          borderTop: '5px solid #76B900', // Signature Nvidia Green
          borderRadius: 10,
          padding: '16px 28px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
        }}
      >
        {/* ── TOP HEADER / IDENTITY ROW ────────────────────────────────────── */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            paddingBottom: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <NvidiaLogo size={28} showWordmark={true} />
            <div
              style={{
                width: 2,
                height: 24,
                backgroundColor: 'rgba(255, 255, 255, 0.25)',
              }}
            />
            <h1
              style={{
                fontFamily: '"Impact", "Bebas Neue", "Oswald", sans-serif',
                fontSize: 34,
                fontWeight: 900,
                letterSpacing: '0.04em',
                color: '#FFFFFF',
                margin: 0,
                textTransform: 'uppercase',
                lineHeight: 1.0,
              }}
            >
              NVIDIA VERA · CUSTOM OLYMPUS CPU
            </h1>
            <span
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 20,
                fontStyle: 'italic',
                color: '#86EFAC',
              }}
            >
              "Nvidia's Emergency Counter-Move"
            </span>
          </div>

          <div
            style={{
              backgroundColor: '#76B900',
              color: '#000000',
              padding: '6px 14px',
              borderRadius: 4,
              fontFamily: "'Space Mono', monospace",
              fontSize: 15,
              fontWeight: 900,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            COMPUTEX 2026 OFFICIAL KEYNOTE SPEC
          </div>
        </div>

        {/* ── 3 FORENSIC SPEC METRIC COLUMNS (HIGH-IMPACT STATS) ──────────── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 20,
            marginTop: 8,
            marginBottom: 6,
          }}
        >
          {/* Column 1: Core Count */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              borderLeft: '5px solid #76B900',
              borderRadius: '0 6px 6px 0',
              padding: '10px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              transform: `scale(${specSpring1})`,
              opacity: specSpring1,
            }}
          >
            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 16,
                fontWeight: 800,
                color: '#76B900',
                letterSpacing: '0.10em',
                textTransform: 'uppercase',
              }}
            >
              CORE ARCHITECTURE
            </div>
            <div
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 38,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.03em',
                lineHeight: 1.05,
              }}
            >
              88 CORES · 176 THREADS
            </div>
            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 18,
                fontWeight: 700,
                color: '#CBD5E1',
                letterSpacing: '0.02em',
              }}
            >
              CUSTOM OLYMPUS SILICON
            </div>
          </div>

          {/* Column 2: Memory Bandwidth */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              borderLeft: '5px solid #FACC15',
              borderRadius: '0 6px 6px 0',
              padding: '10px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              transform: `scale(${specSpring2})`,
              opacity: specSpring2,
            }}
          >
            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 16,
                fontWeight: 800,
                color: '#FACC15',
                letterSpacing: '0.10em',
                textTransform: 'uppercase',
              }}
            >
              MEMORY BANDWIDTH
            </div>
            <div
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 38,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.03em',
                lineHeight: 1.05,
              }}
            >
              1.2 TB/s LPDDR5X
            </div>
            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 18,
                fontWeight: 700,
                color: '#CBD5E1',
                letterSpacing: '0.02em',
              }}
            >
              DIRECT NVLINK FABRIC
            </div>
          </div>

          {/* Column 3: Loaded Latency */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              borderLeft: '5px solid #10B981',
              borderRadius: '0 6px 6px 0',
              padding: '10px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              transform: `scale(${specSpring3})`,
              opacity: specSpring3,
            }}
          >
            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 16,
                fontWeight: 800,
                color: '#10B981',
                letterSpacing: '0.10em',
                textTransform: 'uppercase',
              }}
            >
              HOST LATENCY REDUCTION
            </div>
            <div
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 38,
                fontWeight: 900,
                color: '#10B981',
                letterSpacing: '0.03em',
                lineHeight: 1.05,
              }}
            >
              40% LOWER LATENCY
            </div>
            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 18,
                fontWeight: 700,
                color: '#CBD5E1',
                letterSpacing: '0.02em',
              }}
            >
              BEATS STANDARD x86 HOST
            </div>
          </div>
        </div>

        {/* ── CARD FOOTER / HARDWARE FOOTNOTE ──────────────────────────────── */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255, 255, 255, 0.10)',
            paddingTop: 8,
          }}
        >
          <div
            style={{
              fontFamily: '"Space Mono", monospace',
              fontSize: 19,
              fontWeight: 700,
              color: '#FACC15',
              letterSpacing: '0.04em',
            }}
          >
            EVIDENCE: NVIDIA ADMITTED GPUS CANNOT RUN AGENTS ALONE
          </div>
          <div
            style={{
              fontFamily: '"Space Mono", monospace',
              fontSize: 18,
              color: '#76B900',
              fontWeight: 800,
              letterSpacing: '0.08em',
            }}
          >
            NVLINK C2C: 1.8 TB/s
          </div>
        </div>
      </div>
    </div>
  );
};
