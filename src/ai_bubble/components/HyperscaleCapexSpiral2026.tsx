import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill } from 'remotion';

export interface HyperscaleCapexSpiral2026Props {
  enterFrame?: number;
}

const CORAL = '#FF6B4A';
const PEACH = '#FF8A65';
const WHITE = '#FFFFFF';

const CAPEX_YEARS = [
  { year: '2023', amount: 148, label: '$148B' },
  { year: '2024', amount: 224, label: '$224B' },
  { year: '2025', amount: 413, label: '$413B' },
  { year: '2026 (EST)', amount: 750, label: '$750B+' },
];

const FIRMS_2026 = [
  { name: 'AMAZON', capex: '$210B', share: 28 },
  { name: 'ALPHABET', capex: '$195B', share: 26 },
  { name: 'MICROSOFT', capex: '$185B', share: 25 },
  { name: 'META', capex: '$140B', share: 19 },
];

export const HyperscaleCapexSpiral2026: React.FC<HyperscaleCapexSpiral2026Props> = ({ enterFrame = 0 }) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = Math.max(0, rawFrame - enterFrame);

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 120 },
  });

  const translateY = interpolate(cardSpring, [0, 1], [40, 0]);
  const opacity = interpolate(cardSpring, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          bottom: 180,
          left: 80,
          right: 80,
          height: 240,
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: `6px solid ${CORAL}`,
          borderRadius: 20,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transform: `translateY(${translateY}px)`,
          opacity,
          padding: '22px 36px',
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        {/* Top Header Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span
              style={{
                backgroundColor: CORAL,
                color: WHITE,
                fontSize: 12,
                fontWeight: 900,
                letterSpacing: '0.12em',
                padding: '4px 12px',
                borderRadius: 6,
                textTransform: 'uppercase',
              }}
            >
              BIG TECH MACRO AUDIT · SEPTEMBER 2026
            </span>
            <span
              style={{
                color: '#E2E8F0',
                fontSize: 13,
                fontWeight: 600,
                textShadow: '0 1px 4px rgba(0,0,0,0.8)',
              }}
            >
              CUMULATIVE HYPERSCALE AI CAPITAL EXPENDITURES
            </span>
          </div>
          <div
            style={{
              fontSize: 12,
              color: 'rgba(255, 255, 255, 0.75)',
              fontWeight: 700,
              letterSpacing: '0.05em',
            }}
          >
            SOURCE: SEC 10-K & CONSENSUS ESTIMATES [2026]
          </div>
        </div>

        {/* Middle Content: Year Bar Comparison & 2026 Breakdown */}
        <div style={{ display: 'flex', gap: 40, alignItems: 'center', flex: 1, marginTop: 10 }}>
          {/* Year Progression Bars */}
          <div style={{ flex: 1.2, display: 'flex', gap: 20, alignItems: 'flex-end', height: 110 }}>
            {CAPEX_YEARS.map((item, idx) => {
              const barSpring = spring({
                frame: Math.max(0, frame - 10 - idx * 6),
                fps,
                config: { damping: 12, stiffness: 140 },
              });
              const heightPct = interpolate(barSpring, [0, 1], [0, (item.amount / 750) * 100]);
              const isHighlight = item.year.includes('2026');

              return (
                <div
                  key={item.year}
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    height: '100%',
                    gap: 6,
                  }}
                >
                  <div
                    style={{
                      fontSize: isHighlight ? 18 : 14,
                      fontWeight: 900,
                      color: isHighlight ? CORAL : WHITE,
                      textShadow: '0 2px 6px rgba(0,0,0,0.9)',
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      width: '100%',
                      height: `${Math.max(4, heightPct)}%`,
                      backgroundColor: isHighlight ? CORAL : 'rgba(255, 255, 255, 0.45)',
                      borderRadius: '6px 6px 0 0',
                      boxShadow: isHighlight ? '0 0 16px rgba(255, 107, 74, 0.6)' : 'none',
                    }}
                  />
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: isHighlight ? WHITE : 'rgba(255, 255, 255, 0.7)',
                    }}
                  >
                    {item.year}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Vertical Divider */}
          <div style={{ width: 1.5, height: 100, backgroundColor: 'rgba(255, 255, 255, 0.25)' }} />

          {/* 2026 Hyperscale Breakdown */}
          <div style={{ flex: 1.5, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 900,
                color: PEACH,
                letterSpacing: '0.08em',
                textShadow: '0 1px 4px rgba(0,0,0,0.8)',
              }}
            >
              2026 CAPITAL COMMITMENT BY FIRM ($750B+ TOTAL)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 16px' }}>
              {FIRMS_2026.map((firm) => (
                <div
                  key={firm.name}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    padding: '6px 12px',
                    borderRadius: 8,
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                  }}
                >
                  <span style={{ fontSize: 12, fontWeight: 800, color: WHITE }}>{firm.name}</span>
                  <span style={{ fontSize: 13, fontWeight: 900, color: CORAL }}>{firm.capex}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
