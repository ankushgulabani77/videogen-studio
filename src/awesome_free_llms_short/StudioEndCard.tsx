import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface StudioEndCardProps {
  title?: string;
  subtitle?: string;
  metrics?: { stat: string; label: string; icon: string }[];
  accentColor?: string;
}

export const StudioEndCard: React.FC<StudioEndCardProps> = ({
  title = 'THE ZERO-DOLLAR AI STACK',
  subtitle = '134+ Verified Production Endpoints · 40 Providers',
  metrics = [
    { stat: '134+', label: 'FREE PRODUCTION LLMS', icon: '⚡' },
    { stat: '40', label: 'INFRA PROVIDERS', icon: '🏢' },
    { stat: 'ZERO', label: 'CREDIT CARD TIERS', icon: '🛡' },
    { stat: '1-CLICK', label: 'CURSOR & CLAUDE CONFIG', icon: '⚙' },
  ],
  accentColor = '#059669',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.9 },
  });

  const scale = interpolate(spr, [0, 1], [0.92, 1]);
  const opacity = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        width: 980,
        backgroundColor: '#FFFFFF',
        border: '1px solid rgba(0, 0, 0, 0.08)',
        borderRadius: 28,
        padding: '48px 40px',
        boxShadow: `
          0 40px 100px -20px rgba(0, 0, 0, 0.16),
          0 20px 40px -10px rgba(0, 0, 0, 0.08)
        `,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 32,
        transform: `scale(${scale})`,
        opacity,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Header Pill */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          backgroundColor: `${accentColor}15`,
          border: `1.5px solid ${accentColor}44`,
          borderRadius: 100,
          padding: '8px 24px',
        }}
      >
        <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: accentColor }} />
        <span
          style={{
            color: accentColor,
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: '0.08em',
          }}
        >
          DREAMS UNTOLD FORENSIC DOSSIER
        </span>
      </div>

      {/* Main Title */}
      <div style={{ textAlign: 'center' }}>
        <h2
          style={{
            margin: 0,
            color: '#0F172A',
            fontSize: 44,
            fontWeight: 900,
            letterSpacing: '-0.03em',
            lineHeight: 1.15,
          }}
        >
          {title}
        </h2>
        <p
          style={{
            margin: '8px 0 0 0',
            color: '#64748B',
            fontSize: 22,
            fontWeight: 600,
          }}
        >
          {subtitle}
        </p>
      </div>

      {/* 2x2 Metric Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 20,
          width: '100%',
        }}
      >
        {metrics.map((m, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: '#F8FAFC',
              border: '1px solid rgba(0, 0, 0, 0.06)',
              borderRadius: 20,
              padding: '24px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 24 }}>{m.icon}</span>
              <span
                style={{
                  color: accentColor,
                  fontSize: 34,
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                }}
              >
                {m.stat}
              </span>
            </div>
            <span
              style={{
                color: '#475569',
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: '0.06em',
              }}
            >
              {m.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
