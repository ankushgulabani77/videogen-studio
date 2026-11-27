import React from 'react';
import {
  AbsoluteFill,
  Img,
  staticFile,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';

export interface TickingImageItem {
  /** Relative path inside public/ (or URL) */
  src: string;
  /** Primary evidence label */
  title: string;
  /** Contextual journalistic subtitle */
  subtitle?: string;
  /** Optional telemetry tag (e.g. 'SPEC // TSMC N3P') */
  telemetry?: string;
}

export interface TickingImageBackgroundProps {
  /** Array of unique, verified images to cycle through */
  images: TickingImageItem[];
  /** Duration in frames for each image before the next "tick" (default 44 frames ≈ 1.46s) */
  intervalFrames?: number;
  /** Dark wash overlay opacity (default 0.72 to maintain foreground legibility) */
  overlayDarkness?: number;
  /** Whether to show the top-docked archival telemetry HUD (default true) */
  showTelemetryHud?: boolean;
  /** Optional custom ambient tint color (default '#070B14') */
  tintColor?: string;
}

/**
 * TickingImageBackground
 * Netflix-grade kinetic evidentiary photo stream.
 * Steps forward rhythmically ("tick tick tick") every intervalFrames.
 * Features:
 * - Mechanical shutter snap with spring physics on each tick boundary
 * - Continuous slow cinematic push-in (Ken Burns) during each hold
 * - Subtle 2-frame optical vignette dip on tick transitions
 * - Multi-segment LED progress pips indicating active evidence index
 * - High-contrast frosted glass telemetry badge (safely above the 160px CC zone)
 */
export const TickingImageBackground: React.FC<TickingImageBackgroundProps> = ({
  images,
  intervalFrames = 44,
  overlayDarkness = 0.72,
  showTelemetryHud = false,
  tintColor = '#070B14',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!images || images.length === 0) {
    return <AbsoluteFill style={{ backgroundColor: tintColor }} />;
  }

  // Active index cycles smoothly through evidence items with zero static freeze
  const totalItems = images.length;
  const currentIndex = Math.floor(frame / intervalFrames) % totalItems;
  const currentItem = images[currentIndex];

  // Local frame within current tick (0 to intervalFrames - 1)
  const localFrame = frame % intervalFrames;

  // 1. Shutter Snap Spring: Snaps from 1.05 down to 1.0 within ~8 frames
  const snapSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.6 },
  });

  // 2. Slow cinematic drift over the rest of the tick (1.00 -> 1.025)
  const driftScale = interpolate(
    localFrame,
    [0, intervalFrames],
    [1.0, 1.025],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const combinedScale = interpolate(snapSpring, [0, 1], [1.05, 1.0]) * driftScale;

  // 3. Shutter Flash / Vignette Dip at boundary (first 3 frames)
  const shutterFlash = interpolate(
    localFrame,
    [0, 2, 6],
    [0.25, 0.45, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: tintColor, overflow: 'hidden' }}>
      {/* ── 1. ACTIVE ARCHIVAL EVIDENCE IMAGE ───────────────────────────── */}
      <AbsoluteFill
        style={{
          transform: `scale(${combinedScale})`,
          transformOrigin: 'center center',
          filter: 'contrast(1.08) saturate(1.12)',
        }}
      >
        <Img
          src={staticFile(currentItem.src)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </AbsoluteFill>

      {/* ── 2. DARK CINEMATIC WASH (Ensures foreground graphics stay legible) ─ */}
      <AbsoluteFill
        style={{
          backgroundColor: tintColor,
          opacity: overlayDarkness,
        }}
      />

      {/* ── 3. RADIAL EDGE VIGNETTE & AMBIENT DEPTH ──────────────────────── */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(7, 11, 20, 0.20) 0%, rgba(7, 11, 20, 0.88) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* ── 4. SHUTTER FLASH DIP (Tactile mechanical projector snap) ─────── */}
      <AbsoluteFill
        style={{
          backgroundColor: '#FFFFFF',
          opacity: shutterFlash * 0.12,
          mixBlendMode: 'overlay',
          pointerEvents: 'none',
        }}
      />

      {/* ── 5. MINIMAL ARCHIVAL CITATION (Optional subtle watermark, zero sci-fi HUD) ─ */}
      {showTelemetryHud && (
        <div
          style={{
            position: 'absolute',
            bottom: 185,
            right: 80,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '4px 12px',
            backgroundColor: 'rgba(7, 11, 20, 0.70)',
            borderLeft: '2px solid rgba(255, 255, 255, 0.35)',
            borderRadius: 2,
            backdropFilter: 'blur(10px)',
            pointerEvents: 'none',
            zIndex: 20,
          }}
        >
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 10,
              color: 'rgba(255, 255, 255, 0.65)',
              letterSpacing: '0.10em',
              textTransform: 'uppercase',
            }}
          >
            ARCHIVE // {currentItem.title}
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};
