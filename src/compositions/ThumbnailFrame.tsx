import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';

interface ThumbnailFrameProps {
  variant?: 'A' | 'B' | 'C';
}

export const ThumbnailFrame: React.FC<ThumbnailFrameProps> = ({ variant = 'A' }) => {
  const { width, height } = useVideoConfig();

  const variants = {
    A: {
      topText: 'NOBEL PRIZE 2024',
      mainLines: ['AI SOLVED', "CANCER'S", 'BIGGEST', 'SECRET'],
      bottomText: 'AND NOBODY NOTICED',
      accent: '#c8a24d',
      bg: 'linear-gradient(135deg, #060810 0%, #0a0f1a 50%, #060810 100%)',
      highlightLine: 0,
    },
    B: {
      topText: '214 MILLION PROTEINS',
      mainLines: ['48', 'HOURS'],
      bottomText: 'VS 50 YEARS OF HUMAN SCIENCE',
      accent: '#b5453a',
      bg: 'linear-gradient(135deg, #0a0608 0%, #12060a 50%, #0a0608 100%)',
      highlightLine: 0,
    },
    C: {
      topText: 'INDIA · 10 MILLION DIAGNOSES',
      mainLines: ['ONE', 'BLOOD', 'TEST'],
      bottomText: '3 YEARS EARLIER THAN YOUR DOCTOR',
      accent: '#4f948f',
      bg: 'linear-gradient(135deg, #06100f 0%, #080f0e 50%, #06100f 100%)',
      highlightLine: 1,
    },
  };

  const v = variants[variant];
  const bigFontSize = v.mainLines.length > 3 ? 148 : 168;

  return (
    <AbsoluteFill
      style={{
        background: v.bg,
        overflow: 'hidden',
        fontFamily: 'Inter, Helvetica Neue, Arial, sans-serif',
      }}
    >
      {/* Grid texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          pointerEvents: 'none',
        }}
      />

      {/* Left accent bar */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 12,
          backgroundColor: v.accent,
          boxShadow: `0 0 60px ${v.accent}80`,
        }}
      />

      {/* Radial glow */}
      <div
        style={{
          position: 'absolute',
          left: '30%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: 700,
          height: 700,
          background: `radial-gradient(circle, ${v.accent}18 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'absolute',
          left: 70,
          right: 70,
          top: 0,
          bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 0,
        }}
      >
        {/* Top label */}
        <div
          style={{
            fontFamily: '"IBM Plex Mono", monospace',
            fontSize: 28,
            fontWeight: 600,
            color: v.accent,
            letterSpacing: '4px',
            textTransform: 'uppercase',
            marginBottom: 20,
            opacity: 0.9,
          }}
        >
          {v.topText}
        </div>

        {/* Main text lines */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {v.mainLines.map((line, i) => (
            <div
              key={i}
              style={{
                fontWeight: 900,
                fontSize: bigFontSize,
                color: i === v.highlightLine ? v.accent : '#ffffff',
                letterSpacing: '-6px',
                lineHeight: 0.88,
                textShadow:
                  i === v.highlightLine
                    ? `0 0 80px ${v.accent}50`
                    : '0 4px 40px rgba(0,0,0,0.8)',
              }}
            >
              {line}
            </div>
          ))}
        </div>

        {/* Bottom label */}
        <div
          style={{
            fontFamily: '"IBM Plex Mono", monospace',
            fontSize: 26,
            fontWeight: 500,
            color: 'rgba(255,255,255,0.55)',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            marginTop: 28,
          }}
        >
          {v.bottomText}
        </div>
      </div>

      {/* Channel name bottom-right */}
      <div
        style={{
          position: 'absolute',
          bottom: 36,
          right: 60,
          fontFamily: '"IBM Plex Mono", monospace',
          fontSize: 22,
          fontWeight: 600,
          color: 'rgba(255,255,255,0.3)',
          letterSpacing: '3px',
          textTransform: 'uppercase',
        }}
      >
        AI DECODED
      </div>

      {/* Year badge top-right */}
      <div
        style={{
          position: 'absolute',
          top: 36,
          right: 60,
          backgroundColor: `${v.accent}20`,
          border: `1px solid ${v.accent}40`,
          padding: '10px 20px',
          fontFamily: '"IBM Plex Mono", monospace',
          fontSize: 20,
          fontWeight: 600,
          color: v.accent,
          letterSpacing: '3px',
          textTransform: 'uppercase',
        }}
      >
        2024
      </div>
    </AbsoluteFill>
  );
};
