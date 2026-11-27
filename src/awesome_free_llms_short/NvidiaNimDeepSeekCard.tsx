import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const NvidiaNimDeepSeekCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.8 },
  });

  const scale = interpolate(spr, [0, 1], [0.88, 1]);
  const opacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const idleY = Math.sin(frame * 0.05) * 3;

  // Streaming reasoning token counter
  const reasoningTokens = Math.min(32768, Math.round(frame * 450));

  return (
    <div
      style={{
        width: 860,
        backgroundColor: '#0F172A',
        borderRadius: 28,
        padding: '36px 36px',
        border: '1.5px solid rgba(16, 185, 129, 0.4)',
        boxShadow: `
          0 0 50px rgba(16, 185, 129, 0.2),
          0 35px 80px -10px rgba(0, 0, 0, 0.45)
        `,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        transform: `translateY(${idleY}px) scale(${scale})`,
        opacity,
        fontFamily: "'Inter', sans-serif",
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {/* NVIDIA Green Logo Pill */}
          <div
            style={{
              backgroundColor: '#76B900',
              color: '#070A10',
              fontSize: 16,
              fontWeight: 900,
              padding: '6px 14px',
              borderRadius: 8,
              letterSpacing: '0.04em',
            }}
          >
            NVIDIA NIM
          </div>
          <span style={{ color: '#F8FAFC', fontSize: 26, fontWeight: 900, letterSpacing: '-0.02em' }}>
            DeepSeek R1 Reasoning
          </span>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(16, 185, 129, 0.15)',
            border: '1px solid rgba(16, 185, 129, 0.5)',
            borderRadius: 100,
            padding: '6px 18px',
            color: '#10B981',
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: '0.04em',
          }}
        >
          ● ACTIVE FREE ENDPOINT
        </div>
      </div>

      {/* Reasoning Telemetry Box */}
      <div
        style={{
          backgroundColor: '#020617',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 20,
          padding: '24px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: '#64748B', fontSize: 14, fontWeight: 700, fontFamily: 'monospace' }}>
            MODEL: deepseek-ai/deepseek-r1-distill
          </span>
          <span style={{ color: '#10B981', fontSize: 13, fontWeight: 700, fontFamily: 'monospace' }}>
            STATUS: STREAMING REASONING
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
          <span style={{ color: '#10B981', fontSize: 44, fontWeight: 900, fontFamily: 'monospace' }}>
            {reasoningTokens.toLocaleString()}
          </span>
          <span style={{ color: '#94A3B8', fontSize: 18, fontWeight: 600 }}>
            reasoning tokens evaluated
          </span>
        </div>

        {/* Live Terminal Stream Line */}
        <div
          style={{
            color: '#38BDF8',
            fontSize: 14,
            fontFamily: 'monospace',
            backgroundColor: 'rgba(56, 189, 248, 0.08)',
            padding: '10px 16px',
            borderRadius: 8,
            overflow: 'hidden',
            whiteSpace: 'nowrap',
          }}
        >
          &gt; &lt;thought&gt; Optimizing chain-of-thought verification without subscription paywalls... &lt;/thought&gt;
        </div>
      </div>

      {/* 3 Verification Badges */}
      <div style={{ display: 'flex', gap: 12, justifyContent: 'space-between' }}>
        <div
          style={{
            flex: 1,
            backgroundColor: '#1E293B',
            borderRadius: 12,
            padding: '12px 14px',
            textAlign: 'center',
            color: '#F8FAFC',
            fontSize: 15,
            fontWeight: 800,
          }}
        >
          🧠 Frontier Reasoning
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: '#1E293B',
            borderRadius: 12,
            padding: '12px 14px',
            textAlign: 'center',
            color: '#F8FAFC',
            fontSize: 15,
            fontWeight: 800,
          }}
        >
          ⚡ Ultra-Fast Inference
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: '#1E293B',
            borderRadius: 12,
            padding: '12px 14px',
            textAlign: 'center',
            color: '#10B981',
            fontSize: 15,
            fontWeight: 800,
          }}
        >
          🛡 Zero Credit Card
        </div>
      </div>
    </div>
  );
};
