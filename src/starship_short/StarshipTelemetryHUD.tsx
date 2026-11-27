import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

interface StarshipTelemetryHUDProps {
  currentSec: number;
}

export const StarshipTelemetryHUD: React.FC<StarshipTelemetryHUDProps> = ({ currentSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Flight clock starting from T+ 02:47 (167s) climbing by currentSec
  const flightSec = Math.floor(167 + currentSec);
  const minutes = Math.floor(flightSec / 60);
  const seconds = flightSec % 60;
  const timeFormatted = `T+ ${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  // Anomaly alert triggers between 22.86s and 29.50s (E6 abort callout)
  const isAnomaly = currentSec >= 22.86 && currentSec < 29.50;

  // Authentic soundbite badge triggers from 29.50s to end (engineer unmuted speech)
  const isAuthenticRecording = currentSec >= 29.50;

  // Pulsing dot opacity
  const pulseOpacity = (Math.sin(frame * 0.25) + 1) / 2;

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        padding: '50px 40px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        zIndex: 40,
        pointerEvents: 'none',
      }}
    >
      {/* Top Telemetry Header Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(8, 12, 20, 0.78)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: '12px',
          padding: '12px 24px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.6)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: isAnomaly ? '#FF3B30' : '#30D158',
              boxShadow: isAnomaly
                ? '0 0 10px rgba(255, 59, 48, 0.8)'
                : '0 0 10px rgba(48, 209, 88, 0.8)',
            }}
          />
          <span
            style={{
              fontSize: '24px',
              fontWeight: 700,
              fontFamily:
                "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
              letterSpacing: '0.04em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
            }}
          >
            Starship Flight 7
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span
            style={{
              fontSize: '24px',
              fontWeight: 800,
              fontFamily: "'Courier New', Courier, monospace",
              letterSpacing: '0.06em',
              color: isAnomaly ? '#FF453A' : '#64D2FF',
            }}
          >
            {timeFormatted}
          </span>
        </div>
      </div>

      {/* Anomaly Notification Pill */}
      {isAnomaly && (
        <div
          style={{
            alignSelf: 'center',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            background: 'rgba(255, 59, 48, 0.18)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255, 59, 48, 0.5)',
            borderRadius: '10px',
            padding: '10px 20px',
            boxShadow: '0 8px 24px rgba(255, 59, 48, 0.25)',
          }}
        >
          <div
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#FF3B30',
              opacity: pulseOpacity,
            }}
          />
          <span
            style={{
              fontSize: '22px',
              fontWeight: 800,
              fontFamily:
                "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
              letterSpacing: '0.05em',
              color: '#FF6961',
              textTransform: 'uppercase',
            }}
          >
            Mission Alert · Engine 6 Abort · No Go For Orbit
          </span>
        </div>
      )}

      {/* Authentic Soundbite Recording Badge (42.86s to 62.0s) */}
      {isAuthenticRecording && (
        <div
          style={{
            alignSelf: 'center',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: 'rgba(10, 15, 25, 0.85)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255, 255, 255, 0.18)',
            borderRadius: '10px',
            padding: '10px 22px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.7)',
          }}
        >
          <div
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: '#FF3B30',
              opacity: pulseOpacity * 0.7 + 0.3,
              boxShadow: '0 0 10px rgba(255, 59, 48, 0.8)',
            }}
          />
          <span
            style={{
              fontSize: '22px',
              fontWeight: 800,
              fontFamily:
                "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
              letterSpacing: '0.06em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
            }}
          >
            Authentic Soundbite · Starlink Mission Control
          </span>
        </div>
      )}
    </div>
  );
};
