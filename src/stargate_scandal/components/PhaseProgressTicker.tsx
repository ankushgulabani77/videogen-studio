import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Audio, staticFile } from 'remotion';
import { TOKENS } from '../types';

interface PhaseProgressTickerProps {
  delay?: number;
  duration?: number;
}

export const PhaseProgressTicker: React.FC<PhaseProgressTickerProps> = ({
  delay = 10,
  duration = 160,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  if (frame < delay) return null;

  // Exit transition in final 16 frames
  const exitStart = delay + duration - 16;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, 80]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);

  const translateY = interpolate(entrance, [0, 1], [60, 0]) + exitTranslateY;
  const opacity = interpolate(entrance, [0, 1], [0, 1]) * exitOpacity;

  const phases = [
    { id: '1', name: 'Phase 1', scale: '1k GPUs', status: 'Completed' },
    { id: '2', name: 'Phase 2', scale: '10k GPUs', status: 'Completed' },
    { id: '3', name: 'Phase 3', scale: '100k GPUs', status: 'Wisconsin' },
    { id: '4', name: 'Phase 4', scale: '250k GPUs', status: 'Phoenix' },
    { id: '5', name: 'STARGATE', scale: '1M+ GPUs · 5GW', status: '$100B GOAL' },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: 80,
        right: 80,
        height: 110,
        backgroundColor: 'rgba(6, 12, 26, 0.88)',
        backdropFilter: 'blur(24px) saturate(180%)',
        WebkitBackdropFilter: 'blur(24px) saturate(180%)',
        border: '1.5px solid rgba(255, 255, 255, 0.25)',
        borderLeft: '6px solid ' + TOKENS.PEACH,
        borderRadius: 16,
        padding: '12px 28px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        transform: 'translateY(' + translateY + 'px)',
        opacity,
        zIndex: 20,
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.7)',
      }}
    >
      {frame === delay && (
        <Audio src={staticFile('stargate/audio/sub_impact.wav')} volume={0.4} />
      )}

      {/* Header bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              backgroundColor: TOKENS.PEACH,
              color: '#FFFFFF',
              fontSize: 11,
              fontWeight: 900,
              letterSpacing: '1px',
              padding: '2px 10px',
              borderRadius: 12,
              textTransform: 'uppercase',
            }}
          >
            Leaked Blueprint
          </span>
          <span style={{ color: '#FFFFFF', fontSize: 13, fontWeight: 800, letterSpacing: '0.5px' }}>
            THE 5-PHASE COMPUTE ROADMAP
          </span>
        </div>
        <div style={{ color: TOKENS.PEACH, fontSize: 12, fontWeight: 800, letterSpacing: '0.8px' }}>
          TARGET: 5 GIGAWATTS (PHASE 5)
        </div>
      </div>

      {/* 5 Phase Steps Horizontal Pipeline */}
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', width: '100%' }}>
        {phases.map((p, idx) => {
          const isPhase5 = p.id === '5';
          const isHighlighted = frame >= delay + 20 + idx * 12;

          return (
            <div
              key={p.id}
              style={{
                flex: isPhase5 ? 1.4 : 1,
                backgroundColor: isPhase5
                  ? isHighlighted
                    ? 'rgba(255, 80, 32, 0.25)'
                    : 'rgba(255, 80, 32, 0.12)'
                  : isHighlighted
                  ? 'rgba(56, 189, 248, 0.15)'
                  : 'rgba(255, 255, 255, 0.05)',
                border: isPhase5
                  ? isHighlighted
                    ? '1.5px solid #FF5020'
                    : '1px solid rgba(255, 80, 32, 0.5)'
                  : isHighlighted
                  ? '1px solid rgba(56, 189, 248, 0.5)'
                  : '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: 10,
                padding: '6px 12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                transition: 'all 0.2s ease',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span
                  style={{
                    color: isPhase5 ? '#FF6B4A' : '#38BDF8',
                    fontSize: 11,
                    fontWeight: 900,
                  }}
                >
                  {p.name}
                </span>
                <span
                  style={{
                    color: isPhase5 ? '#FFFFFF' : 'rgba(255,255,255,0.7)',
                    fontSize: 10,
                    fontWeight: 700,
                  }}
                >
                  {p.status}
                </span>
              </div>
              <div
                style={{
                  color: '#FFFFFF',
                  fontSize: isPhase5 ? 14 : 12,
                  fontWeight: 900,
                  letterSpacing: '-0.2px',
                  marginTop: 2,
                }}
              >
                {p.scale}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
