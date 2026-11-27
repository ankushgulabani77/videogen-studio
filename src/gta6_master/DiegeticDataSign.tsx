import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';

interface DiegeticDataSignProps {
  variant: 'navy_board' | 'highway_green' | 'newsprint_serif';
  eyebrow?: string;
  title: string;
  source: string;
  layout: 'horizontal' | 'vertical';
  hold_frames?: number;
  bars: {
    label: string;
    value: number;
    display: string;
    highlight?: boolean;
  }[];
}

/**
 * Physical-World / Diegetic Editorial Chart Board
 * Modeled directly on Bloomberg Originals' Vice Beach Navy Board (m04_310s),
 * Highway Exit Sign (b_111), and Newsprint Serif Chart (m05_435s).
 * Never held indefinitely — glides in cleanly over blurred live 1080p footage.
 */
export const DiegeticDataSign: React.FC<DiegeticDataSignProps> = ({
  variant,
  eyebrow,
  title,
  source,
  layout,
  bars,
}) => {
  const frame = useCurrentFrame();

  const enter = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const slideY = interpolate(frame, [0, 16], [46, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const barProgress = interpolate(frame, [8, 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const subtleTilt = interpolate(frame, [0, 160], [-2.5, 0.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const maxVal = Math.max(...bars.map((b) => b.value), 1);

  const isNavy = variant === 'navy_board';
  const isGreen = variant === 'highway_green';
  const isNews = variant === 'newsprint_serif';

  const bgColor = isNavy ? '#163366' : isGreen ? '#156241' : '#F4F1EA';
  const textColor = isNews ? '#111827' : '#FFFFFF';
  const subTextColor = isNews ? '#4B5563' : 'rgba(255, 255, 255, 0.82)';
  const borderColor = isNavy
    ? 'rgba(255, 255, 255, 0.88)'
    : isGreen
    ? 'rgba(255, 255, 255, 0.9)'
    : 'rgba(17, 24, 39, 0.14)';

  return (
    <>
      {/* Shallow Depth-of-Field Scrim Over Live Footage */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(8, 12, 20, 0.45)',
          backdropFilter: 'blur(5px)',
          opacity: enter,
          zIndex: 35,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 54,
          pointerEvents: 'none',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: enter,
          transform: `translateY(${slideY}px) perspective(1200px) rotateY(${subtleTilt}deg)`,
        }}
      >
        {/* Optional Interstate Highway Top Pill (e.g. EXIT 7A) */}
        {isGreen && eyebrow && (
          <div
            style={{
              backgroundColor: '#156241',
              border: '3px solid #FFFFFF',
              borderRadius: 10,
              padding: '8px 28px',
              marginBottom: -4,
              alignSelf: 'center',
              fontFamily: "'Inter', system-ui, sans-serif",
              fontSize: 22,
              fontWeight: 900,
              letterSpacing: '0.06em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
              boxShadow: '0 14px 32px rgba(0, 0, 0, 0.55)',
              zIndex: 2,
            }}
          >
            {eyebrow}
          </div>
        )}

        {/* Main Physical Board */}
        <div
          style={{
            width: 960,
            backgroundColor: bgColor,
            border: isNews ? `1px solid ${borderColor}` : `5px solid ${borderColor}`,
            borderRadius: isNews ? 6 : 22,
            padding: '42px 52px',
            boxShadow: '0 32px 72px rgba(0, 0, 0, 0.72)',
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
          }}
        >
          {/* Header Row */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {!isGreen && eyebrow && (
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  color: isNews ? '#B91C1C' : '#FF9E64',
                  textTransform: 'uppercase',
                }}
              >
                {eyebrow}
              </div>
            )}
            <div
              style={{
                fontFamily: isNews
                  ? "Georgia, 'Times New Roman', serif"
                  : "'Inter', system-ui, -apple-system, sans-serif",
                fontStyle: isNews ? 'italic' : 'normal',
                fontSize: isNews ? '46px' : '42px',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: textColor,
                lineHeight: 1.1,
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontFamily: isNews ? "Georgia, 'Times New Roman', serif" : "'Inter', sans-serif",
                fontStyle: isNews ? 'italic' : 'normal',
                fontSize: '18px',
                fontWeight: 500,
                color: subTextColor,
              }}
            >
              {source}
            </div>
          </div>

          {/* Horizontal Bar Chart (Beach Board / Budget Comparison) */}
          {layout === 'horizontal' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 8 }}>
              {bars.map((b) => {
                const widthPct = (b.value / maxVal) * 100 * barProgress;
                const fill = b.highlight
                  ? '#EF4444'
                  : isNews
                  ? '#D97706'
                  : 'rgba(255, 255, 255, 0.92)';
                return (
                  <div
                    key={b.label}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '210px 1fr 110px',
                      alignItems: 'center',
                      gap: 18,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 22,
                        fontWeight: b.highlight ? 800 : 600,
                        color: textColor,
                        textAlign: 'right',
                      }}
                    >
                      {b.label}
                    </div>
                    <div
                      style={{
                        height: 36,
                        backgroundColor: isNews ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.12)',
                        borderRadius: 4,
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${widthPct}%`,
                          height: '100%',
                          backgroundColor: fill,
                        }}
                      />
                    </div>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 22,
                        fontWeight: 800,
                        color: b.highlight ? (isNews ? '#DC2626' : '#FF9E64') : textColor,
                      }}
                    >
                      {b.display}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Vertical Bar Chart (Highway Growth / Industry Job Losses) */
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-around',
                height: 250,
                paddingTop: 24,
                borderBottom: `2px solid ${
                  isNews ? 'rgba(17,24,39,0.2)' : 'rgba(255,255,255,0.28)'
                }`,
              }}
            >
              {bars.map((b) => {
                const barH = Math.max(12, (b.value / maxVal) * 195 * barProgress);
                const fill = b.highlight
                  ? '#EF4444'
                  : isNews
                  ? '#CA8A04'
                  : '#60A5FA';
                return (
                  <div
                    key={b.label}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 20,
                        fontWeight: 800,
                        color: b.highlight ? (isNews ? '#B91C1C' : '#FF9E64') : textColor,
                      }}
                    >
                      {b.display}
                    </div>
                    <div
                      style={{
                        width: 72,
                        height: barH,
                        backgroundColor: fill,
                        border: isNews ? '2px solid #1F2937' : 'none',
                        borderRadius: '4px 4px 0 0',
                      }}
                    />
                    <div
                      style={{
                        fontFamily: isNews ? 'Georgia, serif' : "'Inter', sans-serif",
                        fontStyle: isNews ? 'italic' : 'normal',
                        fontSize: 20,
                        fontWeight: 700,
                        color: textColor,
                        marginBottom: -38,
                      }}
                    >
                      {b.label}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {layout === 'vertical' && <div style={{ height: 22 }} />}
        </div>
      </div>
    </>
  );
};
