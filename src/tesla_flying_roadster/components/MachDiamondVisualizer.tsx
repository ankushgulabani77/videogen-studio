import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { TESLA_TOKENS, TESLA_SPRINGS, SpaceXLogo } from '../types';

export interface MachDiamondVisualizerProps {
  /** Total lifespan in frames (default 135 frames ~ 4.5s) */
  durationInFrames?: number;
  /** Total cold gas thrust output in kN (default 80 kN) */
  thrustKn?: number;
  /** Exhaust velocity in Mach (default 2.3) */
  machVelocity?: number;
  /** Working pressure in PSI (default 10,000) */
  chamberPressurePsi?: number;
}

/**
 * MachDiamondVisualizer — Aerospace Propulsion Telemetry HUD
 * Docked cleanly to the lower-third / bottom-right so it NEVER covers the car or action.
 * Transparent glassmorphic aerospace schematic with live oscillating supersonic shock diamonds.
 */
export const MachDiamondVisualizer: React.FC<MachDiamondVisualizerProps> = ({
  durationInFrames = 135,
  thrustKn = 80,
  machVelocity = 2.3,
  chamberPressurePsi = 10000,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring (from right)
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
  const translateX = interpolate(enterSpring, [0, 1], [30, 0]) + exitProgress * 25;

  // Supersonic gas oscillation
  const pulse = Math.sin(frame * 0.4) * 3;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 80,
        right: 70,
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
          borderRight: `4px solid ${TESLA_TOKENS.TELEMETRY_CYAN}`,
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
                color: TESLA_TOKENS.TELEMETRY_CYAN,
                textTransform: 'uppercase',
              }}
            >
              // QUAD REAR THRUSTER ARRAY
            </span>
          </div>

          <div
            style={{
              padding: '4px 10px',
              backgroundColor: 'rgba(0, 240, 255, 0.15)',
              border: `1px solid ${TESLA_TOKENS.TELEMETRY_CYAN}`,
              borderRadius: 4,
            }}
          >
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 15,
                fontWeight: 900,
                color: TESLA_TOKENS.TELEMETRY_CYAN,
              }}
            >
              {thrustKn} kN THRUST
            </span>
          </div>
        </div>

        {/* Vector SVG Schematic: Nozzle & Shock Diamond Plume */}
        <div
          style={{
            width: '100%',
            height: 120,
            backgroundColor: 'rgba(0, 0, 0, 0.45)',
            borderRadius: 6,
            border: '1px solid rgba(255, 255, 255, 0.08)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <svg width="100%" height="100%" viewBox="0 0 600 120">
            {/* Grid Lines */}
            <line x1="0" y1="60" x2="600" y2="60" stroke="rgba(255, 255, 255, 0.08)" strokeDasharray="4 4" />
            <line x1="160" y1="0" x2="160" y2="120" stroke="rgba(255, 255, 255, 0.08)" strokeDasharray="4 4" />

            {/* Convergent-Divergent de Laval Nozzle */}
            <path
              d="M 20 25 L 80 45 L 140 25 L 140 95 L 80 75 L 20 95 Z"
              fill="rgba(40, 45, 55, 0.85)"
              stroke="rgba(255, 255, 255, 0.35)"
              strokeWidth="2"
            />
            <text x="35" y="65" fill="#FFFFFF" fontSize="11" fontFamily="Inter" fontWeight="700">
              DE LAVAL NOZZLE
            </text>

            {/* Supersonic Exhaust Gas Expansion Plume */}
            <path
              d={`M 140 35 Q 260 ${20 + pulse} 560 ${10 + pulse} L 560 ${110 - pulse} Q 260 ${100 - pulse} 140 85 Z`}
              fill="url(#machPlumeGrad)"
              opacity="0.8"
            />

            {/* Shock Diamonds (Mach Disks) */}
            {[210, 290, 370, 450, 520].map((xPos, idx) => {
              const diamondSize = 18 - idx * 2.2;
              const diamondOpacity = 0.95 - idx * 0.15;
              return (
                <polygon
                  key={idx}
                  points={`${xPos} ${60 - diamondSize} ${xPos + diamondSize * 1.2} 60 ${xPos} ${60 + diamondSize} ${xPos - diamondSize * 1.2} 60`}
                  fill={TESLA_TOKENS.TELEMETRY_CYAN}
                  opacity={diamondOpacity}
                  filter="url(#glow)"
                />
              );
            })}

            <defs>
              <linearGradient id="machPlumeGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.75" />
                <stop offset="50%" stopColor="#00A2FF" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#0055FF" stopOpacity="0.1" />
              </linearGradient>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
              </filter>
            </defs>
          </svg>
        </div>

        {/* Telemetry Specs Row */}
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
              CHAMBER PRESSURE
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#FFFFFF', fontFamily: 'JetBrains Mono' }}>
              {chamberPressurePsi.toLocaleString()} PSI
            </div>
          </div>

          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255, 255, 255, 0.45)', fontFamily: 'Inter' }}>
              EXHAUST VELOCITY
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: TESLA_TOKENS.TELEMETRY_CYAN, fontFamily: 'JetBrains Mono' }}>
              MACH {machVelocity}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255, 255, 255, 0.45)', fontFamily: 'Inter' }}>
              PROPELLANT
            </div>
            <div style={{ fontSize: 14, fontWeight: 800, color: TESLA_TOKENS.MACH_AMBER, fontFamily: 'Inter' }}>
              COLD GAS AIR
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
