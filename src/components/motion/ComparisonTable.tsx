// src/components/motion/ComparisonTable.tsx
import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface ComparisonRow {
  metric: string;
  before: string;
  after: string;
  beforeColor?: string;
  afterColor?: string;
  isKeyRow?: boolean;
}

interface ComparisonTableProps {
  startFrame: number;
  title?: string;
  beforeLabel: string;
  afterLabel: string;
  rows: ComparisonRow[];
  accentColor?: string;
  theme?: 'dark' | 'editorial';
}

export const ComparisonTable: React.FC<ComparisonTableProps> = ({
  startFrame,
  title,
  beforeLabel,
  afterLabel,
  rows,
  accentColor = '#c8a24d',
  theme = 'editorial',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isDark = theme === 'dark';

  const BG = isDark ? 'rgba(6,8,16,0)' : 'rgba(245,242,237,0)';
  const TEXT_PRIMARY = isDark ? '#f0f4f8' : '#1a1a20';
  const TEXT_SECONDARY = isDark ? '#8a9ab0' : '#6b6b7a';
  const DIVIDER = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.10)';
  const BEFORE_COL = '#b5453a';
  const AFTER_COL = accentColor;

  // ── Vertical divider line slides down ─────────────────────────────────
  const dividerH = interpolate(
    frame,
    [startFrame, startFrame + 28],
    [0, 100],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );

  // ── Title wipe ────────────────────────────────────────────────────────
  const titleWipe = interpolate(
    frame,
    [startFrame, startFrame + 18],
    [0, 100],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );

  // ── Column headers slide in from opposite sides ───────────────────────
  const beforeHeaderDriver = Math.max(0, frame - startFrame);
  const beforeHeaderSpring = spring({
    frame: beforeHeaderDriver,
    fps,
    config: { damping: 55, stiffness: 180, mass: 0.8 },
  });
  const beforeHeaderX = interpolate(beforeHeaderSpring, [0, 1], [-60, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const afterHeaderDriver = Math.max(0, frame - (startFrame + 4));
  const afterHeaderSpring = spring({
    frame: afterHeaderDriver,
    fps,
    config: { damping: 55, stiffness: 180, mass: 0.8 },
  });
  const afterHeaderX = interpolate(afterHeaderSpring, [0, 1], [60, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const headerOpacity = interpolate(beforeHeaderSpring, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 120px',
        pointerEvents: 'none',
      }}
    >
      {/* ── Editorial background ── */}
      {!isDark && (
        <div
          style={{
            position: 'absolute',
            inset: '8% 6%',
            background:
              'linear-gradient(135deg, rgba(245,242,237,0.88) 0%, rgba(240,236,228,0.82) 100%)',
            pointerEvents: 'none',
          }}
        />
      )}

      <div
        style={{
          width: '100%',
          maxWidth: 1380,
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* ── Title ── */}
        {title && (
          <div
            style={{
              fontFamily: '"IBM Plex Mono", "Courier New", monospace',
              fontSize: 20,
              fontWeight: 700,
              color: accentColor,
              letterSpacing: '4px',
              textTransform: 'uppercase',
              marginBottom: 40,
              clipPath: `inset(0 ${100 - titleWipe}% 0 0)`,
            }}
          >
            {title}
          </div>
        )}

        {/* ── Column headers ── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2.2fr 1.4fr 1.4fr',
            gap: '0 0',
            marginBottom: 16,
            alignItems: 'end',
            opacity: headerOpacity,
          }}
        >
          <div />

          {/* Before header */}
          <div
            style={{
              transform: `translateX(${beforeHeaderX}px)`,
              borderBottom: `3px solid ${BEFORE_COL}`,
              paddingBottom: 12,
              paddingRight: 24,
            }}
          >
            <div
              style={{
                fontFamily: '"IBM Plex Mono", monospace',
                fontSize: 14,
                fontWeight: 700,
                color: BEFORE_COL,
                letterSpacing: '3px',
                textTransform: 'uppercase',
                opacity: 0.7,
              }}
            >
              Before AI
            </div>
            <div
              style={{
                fontFamily: 'Inter, Helvetica Neue, Arial, sans-serif',
                fontSize: 26,
                fontWeight: 800,
                color: BEFORE_COL,
                letterSpacing: '-0.02em',
                marginTop: 4,
              }}
            >
              {beforeLabel}
            </div>
          </div>

          {/* After header */}
          <div
            style={{
              transform: `translateX(${afterHeaderX}px)`,
              borderBottom: `3px solid ${AFTER_COL}`,
              paddingBottom: 12,
              paddingLeft: 24,
            }}
          >
            <div
              style={{
                fontFamily: '"IBM Plex Mono", monospace',
                fontSize: 14,
                fontWeight: 700,
                color: AFTER_COL,
                letterSpacing: '3px',
                textTransform: 'uppercase',
                opacity: 0.7,
              }}
            >
              With AI
            </div>
            <div
              style={{
                fontFamily: 'Inter, Helvetica Neue, Arial, sans-serif',
                fontSize: 26,
                fontWeight: 800,
                color: AFTER_COL,
                letterSpacing: '-0.02em',
                marginTop: 4,
              }}
            >
              {afterLabel}
            </div>
          </div>
        </div>

        {/* ── Rows ── */}
        <div style={{ position: 'relative' }}>
          {/* Vertical center divider */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              width: 1,
              height: `${dividerH}%`,
              backgroundColor: DIVIDER,
              // Position at grid column boundary
              left: `${(2.2 / 5.0) * 100}%`,
            }}
          />

          {rows.map((row, i) => {
            const rowDriver = Math.max(
              0,
              frame - (startFrame + 24 + i * 10)
            );
            const rowSpring = spring({
              frame: rowDriver,
              fps,
              config: { damping: 50, stiffness: 200, mass: 0.7 },
            });
            const rowOpacity = interpolate(rowSpring, [0, 1], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const rowX = interpolate(rowSpring, [0, 1], [-20, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });

            const isKey = row.isKeyRow ?? false;

            return (
              <div
                key={i}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '2.2fr 1.4fr 1.4fr',
                  gap: '0 0',
                  padding: `${isKey ? 24 : 18}px 0`,
                  borderBottom: `1px solid ${DIVIDER}`,
                  opacity: rowOpacity,
                  transform: `translateX(${rowX}px)`,
                  backgroundColor: isKey
                    ? isDark
                      ? 'rgba(255,255,255,0.02)'
                      : 'rgba(0,0,0,0.03)'
                    : 'transparent',
                }}
              >
                {/* Metric label */}
                <div
                  style={{
                    fontFamily: '"IBM Plex Mono", monospace',
                    fontSize: isKey ? 20 : 17,
                    fontWeight: isKey ? 600 : 400,
                    color: TEXT_SECONDARY,
                    letterSpacing: '1.5px',
                    textTransform: 'uppercase',
                    paddingRight: 32,
                    alignSelf: 'center',
                  }}
                >
                  {row.metric}
                </div>

                {/* Before value */}
                <div
                  style={{
                    paddingRight: 24,
                    alignSelf: 'center',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Inter, Helvetica Neue, Arial, sans-serif',
                      fontSize: isKey ? 48 : 36,
                      fontWeight: 900,
                      color: row.beforeColor ?? BEFORE_COL,
                      letterSpacing: '-0.03em',
                      lineHeight: 1,
                      display: 'block',
                    }}
                  >
                    {row.before}
                  </span>
                </div>

                {/* After value */}
                <div
                  style={{
                    paddingLeft: 24,
                    alignSelf: 'center',
                    position: 'relative',
                  }}
                >
                  {isKey && (
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: 3,
                        height: '80%',
                        backgroundColor: AFTER_COL,
                        opacity: 0.5,
                      }}
                    />
                  )}
                  <span
                    style={{
                      fontFamily: 'Inter, Helvetica Neue, Arial, sans-serif',
                      fontSize: isKey ? 48 : 36,
                      fontWeight: 900,
                      color: row.afterColor ?? AFTER_COL,
                      letterSpacing: '-0.03em',
                      lineHeight: 1,
                      display: 'block',
                      paddingLeft: isKey ? 16 : 0,
                    }}
                  >
                    {row.after}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
