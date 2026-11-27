import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_PRESETS } from '../../components/motion/library/palette';

export interface TomsHardwareDossierProps {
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
  /** Delay before highlighter sweep begins (default 24) */
  highlightDelay?: number;
  /** Total visible duration in frames (default 160) */
  durationInFrames?: number;
  /** Card scale multiplier (default 1.0) */
  scale?: number;
  /** Bottom offset in px (default 180, strictly above YouTube CC zone) */
  bottom?: number;
}

export const TomsHardwareDossier: React.FC<TomsHardwareDossierProps> = ({
  frame: frameProp,
  fps: fpsProp,
  width = 1920,
  height = 1080,
  delay = 0,
  highlightDelay = 24,
  durationInFrames = 160,
  scale = 1.0,
  bottom = 180,
}) => {
  const currentFrameHook = useCurrentFrame();
  const videoConfig = useVideoConfig();

  const currentFrame = frameProp !== undefined ? frameProp : currentFrameHook;
  const fps = fpsProp !== undefined ? fpsProp : videoConfig.fps;

  const localFrame = Math.max(0, currentFrame - delay);

  // 3D paper entrance spring (tactile drop with slight physical tilt)
  const entrance = spring({
    frame: localFrame,
    fps,
    config: { damping: 15, stiffness: 130, mass: 0.9 },
  });

  // Rubber ink stamp slam (arrives at frame 14 with overshoot)
  const stampEntrance = spring({
    frame: Math.max(0, localFrame - 14),
    fps,
    config: SPRING_PRESETS.slam,
  });

  // Highlighter sweep progress across the quote (0% to 100%)
  const highlightProgress = interpolate(
    localFrame,
    [highlightDelay, highlightDelay + 28],
    [0, 100],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Secondary highlighter line progress (for multi-line text)
  const highlightProgressLine2 = interpolate(
    localFrame,
    [highlightDelay + 12, highlightDelay + 36],
    [0, 100],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Continuous subtle Ken Burns camera zoom
  const cameraZoom = interpolate(localFrame, [0, durationInFrames], [1.0, 1.03], {
    extrapolateRight: 'clamp',
  });

  // Exit transition
  const exitStart = durationInFrames - 16;
  const exitProgress = interpolate(localFrame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, -25]);

  // Dynamic 3D tilt coordinates
  const rotateX = interpolate(entrance, [0, 1], [7, 1]);
  const rotateY = interpolate(entrance, [0, 1], [-4, -1]);
  const translateY = interpolate(entrance, [0, 1], [50, 0]) + exitTranslateY;
  const opacity = interpolate(entrance, [0, 1], [0, 1]) * exitOpacity;

  return (
    <div
      style={{
        position: 'absolute',
        bottom,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 1200,
        maxWidth: 'calc(100% - 160px)',
        perspective: 1200,
        zIndex: 45,
        pointerEvents: 'none',
        opacity,
      }}
    >
      {/* 3D Physical Paper Sheet */}
      <div
        style={{
          transform: `translateY(${translateY}px) scale(${entrance * scale * cameraZoom}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transformOrigin: 'center bottom',
          backgroundColor: '#FAF7F0', // warm archival linen paper
          borderRadius: 8,
          padding: '24px 36px',
          border: '2px solid rgba(0, 0, 0, 0.25)',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Subtle Archival Paper Texture / Edge Tint */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 5,
            background:
              'linear-gradient(to right, #D97706 0%, #F59E0B 50%, #D97706 100%)',
          }}
        />

        {/* ── TOP MASTHEAD HEADER ─────────────────────────────────────────── */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '2px solid #0A131F',
            paddingBottom: 10,
          }}
        >
          {/* Masthead Title & Tom's Hardware Bug */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                backgroundColor: '#14171F',
                padding: '6px 14px',
                borderRadius: 4,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: '#FACC15',
                }}
              />
              <span
                style={{
                  fontFamily: '"Space Mono", monospace',
                  fontSize: 18,
                  fontWeight: 900,
                  letterSpacing: '0.12em',
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                }}
              >
                TOM'S HARDWARE
              </span>
            </div>

            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: '#1C1F24',
                textTransform: 'uppercase',
              }}
            >
              INVESTIGATIVE REPORT · SEPT 2026
            </div>
          </div>

          {/* Archival Case Reference */}
          <div
            style={{
              fontFamily: '"Space Mono", monospace',
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#991B1B',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              marginRight: 210,
            }}
          >
            EXHIBIT · TELEMETRY LEAK
          </div>
        </div>

        {/* ── BYLINE & INVESTIGATIVE SUBHEAD ──────────────────────────────── */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
          }}
        >
          <div
            style={{
              fontFamily: '"Space Mono", monospace',
              fontSize: 16,
              fontWeight: 700,
              color: '#4B5563',
              letterSpacing: '0.06em',
            }}
          >
            By <strong style={{ color: '#111827' }}>Jake Roach</strong> · Senior Hardware Editor
          </div>
          <div
            style={{
              fontFamily: '"Space Mono", monospace',
              fontSize: 16,
              color: '#B45309',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            PRIMARY SERVER AUDIT DUMP
          </div>
        </div>

        {/* ── CORE LEAKED QUOTE WITH ANIMATED HIGHLIGHTER SWEEP ──────────── */}
        <div
          style={{
            position: 'relative',
            marginTop: 4,
            marginBottom: 4,
            padding: '4px 0',
          }}
        >
          {/* The Exact Leaked Quote Lines */}
          <div style={{ position: 'relative', display: 'inline-block', width: '100%' }}>
            {/* Animated Highlighter Strip - Line 1 */}
            <div
              style={{
                position: 'absolute',
                top: 2,
                left: -8,
                height: 52,
                width: `${highlightProgress}%`,
                backgroundColor: '#FACC15', // Vibrant amber highlighter
                opacity: 0.88,
                mixBlendMode: 'multiply',
                borderRadius: '4px 8px 6px 2px',
                zIndex: 1,
                pointerEvents: 'none',
              }}
            />

            {/* Animated Highlighter Strip - Line 2 */}
            <div
              style={{
                position: 'absolute',
                top: 56,
                left: -8,
                height: 52,
                width: `${highlightProgressLine2}%`,
                backgroundColor: '#FACC15',
                opacity: 0.88,
                mixBlendMode: 'multiply',
                borderRadius: '4px 6px 8px 3px',
                zIndex: 1,
                pointerEvents: 'none',
              }}
            />

            {/* Main Editorial Quote Typography */}
            <h1
              style={{
                position: 'relative',
                zIndex: 2,
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: 42,
                fontWeight: 900,
                lineHeight: 1.28,
                color: '#0A131F',
                margin: 0,
                letterSpacing: '-0.01em',
              }}
            >
              "Meta Muse runs agents on AMD EPYC Turin hosts with two cores and 8GB of memory"
            </h1>
          </div>
        </div>

        {/* ── TECHNICAL EXPLANATION / INVESTIGATIVE FOOTNOTE ──────────────── */}
        <div
          style={{
            borderTop: '2px solid #E5E7EB',
            paddingTop: 12,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <div
            style={{
              fontFamily: '"Space Mono", monospace',
              fontSize: 22,
              fontWeight: 800,
              color: '#0F172A',
              letterSpacing: '0.04em',
              whiteSpace: 'nowrap',
            }}
          >
            CONFIRMED: ZERO GPUS · RUNS ON AMD ZEN-5
          </div>

          {/* Forensic Specs Badge Row */}
          <div
            style={{
              display: 'flex',
              gap: 12,
            }}
          >
            <div
              style={{
                backgroundColor: '#ED1C24',
                color: '#FFFFFF',
                padding: '6px 16px',
                borderRadius: 4,
                textAlign: 'center',
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 24,
                letterSpacing: '0.05em',
              }}
            >
              AMD EPYC TURIN
            </div>

            <div
              style={{
                backgroundColor: '#1E293B',
                color: '#FFFFFF',
                padding: '6px 16px',
                borderRadius: 4,
                textAlign: 'center',
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 24,
                letterSpacing: '0.05em',
              }}
            >
              2 CORES · 8GB RAM
            </div>
          </div>
        </div>

        {/* ── FORENSIC RUBBER INK STAMP SLAM (TOP RIGHT) ──────────────────── */}
        <div
          style={{
            position: 'absolute',
            top: 20,
            right: 24,
            transform: `scale(${stampEntrance}) rotate(-10deg)`,
            transformOrigin: 'center center',
            opacity: stampEntrance,
            pointerEvents: 'none',
            zIndex: 10,
          }}
        >
          <div
            style={{
              border: '3px solid #991B1B',
              color: '#991B1B',
              padding: '6px 16px',
              fontFamily: '"Impact", "Bebas Neue", "Oswald", sans-serif',
              fontSize: 22,
              fontWeight: 900,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              borderRadius: 4,
              backgroundColor: 'rgba(254, 242, 242, 0.90)',
            }}
          >
            VERIFIED LEAK
          </div>
        </div>
      </div>
    </div>
  );
};
