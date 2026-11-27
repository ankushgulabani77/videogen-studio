import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface ViralTextRevealProps {
  lines: string[];
  startFrame: number;
  accentLineIndex?: number;
  accentColor?: string;
  fontSize?: number;
  staggerFrames?: number;
}

export const ViralTextReveal: React.FC<ViralTextRevealProps> = ({
  lines,
  startFrame,
  accentLineIndex = -1,
  accentColor = '#c8a24d',
  fontSize = 110,
  staggerFrames = 18,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '0 140px',
        pointerEvents: 'none',
      }}
    >
      {/* Gradient backing panel */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: '15%',
          bottom: '15%',
          width: '80%',
          background:
            'linear-gradient(90deg, rgba(3,3,8,0.92) 0%, rgba(3,3,8,0.65) 70%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          position: 'relative',
          zIndex: 2,
        }}
      >
        {lines.map((line, i) => {
          const lineStart = startFrame + i * staggerFrames;
          const isAccent = i === accentLineIndex;

          const driver = Math.max(0, frame - lineStart);
          const sp = spring({
            frame: driver,
            fps,
            config: isAccent
              ? { damping: 8, stiffness: 450, mass: 0.6 }
              : { damping: 22, stiffness: 280, mass: 0.7 },
          });

          const y = interpolate(sp, [0, 1], [60, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const opacity = interpolate(sp, [0, 0.15], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const scale = isAccent
            ? interpolate(sp, [0, 1], [0.6, 1.0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            : 1;

          // Flash on accent line impact
          const flashOp = isAccent
            ? interpolate(
                frame,
                [lineStart, lineStart + 3, lineStart + 12],
                [0, 0.4, 0],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              )
            : 0;

          // Accent line gets underline sweep
          const underlineW = isAccent
            ? interpolate(
                frame,
                [lineStart + 8, lineStart + 26],
                [0, line.length * (fontSize * 0.55)],
                {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                  easing: Easing.out(Easing.exp),
                }
              )
            : 0;

          return (
            <div
              key={i}
              style={{
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              {/* Flash overlay */}
              {isAccent && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: accentColor,
                    opacity: flashOp,
                    pointerEvents: 'none',
                  }}
                />
              )}

              <div
                style={{
                  transform: `translateY(${y}px) scale(${scale})`,
                  opacity,
                  transformOrigin: 'left center',
                }}
              >
                <span
                  style={{
                    fontFamily:
                      'Inter, Helvetica Neue, Helvetica, Arial, sans-serif',
                    fontWeight: isAccent ? 900 : 700,
                    fontSize: isAccent ? fontSize * 1.2 : fontSize,
                    color: isAccent ? accentColor : '#f0f4f8',
                    letterSpacing: isAccent ? '-0.05em' : '-0.03em',
                    lineHeight: 1.05,
                    display: 'block',
                    textShadow: isAccent
                      ? `0 8px 60px rgba(0,0,0,0.98), 0 0 100px ${accentColor}30`
                      : '0 6px 40px rgba(0,0,0,0.95), 0 2px 12px rgba(0,0,0,0.8)',
                  }}
                >
                  {line}
                </span>

                {/* Accent underline */}
                {isAccent && underlineW > 0 && (
                  <div
                    style={{
                      width: underlineW,
                      height: 4,
                      backgroundColor: accentColor,
                      marginTop: 8,
                      boxShadow: `0 0 20px ${accentColor}60`,
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
