import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const AgentSwarmTelemetry: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 85 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const translateY = interpolate(entrance, [0, 1], [25, 0]);

  const agents = [
    { name: 'DOT // CODE ARCHITECT', task: 'Compiling React frontend module', status: 'ACTIVE', color: '#10B981' },
    { name: 'DOT // UI DESIGN SPECIALIST', task: 'Rendering 3D glass layout canvas', status: 'SYNCING', color: '#38BDF8' },
    { name: 'DOT // API CONNECTOR', task: 'Validating 4,000+ connected endpoints', status: 'EXECUTING', color: '#FACC15' },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: 80,
        maxWidth: 820,
        zIndex: 35,
        pointerEvents: 'none',
        transform: `translateY(${translateY}px)`,
        opacity,
      }}
    >
      <div
        style={{
          padding: '20px 28px',
          borderRadius: 20,
          backgroundColor: 'rgba(255, 255, 255, 0.18)',
          backdropFilter: 'blur(32px) saturate(190%)',
          WebkitBackdropFilter: 'blur(32px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: '5px solid #FF6B4A',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '4px 14px',
              borderRadius: 20,
              backgroundColor: '#FF6B4A',
            }}
          >
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: '#FFFFFF',
                textTransform: 'uppercase',
              }}
            >
              CHATGPT SPACE · AUTONOMOUS AGENT MESH
            </span>
          </div>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: '#10B981' }}>
            ● 3 SWARM AGENTS COLLABORATING
          </span>
        </div>

        {/* 3 Active Agents Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {agents.map((agent, i) => {
            const rowEntry = spring({
              frame: Math.max(0, frame - 15 - i * 8),
              fps,
              config: { damping: 15, stiffness: 90 },
            });
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 16px',
                  borderRadius: 12,
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.20)',
                  opacity: interpolate(rowEntry, [0, 1], [0, 1]),
                  transform: `translateX(${interpolate(rowEntry, [0, 1], [15, 0])}px)`,
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 12,
                      fontWeight: 700,
                      color: '#FFFFFF',
                    }}
                  >
                    {agent.name}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontStyle: 'italic',
                      fontSize: 14,
                      color: '#FAF7F0',
                    }}
                  >
                    {agent.task}
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '3px 10px',
                    borderRadius: 12,
                    backgroundColor: 'rgba(0, 0, 0, 0.35)',
                    border: `1px solid ${agent.color}`,
                  }}
                >
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      backgroundColor: agent.color,
                      boxShadow: `0 0 8px ${agent.color}`,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 10,
                      fontWeight: 700,
                      color: agent.color,
                      letterSpacing: '0.08em',
                    }}
                  >
                    {agent.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
