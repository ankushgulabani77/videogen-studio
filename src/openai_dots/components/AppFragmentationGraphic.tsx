import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const AppFragmentationGraphic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 85 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const translateY = interpolate(entrance, [0, 1], [25, 0]);

  const countProgress = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 18, stiffness: 70 },
  });

  const appsCount = Math.round(interpolate(countProgress, [0, 1], [1, 14]));
  const switchesCount = Math.round(interpolate(countProgress, [0, 1], [100, 1200]));

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: 80,
        maxWidth: 820,
        zIndex: 35,
        pointerEvents: 'none',
        transform: `translateY(${translateY}px)`,
        opacity,
      }}
    >
      <div
        style={{
          padding: '24px 30px',
          borderRadius: 20,
          backgroundColor: 'rgba(255, 255, 255, 0.18)',
          backdropFilter: 'blur(32px) saturate(190%)',
          WebkitBackdropFilter: 'blur(32px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: '5px solid #FF6B4A',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        {/* Header Tag */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '4px 14px',
              borderRadius: 20,
              backgroundColor: '#FF6B4A',
            }}
          >
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: '#FFFFFF',
                textTransform: 'uppercase',
              }}
            >
              HUMAN WORKFORCE FRICTION · 2026 AUDIT
            </span>
          </div>
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 12,
              color: 'rgba(255, 255, 255, 0.8)',
            }}
          >
            THE PRE-AGENT PARADIGM
          </span>
        </div>

        {/* 3 Metric Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {/* Metric 1 */}
          <div
            style={{
              padding: '14px 18px',
              borderRadius: 14,
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 34,
                fontWeight: 700,
                color: '#FACC15',
                lineHeight: 1.0,
              }}
            >
              {appsCount}
            </span>
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                fontWeight: 600,
                color: '#FFFFFF',
                marginTop: 6,
                letterSpacing: '0.04em',
              }}
            >
              APPS OPEN / USER
            </span>
            <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>
              Manual copy-pasting
            </span>
          </div>

          {/* Metric 2 */}
          <div
            style={{
              padding: '14px 18px',
              borderRadius: 14,
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 34,
                fontWeight: 700,
                color: '#FF6B4A',
                lineHeight: 1.0,
              }}
            >
              {switchesCount.toLocaleString()}
            </span>
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                fontWeight: 600,
                color: '#FFFFFF',
                marginTop: 6,
                letterSpacing: '0.04em',
              }}
            >
              SWITCHES / DAY
            </span>
            <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>
              Context fragmentation
            </span>
          </div>

          {/* Metric 3 */}
          <div
            style={{
              padding: '14px 18px',
              borderRadius: 14,
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 34,
                fontWeight: 700,
                color: '#FFFFFF',
                lineHeight: 1.0,
              }}
            >
              4.1 hrs
            </span>
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                fontWeight: 600,
                color: '#FFFFFF',
                marginTop: 6,
                letterSpacing: '0.04em',
              }}
            >
              TIME LOST DAILY
            </span>
            <span style={{ fontSize: 10, color: '#FF8A65', marginTop: 2 }}>
              Eliminated by Dots
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
