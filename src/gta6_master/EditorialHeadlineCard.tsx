import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';

interface EditorialHeadlineCardProps {
  kicker: string;
  white_line: string;
  sunset_line: string;
  byline: string;
  hold_frames?: number;
}

/**
 * Centered Full-Screen Press Headline Overlay (Bloomberg Originals m06_525s / m07_555s Style)
 * Strict 2.4s–2.7s lifespan (clears cleanly at frame 82 so 1080p footage breathes unobstructed!).
 */
export const EditorialHeadlineCard: React.FC<EditorialHeadlineCardProps> = ({
  kicker,
  white_line,
  sunset_line,
  byline,
  hold_frames = 82,
}) => {
  const frame = useCurrentFrame();

  const enterOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitOpacity = interpolate(frame, [hold_frames - 14, hold_frames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const visibility = enterOpacity * exitOpacity;
  if (visibility <= 0.01) return null;

  const scrimOpacity = 0.72 * visibility;

  const contentScale = interpolate(frame, [0, hold_frames], [0.985, 1.015], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const line1Y = interpolate(frame, [2, 13], [36, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const line2Y = interpolate(frame, [5, 16], [36, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at center, rgba(14, 18, 28, 0.72) 0%, rgba(7, 10, 16, 0.88) 100%)',
          opacity: scrimOpacity,
          zIndex: 48,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 55,
          pointerEvents: 'none',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 140px',
          textAlign: 'center',
          opacity: visibility,
          transform: `scale(${contentScale})`,
        }}
      >
        <div
          style={{
            fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
            fontSize: '24px',
            fontWeight: 800,
            letterSpacing: '0.14em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
            marginBottom: 22,
            opacity: 0.95,
            textShadow: '0 2px 10px rgba(0,0,0,0.9)',
          }}
        >
          {kicker}
        </div>

        <div style={{ overflow: 'hidden', paddingBottom: 6 }}>
          <div
            style={{
              fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              fontSize: '76px',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 1.06,
              color: '#FFFFFF',
              transform: `translateY(${line1Y}px)`,
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.95)',
            }}
          >
            {white_line}
          </div>
        </div>

        <div style={{ overflow: 'hidden', paddingBottom: 10 }}>
          <div
            style={{
              fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              fontSize: '76px',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
              color: '#FF7A38',
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.95), 0 8px 32px rgba(0, 0, 0, 0.85)',
              transform: `translateY(${line2Y}px)`,
            }}
          >
            {sunset_line}
          </div>
        </div>

        <div
          style={{
            marginTop: 24,
            fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
            fontSize: '24px',
            fontWeight: 500,
            letterSpacing: '0.03em',
            color: 'rgba(255, 255, 255, 0.78)',
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.9)',
          }}
        >
          {byline}
        </div>
      </div>
    </>
  );
};
