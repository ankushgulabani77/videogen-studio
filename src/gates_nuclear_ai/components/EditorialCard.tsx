import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { GATES_THEME } from '../types';

interface EditorialCardProps {
  category: string;
  headline: string;
  subtext?: string;
  source?: string;
  statNumber?: string;
  statLabel?: string;
  variant?: 'manila' | 'navy' | 'glass';
  durationInFrames?: number;
}

export const EditorialCard: React.FC<EditorialCardProps> = ({
  category,
  headline,
  subtext,
  source,
  statNumber,
  statLabel,
  variant = 'glass',
  durationInFrames = 120,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 110 },
  });

  const exitStart = durationInFrames - 15;
  const exitOpacity = interpolate(frame, [exitStart, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isManila = variant === 'manila';
  const isNavy = variant === 'navy';

  const bgColor = isManila
    ? GATES_THEME.manila
    : isNavy
    ? 'rgba(10, 19, 31, 0.92)'
    : 'rgba(255, 255, 255, 0.22)';

  const textColor = isManila ? '#1C1F24' : '#FFFFFF';
  const subtextColor = isManila ? '#4B5563' : 'rgba(255, 255, 255, 0.90)';
  const borderColor = isManila
    ? '#D6C7A8'
    : isNavy
    ? 'rgba(255, 255, 255, 0.35)'
    : 'rgba(255, 255, 255, 0.55)';

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180, // Strictly ABOVE the 160px YouTube player & CC safe zone
        left: 80,
        maxWidth: 820,
        zIndex: 50,
        opacity: exitOpacity,
        transform: `translateY(${(1 - entrance) * 35}px)`,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          backgroundColor: bgColor,
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: `1.5px solid ${borderColor}`,
          borderLeft: `6px solid ${GATES_THEME.peach}`,
          borderRadius: 16,
          padding: '24px 32px',
          boxShadow: 'none',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {/* Top Meta Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              backgroundColor: isManila ? '#E8DEC4' : 'rgba(255, 107, 74, 0.2)',
              border: `1px solid ${isManila ? '#C7B696' : 'rgba(255, 107, 74, 0.4)'}`,
              padding: '4px 12px',
              borderRadius: 4,
            }}
          >
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                backgroundColor: GATES_THEME.peach,
              }}
            />
            <span
              style={{
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: isManila ? '#8C2B14' : GATES_THEME.peach,
                fontFamily: GATES_THEME.fonts.cleanSans,
              }}
            >
              {category}
            </span>
          </div>

          {source && (
            <span
              style={{
                fontSize: 12,
                fontFamily: GATES_THEME.fonts.monoData,
                color: isManila ? '#6B7280' : 'rgba(255, 255, 255, 0.65)',
                letterSpacing: '0.04em',
              }}
            >
              SOURCE: {source}
            </span>
          )}
        </div>

        {/* Content Row with Stat Callout if present */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 24 }}>
          <div style={{ flex: 1 }}>
            <h3
              style={{
                margin: 0,
                fontSize: 26,
                fontWeight: 700,
                lineHeight: 1.25,
                color: textColor,
                fontFamily: GATES_THEME.fonts.cleanSans,
                textShadow: 'none',
                letterSpacing: '-0.01em',
              }}
            >
              {headline}
            </h3>

            {subtext && (
              <p
                style={{
                  margin: '8px 0 0 0',
                  fontSize: 16,
                  lineHeight: 1.45,
                  color: subtextColor,
                  fontFamily: GATES_THEME.fonts.editorialSerif,
                  fontStyle: 'italic',
                }}
              >
                {subtext}
              </p>
            )}
          </div>

          {statNumber && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                paddingLeft: 20,
                borderLeft: `2px solid ${isManila ? '#D6C7A8' : 'rgba(255, 255, 255, 0.25)'}`,
                minWidth: 160,
              }}
            >
              <span
                style={{
                  fontSize: 40,
                  fontWeight: 900,
                  fontFamily: GATES_THEME.fonts.powerGrotesque,
                  color: GATES_THEME.peach,
                  lineHeight: 1,
                  letterSpacing: '0.02em',
                }}
              >
                {statNumber}
              </span>
              {statLabel && (
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: isManila ? '#6B7280' : 'rgba(255, 255, 255, 0.7)',
                    fontFamily: GATES_THEME.fonts.cleanSans,
                    marginTop: 4,
                  }}
                >
                  {statLabel}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
