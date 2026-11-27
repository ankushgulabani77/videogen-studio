// PaperHighlight.tsx
// Show real research paper screenshot — zoom in, highlight key row/figure
import React from 'react';
import { Img, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { DESIGN } from '../Design';

interface HighlightBox { x: number; y: number; width: number; height: number }

export const PaperHighlight: React.FC<{
  paperImage: string;
  journalLabel: string;
  yearLabel: string;
  highlightBox?: HighlightBox;
  zoomFactor?: number;
  zoomOriginX?: number;
  zoomOriginY?: number;
}> = ({
  paperImage,
  journalLabel,
  yearLabel,
  highlightBox,
  zoomFactor = 1.6,
  zoomOriginX = 50,
  zoomOriginY = 50,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = interpolate(frame, [0, fps * 2], [1, zoomFactor], {
    extrapolateRight: 'clamp',
  });
  const highlightOpacity = highlightBox
    ? spring({ frame: Math.max(0, frame - fps * 0.6), fps, config: DESIGN.animation.spring.fast })
    : 0;

  return (
    <div style={{
      position: 'relative',
      width: DESIGN.layout.width,
      height: DESIGN.layout.height,
      overflow: 'hidden',
      background: '#F0EDE8',          // off-white like a real printed PDF
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      {/* Paper itself */}
      <Img
        src={staticFile(paperImage)}
        style={{
          maxWidth: '88%',
          maxHeight: '82%',
          objectFit: 'contain',
          transform: `scale(${zoom})`,
          transformOrigin: `${zoomOriginX}% ${zoomOriginY}%`,
          boxShadow: '0 20px 80px rgba(0,0,0,0.4)',
          borderRadius: 4,
        }}
      />

      {/* Yellow highlight box — like a marker pen */}
      {highlightBox && (
        <div style={{
          position: 'absolute',
          left: highlightBox.x,
          top: highlightBox.y,
          width: highlightBox.width,
          height: highlightBox.height,
          background: 'rgba(255, 230, 0, 0.35)',
          border: '3px solid #FACC15',
          borderRadius: 3,
          opacity: highlightOpacity,
          pointerEvents: 'none',
        }} />
      )}

      {/* Top journal badge */}
      <div style={{
        position: 'absolute',
        top: DESIGN.layout.safeMargin,
        left: '50%',
        transform: 'translateX(-50%)',
        background: DESIGN.colors.glassDark,
        backdropFilter: 'blur(16px)',
        padding: '12px 28px',
        borderRadius: 10,
        border: `1px solid ${DESIGN.colors.glassLight}`,
        display: 'flex',
        alignItems: 'center',
        gap: 20,
      }}>
        <div style={{
          fontFamily: DESIGN.fonts.mono,
          fontSize: 14,
          fontWeight: 700,
          color: DESIGN.colors.aiOrange,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}>
          {journalLabel}
        </div>
        <div style={{ width: 1, height: 18, background: DESIGN.colors.glassLight }} />
        <div style={{
          fontFamily: DESIGN.fonts.mono,
          fontSize: 14,
          color: DESIGN.colors.warmGray,
          letterSpacing: '0.05em',
        }}>
          {yearLabel}
        </div>
      </div>
    </div>
  );
};
