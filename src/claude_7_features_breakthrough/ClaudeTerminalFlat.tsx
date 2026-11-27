import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const ClaudeTerminalFlat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const scale = interpolate(entrance, [0, 1], [0.97, 1.0]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  // Command typing effect (frames 15 to 45)
  const fullCommand = 'claude mod install live-context-monitor';
  const charsTyped = Math.floor(interpolate(frame, [15, 45], [0, fullCommand.length], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }));
  const displayedCommand = fullCommand.slice(0, charsTyped);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#141413',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 140px',
      }}
    >
      {/* Flat Terminal Window Container (Zero Drop Shadows) */}
      <div
        style={{
          width: '100%',
          maxWidth: 1400,
          backgroundColor: '#0F0F0E',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: 14,
          overflow: 'hidden',
          transform: `scale(${scale})`,
          opacity,
          display: 'flex',
          flexDirection: 'column',
          fontFamily: '"JetBrains Mono", "SF Mono", monospace',
        }}
      >
        {/* Terminal Header Bar */}
        <div
          style={{
            height: 48,
            backgroundColor: '#181816',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 20px',
            position: 'relative',
          }}
        >
          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#27C93F' }} />
          </div>

          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              textAlign: 'center',
              pointerEvents: 'none',
              fontSize: 13,
              color: '#8A8985',
              fontWeight: 600,
              letterSpacing: '0.06em',
            }}
          >
            ~/projects/claude-runtime — claude-cli v2.4 (TypeScript AST)
          </div>
        </div>

        {/* Terminal Body */}
        <div style={{ padding: '32px 40px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Active Command Line */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 22 }}>
            <span style={{ color: '#CC5A2B', fontWeight: 800 }}>❯</span>
            <span style={{ color: '#FBF9F5', fontWeight: 600 }}>{displayedCommand}</span>
            {frame < 50 && (
              <span
                style={{
                  display: 'inline-block',
                  width: 10,
                  height: 22,
                  backgroundColor: '#CC5A2B',
                  opacity: Math.floor((frame / 8) % 2) ? 1 : 0,
                }}
              />
            )}
          </div>

          {/* Execution Steps */}
          {frame >= 50 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12, fontSize: 17 }}>
              <div style={{ color: '#9E9E96', display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ color: '#529E72', fontWeight: 700 }}>✓</span>
                <span>Resolving TypeScript mod manifest from npm registry...</span>
                <span style={{ color: '#706F6A' }}>[12ms]</span>
              </div>

              {frame >= 75 && (
                <div style={{ color: '#9E9E96', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ color: '#529E72', fontWeight: 700 }}>✓</span>
                  <span>Compiling AST hook: ContextMonitorHook.ts (Sandboxed V8 isolates)</span>
                  <span style={{ color: '#706F6A' }}>[18ms]</span>
                </div>
              )}

              {frame >= 105 && (
                <div style={{ color: '#9E9E96', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ color: '#529E72', fontWeight: 700 }}>✓</span>
                  <span>Mounting real-time split-pane viewport at /dev/tty0</span>
                  <span style={{ color: '#706F6A' }}>[0ms latency]</span>
                </div>
              )}

              {frame >= 135 && (
                <div
                  style={{
                    marginTop: 14,
                    padding: '16px 20px',
                    borderRadius: 8,
                    backgroundColor: 'rgba(204, 90, 43, 0.08)',
                    border: '1px solid rgba(204, 90, 43, 0.3)',
                    color: '#FBF9F5',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ color: '#CC5A2B' }}>✻</span>
                    <span style={{ fontWeight: 700 }}>MOD ACTIVE:</span>
                    <span>Monitoring input tokens, AST depth, and tools execution in real time</span>
                  </div>
                  <span style={{ color: '#529E72', fontWeight: 800 }}>LIVE ATTACHED</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
