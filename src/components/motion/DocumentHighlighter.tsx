// src/components/motion/DocumentHighlighter.tsx
import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
  Img,
  staticFile,
} from 'remotion';

// ── Types ─────────────────────────────────────────────────────────────────

interface HighlightBox {
  x: number;       // left % of image (0–100)
  y: number;       // top % of image (0–100)
  width: number;   // width % of image (0–100)
  height: number;  // height % of image (0–100)
  delay?: number;  // extra frame delay before this highlight appears
  color?: string;  // default: '#f5e642' (Vox yellow)
}

interface PanCoords {
  x: number;  // % offset from left
  y: number;  // % offset from top
}

interface DocumentHighlighterProps {
  src: string;               // path inside /public/
  startFrame: number;
  durationFrames: number;
  panStart?: PanCoords;      // where camera starts (default: 0,0)
  panEnd?: PanCoords;        // where camera ends (default: 5,5)
  zoomStart?: number;        // starting scale (default: 1.0)
  zoomEnd?: number;          // ending scale (default: 1.18)
  highlightBoxes?: HighlightBox[];
  caption?: string;          // source citation below document
  captionDetail?: string;    // e.g. journal name and date
  accentColor?: string;
  frameColor?: string;       // border of document card
}

// ── Helper: scan line sweep on document ───────────────────────────────────
const ScanLine: React.FC<{
  frame: number;
  startFrame: number;
  width: number;
  height: number;
  color: string;
}> = ({ frame, startFrame, width, height, color }) => {
  const sweepY = interpolate(
    frame,
    [startFrame, startFrame + 24],
    [-4, height + 4],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );
  const sweepOpacity = interpolate(
    frame,
    [startFrame, startFrame + 4, startFrame + 20, startFrame + 24],
    [0, 0.7, 0.7, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: sweepY,
        width,
        height: 3,
        background: `linear-gradient(90deg, transparent, ${color}80, ${color}, ${color}80, transparent)`,
        opacity: sweepOpacity,
        pointerEvents: 'none',
        zIndex: 10,
        boxShadow: `0 0 16px ${color}60`,
      }}
    />
  );
};

// ── Main component ─────────────────────────────────────────────────────────

export const DocumentHighlighter: React.FC<DocumentHighlighterProps> = ({
  src,
  startFrame,
  durationFrames,
  panStart = { x: 0, y: 0 },
  panEnd = { x: 0, y: 3 },
  zoomStart = 1.0,
  zoomEnd = 1.06,
  highlightBoxes = [],
  caption,
  captionDetail,
  accentColor = '#c8a24d',
  frameColor = 'rgba(0,0,0,0.12)',
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // ── Document entry ────────────────────────────────────────────────────
  const entryDriver = Math.max(0, frame - startFrame);
  const entrySpring = spring({
    frame: entryDriver,
    fps,
    config: { damping: 22, stiffness: 260, mass: 0.7 },
  });
  const entryY = interpolate(entrySpring, [0, 1], [40, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const entryOpacity = interpolate(entrySpring, [0, 0.2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const entryScale = interpolate(entrySpring, [0, 1], [0.96, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── Ken Burns pan + zoom ──────────────────────────────────────────────
  const panProgress = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    }
  );
  const currentZoom = interpolate(panProgress, [0, 1], [zoomStart, zoomEnd], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const currentPanX = interpolate(
    panProgress,
    [0, 1],
    [panStart.x, panEnd.x],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const currentPanY = interpolate(
    panProgress,
    [0, 1],
    [panStart.y, panEnd.y],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── Stay solid until exact hard cut (No exit fade!) ──────────────────
  const resolvedOpacity = entryOpacity;

  // ── Document card dimensions ──────────────────────────────────────────
  // Sits centered with editorial padding — not full bleed
  const DOC_W = 1400;
  const DOC_H = 840;
  const DOC_LEFT = (width - DOC_W) / 2;
  const DOC_TOP = (height - DOC_H) / 2 - 30;

  // ── Caption fade ─────────────────────────────────────────────────────
  const captionOpacity = interpolate(
    frame,
    [startFrame + 16, startFrame + 28],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── Source badge wipe ─────────────────────────────────────────────────
  const badgeWipe = interpolate(
    frame,
    [startFrame + 8, startFrame + 22],
    [0, 100],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        opacity: resolvedOpacity,
      }}
    >
      {/* ── Full-bleed document image — BBC/Netflix style, no card borders ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          transform: `translateY(${entryY}px) scale(${entryScale})`,
          transformOrigin: 'center center',
        }}
      >
        {/* Ken Burns: image fills 100% then scales slowly from centre */}
        <Img
          src={staticFile(src)}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: `50% ${50 + currentPanY}%`,
            transform: `scale(${currentZoom})`,
            transformOrigin: 'center center',
            display: 'block',
          }}
        />

        {/* ── Scan line reveal ── */}
        <ScanLine
          frame={frame}
          startFrame={startFrame}
          width={width}
          height={height}
          color={accentColor}
        />

        {/* ── Vignette edges — keeps focus on document centre ── */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* ── Highlight boxes ── */}
        {highlightBoxes.map((box, i) => {
          const hDelay = box.delay ?? i * 8;
          const hStart = startFrame + 20 + hDelay;
          const hDriver = Math.max(0, frame - hStart);
          const wipeW = interpolate(hDriver, [0, 14], [0, box.width], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
            easing: Easing.out(Easing.exp),
          });
          const hOpacity = interpolate(hDriver, [0, 6], [0, 1], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          });
          const hColor = box.color ?? '#f5e642';
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${box.x}%`, top: `${box.y}%`,
                width: `${wipeW}%`, height: `${box.height}%`,
                backgroundColor: hColor,
                opacity: hOpacity * 0.45,
                mixBlendMode: 'multiply',
                pointerEvents: 'none', zIndex: 5,
              }}
            />
          );
        })}
      </div>

      {/* ── SOURCE BADGE — top-left corner, BBC News style glass pill ── */}
      {caption && (
        <div
          style={{
            position: 'absolute',
            top: 48,
            left: 64,
            opacity: captionOpacity,
            display: 'flex',
            alignItems: 'center',
            gap: 0,
            clipPath: `inset(0 ${100 - badgeWipe}% 0 0)`,
          }}
        >
          {/* Accent left bar */}
          <div style={{
            width: 5,
            height: '100%',
            minHeight: 52,
            backgroundColor: accentColor,
            borderRadius: '3px 0 0 3px',
            flexShrink: 0,
          }} />
          {/* Glass pill body */}
          <div style={{
            background: 'rgba(0,0,0,0.72)',
            backdropFilter: 'blur(12px)',
            padding: '10px 20px',
            borderRadius: '0 6px 6px 0',
          }}>
            <div style={{
              fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
              fontSize: 13,
              fontWeight: 700,
              color: accentColor,
              letterSpacing: '2.5px',
              textTransform: 'uppercase',
              lineHeight: 1.2,
            }}>
              SOURCE
            </div>
            <div style={{
              fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
              fontSize: 15,
              fontWeight: 600,
              color: '#ffffff',
              letterSpacing: '0.3px',
              marginTop: 3,
              lineHeight: 1.3,
            }}>
              {caption}
            </div>
            {captionDetail && (
              <div style={{
                fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
                fontSize: 12,
                fontWeight: 400,
                color: 'rgba(255,255,255,0.62)',
                letterSpacing: '0.3px',
                marginTop: 2,
              }}>
                {captionDetail}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── VERIFIED badge — bottom-right corner ── */}
      <div style={{
        position: 'absolute',
        bottom: 48,
        right: 64,
        opacity: captionOpacity * 0.85,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        background: 'rgba(0,0,0,0.60)',
        backdropFilter: 'blur(8px)',
        padding: '7px 14px',
        borderRadius: 6,
        border: '1px solid rgba(45,122,58,0.5)',
      }}>
        <div style={{
          width: 8, height: 8, borderRadius: '50%',
          backgroundColor: '#3ecf5a',
          boxShadow: '0 0 6px rgba(62,207,90,0.8)',
        }} />
        <span style={{
          fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
          fontSize: 12,
          fontWeight: 700,
          color: '#3ecf5a',
          letterSpacing: '2px',
          textTransform: 'uppercase',
        }}>
          Verified Source
        </span>
      </div>
    </AbsoluteFill>
  );
};
