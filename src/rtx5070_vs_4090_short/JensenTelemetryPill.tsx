import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const JensenTelemetryPill: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase transitions:
  // Phase 1: 0 - 120 (0 - 4s)
  // Phase 2: 120 - 720 (4 - 24s)
  // Phase 3: 720 - 1260 (24 - 42s)
  // Phase 4: 1260 - 1681 (42 - 56s)

  let badgeIcon = '⚡';
  let category = 'KEYNOTE DECLARATION';
  let title = 'AI REDUCING JOBS: "COMPLETE NONSENSE"';
  let accentColor = '#EF4444';
  let subValue = 'COMPUTEX 2026';

  if (frame >= 120 && frame < 720) {
    badgeIcon = '📈';
    category = 'ECONOMIC MULTIPLIER';
    title = '$3T SALARIES ➔ $9T PRODUCTIVE VALUE';
    accentColor = '#76B900';
    subValue = '3X CODING PRODUCTIVITY';
  } else if (frame >= 720 && frame < 1260) {
    badgeIcon = '🚀';
    category = 'THE JEVONS PARADOX';
    title = '"WHY WOULDN\'T YOU HIRE MORE DEVS?"';
    accentColor = '#60A5FA';
    subValue = 'DEMAND FOR BUILDERS EXPANDING';
  } else if (frame >= 1260) {
    badgeIcon = '💬';
    category = 'THE REALITY CHECK';
    title = 'IS JENSEN RIGHT? DROP YOUR THOUGHTS ⬇️';
    accentColor = '#FACC15';
    subValue = 'COMMUNITY DEBATE';
  }

  // Smooth pop when phase switches
  const phaseFrame = frame < 120 ? frame : frame < 720 ? frame - 120 : frame < 1260 ? frame - 720 : frame - 1260;
  const spr = spring({
    frame: phaseFrame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 140 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 1460,
        left: 40,
        right: 40,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        zIndex: 35,
        transform: `scale(${interpolate(spr, [0, 1], [0.95, 1.0])})`,
        opacity: spr,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 960,
          backgroundColor: 'rgba(10, 16, 26, 0.88)',
          backdropFilter: 'blur(16px)',
          borderRadius: 22,
          border: `1px solid ${accentColor}40`,
          boxShadow: `0 16px 40px rgba(0, 0, 0, 0.8), 0 0 30px ${accentColor}18`,
          padding: '16px 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        {/* Left Side: Icon + Category + Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              backgroundColor: `${accentColor}18`,
              border: `1px solid ${accentColor}50`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 26,
            }}
          >
            {badgeIcon}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 14,
                fontWeight: 800,
                color: accentColor,
                letterSpacing: '1px',
                textTransform: 'uppercase',
              }}
            >
              {category}
            </div>

            <div
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 24,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '-0.4px',
              }}
            >
              {title}
            </div>
          </div>
        </div>

        {/* Right Side: Stat Pill */}
        <div
          style={{
            padding: '6px 14px',
            borderRadius: 10,
            backgroundColor: `${accentColor}20`,
            border: `1px solid ${accentColor}50`,
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 14,
            fontWeight: 800,
            color: '#FFFFFF',
            whiteSpace: 'nowrap',
          }}
        >
          {subValue}
        </div>
      </div>
    </div>
  );
};
