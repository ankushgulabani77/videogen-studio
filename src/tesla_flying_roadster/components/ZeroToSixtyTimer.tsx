import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { TESLA_TOKENS, TESLA_SPRINGS, TeslaLogo } from '../types';

export interface ZeroToSixtyTimerProps {
  /** Total lifespan in frames (default 135 frames ~ 4.5s) */
  durationInFrames?: number;
  /** Official verified sprint time in seconds (default 0.81s) */
  targetTimeSeconds?: number;
  /** Target terminal speed (default 60 mph) */
  targetSpeedMph?: number;
}

/**
 * ZeroToSixtyTimer — Racing Telemetry Sprint HUD
 * Docked cleanly to the lower-third / bottom-left so it NEVER covers the car or action.
 * Transparent glassmorphic racing telemetry inspired by Tesla Plaid Track Mode & F1 timing.
 */
export const ZeroToSixtyTimer: React.FC<ZeroToSixtyTimerProps> = ({
  durationInFrames = 135,
  targetTimeSeconds = 0.81,
  targetSpeedMph = 60,
}) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const isNarrow = width <= 1080;

  // Entrance spring (from bottom)
  const enterSpring = spring({
    frame,
    fps,
    config: TESLA_SPRINGS.snappy,
  });

  // Exit spring (slides out at end)
  const exitStart = Math.max(0, durationInFrames - 15);
  const exitProgress = interpolate(
    frame,
    [exitStart, durationInFrames],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * (1 - exitProgress);
  const translateY = interpolate(enterSpring, [0, 1], [30, 0]) + exitProgress * 25;

  // Milestone frame when the timer hits targetTime (frame 60)
  const milestoneFrame = 60;
  const isLocked = frame >= milestoneFrame;

  // Timer progression (non-linear rocket surge)
  const timeProgress = interpolate(
    frame,
    [8, 22, milestoneFrame],
    [0.0, 0.16, targetTimeSeconds],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const formattedTime = timeProgress.toFixed(2);

  // Speedometer progression synced with timer
  const speedProgress = interpolate(
    frame,
    [8, 22, milestoneFrame],
    [0, 16, targetSpeedMph],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const currentSpeed = Math.round(speedProgress);

  // G-meter surge
  const gProgress = interpolate(
    frame,
    [8, 25, milestoneFrame],
    [1.0, 2.4, 4.2],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Acceleration bar width (percentage)
  const barPercent = Math.min(100, (timeProgress / targetTimeSeconds) * 100);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: isNarrow ? 180 : 80,
        left: isNarrow ? '50%' : 70,
        width: isNarrow ? '90%' : 660,
        maxWidth: 660,
        pointerEvents: 'none',
        zIndex: 55,
        opacity,
        transform: isNarrow
          ? `translateX(-50%) translateY(${translateY}px)`
          : `translateY(${translateY}px)`,
      }}
    >
      {/* Sleek Racing Telemetry Card */}
      <div
        style={{
          backgroundColor: 'rgba(11, 14, 20, 0.78)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderLeft: `4px solid ${TESLA_TOKENS.TESLA_RED}`,
          borderRadius: 8,
          padding: '24px 32px',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.65)',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        {/* Header Row: Category Eyebrow & G-Force Telemetry */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <TeslaLogo size={18} color={TESLA_TOKENS.TESLA_RED} />
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: '0.14em',
                color: 'rgba(255, 255, 255, 0.85)',
                textTransform: 'uppercase',
              }}
            >
              TESLA TELEMETRY // 0-60 SPRINT
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '4px 10px',
              backgroundColor: 'rgba(232, 33, 39, 0.15)',
              border: '1px solid rgba(232, 33, 39, 0.35)',
              borderRadius: 4,
            }}
          >
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 11,
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.6)',
                letterSpacing: '0.08em',
              }}
            >
              ACCEL:
            </span>
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 14,
                fontWeight: 800,
                color: isLocked ? TESLA_TOKENS.MACH_AMBER : TESLA_TOKENS.TELEMETRY_CYAN,
              }}
            >
              {gProgress.toFixed(1)}G {isLocked ? 'PEAK' : 'SURGE'}
            </span>
          </div>
        </div>

        {/* Hero Row: Massive Digital Stopwatch + Live Speedometer */}
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
          }}
        >
          {/* Main Stopwatch */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 82,
                fontWeight: 900,
                lineHeight: 0.9,
                color: isLocked ? TESLA_TOKENS.PURE_WHITE : 'rgba(255, 255, 255, 0.92)',
                textShadow: isLocked
                  ? `0 0 24px ${TESLA_TOKENS.TELEMETRY_CYAN}`
                  : 'none',
                letterSpacing: '-0.02em',
              }}
            >
              {formattedTime}
            </span>
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 34,
                fontWeight: 800,
                color: TESLA_TOKENS.TESLA_RED,
              }}
            >
              s
            </span>
          </div>

          {/* Speedometer Target */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 46,
                  fontWeight: 900,
                  lineHeight: 1,
                  color: TESLA_TOKENS.TELEMETRY_CYAN,
                }}
              >
                {currentSpeed}
              </span>
              <span
                style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 18,
                  fontWeight: 800,
                  color: 'rgba(255, 255, 255, 0.7)',
                }}
              >
                MPH
              </span>
            </div>
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 11,
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.45)',
                letterSpacing: '0.1em',
              }}
            >
              TERMINAL SPRINT
            </span>
          </div>
        </div>

        {/* Dynamic Acceleration Progress Bar */}
        <div
          style={{
            width: '100%',
            height: 6,
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderRadius: 3,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${barPercent}%`,
              height: '100%',
              backgroundColor: isLocked ? TESLA_TOKENS.TELEMETRY_CYAN : TESLA_TOKENS.TESLA_RED,
              boxShadow: isLocked
                ? `0 0 12px ${TESLA_TOKENS.TELEMETRY_CYAN}`
                : `0 0 10px ${TESLA_TOKENS.TESLA_RED}`,
              transition: 'background-color 0.2s ease',
            }}
          />
        </div>

        {/* Bottom Verified Record Banner */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 4,
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                padding: '3px 8px',
                backgroundColor: TESLA_TOKENS.TESLA_RED,
                borderRadius: 3,
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 10,
                fontWeight: 900,
                letterSpacing: '0.12em',
                color: '#FFFFFF',
              }}
            >
              VERIFIED
            </span>
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 14,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: '0.04em',
              }}
            >
              WORLD RECORD: 0.81 SECONDS
            </span>
          </div>

          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 11,
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.5)',
              letterSpacing: '0.04em',
            }}
          >
            SPACEX THRUSTER PACKAGE
          </span>
        </div>
      </div>
    </div>
  );
};
