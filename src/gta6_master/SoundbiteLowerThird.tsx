import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';

// Bloomberg Originals Lower Third Style (matches Bloomberg b_100.png + ankushskillmg)
// Mixed-case crisp white + warm sunset coral gradient speaker name, clean accent bar, zero clunky boxes.

interface SoundbiteLowerThirdProps {
  speaker: string;
  title: string;
  context: string;
  position?: 'bottom-left' | 'top-left';
  accentColor?: string;
}

export const SoundbiteLowerThird: React.FC<SoundbiteLowerThirdProps> = ({
  speaker,
  title,
  context,
  position = 'bottom-left',
  accentColor = '#FF6B2B',
}) => {
  const frame = useCurrentFrame();

  const enterOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const slideX = interpolate(frame, [0, 12], [-18, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const exitOpacity = interpolate(frame, [195, 215], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = enterOpacity * exitOpacity;
  const isTop = position === 'top-left';

  return (
    <>
      {/* Subtle Top-Left Authentic Broadcast Speech Attribution (Pattern 2) */}
      <div
        style={{
          position: 'absolute',
          top: 46,
          left: 60,
          zIndex: 50,
          opacity: enterOpacity,
          pointerEvents: 'none',
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontFamily: "'JetBrains Mono', 'Inter', monospace",
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: '0.09em',
            color: 'rgba(255, 255, 255, 0.9)',
            textTransform: 'uppercase',
            textShadow: '0 2px 8px rgba(0,0,0,0.95)',
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: '50%',
              backgroundColor: '#EF4444',
              display: 'inline-block',
            }}
          />
          <span>AUTHENTIC RECORDING · UNMUTED SPEECH</span>
        </div>
        <div
          style={{
            width: 340,
            height: 1,
            backgroundColor: 'rgba(255, 255, 255, 0.25)',
          }}
        />
      </div>

      {/* Bottom-Left Bloomberg Editorial Speaker Credit */}
      <div
        style={{
          position: 'absolute',
          top: isTop ? 60 : undefined,
          bottom: !isTop ? 54 : undefined,
          left: 60,
          zIndex: 50,
          opacity,
          transform: `translateX(${slideX}px)`,
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'stretch',
          gap: 16,
        }}
      >
        <div
          style={{
            width: 4,
            background: `linear-gradient(180deg, #FFFFFF 0%, ${accentColor} 100%)`,
            borderRadius: 2,
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.85)',
          }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div
            style={{
              fontSize: 38,
              fontWeight: 900,
              letterSpacing: '-0.025em',
              fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              lineHeight: 1.05,
              color: '#FFFFFF',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.95), 0 4px 20px rgba(0, 0, 0, 0.85)',
            }}
          >
            {speaker}
          </div>

          <div
            style={{
              color: 'rgba(255, 255, 255, 0.95)',
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.95)',
            }}
          >
            {title}
          </div>

          {context && (
            <div
              style={{
                color: accentColor,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                fontFamily: "'JetBrains Mono', 'Inter', monospace",
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.95)',
              }}
            >
              {context}
            </div>
          )}
        </div>
      </div>
    </>
  );
};
