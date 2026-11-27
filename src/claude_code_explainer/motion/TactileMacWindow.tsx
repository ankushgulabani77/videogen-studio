import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ClaudeLogo, TerminalIcon } from './Icons';

export const TactileMacWindow: React.FC<{
  title?: string;
  activeItem?: string;
}> = ({
  title = "CLAUDE CODE // MASTER CURRICULUM",
  activeItem = "Claude Code — Autonomous Terminal Agent",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Spring entrance for the entire 3D window
  const windowEntrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100, mass: 0.9 },
  });

  // 2. Continuous camera drift (Z-axis push: scale 1.0 -> 1.05, subtle tilt)
  const cameraPush = interpolate(frame, [0, 240], [1.0, 1.05], { extrapolateRight: 'clamp' });
  const cameraTiltX = interpolate(frame, [0, 240], [-2.5, -3.8]);
  const cameraTiltY = interpolate(frame, [0, 240], [7.5, 6.0]);

  // 3. Ambient lighting breathing
  const glowPulse = Math.sin((frame / fps) * 2.5) * 0.15 + 0.85;

  // 4. Staggered reveal of list items
  const item1Progress = spring({ frame: frame - 15, fps, config: { damping: 12, stiffness: 110 } });
  const item2Progress = spring({ frame: frame - 28, fps, config: { damping: 12, stiffness: 110 } });
  const item3Progress = spring({ frame: frame - 38, fps, config: { damping: 12, stiffness: 110 } });
  const item4Progress = spring({ frame: frame - 48, fps, config: { damping: 12, stiffness: 110 } });

  const tools = [
    { num: 1, name: activeItem, active: true, desc: "Direct local file execution, codebase parsing, full app builds" },
    { num: 2, name: "Local File & Repository Mastery", active: false, desc: "Zero upload limits, instant AST symbol navigation" },
    { num: 3, name: "Zero-Code Fullstack App Deployment", active: false, desc: "React, Node, SQLite, live Vite dev servers" },
    { num: 4, name: "Token Economics & 95% Caching Math", active: false, desc: "Prompt caching discounts and subagent orchestration" },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#090D16',
        perspective: 1600,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif',
      }}
    >
      {/* Background Studio Light Scrim */}
      <div
        style={{
          position: 'absolute',
          width: 1400,
          height: 900,
          background: 'radial-gradient(circle at 50% 40%, rgba(20, 184, 166, 0.14) 0%, rgba(9, 13, 22, 0) 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* 3D Window Container with Continuous Motion */}
      <div
        style={{
          width: 1180,
          transform: `
            scale(${windowEntrance * cameraPush})
            rotateX(${cameraTiltX}deg)
            rotateY(${cameraTiltY}deg)
            translateZ(${interpolate(frame, [0, 240], [0, 60])}px)
          `,
          transformStyle: 'preserve-3d',
          borderRadius: 24,
          background: 'rgba(15, 23, 42, 0.88)',
          backdropFilter: 'blur(32px)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow: `
            0 32px 80px rgba(0, 0, 0, 0.85),
            0 1px 1px rgba(255, 255, 255, 0.15) inset,
            0 0 45px rgba(20, 184, 166, ${0.12 * glowPulse})
          `,
          overflow: 'hidden',
        }}
      >
        {/* macOS Window Title Bar */}
        <div
          style={{
            height: 58,
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 24px',
            background: 'rgba(30, 41, 59, 0.45)',
          }}
        >
          {/* Traffic Lights */}
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#EF4444', boxShadow: '0 0 8px rgba(239,68,68,0.5)' }} />
            <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#F59E0B', boxShadow: '0 0 8px rgba(245,158,11,0.5)' }} />
            <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#10B981', boxShadow: '0 0 8px rgba(16,185,129,0.5)' }} />
            
            {/* Nav Arrows */}
            <div style={{ display: 'flex', gap: 4, marginLeft: 20 }}>
              <div style={{ width: 28, height: 24, borderRadius: 6, background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748B', fontSize: 13, fontWeight: 700 }}>‹</div>
              <div style={{ width: 28, height: 24, borderRadius: 6, background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748B', fontSize: 13, fontWeight: 700 }}>›</div>
            </div>
          </div>

          {/* Window Title Pill */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 16px',
              borderRadius: 20,
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: '#94A3B8',
            }}
          >
            <ClaudeLogo size={16} />
            {title}
          </div>

          {/* Right Window Control Icons */}
          <div style={{ display: 'flex', gap: 8, color: '#64748B', fontSize: 13 }}>
            <span style={{ padding: '4px 8px', borderRadius: 4, background: 'rgba(255,255,255,0.04)' }}>⌘K</span>
            <span style={{ padding: '4px 8px', borderRadius: 4, background: 'rgba(255,255,255,0.04)' }}>LIVE</span>
          </div>
        </div>

        {/* Window Body: Interactive Tool Cards */}
        <div style={{ padding: '36px 40px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          {tools.map((t, idx) => {
            const progress = [item1Progress, item2Progress, item3Progress, item4Progress][idx];
            const translateY = interpolate(progress, [0, 1], [40, 0]);
            const opacity = interpolate(progress, [0, 1], [0, t.active ? 1 : 0.42]);

            return (
              <div
                key={t.num}
                style={{
                  transform: `translateY(${translateY}px)`,
                  opacity,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '20px 28px',
                  borderRadius: 18,
                  background: t.active
                    ? 'linear-gradient(90deg, rgba(20, 184, 166, 0.16) 0%, rgba(15, 23, 42, 0.95) 100%)'
                    : 'rgba(30, 41, 59, 0.35)',
                  border: t.active
                    ? `1.5px solid rgba(45, 212, 191, ${0.7 * glowPulse})`
                    : '1px solid rgba(255, 255, 255, 0.05)',
                  boxShadow: t.active
                    ? `0 12px 30px rgba(20, 184, 166, ${0.22 * glowPulse}), 0 1px 1px rgba(255,255,255,0.2) inset`
                    : 'none',
                  filter: t.active ? 'none' : 'blur(1.5px)',
                  transition: 'border 0.3s ease',
                }}
              >
                {/* Left: Tool Icon + Name */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      background: t.active ? '#134E4A' : 'rgba(255,255,255,0.06)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: t.active ? '1px solid #2DD4BF' : '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    {t.num === 1 ? <ClaudeLogo size={30} /> : <TerminalIcon size={26} color="#94A3B8" />}
                  </div>

                  <div>
                    <div style={{ fontSize: 24, fontWeight: 800, color: t.active ? '#FFFFFF' : '#CBD5E1', letterSpacing: '-0.02em' }}>
                      {t.name}
                    </div>
                    <div style={{ fontSize: 14, color: t.active ? '#2DD4BF' : '#64748B', marginTop: 4, fontWeight: 500 }}>
                      {t.desc}
                    </div>
                  </div>
                </div>

                {/* Right: Big Stylized Numeral */}
                <div
                  style={{
                    fontSize: 48,
                    fontWeight: 900,
                    fontStyle: 'italic',
                    color: t.active ? '#2DD4BF' : 'rgba(255, 255, 255, 0.1)',
                    textShadow: t.active ? '0 0 20px rgba(45, 212, 191, 0.5)' : 'none',
                  }}
                >
                  {t.num}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
