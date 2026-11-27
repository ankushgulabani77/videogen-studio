import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const ThroughputAndContextFaceoff: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const spr = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 130, mass: 0.85 },
  });

  const scale = interpolate(spr, [0, 1], [0.9, 1]);
  const opacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const idleY = Math.sin(frame * 0.05) * 4;

  // Staggered reveals
  const groqSpring = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 14 } });
  const geminiSpring = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 14 } });

  // Speed counter animation for Groq (0 to 800 t/s)
  const tokensPerSec = Math.round(
    interpolate(frame, [10, 60], [0, 800], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Context bar fill for Gemini (0 to 100%)
  const contextFillPct = interpolate(frame, [25, 80], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: 880,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        transform: `translateY(${idleY}px) scale(${scale})`,
        opacity,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Top Tag */}
      <div
        style={{
          alignSelf: 'center',
          backgroundColor: '#FFFFFF',
          border: '1.5px solid rgba(217, 119, 6, 0.35)',
          borderRadius: 100,
          padding: '8px 24px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.05)',
        }}
      >
        <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#D97706' }} />
        <span style={{ color: '#0F172A', fontSize: 16, fontWeight: 800, letterSpacing: '0.06em' }}>
          PERMANENT FREE INFRASTRUCTURE · ZERO CREDIT CARD
        </span>
      </div>

      {/* 2-Card Faceoff Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Card 1: Groq LPUs Speed */}
        <div
          style={{
            backgroundColor: '#0F172A',
            borderRadius: 24,
            padding: '28px 26px',
            border: '1.5px solid rgba(245, 158, 11, 0.35)',
            boxShadow: `
              0 20px 45px -10px rgba(245, 158, 11, 0.2),
              0 30px 60px rgba(0, 0, 0, 0.35)
            `,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            transform: `scale(${groqSpring})`,
            opacity: groqSpring,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 24 }}>⚡</span>
              <span style={{ color: '#F8FAFC', fontSize: 22, fontWeight: 900 }}>Groq LPU</span>
            </div>
            <span
              style={{
                backgroundColor: 'rgba(245, 158, 11, 0.2)',
                color: '#F59E0B',
                fontSize: 12,
                fontWeight: 800,
                padding: '4px 10px',
                borderRadius: 6,
                letterSpacing: '0.04em',
              }}
            >
              LLAMA 3.3 70B
            </span>
          </div>

          {/* Speed Value */}
          <div>
            <span style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700, letterSpacing: '0.08em' }}>
              REAL-TIME THROUGHPUT
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
              <span style={{ color: '#F59E0B', fontSize: 52, fontWeight: 900, fontFamily: 'monospace' }}>
                {tokensPerSec}
              </span>
              <span style={{ color: '#E2E8F0', fontSize: 20, fontWeight: 800 }}>tokens/sec</span>
            </div>
          </div>

          {/* Progress / Gauge Line */}
          <div style={{ width: '100%', height: 8, backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: 100, overflow: 'hidden' }}>
            <div
              style={{
                width: `${(tokensPerSec / 800) * 100}%`,
                height: '100%',
                backgroundColor: '#F59E0B',
                borderRadius: 100,
                boxShadow: '0 0 12px #F59E0B',
              }}
            />
          </div>

          <span style={{ color: '#64748B', fontSize: 13, fontWeight: 600 }}>
            Instant streaming · Zero wait time
          </span>
        </div>

        {/* Card 2: Google Gemini 2.5 Pro Context */}
        <div
          style={{
            backgroundColor: '#0F172A',
            borderRadius: 24,
            padding: '28px 26px',
            border: '1.5px solid rgba(56, 189, 248, 0.35)',
            boxShadow: `
              0 20px 45px -10px rgba(56, 189, 248, 0.2),
              0 30px 60px rgba(0, 0, 0, 0.35)
            `,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            transform: `scale(${geminiSpring})`,
            opacity: geminiSpring,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 24 }}>💎</span>
              <span style={{ color: '#F8FAFC', fontSize: 22, fontWeight: 900 }}>Gemini 2.5 Pro</span>
            </div>
            <span
              style={{
                backgroundColor: 'rgba(56, 189, 248, 0.2)',
                color: '#38BDF8',
                fontSize: 12,
                fontWeight: 800,
                padding: '4px 10px',
                borderRadius: 6,
                letterSpacing: '0.04em',
              }}
            >
              GOOGLE DEEPMIND
            </span>
          </div>

          {/* Context Value */}
          <div>
            <span style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700, letterSpacing: '0.08em' }}>
              MASSIVE CONTEXT WINDOW
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
              <span style={{ color: '#38BDF8', fontSize: 44, fontWeight: 900, fontFamily: 'monospace' }}>
                1,000,000
              </span>
              <span style={{ color: '#E2E8F0', fontSize: 18, fontWeight: 800 }}>tokens</span>
            </div>
          </div>

          {/* Progress / Context Bar */}
          <div style={{ width: '100%', height: 8, backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: 100, overflow: 'hidden' }}>
            <div
              style={{
                width: `${contextFillPct}%`,
                height: '100%',
                backgroundColor: '#38BDF8',
                borderRadius: 100,
                boxShadow: '0 0 12px #38BDF8',
              }}
            />
          </div>

          <span style={{ color: '#64748B', fontSize: 13, fontWeight: 600 }}>
            Entire codebases in one prompt
          </span>
        </div>
      </div>
    </div>
  );
};
