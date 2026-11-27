import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { TESLA_TOKENS, TESLA_SPRINGS, SpaceXLogo } from '../types';

export interface CopvSchematicCardProps {
  /** Total lifespan in frames (default 135 frames ~ 4.5s) */
  durationInFrames?: number;
  /** Working pressure in PSI (default 10,000) */
  maxPressurePsi?: number;
  /** Total gas storage volume (default 600L) */
  volumeLiters?: number;
  /** Compressed air mass (default 250 kg) */
  airMassKg?: number;
}

/**
 * CopvSchematicCard — Aerospace Carbon Pressure Vessel Telemetry HUD
 * Docked cleanly to the lower-third / bottom-left so it NEVER covers the car or video.
 * Displays dual 600L COPV tanks, 10,000 PSI pneumatic charge, and 10 cold-gas thruster routing.
 */
export const CopvSchematicCard: React.FC<CopvSchematicCardProps> = ({
  durationInFrames = 135,
  maxPressurePsi = 10000,
  volumeLiters = 600,
  airMassKg = 250,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring (from left)
  const enterSpring = spring({
    frame,
    fps,
    config: TESLA_SPRINGS.snappy,
  });

  // Exit spring
  const exitStart = Math.max(0, durationInFrames - 15);
  const exitProgress = interpolate(
    frame,
    [exitStart, durationInFrames],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * (1 - exitProgress);
  const translateX = interpolate(enterSpring, [0, 1], [-30, 0]) - exitProgress * 25;

  // Pressure gauge needle/bar fill
  const pressureProgress = interpolate(
    frame,
    [10, 50],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const currentPsi = Math.round(pressureProgress * maxPressurePsi);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 80,
        left: 70,
        width: 660,
        pointerEvents: 'none',
        zIndex: 55,
        opacity,
        transform: `translateX(${translateX}px)`,
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(11, 14, 20, 0.78)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderLeft: `4px solid ${TESLA_TOKENS.TESLA_RED}`,
          borderRadius: 8,
          padding: '24px 30px',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.65)',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        {/* Header Row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <SpaceXLogo width={85} height={17} />
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: '0.12em',
                color: TESLA_TOKENS.TESLA_RED,
                textTransform: 'uppercase',
              }}
            >
              // COPV PNEUMATIC AVIONICS
            </span>
          </div>

          <div
            style={{
              padding: '4px 10px',
              backgroundColor: 'rgba(232, 33, 39, 0.15)',
              border: `1px solid ${TESLA_TOKENS.TESLA_RED}`,
              borderRadius: 4,
            }}
          >
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 14,
                fontWeight: 900,
                color: '#FFFFFF',
              }}
            >
              10 THRUSTER PORTS
            </span>
          </div>
        </div>

        {/* Schematic Layout: Dual Carbon Tanks & Pneumatic Bus */}
        <div
          style={{
            width: '100%',
            height: 100,
            backgroundColor: 'rgba(0, 0, 0, 0.45)',
            borderRadius: 6,
            border: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
            padding: '12px 20px',
          }}
        >
          {/* Tank 1 */}
          <div
            style={{
              width: 140,
              height: 60,
              borderRadius: 30,
              border: '2px solid rgba(255, 255, 255, 0.35)',
              backgroundColor: 'rgba(30, 35, 45, 0.9)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: 0,
                width: `${pressureProgress * 100}%`,
                backgroundColor: 'rgba(0, 240, 255, 0.25)',
              }}
            />
            <span style={{ fontSize: 11, fontWeight: 800, color: '#FFFFFF', fontFamily: 'Inter', zIndex: 2 }}>
              COPV TANK A
            </span>
            <span style={{ fontSize: 10, fontWeight: 700, color: TESLA_TOKENS.TELEMETRY_CYAN, fontFamily: 'JetBrains Mono', zIndex: 2 }}>
              300L // 700 BAR
            </span>
          </div>

          {/* Central Manifold */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <div
              style={{
                width: 70,
                height: 4,
                backgroundColor: TESLA_TOKENS.TELEMETRY_CYAN,
                boxShadow: `0 0 8px ${TESLA_TOKENS.TELEMETRY_CYAN}`,
              }}
            />
            <span style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255, 255, 255, 0.5)', fontFamily: 'Inter' }}>
              HIGH-FLOW BUS
            </span>
          </div>

          {/* Tank 2 */}
          <div
            style={{
              width: 140,
              height: 60,
              borderRadius: 30,
              border: '2px solid rgba(255, 255, 255, 0.35)',
              backgroundColor: 'rgba(30, 35, 45, 0.9)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: 0,
                width: `${pressureProgress * 100}%`,
                backgroundColor: 'rgba(0, 240, 255, 0.25)',
              }}
            />
            <span style={{ fontSize: 11, fontWeight: 800, color: '#FFFFFF', fontFamily: 'Inter', zIndex: 2 }}>
              COPV TANK B
            </span>
            <span style={{ fontSize: 10, fontWeight: 700, color: TESLA_TOKENS.TELEMETRY_CYAN, fontFamily: 'JetBrains Mono', zIndex: 2 }}>
              300L // 700 BAR
            </span>
          </div>
        </div>

        {/* Telemetry Stats Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 12,
            paddingTop: 4,
          }}
        >
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255, 255, 255, 0.45)', fontFamily: 'Inter' }}>
              INTERNAL CHARGE
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#FFFFFF', fontFamily: 'JetBrains Mono' }}>
              {currentPsi.toLocaleString()} PSI
            </div>
          </div>

          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255, 255, 255, 0.45)', fontFamily: 'Inter' }}>
              TOTAL CAPACITY
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: TESLA_TOKENS.TELEMETRY_CYAN, fontFamily: 'JetBrains Mono' }}>
              {volumeLiters} LITERS
            </div>
          </div>

          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255, 255, 255, 0.45)', fontFamily: 'Inter' }}>
              AIR MASS STORED
            </div>
            <div style={{ fontSize: 14, fontWeight: 800, color: TESLA_TOKENS.MACH_AMBER, fontFamily: 'Inter' }}>
              {airMassKg} KG AIR
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
