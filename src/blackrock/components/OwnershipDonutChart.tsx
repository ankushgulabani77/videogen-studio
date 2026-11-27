import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate } from 'remotion';

export const OwnershipDonutChart: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const appear = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 140 } });
  const progress = interpolate(localFrame, [10, 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const shares = [
    { name: 'BlackRock (iShares)', share: 22, color: '#2563EB' },
    { name: 'The Vanguard Group', share: 21, color: '#10B981' },
    { name: 'State Street Global', share: 11, color: '#F59E0B' },
    { name: 'All Other Shareholders', share: 46, color: '#94A3B8' },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        top: 80,
        left: '50%',
        transform: `translateX(-50%) scale(${appear})`,
        opacity: appear,
        width: 900,
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 32,
        boxShadow: '0 25px 60px -15px rgba(0,0,0,0.25)',
        border: '1px solid rgba(0,0,0,0.08)',
        zIndex: 25,
      }}
    >
      <div style={{ borderBottom: '1px solid #E2E8F0', paddingBottom: 14, marginBottom: 20 }}>
        <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: 28, color: '#0F172A' }}>
          S&P 500 BOARDROOM VOTING POWER
        </div>
        <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 14, color: '#2563EB', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: 4 }}>
          Institutional Proxy Voting Concentration · Source: Harvard Business Review
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 20px' }}>
        {/* SVG Donut */}
        <div style={{ width: 240, height: 240, position: 'relative' }}>
          <svg width="240" height="240" viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="50" cy="50" r="38" fill="transparent" stroke="#F1F5F9" strokeWidth="16" />
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="transparent"
              stroke="#2563EB"
              strokeWidth="16"
              strokeDasharray="238.76"
              strokeDashoffset={238.76 * (1 - 0.54 * progress)}
              strokeLinecap="round"
            />
          </svg>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: 32, color: '#2563EB' }}>
              {(54 * progress).toFixed(0)}%
            </span>
            <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: 11, color: '#64748B' }}>
              BIG THREE
            </span>
          </div>
        </div>

        {/* Legend */}
        <div style={{ flex: 1, marginLeft: 48, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {shares.map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 16, height: 16, borderRadius: 4, backgroundColor: s.color }} />
                <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: 16, color: '#1E293B' }}>
                  {s.name}
                </span>
              </div>
              <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: 18, color: '#0F172A' }}>
                {s.share}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
