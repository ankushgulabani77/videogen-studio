import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { GATES_THEME } from '../types';

export interface TickEvidenceItem {
  id: string;
  classification: string; // e.g. "DECLASSIFIED // DOSSIER #84"
  date: string;           // e.g. "1999 — 2024"
  headline: string;       // e.g. "Global Polio & Pandemic Eradication Program"
  highlightText: string;  // The key sentence that gets highlighted
  stampText: string;      // e.g. "VERIFIED", "DEPLOYED", "CRITICAL RISK"
  stampColor?: string;    // e.g. "#DC2626"
  source: string;         // e.g. "Gates Foundation Archive"
}

interface TickEvidenceMontageProps {
  items: TickEvidenceItem[];
  itemDurationFrames?: number; // default ~42 frames (1.4 seconds per tick)
  variant?: 'manila' | 'slate';
}

export const TickEvidenceMontage: React.FC<TickEvidenceMontageProps> = ({
  items,
  itemDurationFrames = 42,
  variant = 'manila',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Determine current active item index based on frame
  const currentIndex = Math.min(
    Math.floor(frame / itemDurationFrames),
    items.length - 1
  );
  const activeItem = items[currentIndex];
  const itemLocalFrame = frame - currentIndex * itemDurationFrames;

  // Spring scale punch on each tick (scale pops to 1.02 then settles to 1.0)
  const tickSpring = spring({
    frame: itemLocalFrame,
    fps,
    config: { damping: 12, stiffness: 180 },
  });
  const scale = interpolate(tickSpring, [0, 1], [0.98, 1.0]);

  // Stamp slam spring (slams down at frame 8 with rotation)
  const stampSpring = spring({
    frame: Math.max(0, itemLocalFrame - 6),
    fps,
    config: { damping: 10, stiffness: 220 },
  });

  // Highlighter expansion (sweeps across text from frame 4 to 18)
  const highlightWidth = interpolate(itemLocalFrame, [4, 20], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isManila = variant === 'manila';
  const bgColor = isManila ? '#F7F2E7' : 'rgba(15, 23, 42, 0.95)';
  const textColor = isManila ? '#1C1F24' : '#FFFFFF';
  const mutedTextColor = isManila ? '#57606A' : 'rgba(255, 255, 255, 0.70)';
  const borderColor = isManila ? '#D8CCB5' : 'rgba(255, 255, 255, 0.35)';

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180, // Strictly ABOVE 160px YouTube CC safe zone
        left: 80,
        maxWidth: 820,
        zIndex: 60,
        pointerEvents: 'none',
        transform: `scale(${scale})`,
        transformOrigin: 'bottom left',
      }}
    >
      <div
        style={{
          backgroundColor: bgColor,
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: `1.5px solid ${borderColor}`,
          borderLeft: `6px solid ${GATES_THEME.peach}`,
          borderRadius: 14,
          padding: '24px 32px',
          boxShadow: 'none', // Strictly ZERO shadows
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Top Header: Case Classification & Tick Tracker */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* Staccato Tick Sequence Pips */}
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              {items.map((_, idx) => (
                <div
                  key={idx}
                  style={{
                    width: idx === currentIndex ? 18 : 6,
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: idx === currentIndex ? GATES_THEME.peach : isManila ? '#C5B79D' : 'rgba(255,255,255,0.3)',
                    transition: 'all 0.1s ease',
                  }}
                />
              ))}
            </div>

            <span
              style={{
                fontSize: 11,
                fontFamily: GATES_THEME.fonts.monoData,
                fontWeight: 700,
                color: isManila ? '#8C2B14' : GATES_THEME.peach,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              {activeItem.classification}
            </span>
          </div>

          <span
            style={{
              fontSize: 12,
              fontFamily: GATES_THEME.fonts.monoData,
              color: mutedTextColor,
              letterSpacing: '0.06em',
            }}
          >
            {activeItem.date}
          </span>
        </div>

        {/* Journalistic Headline */}
        <div
          style={{
            fontSize: 22,
            fontWeight: 800,
            lineHeight: 1.25,
            color: textColor,
            fontFamily: GATES_THEME.fonts.cleanSans,
            letterSpacing: '-0.01em',
            textShadow: 'none', // Strictly ZERO shadows
          }}
        >
          {activeItem.headline}
        </div>

        {/* Kinetic Highlighted Evidence Line */}
        <div style={{ position: 'relative', display: 'inline-block', marginTop: 2 }}>
          {/* Kinetic yellow highlighter strip */}
          <div
            style={{
              position: 'absolute',
              top: 2,
              bottom: 2,
              left: 0,
              width: `${highlightWidth}%`,
              backgroundColor: isManila ? 'rgba(250, 204, 21, 0.45)' : 'rgba(255, 107, 74, 0.35)',
              borderRadius: 3,
              zIndex: 1,
            }}
          />
          <span
            style={{
              position: 'relative',
              zIndex: 2,
              fontSize: 15,
              fontWeight: 600,
              lineHeight: 1.45,
              fontFamily: GATES_THEME.fonts.editorialSerif,
              fontStyle: 'italic',
              color: textColor,
              textShadow: 'none', // Strictly ZERO shadows
            }}
          >
            "{activeItem.highlightText}"
          </span>
        </div>

        {/* Source Footer */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: `1px solid ${isManila ? '#E2D6C0' : 'rgba(255,255,255,0.15)'}`,
            paddingTop: 8,
            marginTop: 4,
          }}
        >
          <span
            style={{
              fontSize: 11,
              fontFamily: GATES_THEME.fonts.monoData,
              color: mutedTextColor,
              letterSpacing: '0.05em',
            }}
          >
            SOURCE: {activeItem.source}
          </span>
          <span
            style={{
              fontSize: 11,
              fontFamily: GATES_THEME.fonts.monoData,
              color: GATES_THEME.peach,
              fontWeight: 700,
            }}
          >
            VERIFIED ARCHIVAL RECORD
          </span>
        </div>

        {/* Red Declassified Rubber Stamp Slam */}
        {activeItem.stampText && (
          <div
            style={{
              position: 'absolute',
              top: 20,
              right: 28,
              border: `2.5px solid ${activeItem.stampColor || '#DC2626'}`,
              color: activeItem.stampColor || '#DC2626',
              padding: '4px 14px',
              borderRadius: 4,
              fontSize: 13,
              fontWeight: 900,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              fontFamily: GATES_THEME.fonts.monoData,
              transform: `rotate(-10deg) scale(${interpolate(stampSpring, [0, 1], [2.2, 1.0])})`,
              opacity: interpolate(stampSpring, [0, 1], [0, 0.95]),
              textShadow: 'none', // Strictly ZERO shadows
              boxShadow: 'none', // Strictly ZERO shadows
            }}
          >
            {activeItem.stampText}
          </div>
        )}
      </div>
    </div>
  );
};
