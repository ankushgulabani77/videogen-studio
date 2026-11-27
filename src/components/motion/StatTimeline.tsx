import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface TimelineMilestone {
  year: string;
  label: string;
  value?: string;
  color?: string;
  isHighlight?: boolean;
}

interface StatTimelineProps {
  startFrame: number;
  title?: string;
  milestones: TimelineMilestone[];
  accentColor?: string;
}

export const StatTimeline: React.FC<StatTimelineProps> = ({
  startFrame,
  title,
  milestones,
  accentColor = '#c8a24d',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const LINE_W = 1100;

  // Line draws left to right
  const lineProgress = interpolate(
    frame,
    [startFrame, startFrame + 24],
    [0, 100],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );

  // Title
  const titleWipe = interpolate(
    frame,
    [startFrame, startFrame + 16],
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
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      {/* Depth backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(0,0,0,0.55) 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}
      >
        {/* Title */}
        {title && (
          <div
            style={{
              fontFamily: '"IBM Plex Mono", "Courier New", monospace',
              fontSize: 26,
              fontWeight: 700,
              color: accentColor,
              letterSpacing: '5px',
              textTransform: 'uppercase',
              marginBottom: 200,
              clipPath: `inset(0 ${100 - titleWipe}% 0 0)`,
            }}
          >
            {title}
          </div>
        )}

        {/* Timeline */}
        <div style={{ position: 'relative', width: LINE_W }}>
          {/* Base track */}
          <div
            style={{
              height: 2,
              width: '100%',
              backgroundColor: 'rgba(255,255,255,0.08)',
            }}
          />

          {/* Active line */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              height: 2,
              width: `${lineProgress}%`,
              backgroundColor: accentColor,
            }}
          />

          {/* Milestones */}
          {milestones.map((m, i) => {
            const posPercent = i / (milestones.length - 1);
            const posX = posPercent * LINE_W;

            const msDriver = Math.max(
              0,
              frame - (startFrame + 20 + i * 8)
            );
            const msSpring = spring({
              frame: msDriver,
              fps,
              config: { damping: 38, stiffness: 200, mass: 0.8 },
            });
            const msScale = interpolate(msSpring, [0, 1], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const msOpacity = interpolate(msSpring, [0, 0.15], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });

            const dotColor = m.color ?? (m.isHighlight ? accentColor : '#8a9ab0');
            const dotR = m.isHighlight ? 18 : 10;
            const isAbove = i % 2 === 0;

            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: posX,
                  top: 0,
                  transform: 'translateX(-50%)',
                  opacity: msOpacity,
                }}
              >
                {/* Vertical connector */}
                <div
                  style={{
                    position: 'absolute',
                    left: '50%',
                    transform: 'translateX(-50%)',
                     ...(isAbove
                      ? { bottom: dotR + 2, height: 60 }
                      : { top: dotR + 2, height: 60 }),
                    width: 1,
                    backgroundColor: `${dotColor}60`,
                  }}
                />

                {/* Dot */}
                <div
                  style={{
                    position: 'relative',
                    width: dotR * 2,
                    height: dotR * 2,
                    borderRadius: '50%',
                    backgroundColor: dotColor,
                    transform: `scale(${msScale}) translateX(-${dotR - (posPercent === 0 ? 0 : dotR)}px)`,
                    transformOrigin: 'center center',
                    top: -dotR + 1,
                    marginLeft: -(dotR / 2),
                  }}
                />

                {/* Text above or below */}
                <div
                  style={{
                    position: 'absolute',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    ...(isAbove
                      ? { bottom: dotR + 46 }
                      : { top: dotR + 46 }),
                    textAlign: 'center',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {m.value && (
                    <div
                      style={{
                        fontFamily:
                          'Inter, Helvetica Neue, Helvetica, Arial, sans-serif',
                         fontSize: m.isHighlight ? 80 : 58,
                        fontWeight: 900,
                        color: dotColor,
                        letterSpacing: '-0.03em',
                        lineHeight: 1,
                      }}
                    >
                      {m.value}
                    </div>
                  )}
                  <div
                    style={{
                      fontFamily: '"IBM Plex Mono", "Courier New", monospace',
                       fontSize: m.isHighlight ? 28 : 22,
                      fontWeight: m.isHighlight ? 700 : 600,
                      color: m.isHighlight ? dotColor : '#aab8c8',
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      marginTop: 8,
                    }}
                  >
                    {m.year}
                  </div>
                  <div
                    style={{
                      fontFamily: '"IBM Plex Mono", "Courier New", monospace',
                       fontSize: 20,
                      fontWeight: 500,
                      color: 'rgba(255,255,255,0.6)',
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      marginTop: 4,
                      maxWidth: 180,
                      lineHeight: 1.4,
                    }}
                  >
                    {m.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
