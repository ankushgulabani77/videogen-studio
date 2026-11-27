import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  AppleLogo,
  GoogleGLogo,
  SnapdragonLogo,
  WindowsLogo,
  AndroidLogo,
} from '../components/BrandLogos';

export interface TechProductHeroSpec {
  label: string;
  value: string;
  detail?: string;
  highlight?: boolean;
}

export interface TechProductHeroCalloutProps {
  brand?: 'google' | 'apple' | 'windows' | 'snapdragon';
  headline?: string;
  eyebrow?: string;
  priceTag?: string;
  specs?: TechProductHeroSpec[];
  accentColor?: string;
  secondaryLogo?: 'snapdragon' | 'android' | 'google' | 'none';
}

const DEFAULT_SPECS: TechProductHeroSpec[] = [
  {
    label: 'DISPLAY ARCHITECTURE',
    value: '120Hz TOUCH OLED',
    detail: '500 NITS · 100% DCI-P3 COLOR',
    highlight: true,
  },
  {
    label: 'BATTERY ENDURANCE',
    value: '22 HOURS',
    detail: 'EFFICIENCY SILICON · FANLESS SILENCE',
    highlight: true,
  },
  {
    label: 'UNIFIED MEMORY',
    value: '16GB RAM STANDARD',
    detail: 'ZERO VM EMULATION OVERHEAD',
  },
  {
    label: 'NEURAL SILICON',
    value: 'SNAPDRAGON X ELITE',
    detail: '45 TOPS ON-DEVICE AGENT NPU',
  },
];

/**
 * TechProductHeroCallout — Consumer-Tech Hero Callout Card
 * Designed specifically for consumer electronics reviews:
 * - Authentic vector brand logos (Google, Apple, Windows, Snapdragon)
 * - Huge punch typography: 76px headline, 48px spec metrics, 32px labels
 * - Frost glassmorphism with dynamic ambient edge glow
 * - Disney spring entrance + subtle breathing floating motion
 * - Strictly respects the 160px CC bottom safe zone
 */
export const TechProductHeroCallout: React.FC<TechProductHeroCalloutProps> = ({
  brand = 'google',
  headline = 'GOOGLEBOOK 14',
  eyebrow = 'CONSUMER SILICON BENCHMARK · 2026',
  priceTag = '$899',
  specs = DEFAULT_SPECS,
  accentColor = '#38BDF8',
  secondaryLogo = 'snapdragon',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance physics
  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const scale = interpolate(entrance, [0, 1], [0.94, 1.0]);
  const translateY = interpolate(entrance, [0, 1], [40, 0]);

  // Subtle continuous floating drift (never static)
  const floatY = Math.sin(frame * 0.04) * 4;

  const renderPrimaryBrandLogo = () => {
    switch (brand) {
      case 'google':
        return <GoogleGLogo size={64} />;
      case 'apple':
        return <AppleLogo size={64} />;
      case 'windows':
        return <WindowsLogo size={64} />;
      case 'snapdragon':
        return <SnapdragonLogo size={64} />;
      default:
        return <GoogleGLogo size={64} />;
    }
  };

  const renderSecondaryLogo = () => {
    switch (secondaryLogo) {
      case 'snapdragon':
        return <SnapdragonLogo size={52} />;
      case 'android':
        return <AndroidLogo size={52} color="#3DDC84" />;
      case 'google':
        return <GoogleGLogo size={52} />;
      case 'none':
      default:
        return null;
    }
  };

  return (
    <div
      style={{
        position: 'absolute',
        top: 100,
        left: 140,
        right: 140,
        zIndex: 50,
        opacity,
        transform: `translateY(${translateY + floatY}px) scale(${scale})`,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Outer Glow Halo */}
      <div
        style={{
          position: 'absolute',
          inset: -20,
          background: `radial-gradient(ellipse at 50% 30%, ${accentColor}25 0%, transparent 70%)`,
          filter: 'blur(40px)',
          borderRadius: 36,
          zIndex: -1,
        }}
      />

      {/* Main Glassmorphic Container */}
      <div
        style={{
          background:
            'linear-gradient(145deg, rgba(255, 255, 255, 0.10) 0%, rgba(12, 19, 34, 0.88) 100%)',
          backdropFilter: 'blur(28px)',
          WebkitBackdropFilter: 'blur(28px)',
          border: '1.5px solid rgba(255, 255, 255, 0.22)',
          borderRadius: 24,
          padding: '40px 50px',
          boxShadow:
            '0 30px 80px rgba(0, 0, 0, 0.6), inset 0 1.5px 0 rgba(255, 255, 255, 0.35)',
          display: 'flex',
          flexDirection: 'column',
          gap: 32,
        }}
      >
        {/* Top Header Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
            paddingBottom: 24,
          }}
        >
          {/* Brand & Titles */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '12px 18px',
                background: 'rgba(255, 255, 255, 0.08)',
                borderRadius: 16,
                border: '1px solid rgba(255, 255, 255, 0.18)',
              }}
            >
              {renderPrimaryBrandLogo()}
              {renderSecondaryLogo()}
            </div>

            <div>
              <div
                style={{
                  fontFamily:
                    'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                  fontSize: 32,
                  fontWeight: 700,
                  letterSpacing: '0.10em',
                  textTransform: 'uppercase',
                  color: accentColor,
                  marginBottom: 4,
                }}
              >
                {eyebrow}
              </div>
              <h1
                style={{
                  fontFamily:
                    'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                  fontSize: 76,
                  fontWeight: 900,
                  lineHeight: 1.0,
                  letterSpacing: '-0.03em',
                  color: '#FFFFFF',
                  margin: 0,
                  textShadow: '0 4px 24px rgba(0, 0, 0, 0.5)',
                }}
              >
                {headline}
              </h1>
            </div>
          </div>

          {/* Price Tag Pill */}
          {priceTag && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                padding: '16px 32px',
                background:
                  'linear-gradient(135deg, rgba(16, 185, 129, 0.22) 0%, rgba(16, 185, 129, 0.08) 100%)',
                border: '1.5px solid rgba(16, 185, 129, 0.45)',
                borderRadius: 20,
                boxShadow: '0 10px 30px rgba(16, 185, 129, 0.2)',
              }}
            >
              <span
                style={{
                  fontFamily:
                    'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                  fontSize: 28,
                  fontWeight: 700,
                  color: '#10B981',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                STARTING MSRP
              </span>
              <span
                style={{
                  fontFamily:
                    'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                  fontSize: 56,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  lineHeight: 1.05,
                }}
              >
                {priceTag}
              </span>
            </div>
          )}
        </div>

        {/* 2x2 High-Impact Specs Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 24,
          }}
        >
          {specs.map((spec, idx) => {
            const rowEntrance = spring({
              frame: frame - idx * 3,
              fps,
              config: { damping: 14, stiffness: 120 },
            });
            const rowTranslate = interpolate(rowEntrance, [0, 1], [20, 0]);
            const rowOpacity = interpolate(rowEntrance, [0, 1], [0, 1]);

            return (
              <div
                key={idx}
                style={{
                  background: spec.highlight
                    ? 'linear-gradient(135deg, rgba(56, 189, 248, 0.12) 0%, rgba(255, 255, 255, 0.04) 100%)'
                    : 'rgba(255, 255, 255, 0.05)',
                  border: spec.highlight
                    ? '1.5px solid rgba(56, 189, 248, 0.40)'
                    : '1px solid rgba(255, 255, 255, 0.14)',
                  borderRadius: 18,
                  padding: '24px 30px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  transform: `translateY(${rowTranslate}px)`,
                  opacity: rowOpacity,
                  boxShadow: spec.highlight
                    ? '0 10px 30px rgba(56, 189, 248, 0.12)'
                    : 'none',
                }}
              >
                {/* Spec Label */}
                <div
                  style={{
                    fontFamily:
                      'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                    fontSize: 32,
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: spec.highlight ? accentColor : 'rgba(255, 255, 255, 0.70)',
                  }}
                >
                  {spec.label}
                </div>

                {/* Big Spec Value */}
                <div
                  style={{
                    fontFamily:
                      'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                    fontSize: 48,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    lineHeight: 1.05,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {spec.value}
                </div>

                {/* Sub-detail */}
                {spec.detail && (
                  <div
                    style={{
                      fontFamily:
                        'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                      fontSize: 32,
                      fontWeight: 600,
                      color: spec.highlight ? '#10B981' : 'rgba(255, 255, 255, 0.60)',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {spec.detail}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
