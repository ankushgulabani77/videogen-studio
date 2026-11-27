import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate } from 'remotion';

export const AladdinRiskEngineGraph: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const appear = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 140 } });
  const pulse = (Math.sin(localFrame / 8) + 1) / 2;
  const nodes = [
    { name: 'U.S. TREASURY', x: 220, y: 130, risk: 'VERIFIED' },
    { name: 'PENSION FUNDS', x: 680, y: 120, risk: 'OPTIMIZED' },
    { name: 'GLOBAL BANKS', x: 700, y: 310, risk: 'STRESS-TESTED' },
    { name: 'SOVEREIGN WEALTH', x: 200, y: 320, risk: 'MONITORED' },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        top: 80,
        left: '50%',
        transform: `translateX(-50%) scale(${appear})`,
        opacity: appear,
        width: 1020,
        height: 540,
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 32,
        boxShadow: '0 25px 60px -15px rgba(0,0,0,0.3)',
        border: '1px solid rgba(0,0,0,0.08)',
        zIndex: 25,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #E2E8F0', paddingBottom: 16 }}>
        <div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: 28, color: '#0F172A' }}>
            ALADDIN® RISK ENGINE
          </div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 14, color: '#2563EB', marginTop: 4 }}>
            REAL-TIME GLOBAL PORTFOLIO SURVEILLANCE
          </div>
        </div>
        <div style={{ backgroundColor: '#EFF6FF', border: '1.5px solid #BFDBFE', padding: '8px 20px', borderRadius: 999, fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: 16, color: '#1D4ED8' }}>
          $21.6T LIVE ASSETS
        </div>
      </div>

      <div style={{ flex: 1, position: 'relative', marginTop: 16 }}>
        <svg width="100%" height="100%" viewBox="0 0 900 400">
          {/* Connecting lines */}
          {nodes.map((node, i) => (
            <line
              key={i}
              x1={450}
              y1={220}
              x2={node.x}
              y2={node.y}
              stroke="#93C5FD"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
          ))}

          {/* Central Hub */}
          <circle cx={450} cy={220} r={70 + pulse * 8} fill="#2563EB" opacity={0.15} />
          <circle cx={450} cy={220} r={58} fill="#2563EB" />
          <text x={450} y={215} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="19">
            ALADDIN
          </text>
          <text x={450} y={238} textAnchor="middle" fill="#BFDBFE" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="13">
            CORE BRAIN
          </text>

          {/* Connected Nodes */}
          {nodes.map((node, i) => {
            const nodeProgress = interpolate(localFrame - 10 - i * 6, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <g key={i} transform={`scale(${nodeProgress})`} style={{ transformOrigin: `${node.x}px ${node.y}px` }}>
                <rect x={node.x - 100} y={node.y - 32} width={200} height={64} rx={14} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
                <text x={node.x} y={node.y - 4} textAnchor="middle" fill="#0F172A" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="14">
                  {node.name}
                </text>
                <text x={node.x} y={node.y + 18} textAnchor="middle" fill="#16A34A" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="12">
                  ● {node.risk}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
