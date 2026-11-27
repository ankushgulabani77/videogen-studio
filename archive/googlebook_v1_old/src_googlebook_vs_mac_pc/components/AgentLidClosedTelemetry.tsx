import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SnapdragonLogo } from './BrandLogos';
import { TOKENS } from '../types';

export const AgentLidClosedTelemetry: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const translateY = interpolate(entrance, [0, 1], [30, 0]);
  const driftScale = interpolate(frame, [0, 600], [1.0, 1.015], {
    extrapolateRight: 'clamp',
  });

  // Sharp, clean pulse cycle
  const pulse = Math.abs(Math.sin(frame * 0.12));

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 185,
        left: 80,
        right: 80,
        maxWidth: 1200,
        margin: '0 auto',
        backgroundColor: 'rgba(7, 11, 20, 0.95)',
        border: '1px solid rgba(255, 255, 255, 0.20)',
        borderLeft: '6px solid #FFFFFF',
        padding: '28px 40px',
        opacity,
        transform: `translateY(${translateY}px) scale(${driftScale})`,
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        zIndex: 50,
      }}
    >
      {/* Top Header Row with Official Snapdragon Logo */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <SnapdragonLogo size={32} />

          {/* Clean status ring */}
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              opacity: 0.5 + pulse * 0.5,
            }}
          />

          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 22,
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
            }}
          >
            QUALCOMM NPU DAEMON · LID-CLOSED AUTONOMY
          </span>
        </div>

        <span
          style={{
            fontFamily: 'Space Mono, monospace',
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: '0.10em',
            padding: '6px 16px',
            backgroundColor: 'rgba(255, 255, 255, 0.10)',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            color: '#FFFFFF',
            borderRadius: 4,
            textTransform: 'uppercase',
          }}
        >
          ACTIVE EXECUTION
        </span>
      </div>

      {/* Spoken Quote / Investigation Narrative */}
      <div
        style={{
          fontFamily: 'Georgia, serif',
          fontSize: 28,
          color: '#FFFFFF',
          lineHeight: 1.4,
        }}
      >
        Proactive Gemini agent executing in background: synthesizing research dossiers, auditing expense invoices, and synchronizing offline files without waking CPU or fans.
      </div>

      {/* Telemetry Hardware Spec Bar (Large Mobile-First Typography) */}
      <div
        style={{
          display: 'flex',
          gap: 28,
          flexWrap: 'wrap',
          borderTop: '1px solid rgba(255, 255, 255, 0.15)',
          paddingTop: 16,
          fontFamily: 'Space Mono, monospace',
          fontSize: 22,
          color: 'rgba(255, 255, 255, 0.70)',
          letterSpacing: '0.06em',
        }}
      >
        <div>
          NPU POWER: <span style={{ color: '#FFFFFF', fontWeight: 700 }}>1.8W</span>
        </div>
        <div>·</div>
        <div>
          CPU STATE: <span style={{ color: '#FFFFFF', fontWeight: 700 }}>DEEP SLEEP</span>
        </div>
        <div>·</div>
        <div>
          THERMAL: <span style={{ color: '#FFFFFF', fontWeight: 700 }}>0 RPM PASSIVE</span>
        </div>
        <div>·</div>
        <div>
          MODEL: <span style={{ color: '#FFFFFF', fontWeight: 700 }}>GEMINI NANO</span>
        </div>
      </div>
    </div>
  );
};
