import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { TOKENS } from '../types';

export const CostComparisonSVG: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - 10,
    fps,
    config: { damping: 15, stiffness: 120 },
  });

  const barSpring = spring({
    frame: frame - 25,
    fps,
    config: { damping: 18, stiffness: 90 },
  });

  const items = [
    { name: 'Standard Hyperscale Data Center', cost: '$1 Billion', widthPct: 8, color: '#94A3B8', note: 'Industry baseline facility' },
    { name: 'The Manhattan Project (Inflation-Adj)', cost: '$30 Billion', widthPct: 28, color: '#38BDF8', note: 'Entire WWII nuclear program' },
    { name: 'PROJECT STARGATE (Single Machine)', cost: '$100 Billion', widthPct: 82, color: TOKENS.PEACH, note: '100x Standard Hyperscale Site' },
    { name: 'International Space Station (ISS)', cost: '$150 Billion', widthPct: 100, color: '#A855F7', note: '25-year multi-nation orbital project' },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        top: 80,
        left: 90,
        right: 90,
        backgroundColor: TOKENS.GLASS_BG,
        backdropFilter: 'blur(32px) saturate(190%)',
        WebkitBackdropFilter: 'blur(32px) saturate(190%)',
        border: TOKENS.GLASS_BORDER,
        borderLeft: `6px solid ${TOKENS.PEACH}`,
        borderRadius: 20,
        padding: '28px 38px',
        opacity: interpolate(entrance, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(entrance, [0, 1], [25, 0])}px)`,
        boxShadow: 'none',
        zIndex: 20,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <span
              style={{
                backgroundColor: TOKENS.PEACH,
                color: '#FFFFFF',
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: '1px',
                padding: '4px 12px',
                borderRadius: 20,
                textTransform: 'uppercase',
              }}
            >
              Capital Expenditure Scale
            </span>
            <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: 600 }}>
              Historical Megaproject Benchmarks
            </span>
          </div>
          <h2
            style={{
              margin: 0,
              color: '#FFFFFF',
              fontSize: 32,
              fontWeight: 900,
              fontFamily: 'Inter, system-ui, sans-serif',
              letterSpacing: '-0.5px',
              textShadow: '0 2px 10px rgba(0,0,0,0.85)',
            }}
          >
            HOW BIG IS $100 BILLION FOR A SINGLE COMPUTER?
          </h2>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {items.map((item, idx) => {
          const isStargate = idx === 2;
          const currentWidth = interpolate(barSpring, [0, 1], [0, item.widthPct]);

          return (
            <div key={idx}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span
                  style={{
                    color: isStargate ? TOKENS.PEACH_LIGHT : '#FFFFFF',
                    fontSize: isStargate ? 17 : 15,
                    fontWeight: isStargate ? 900 : 700,
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  {item.name}
                </span>
                <span
                  style={{
                    color: item.color,
                    fontSize: isStargate ? 20 : 16,
                    fontWeight: 900,
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  {item.cost}
                </span>
              </div>

              <div
                style={{
                  width: '100%',
                  height: isStargate ? 22 : 14,
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  borderRadius: 12,
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    width: `${currentWidth}%`,
                    height: '100%',
                    backgroundColor: item.color,
                    borderRadius: 12,
                    boxShadow: isStargate ? `0 0 16px ${TOKENS.PEACH}` : 'none',
                  }}
                />
              </div>

              <div
                style={{
                  fontSize: 12,
                  color: 'rgba(255, 255, 255, 0.65)',
                  fontWeight: 500,
                  marginTop: 3,
                }}
              >
                {item.note}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

