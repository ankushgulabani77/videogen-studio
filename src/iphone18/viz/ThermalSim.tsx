import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme/designTokens';

interface ThermalSimProps {
  bgImage1: string;
  bgImage2: string;
}

// Heatmap grid for left (hot) phone
const HeatGrid: React.FC<{ progress: number; isHot: boolean }> = ({ progress, isHot }) => {
  const COLS = 8;
  const ROWS = 14;
  return (
    <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0, opacity: 0.35 }}>
      {Array.from({ length: ROWS }).map((_, row) =>
        Array.from({ length: COLS }).map((_, col) => {
          const heat = isHot
            ? Math.min(1, (row / ROWS) * 0.6 + Math.sin(col * 0.8) * 0.2 + progress * 0.4)
            : Math.max(0, 0.2 - (row / ROWS) * 0.1);
          const r = isHot ? Math.floor(heat * 255) : 0;
          const g = isHot ? Math.floor((1 - heat) * 180) : Math.floor(heat * 200 + 55);
          const b = isHot ? 0 : Math.floor(heat * 163);
          return (
            <rect
              key={`${row}-${col}`}
              x={`${(col / COLS) * 100}%`}
              y={`${(row / ROWS) * 100}%`}
              width={`${100 / COLS}%`}
              height={`${100 / ROWS}%`}
              fill={`rgb(${r},${g},${b})`}
              opacity={0.6}
            />
          );
        })
      )}
    </svg>
  );
};

export const ThermalSim: React.FC<ThermalSimProps> = ({ bgImage1, bgImage2 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Reveal animation
  const reveal = spring({ frame, fps, config: { damping: 14 } });
  const dividerOpacity = interpolate(reveal, [0, 1], [0, 1]);

  // Temperature simulation — count up from 30°C
  const simProgress = interpolate(frame, [20, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const temp17 = 30 + Math.round(simProgress * 15); // 30 → 45°C (throttle)
  const temp18 = 30 + Math.round(simProgress * 8);  // 30 → 38°C (sustained)
  const isThrottling = temp17 >= 45;
  const isPeaking = temp18 >= 38 && frame > 90;

  // Pulsing throttle badge
  const throttlePulse = Math.sin(frame * 0.25) * 0.2 + 0.8;

  // Sustained badge fade in
  const sustainedOpacity = interpolate(frame, [100, 130], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#000', flexDirection: 'column' }}>
      {/* Title */}
      <div style={{
        position: 'absolute',
        top: theme.safeArea.top + 20,
        left: theme.safeArea.sides,
        right: theme.safeArea.sides,
        textAlign: 'center',
        zIndex: 10,
        opacity: titleOpacity,
      }}>
        <div style={{ fontFamily: theme.fonts.mono, fontSize: 20, color: '#FF3366', letterSpacing: 5 }}>
          THERMAL MANAGEMENT
        </div>
        <div style={{ fontFamily: theme.fonts.display, fontSize: 52, fontWeight: 900, color: theme.colors.text, letterSpacing: -2 }}>
          Heat vs. Sustained Power
        </div>
      </div>

      <AbsoluteFill style={{ flexDirection: 'row', top: '18%', height: '82%' }}>
        {/* ── Left: iPhone 17 (HOT) ── */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden', borderRight: `1px solid ${theme.colors.border}` }}>
          <Img
            src={bgImage1}
            style={{ width: '200%', height: '100%', objectFit: 'cover', opacity: 0.3, filter: 'grayscale(80%)' }}
          />
          <HeatGrid progress={simProgress} isHot />

          {/* Radial heat glow */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            background: `radial-gradient(circle at 50% 40%, rgba(255,51,102,${0.15 + simProgress * 0.25}) 0%, transparent 65%)`,
          }} />

          {/* Labels */}
          <div style={{ position: 'absolute', bottom: '10%', width: '100%', textAlign: 'center' }}>
            <div style={{ color: theme.colors.textDim, fontSize: 24, fontFamily: theme.fonts.mono, letterSpacing: 2 }}>
              iPhone 17 Pro
            </div>
            <div style={{ color: theme.colors.textDim, fontSize: 18, fontFamily: theme.fonts.mono, marginBottom: 8 }}>
              Graphite Sheet
            </div>
            <div style={{
              color: isThrottling ? '#FF3366' : '#FFAA00',
              fontSize: 90,
              fontWeight: 900,
              fontFamily: theme.fonts.mono,
              lineHeight: 1,
              textShadow: `0 0 30px ${isThrottling ? '#FF3366' : '#FFAA00'}`,
            }}>
              {temp17}°
            </div>

            {/* Throttle badge */}
            <div style={{
              marginTop: 16,
              opacity: isThrottling ? throttlePulse : 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              backgroundColor: 'rgba(255,51,102,0.15)',
              border: '2px solid #FF3366',
              borderRadius: 8,
              padding: '8px 20px',
              margin: '16px auto 0',
              alignSelf: 'center',
            }}>
              <span style={{ fontSize: 20 }}>⚠️</span>
              <span style={{ color: '#FF3366', fontFamily: theme.fonts.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2 }}>
                THERMAL THROTTLE
              </span>
            </div>
          </div>
        </div>

        {/* ── Right: iPhone 18 (COOL) ── */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <Img
            src={bgImage2}
            style={{ width: '200%', height: '100%', objectFit: 'cover', marginLeft: '-100%', opacity: 0.5 }}
          />
          <HeatGrid progress={simProgress} isHot={false} />

          {/* Cool glow */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            background: `radial-gradient(circle at 50% 40%, rgba(0,255,163,${0.08 + simProgress * 0.10}) 0%, transparent 65%)`,
          }} />

          {/* Labels */}
          <div style={{ position: 'absolute', bottom: '10%', width: '100%', textAlign: 'center' }}>
            <div style={{ color: theme.colors.text, fontSize: 24, fontFamily: theme.fonts.mono, letterSpacing: 2 }}>
              iPhone 18 Pro
            </div>
            <div style={{ color: theme.colors.primary, fontSize: 18, fontFamily: theme.fonts.mono, marginBottom: 8 }}>
              Vapor Chamber + Graphene
            </div>
            <div style={{
              color: theme.colors.primary,
              fontSize: 90,
              fontWeight: 900,
              fontFamily: theme.fonts.mono,
              lineHeight: 1,
              textShadow: `0 0 30px ${theme.colors.primary}`,
            }}>
              {temp18}°
            </div>

            {/* Sustained badge */}
            <div style={{
              marginTop: 16,
              opacity: sustainedOpacity,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              backgroundColor: `rgba(0,255,163,0.1)`,
              border: `2px solid ${theme.colors.primary}`,
              borderRadius: 8,
              padding: '8px 20px',
              margin: '16px auto 0',
              alignSelf: 'center',
            }}>
              <span style={{ fontSize: 20 }}>✅</span>
              <span style={{ color: theme.colors.primary, fontFamily: theme.fonts.mono, fontSize: 18, fontWeight: 700, letterSpacing: 1 }}>
                8.5W SUSTAINED
              </span>
            </div>
          </div>
        </div>

        {/* Center divider label */}
        <div style={{
          position: 'absolute',
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          backgroundColor: theme.colors.card,
          border: `1px solid ${theme.colors.border}`,
          borderRadius: 12,
          padding: '8px 18px',
          opacity: dividerOpacity,
          zIndex: 5,
        }}>
          <span style={{ fontFamily: theme.fonts.mono, fontSize: 18, color: theme.colors.textDim }}>VS</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
