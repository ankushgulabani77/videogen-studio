import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate } from 'remotion';

export const BigThreeOligopolyCard: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const appear = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 140 } });

  const sectors = [
    { industry: 'MAJOR AIRLINES', companies: 'Delta (18%) · United (19%) · American (21%)' },
    { industry: 'BIG FOUR BANKS', companies: 'JPMorgan (20%) · BofA (19%) · Wells Fargo (22%)' },
    { industry: 'BIG TECH GIANTS', companies: 'Apple (21%) · Microsoft (22%) · Alphabet (20%)' },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        top: 80,
        right: 80,
        transform: `scale(${appear})`,
        opacity: appear,
        width: 840,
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
          THE "BIG THREE" COMMON OWNERSHIP
        </div>
        <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 13, color: '#2563EB', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          BlackRock + Vanguard + State Street Combined Stake
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {sectors.map((sec, i) => {
          const itemProgress = interpolate(localFrame - 10 - i * 8, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <div
              key={i}
              style={{
                transform: `translateX(${(1 - itemProgress) * 40}px)`,
                opacity: itemProgress,
                backgroundColor: '#F8FAFC',
                border: '1px solid #E2E8F0',
                borderRadius: 14,
                padding: '14px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: 16, color: '#0F172A', width: 200 }}>
                {sec.industry}
              </div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 14, color: '#2563EB' }}>
                {sec.companies}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
