import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface RoadmapItem {
  num: number;
  name: string;
  desc: string;
  badge: string;
  active?: boolean;
}

export const ClaudeRoadmapFlat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const entrance = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120, mass: 0.9 },
  });

  const scale = interpolate(entrance, [0, 1], [0.96, 1.0]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  const items: RoadmapItem[] = [
    { num: 1, name: 'Claude Motion & Dynamic Dashboards', desc: 'Raw data to 60fps code-drawn animated explainers', badge: 'ACTIVE REVEAL', active: true },
    { num: 2, name: 'Claude Duet Background Automation', desc: 'Autonomous tasks while your phone is locked', badge: 'SHIPPED', active: false },
    { num: 3, name: 'Claude Code Mods CLI Ecosystem', desc: 'Custom TypeScript plugins & live AST interception', badge: 'SHIPPED', active: false },
    { num: 4, name: 'Claude Code Projects & Parallel Threads', desc: 'Multi-threaded engineering swarms & automated PRs', badge: 'SHIPPED', active: false },
    { num: 5, name: 'Claude Design: Live Visual Feedback', desc: 'Pinning UI elements to modify React code live', badge: 'SHIPPED', active: false },
    { num: 6, name: 'Multiplayer Real-Time Co-Authoring', desc: 'Multi-cursor team canvas with instant code forking', badge: 'SHIPPED', active: false },
    { num: 7, name: 'Automated Local Finance & Security Engine', desc: 'Encrypted statement reconciliation & local model privacy', badge: 'SHIPPED', active: false },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#141413',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 100px',
      }}
    >
      {/* Flat Window Container (Zero Drop Shadows) */}
      <div
        style={{
          width: '100%',
          maxWidth: 1500,
          backgroundColor: '#1A1A18',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: 16,
          overflow: 'hidden',
          transform: `scale(${scale})`,
          opacity,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Top Window Bar */}
        <div
          style={{
            height: 52,
            backgroundColor: '#141413',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 24px',
            position: 'relative',
          }}
        >
          {/* macOS window dots */}
          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#27C93F' }} />
          </div>

          {/* Centered Title */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              textAlign: 'center',
              pointerEvents: 'none',
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 14,
              fontWeight: 600,
              color: '#8A8985',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            ✻ ANTHROPIC RESEARCH // CLAUDE OS CAPABILITY MANIFEST (SEPT–NOV 2026)
          </div>
        </div>

        {/* Content Rows */}
        <div style={{ padding: '28px 36px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {items.map((it, idx) => {
            const rowEntrance = spring({
              frame: Math.max(0, frame - 8 - idx * 3),
              fps,
              config: { damping: 16, stiffness: 140 },
            });
            const rowY = interpolate(rowEntrance, [0, 1], [15, 0]);
            const rowOpacity = interpolate(rowEntrance, [0, 1], [0, 1]);

            return (
              <div
                key={it.num}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '14px 22px',
                  borderRadius: 10,
                  backgroundColor: it.active ? 'rgba(204, 90, 43, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                  border: it.active ? '1px solid #CC5A2B' : '1px solid rgba(255, 255, 255, 0.05)',
                  transform: `translateY(${rowY}px)`,
                  opacity: rowOpacity,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                  <span
                    style={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: 18,
                      fontWeight: 800,
                      color: it.active ? '#CC5A2B' : '#706F6A',
                      width: 40,
                    }}
                  >
                    0{it.num}
                  </span>
                  <div>
                    <div
                      style={{
                        fontFamily: '"Tiempos Headline", "Canela", Georgia, serif',
                        fontSize: 22,
                        fontWeight: 700,
                        color: it.active ? '#FFFFFF' : '#E5E5E0',
                        marginBottom: 2,
                      }}
                    >
                      {it.name}
                    </div>
                    <div
                      style={{
                        fontFamily: 'system-ui, -apple-system, sans-serif',
                        fontSize: 15,
                        color: '#9E9E96',
                      }}
                    >
                      {it.desc}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    padding: '6px 14px',
                    borderRadius: 6,
                    backgroundColor: it.active ? '#CC5A2B' : 'rgba(255, 255, 255, 0.06)',
                    color: it.active ? '#FFFFFF' : '#9E9E96',
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                  }}
                >
                  {it.badge}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
