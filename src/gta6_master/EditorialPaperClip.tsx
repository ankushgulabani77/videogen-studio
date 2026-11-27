import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';

interface EditorialPaperClipProps {
  publication: string;
  headline: string;
  quote: string;
  highlight_phrase: string;
  hold_frames?: number;
}

/**
 * Tactile Print Paper Document & Highlighter Sweep (04-human-motion-graphics Pattern 3)
 * Strict max 48-55f hold, then cleanly fades out so live B-roll takes full frame!
 */
export const EditorialPaperClip: React.FC<EditorialPaperClipProps> = ({
  publication,
  headline,
  quote,
  highlight_phrase,
  hold_frames = 54,
}) => {
  const frame = useCurrentFrame();

  const enterOpacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitOpacity = interpolate(frame, [hold_frames - 10, hold_frames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = enterOpacity * exitOpacity;
  if (opacity <= 0.01) return null;

  const paperY = interpolate(frame, [0, 10], [32, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const highlightWidth = interpolate(frame, [10, 28], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const parts = quote.split(highlight_phrase);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 54,
        opacity,
        pointerEvents: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: `rgba(8, 12, 20, ${0.42 * opacity})`,
      }}
    >
      <div
        style={{
          width: 880,
          backgroundColor: '#F4F1EA',
          color: '#111827',
          padding: '44px 54px',
          borderRadius: 4,
          boxShadow: '0 28px 64px rgba(0, 0, 0, 0.78)',
          transform: `translateY(${paperY}px) rotate(-1.2deg)`,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          borderTop: '6px solid #111827',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(17,24,39,0.18)',
            paddingBottom: 12,
          }}
        >
          <span
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: 22,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            {publication}
          </span>
          <span
            style={{
              backgroundColor: '#111827',
              color: '#F4F1EA',
              padding: '4px 12px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: '0.06em',
            }}
          >
            ARCHIVAL DISPATCH
          </span>
        </div>

        <div
          style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: 36,
            fontWeight: 700,
            lineHeight: 1.15,
          }}
        >
          {headline}
        </div>

        <div
          style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: 26,
            lineHeight: 1.5,
            color: '#1F2937',
          }}
        >
          {parts.length === 2 ? (
            <>
              <span>{parts[0]}</span>
              <span
                style={{
                  position: 'relative',
                  display: 'inline-block',
                  fontWeight: 700,
                  color: '#111827',
                  padding: '0 6px',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 2,
                    bottom: 2,
                    width: `${highlightWidth}%`,
                    backgroundColor: 'rgba(255, 107, 43, 0.36)',
                    zIndex: -1,
                  }}
                />
                {highlight_phrase}
              </span>
              <span>{parts[1]}</span>
            </>
          ) : (
            <span>{quote}</span>
          )}
        </div>
      </div>
    </div>
  );
};
