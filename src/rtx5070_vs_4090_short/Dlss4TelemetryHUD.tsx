import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const Dlss4TelemetryHUD: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 100 },
  });

  const bar1Progress = spring({
    frame: frame - 10,
    fps,
    config: { damping: 16, mass: 0.8, stiffness: 90 },
  });

  const bar2Progress = spring({
    frame: frame - 25,
    fps,
    config: { damping: 16, mass: 0.8, stiffness: 90 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 1080,
        left: 40,
        right: 40,
        backgroundColor: 'rgba(8, 12, 20, 0.94)',
        backdropFilter: 'blur(24px)',
        borderRadius: 28,
        border: '1px solid rgba(118, 185, 0, 0.35)',
        padding: '24px 28px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 0 35px rgba(118, 185, 0, 0.1)',
        transform: `translateY(${(1 - cardSpring) * 40}px)`,
        opacity: cardSpring,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 18,
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          paddingBottom: 10,
        }}
      >
        <span
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 20,
            fontWeight: 800,
            color: '#76B900',
            letterSpacing: '1px',
            textTransform: 'uppercase',
          }}
        >
          DLSS 4 MULTI-FRAME GEN CATCH
        </span>
        <span
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 16,
            color: 'rgba(255, 255, 255, 0.5)',
          }}
        >
          4K CYBERPUNK 2077
        </span>
      </div>

      {/* Metric 1: Raw Raster */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 19, fontWeight: 800, color: '#FFFFFF' }}>RAW NATIVE RASTER (NO DLSS)</span>
          <span
            style={{
              fontSize: 15,
              fontWeight: 800,
              color: '#EF4444',
              backgroundColor: 'rgba(239, 68, 68, 0.2)',
              padding: '2px 8px',
              borderRadius: 6,
            }}
          >
            4090 CRUSHES BY +35%
          </span>
        </div>

        {/* 4090 Bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <span style={{ width: 100, fontSize: 17, color: '#93C5FD', fontWeight: 700 }}>4090:</span>
          <div style={{ flex: 1, height: 24, backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: 8, overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: `${bar1Progress * 100}%`,
                backgroundColor: '#3B82F6',
                borderRadius: 8,
              }}
            />
          </div>
          <span style={{ width: 80, fontSize: 17, color: '#FFFFFF', fontWeight: 800, textAlign: 'right' }}>114 FPS</span>
        </div>

        {/* 5070 Bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ width: 100, fontSize: 17, color: '#76B900', fontWeight: 700 }}>5070:</span>
          <div style={{ flex: 1, height: 24, backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: 8, overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: `${bar1Progress * 65}%`,
                backgroundColor: 'rgba(118, 185, 0, 0.6)',
                borderRadius: 8,
              }}
            />
          </div>
          <span style={{ width: 80, fontSize: 17, color: 'rgba(255, 255, 255, 0.7)', fontWeight: 800, textAlign: 'right' }}>74 FPS</span>
        </div>
      </div>

      {/* Metric 2: DLSS 4 AI Frame Gen */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 19, fontWeight: 800, color: '#FFFFFF' }}>AI MULTI-FRAME GEN (3x AI)</span>
          <span
            style={{
              fontSize: 15,
              fontWeight: 800,
              color: '#76B900',
              backgroundColor: 'rgba(118, 185, 0, 0.2)',
              padding: '2px 8px',
              borderRadius: 6,
            }}
          >
            INTERPOLATED
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <span style={{ width: 100, fontSize: 17, color: '#76B900', fontWeight: 700 }}>5070 (AI):</span>
          <div style={{ flex: 1, height: 24, backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: 8, overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: `${bar2Progress * 95}%`,
                backgroundColor: '#76B900',
                borderRadius: 8,
              }}
            />
          </div>
          <span style={{ width: 80, fontSize: 17, color: '#76B900', fontWeight: 900, textAlign: 'right' }}>210 FPS</span>
        </div>

        <div
          style={{
            marginTop: 10,
            padding: '10px 14px',
            backgroundColor: 'rgba(245, 158, 11, 0.1)',
            borderRadius: 12,
            border: '1px solid rgba(245, 158, 11, 0.25)',
            fontSize: 16,
            color: '#FCD34D',
            lineHeight: 1.3,
          }}
        >
          ⚠️ <strong>Hardware Truth:</strong> 3 out of 4 frames are synthetic AI guesses. Real input latency stays at 74 FPS.
        </div>
      </div>
    </div>
  );
};
