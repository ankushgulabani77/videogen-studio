import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface LeaderboardItem {
  model: string;
  type: string;
  score: number;
  highlight?: boolean;
  color?: string;
}

export const DiodePcbGymLeaderboard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const containerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const subtleDrift = interpolate(frame, [0, 180], [1.0, 1.03], {
    extrapolateRight: 'clamp',
  });

  const items: LeaderboardItem[] = [
    { model: 'Claude Fable 5.2', type: 'Autonomous Router + Physical DRC', score: 69.0, highlight: true, color: '#D97757' },
    { model: 'Claude Fable 5.1', type: 'Heuristic CAD Routing', score: 44.4, color: '#64748B' },
    { model: 'Claude Opus 5.5', type: 'General Frontier Reasoning', score: 38.0, color: '#64748B' },
    { model: 'OpenAI GPT-6 Astra', type: 'Multi-modal Vision + Python', score: 28.5, color: '#10A37F' },
    { model: 'Standard KiCad Autorouter', type: 'Algorithmic Maze Pathfinder', score: 12.0, color: '#475569' },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(6, 9, 16, 0.75)',
        backdropFilter: 'blur(16px)',
        transform: `scale(${subtleDrift})`,
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif',
        zIndex: 50,
      }}
    >
      <div
        style={{
          width: 1480,
          background: 'rgba(11, 16, 28, 0.94)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          borderRadius: 24,
          padding: '48px 56px',
          boxShadow: '0 30px 90px rgba(0, 0, 0, 0.90)',
          opacity: containerSpring,
          transform: `translateY(${interpolate(containerSpring, [0, 1], [30, 0])}px)`,
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 36 }}>
          <div>
            <div
              style={{
                display: 'inline-block',
                background: 'rgba(16, 185, 129, 0.16)',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                color: '#10B981',
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: '0.12em',
                padding: '6px 16px',
                borderRadius: 8,
                textTransform: 'uppercase',
                marginBottom: 12,
              }}
            >
              DIODE COMPUTERS · OFFICIAL BENCHMARK
            </div>
            <h1 style={{ fontSize: 44, fontWeight: 800, color: '#FFFFFF', margin: '4px 0' }}>
              DIODE PCB GYM EVALUATION
            </h1>
            <p style={{ fontSize: 22, color: 'rgba(255, 255, 255, 0.65)', margin: 0 }}>
              Multi-Layer Circuit Board Routing & Rev-1 First-Pass Success Rate
            </p>
          </div>

          <div
            style={{
              textAlign: 'right',
              background: 'rgba(217, 119, 87, 0.15)',
              border: '1.5px solid rgba(217, 119, 87, 0.5)',
              borderRadius: 14,
              padding: '16px 24px',
            }}
          >
            <div style={{ fontSize: 16, color: '#D97757', textTransform: 'uppercase', fontWeight: 700 }}>
              Frontier Peak
            </div>
            <div style={{ fontSize: 38, fontWeight: 900, color: '#FFFFFF' }}>69.0%</div>
          </div>
        </div>

        {/* Bars */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {items.map((item, idx) => {
            const barSpring = spring({
              frame: frame - 10 - idx * 5,
              fps,
              config: { damping: 16, stiffness: 90 },
            });

            const animatedScore = interpolate(barSpring, [0, 1], [0, item.score], {
              extrapolateRight: 'clamp',
            });

            const barWidthPercent = interpolate(barSpring, [0, 1], [0, (item.score / 75) * 100], {
              extrapolateRight: 'clamp',
            });

            return (
              <div
                key={item.model}
                style={{
                  background: item.highlight
                    ? 'linear-gradient(90deg, rgba(217, 119, 87, 0.18) 0%, rgba(16, 185, 129, 0.10) 100%)'
                    : 'rgba(255, 255, 255, 0.02)',
                  border: item.highlight
                    ? '1.5px solid rgba(217, 119, 87, 0.60)'
                    : '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: 14,
                  padding: '18px 24px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontSize: 24, fontWeight: 800, color: item.highlight ? '#FFFFFF' : 'rgba(255, 255, 255, 0.85)' }}>
                      {item.model}
                    </span>
                    <span style={{ fontSize: 16, color: 'rgba(255, 255, 255, 0.50)' }}>
                      — {item.type}
                    </span>
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: item.highlight ? '#10B981' : '#FFFFFF' }}>
                    {animatedScore.toFixed(1)}%
                  </div>
                </div>

                {/* Progress track */}
                <div
                  style={{
                    height: 14,
                    width: '100%',
                    background: 'rgba(255, 255, 255, 0.08)',
                    borderRadius: 7,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${barWidthPercent}%`,
                      background: item.highlight
                        ? 'linear-gradient(90deg, #D97757 0%, #10B981 100%)'
                        : item.color || '#64748B',
                      borderRadius: 7,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
