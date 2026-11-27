import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate } from 'remotion';

export const USStateBacklashMap: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const appear = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 140 } });

  const states = [
    { state: 'TEXAS', pulled: '$8.5 Billion', note: 'SB 13 Fossil Fuel Boycott List', color: '#DC2626' },
    { state: 'FLORIDA', pulled: '$2.0 Billion', note: 'State Treasury Asset Removal', color: '#DC2626' },
    { state: 'WEST VIRGINIA', pulled: '$500 Million', note: 'Banking Restriction List', color: '#EA580C' },
    { state: 'MISSOURI', pulled: '$500 Million', note: 'Pension System Divestment', color: '#EA580C' },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        top: 80,
        right: 80,
        transform: `scale(${appear})`,
        opacity: appear,
        width: 820,
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 28,
        boxShadow: '0 25px 60px -15px rgba(0,0,0,0.25)',
        border: '1px solid rgba(0,0,0,0.08)',
        zIndex: 25,
      }}
    >
      <div style={{ borderBottom: '1px solid #E2E8F0', paddingBottom: 12, marginBottom: 20 }}>
        <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: 24, color: '#0F172A' }}>
          THE STATE PENSION REVOLT
        </div>
        <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 13, color: '#DC2626', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Over $13 Billion Divested in Political Backlash
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {states.map((st, i) => {
          const itemProgress = interpolate(localFrame - 10 - i * 8, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <div
              key={i}
              style={{
                transform: `scale(${itemProgress})`,
                opacity: itemProgress,
                backgroundColor: '#FFF1F2',
                border: '1.5px solid #FECDD3',
                borderRadius: 16,
                padding: 16,
                borderLeft: `6px solid ${st.color}`,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: 18, color: '#9F1239' }}>
                  {st.state}
                </span>
                <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: 16, color: '#DC2626' }}>
                  {st.pulled}
                </span>
              </div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: 13, color: '#64748B', marginTop: 6 }}>
                {st.note}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
