import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface EditorialSubtitleDockProps {
  text: string;
  speakerTag?: string;
  delay?: number;
  duration?: number;
  accentColor?: string;
}

export const EditorialSubtitleDock: React.FC<EditorialSubtitleDockProps> = ({
  text,
  speakerTag,
  delay = 0,
  duration,
  accentColor = '#FACC15',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = frame - delay;
  if (relFrame < 0) return null;
  if (duration !== undefined && relFrame > duration) return null;

  const anim = spring({
    frame: relFrame,
    fps,
    config: { damping: 18, stiffness: 160 },
  });

  const exitProgress =
    duration !== undefined
      ? interpolate(relFrame, [duration - 12, duration], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  const translateY = interpolate(anim, [0, 1], [20, 0]) + interpolate(exitProgress, [0, 1], [0, 10]);
  const opacity = interpolate(anim, [0, 1], [0, 1]) * interpolate(exitProgress, [0, 1], [1, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180, // strictly above bottom 160px YouTube player & CC safe zone
        left: 80,
        right: 80,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 60,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          background: 'rgba(10, 16, 26, 0.84)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          padding: '16px 32px 18px 28px',
          border: '1.5px solid rgba(255, 255, 255, 0.22)',
          borderLeft: `5px solid ${accentColor}`,
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.88), inset 0 1px 0 rgba(255, 255, 255, 0.20)',
          maxWidth: 1040,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        {speakerTag && (
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: accentColor,
              textTransform: 'uppercase',
            }}
          >
            {speakerTag}
          </div>
        )}
        <div
          style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontStyle: 'italic',
            fontSize: 23,
            color: '#FFFFFF',
            lineHeight: 1.42,
            textAlign: 'center',
            textShadow: '0 2px 12px rgba(0,0,0,0.95)',
          }}
        >
          {text}
        </div>
      </div>
    </div>
  );
};
