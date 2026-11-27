import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  FlareSpeedBolt,
  GoogleGLogo,
  ImagenSparkLogo,
  OpenAILogo,
  SunburstGlyph,
} from './BrandLogos';

export type ModelEngine = 'flare' | 'sunburst' | 'imagen3_fast' | 'imagen3_standard';
export type ComplexityLevel = 'low' | 'medium' | 'high';

export interface TelemetryHUDProps {
  modelName?: string;
  engine?: ModelEngine;
  engineLabel?: string;
  latency?: string;
  complexity?: ComplexityLevel;
  costMetric?: string;
  outputFormat?: string;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  startFrame?: number;
  durationInFrames?: number;
  accentColor?: string;
  style?: React.CSSProperties;
}

/**
 * TelemetryHUD — Subtle Corner Telemetry Card for Live Model Metrics
 * - Shows active model: Flare vs Sunburst vs Imagen 3
 * - Latency readout (6.2s vs 4.8s vs 38s)
 * - Visual 3-tier Complexity Slider (Low / Med / High)
 * - Token metric and output format badge
 * - Non-fullscreen corner overlay with frosted glass backing
 */
export const TelemetryHUD: React.FC<TelemetryHUDProps> = ({
  modelName = 'OpenAI Flare',
  engine = 'flare',
  engineLabel = 'VELOCITY ENGINE',
  latency = '6.2s',
  complexity = 'low',
  costMetric = '$30 / 1M Tokens (~5¢)',
  outputFormat = 'XML Vector SVG + GIF',
  position = 'top-left',
  startFrame = 0,
  durationInFrames = 180,
  accentColor,
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // Determine brand & accent
  const isGoogle = engine === 'imagen3_fast' || engine === 'imagen3_standard';
  const resolvedAccent =
    accentColor ??
    (engine === 'flare'
      ? '#FFB800'
      : engine === 'sunburst'
      ? '#10A37F'
      : engine === 'imagen3_fast'
      ? '#34A853'
      : '#4285F4');

  // Entrance spring
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { stiffness: 200, damping: 22, mass: 0.8 },
  });

  const isLeft = position.includes('left');
  const enterX = interpolate(enterSpring, [0, 1], [isLeft ? -40 : 40, 0]);
  const enterOpacity = interpolate(localFrame, [0, 6], [0, 1], { extrapolateRight: 'clamp' });

  // Exit transition in final 14 frames
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = interpolate(localFrame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = 1 - exitProgress;
  const exitX = interpolate(exitProgress, [0, 1], [0, isLeft ? -25 : 25]);

  const opacity = enterOpacity * exitOpacity;
  const translateX = enterX + exitX;

  // Continuous subtle micro-drift
  const driftY = Math.sin(localFrame * 0.05) * 1.5;

  // Active status pulse dot
  const pulseOpacity = 0.4 + Math.sin(localFrame * 0.25) * 0.4;

  // Complexity level indices: low=0, medium=1, high=2
  const complexityIndex = complexity === 'low' ? 0 : complexity === 'medium' ? 1 : 2;

  // Render appropriate engine icon
  const renderEngineIcon = () => {
    switch (engine) {
      case 'flare':
        return <FlareSpeedBolt size={22} color={resolvedAccent} />;
      case 'sunburst':
        return <SunburstGlyph size={22} color={resolvedAccent} />;
      case 'imagen3_fast':
        return <GoogleGLogo size={20} />;
      case 'imagen3_standard':
      default:
        return <ImagenSparkLogo size={22} color={resolvedAccent} />;
    }
  };

  // Positioning coordinates
  const topPos = position.includes('top') ? 48 : undefined;
  const bottomPos = position.includes('bottom') ? 180 : undefined;
  const leftPos = isLeft ? 48 : undefined;
  const rightPos = !isLeft ? 48 : undefined;

  return (
    <div
      style={{
        position: 'absolute',
        top: topPos,
        bottom: bottomPos,
        left: leftPos,
        right: rightPos,
        zIndex: 50,
        opacity,
        transform: `translateX(${translateX}px) translateY(${driftY}px)`,
        width: 360,
        backgroundColor: 'rgba(8, 12, 22, 0.90)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: 14,
        padding: '14px 18px',
        boxShadow: '0 20px 48px rgba(0, 0, 0, 0.75), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        backdropFilter: 'blur(16px)',
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Top Row: Engine Lockup & Live Status Dot */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          paddingBottom: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          {isGoogle ? <GoogleGLogo size={18} /> : <OpenAILogo size={18} color={resolvedAccent} />}
          {renderEngineIcon()}
          <span
            style={{
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.04em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
            }}
          >
            {modelName}
          </span>
        </div>

        {/* Live Status Indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              backgroundColor: resolvedAccent,
              opacity: pulseOpacity,
              boxShadow: `0 0 8px ${resolvedAccent}`,
            }}
          />
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              fontFamily: 'ui-monospace, monospace',
              letterSpacing: '0.08em',
              color: resolvedAccent,
            }}
          >
            ACTIVE
          </span>
        </div>
      </div>

      {/* Metric Grid: Latency & Cost */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1px 1fr',
          alignItems: 'center',
          gap: 12,
        }}
      >
        {/* Latency Block */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span
            style={{
              fontSize: 10,
              fontFamily: 'ui-monospace, monospace',
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.5)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            GENERATION TIME
          </span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span
              style={{
                fontSize: 26,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {latency}
            </span>
            <span style={{ fontSize: 11, fontWeight: 600, color: resolvedAccent }}>
              {engine === 'flare' ? 'SPEED' : engine === 'imagen3_fast' ? 'TURBO' : 'REASON'}
            </span>
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: 1, height: 36, backgroundColor: 'rgba(255, 255, 255, 0.10)' }} />

        {/* Cost / Token Block */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span
            style={{
              fontSize: 10,
              fontFamily: 'ui-monospace, monospace',
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.5)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            BILLING METRIC
          </span>
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: 'rgba(255, 255, 255, 0.92)',
              letterSpacing: '-0.01em',
              lineHeight: 1.25,
            }}
          >
            {costMetric}
          </span>
        </div>
      </div>

      {/* Complexity Slider Track */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              fontSize: 10,
              fontFamily: 'ui-monospace, monospace',
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.5)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            COMPLEXITY BUDGET
          </span>
          <span
            style={{
              fontSize: 10,
              fontWeight: 800,
              fontFamily: 'ui-monospace, monospace',
              color: resolvedAccent,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            {complexity}
          </span>
        </div>

        {/* 3-Step Slider Bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 4,
            height: 6,
            borderRadius: 3,
            overflow: 'hidden',
          }}
        >
          {['low', 'medium', 'high'].map((lvl, idx) => {
            const isActive = idx <= complexityIndex;
            return (
              <div
                key={lvl}
                style={{
                  height: '100%',
                  borderRadius: 2,
                  backgroundColor: isActive ? resolvedAccent : 'rgba(255, 255, 255, 0.12)',
                  boxShadow: isActive ? `0 0 6px ${resolvedAccent}66` : 'none',
                  transition: 'background-color 0.2s ease',
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Bottom Info Pill: Format / Engine */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: 'rgba(255, 255, 255, 0.04)',
          borderRadius: 6,
          padding: '6px 10px',
          border: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <span
          style={{
            fontSize: 11,
            fontFamily: 'ui-monospace, monospace',
            fontWeight: 600,
            color: 'rgba(255, 255, 255, 0.7)',
            letterSpacing: '0.04em',
          }}
        >
          {outputFormat}
        </span>
        <span
          style={{
            fontSize: 10,
            fontWeight: 800,
            letterSpacing: '0.06em',
            color: resolvedAccent,
            textTransform: 'uppercase',
          }}
        >
          {engineLabel}
        </span>
      </div>
    </div>
  );
};
