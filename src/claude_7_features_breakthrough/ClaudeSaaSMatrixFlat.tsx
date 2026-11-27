import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const ClaudeSaaSMatrixFlat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 110, mass: 0.9 },
  });

  const scale = interpolate(entrance, [0, 1], [0.96, 1.0]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  const saasTools = [
    { name: 'Cursor Pro (Autocomplete)', price: 20 },
    { name: 'GitHub Copilot Workspace', price: 20 },
    { name: 'v0 / Bolt (UI Generator)', price: 20 },
    { name: 'Data Visualization SaaS', price: 35 },
    { name: 'Figma AI / UI Prototyper', price: 25 },
    { name: 'Financial Statement Parser', price: 60 },
  ];

  const claudeFeatures = [
    'Autonomous Terminal Loop (Claude Code)',
    'Multi-Threaded Project Swarms & PRs',
    'Interactive React & Design Pinning',
    'Code-Drawn 60fps Motion Artifacts',
    'TypeScript CLI Code Mods & AST Hooks',
    '100% Local Encrypted Financial Parser',
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#141413',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '50px 100px',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Header Container */}
      <div
        style={{
          width: '100%',
          maxWidth: 1450,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 28,
          opacity,
        }}
      >
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              backgroundColor: '#CC5A2B',
              padding: '6px 16px',
              borderRadius: 20,
              fontSize: 14,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: 10,
            }}
          >
            ✻ 2026 DEVELOPER CONSOLIDATION MATRIX
          </div>
          <div
            style={{
              fontFamily: '"Tiempos Headline", "Canela", Georgia, serif',
              fontSize: 44,
              fontWeight: 700,
              color: '#FBF9F5',
              letterSpacing: '-0.02em',
            }}
          >
            The \$180/Month SaaS Trap vs. Claude Pro
          </div>
        </div>

        <div
          style={{
            backgroundColor: '#1E1E1C',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 12,
            padding: '16px 28px',
            textAlign: 'right',
          }}
        >
          <div style={{ fontSize: 14, color: '#8A8985', fontWeight: 600, letterSpacing: '0.06em' }}>
            ANNUAL SAVINGS
          </div>
          <div style={{ fontSize: 36, fontWeight: 900, color: '#529E72', fontFamily: '"JetBrains Mono", monospace' }}>
            \$1,920 / YEAR
          </div>
        </div>
      </div>

      {/* Two Column Comparison Arena (Zero Drop Shadows) */}
      <div
        style={{
          width: '100%',
          maxWidth: 1450,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 32,
          transform: `scale(${scale})`,
          opacity,
        }}
      >
        {/* Left Column: Fragmented SaaS Stack */}
        <div
          style={{
            backgroundColor: '#181816',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: 16,
            padding: '30px 34px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: '#E5E5E0' }}>
                Fragmented SaaS Subscriptions
              </div>
              <div
                style={{
                  padding: '4px 12px',
                  borderRadius: 6,
                  backgroundColor: 'rgba(239, 68, 68, 0.15)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: '#EF4444',
                  fontSize: 13,
                  fontWeight: 700,
                  fontFamily: '"JetBrains Mono", monospace',
                }}
              >
                6 DISCONNECTED LOGINS
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {saasTools.map((t, idx) => {
                const strike = frame > 30 + idx * 5;
                return (
                  <div
                    key={t.name}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '12px 16px',
                      borderRadius: 8,
                      backgroundColor: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid rgba(255, 255, 255, 0.04)',
                    }}
                  >
                    <span
                      style={{
                        fontSize: 17,
                        color: strike ? '#706F6A' : '#ECECE8',
                        textDecoration: strike ? 'line-through' : 'none',
                      }}
                    >
                      {t.name}
                    </span>
                    <span
                      style={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: 16,
                        fontWeight: 700,
                        color: strike ? '#EF4444' : '#ECECE8',
                      }}
                    >
                      \${t.price}/mo
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            style={{
              marginTop: 24,
              paddingTop: 18,
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: 18, color: '#8A8985', fontWeight: 600 }}>TOTAL STACK COST:</span>
            <span style={{ fontSize: 30, fontWeight: 900, color: '#EF4444', fontFamily: '"JetBrains Mono", monospace' }}>
              \$180 / MONTH
            </span>
          </div>
        </div>

        {/* Right Column: Unified Claude Pro OS */}
        <div
          style={{
            backgroundColor: '#1E1E1C',
            border: '2px solid #CC5A2B',
            borderRadius: 16,
            padding: '30px 34px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ color: '#CC5A2B' }}>✻</span>
                Claude Pro Operating System
              </div>
              <div
                style={{
                  padding: '4px 14px',
                  borderRadius: 6,
                  backgroundColor: '#CC5A2B',
                  color: '#FFFFFF',
                  fontSize: 13,
                  fontWeight: 800,
                  fontFamily: '"JetBrains Mono", monospace',
                }}
              >
                1 UNIFIED WORKSPACE
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {claudeFeatures.map((feat) => (
                <div
                  key={feat}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '12px 16px',
                    borderRadius: 8,
                    backgroundColor: 'rgba(204, 90, 43, 0.08)',
                    border: '1px solid rgba(204, 90, 43, 0.25)',
                  }}
                >
                  <span style={{ color: '#529E72', fontWeight: 900, fontSize: 18 }}>✓</span>
                  <span style={{ fontSize: 17, color: '#FBF9F5', fontWeight: 600 }}>
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              marginTop: 24,
              paddingTop: 18,
              borderTop: '1px solid rgba(255, 255, 255, 0.12)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: 18, color: '#8A8985', fontWeight: 600 }}>FLAT PRO PLAN:</span>
            <span style={{ fontSize: 34, fontWeight: 900, color: '#529E72', fontFamily: '"JetBrains Mono", monospace' }}>
              \$20 / MONTH
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
