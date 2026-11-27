import React from 'react';
import { spring, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

export const NetaArtEndCard: React.FC = () => {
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
        backgroundColor: 'rgba(18, 14, 33, 0.95)',
        border: '2px solid rgba(168, 85, 247, 0.45)',
        borderRadius: 28,
        padding: '48px 40px',
        boxShadow: `
          0 40px 100px rgba(0, 0, 0, 0.95),
          0 0 60px rgba(168, 85, 247, 0.2),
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
          backgroundColor: 'rgba(168, 85, 247, 0.15)',
          border: '1px solid #A855F7',
          borderRadius: 100,
          padding: '8px 20px',
          marginBottom: 24,
        }}
      >
        <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#A855F7', boxShadow: '0 0 10px #A855F7' }} />
        <span style={{ color: '#C084FC', fontSize: 18, fontWeight: 800, letterSpacing: '0.08em' }}>
          GENERATIVE UNIVERSE ENGINE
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
        Neta Studio · AI World Builder
      </h1>

      <p
        style={{
          fontSize: 24,
          color: '#A855F7',
          margin: '0 0 36px 0',
          fontFamily: 'monospace',
          letterSpacing: '0.04em',
        }}
      >
        https://neta.art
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
        <MetricBox label="CREATION MODE" value="1-SENTENCE" sub="Full lore & 5 interconnected chapters" color="#A855F7" />
        <MetricBox label="MAP SYSTEM" value="LIVING ATLAS" sub="Hand-painted interactive territory map" color="#38BDF8" />
        <MetricBox label="EXPLORATION" value="3D POV WALK" sub="First-person immersive exploration" color="#10B981" />
        <MetricBox label="LORE MEMORY" value="NPC ROLEPLAY" sub="Characters remember canon history" color="#F59E0B" />
      </div>

      {/* Action Banner */}
      <div
        style={{
          width: '100%',
          backgroundColor: 'rgba(168, 85, 247, 0.2)',
          border: '1px solid rgba(168, 85, 247, 0.5)',
          borderRadius: 16,
          padding: '18px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span style={{ color: '#FFFFFF', fontSize: 24, fontWeight: 800, letterSpacing: '0.02em' }}>
          📌 OFFICIAL LINK PINNED IN COMMENTS
        </span>
        <span
          style={{
            backgroundColor: '#A855F7',
            color: '#FFFFFF',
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
      backgroundColor: 'rgba(12, 9, 23, 0.85)',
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
    <div style={{ fontSize: 16, color: '#CBD5E1', fontWeight: 500 }}>
      {sub}
    </div>
  </div>
);
