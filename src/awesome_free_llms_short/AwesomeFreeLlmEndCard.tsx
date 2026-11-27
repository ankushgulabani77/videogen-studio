import React from 'react';
import { spring, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

export const AwesomeFreeLlmEndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 130, mass: 0.95 },
  });

  const scale = interpolate(spr, [0, 1], [0.92, 1]);
  const opacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const idleY = Math.sin(frame * 0.06) * 5;

  return (
    <div
      style={{
        width: 980,
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        border: '2px solid rgba(16, 185, 129, 0.4)',
        borderRadius: 28,
        padding: '48px 40px',
        boxShadow: `
          0 40px 100px rgba(0, 0, 0, 0.95),
          0 0 60px rgba(16, 185, 129, 0.15),
          inset 0 1px 2px rgba(255, 255, 255, 0.2)
        `,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transform: `translateY(${idleY}px) scale(${scale})`,
        opacity,
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Dossier Badge */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          backgroundColor: 'rgba(16, 185, 129, 0.12)',
          border: '1px solid #10B981',
          borderRadius: 100,
          padding: '8px 20px',
          marginBottom: 24,
        }}
      >
        <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#10B981', boxShadow: '0 0 10px #10B981' }} />
        <span style={{ color: '#10B981', fontSize: 18, fontWeight: 800, letterSpacing: '0.08em' }}>
          VERIFIED GITHUB REPOSITORY
        </span>
      </div>

      {/* Main Title */}
      <h1
        style={{
          fontSize: 60,
          fontWeight: 900,
          color: '#FFFFFF',
          textAlign: 'center',
          lineHeight: 1.1,
          margin: '0 0 12px 0',
          letterSpacing: '-0.03em',
        }}
      >
        Awesome Free LLM APIs
      </h1>

      <p
        style={{
          fontSize: 24,
          color: '#94A3B8',
          margin: '0 0 36px 0',
          fontFamily: 'monospace',
          letterSpacing: '0.02em',
        }}
      >
        github.com/open-free-llm-api/awesome-freellm-apis
      </p>

      {/* 4 Core Metric Pills */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 20,
          width: '100%',
          marginBottom: 36,
        }}
      >
        <MetricBox label="MODELS TRACKED" value="134+ FREE" sub="Gemini 2.5 Pro · Groq · DeepSeek" color="#10B981" />
        <MetricBox label="VERIFIED PROVIDERS" value="40 SERVERS" sub="NVIDIA NIM · OpenRouter · Google" color="#38BDF8" />
        <MetricBox label="CARD REQUIREMENT" value="ZERO CARD" sub="Permanent free tiers · No expiry" color="#F59E0B" />
        <MetricBox label="AGENT INTEGRATION" value="1-CLICK CONFIG" sub="Cursor · Claude Code · Codex" color="#A855F7" />
      </div>

      {/* Action Banner */}
      <div
        style={{
          width: '100%',
          backgroundColor: 'rgba(16, 185, 129, 0.18)',
          border: '1px solid rgba(16, 185, 129, 0.5)',
          borderRadius: 16,
          padding: '18px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span style={{ color: '#FFFFFF', fontSize: 24, fontWeight: 800, letterSpacing: '0.02em' }}>
          📌 REPO LINK PINNED IN COMMENTS
        </span>
        <span
          style={{
            backgroundColor: '#10B981',
            color: '#020617',
            padding: '8px 18px',
            borderRadius: 8,
            fontSize: 20,
            fontWeight: 900,
            letterSpacing: '0.04em',
          }}
        >
          SUBSCRIBE
        </span>
      </div>
    </div>
  );
};

const MetricBox: React.FC<{ label: string; value: string; sub: string; color: string }> = ({
  label,
  value,
  sub,
  color,
}) => (
  <div
    style={{
      backgroundColor: 'rgba(11, 15, 25, 0.85)',
      border: `1px solid ${color}44`,
      borderRadius: 16,
      padding: '20px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
    }}
  >
    <div style={{ fontSize: 14, color: '#64748B', fontWeight: 700, letterSpacing: '0.08em', fontFamily: 'monospace' }}>
      {label}
    </div>
    <div style={{ fontSize: 36, color, fontWeight: 900, letterSpacing: '-0.02em' }}>
      {value}
    </div>
    <div style={{ fontSize: 16, color: '#94A3B8', fontWeight: 500 }}>
      {sub}
    </div>
  </div>
);
