import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';
import { SPR } from '../../shared/motion';
import { AppleLogo } from '../../shared/BrandLogos';

export type HardwareChassisType = 'macbook' | 'oled-display' | 'silicon-die';

export interface SpecCalloutItem {
  id: string;
  badge: string;
  title: string;
  metric: string;
  xPercent: number; // percentage from center
  yPercent: number;
  zDepth: number;   // px in 3D space
  delayFrames: number;
}

export interface AppleHardwareHeroTurnaroundProps {
  theme?: MotionTheme;
  chassisType?: HardwareChassisType;
  title?: string;
  subtitle?: string;
  specs?: SpecCalloutItem[];
  durationInFrames?: number;
  style?: React.CSSProperties;
}

const DEFAULT_SPECS: Record<HardwareChassisType, SpecCalloutItem[]> = {
  macbook: [
    {
      id: 'spec-1',
      badge: 'PRO DISPLAY',
      title: 'Tandem OLED XDR',
      metric: '1,600 Nits Peak · 120Hz ProMotion',
      xPercent: -34,
      yPercent: -22,
      zDepth: 50,
      delayFrames: 10,
    },
    {
      id: 'spec-2',
      badge: 'CHASSIS ARCHITECTURE',
      title: 'Space Black Unibody',
      metric: '100% Recycled CNC Aluminum · 14.8mm',
      xPercent: 36,
      yPercent: -10,
      zDepth: 40,
      delayFrames: 18,
    },
    {
      id: 'spec-3',
      badge: 'CUSTOM SILICON',
      title: 'Apple M5 Max',
      metric: '16-Core CPU · 40-Core GPU · 128GB Unified',
      xPercent: -28,
      yPercent: 26,
      zDepth: 65,
      delayFrames: 26,
    },
  ],
  'oled-display': [
    {
      id: 'spec-1',
      badge: 'SUBSTRATE',
      title: 'Ultra-Thin Glass',
      metric: '0.8mm Caliper · Dual Tandem Emitters',
      xPercent: -32,
      yPercent: -20,
      zDepth: 45,
      delayFrames: 10,
    },
    {
      id: 'spec-2',
      badge: 'DYNAMIC RANGE',
      title: 'XDR Contrast Ratio',
      metric: '2,000,000:1 · True Deep Blacks',
      xPercent: 34,
      yPercent: 5,
      zDepth: 55,
      delayFrames: 18,
    },
    {
      id: 'spec-3',
      badge: 'COLOR ACCURACY',
      title: 'DCI-P3 Wide Gamut',
      metric: 'Delta E < 1.0 · Anti-Reflective Nano-Coat',
      xPercent: -25,
      yPercent: 28,
      zDepth: 35,
      delayFrames: 26,
    },
  ],
  'silicon-die': [
    {
      id: 'spec-1',
      badge: 'LITHOGRAPHY',
      title: 'TSMC N3E FinFET',
      metric: '250M Transistors / mm² · 3nm Node',
      xPercent: -34,
      yPercent: -24,
      zDepth: 55,
      delayFrames: 10,
    },
    {
      id: 'spec-2',
      badge: 'NEURAL ENGINE',
      title: '32-Core NPU Matrix',
      metric: '58 TOPS On-Device Tensor Compute',
      xPercent: 35,
      yPercent: -6,
      zDepth: 40,
      delayFrames: 18,
    },
    {
      id: 'spec-3',
      badge: 'MEMORY ARCHITECTURE',
      title: 'Unified Memory Subsystem',
      metric: '800 GB/s Ultra-High Bandwidth',
      xPercent: -26,
      yPercent: 26,
      zDepth: 60,
      delayFrames: 26,
    },
  ],
};

export const AppleHardwareHeroTurnaround: React.FC<AppleHardwareHeroTurnaroundProps> = ({
  theme = THEMES.appleKeynote,
  chassisType = 'macbook',
  title,
  subtitle,
  specs,
  durationInFrames = 135,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isLight = theme.isLight;
  const activeSpecs = specs || DEFAULT_SPECS[chassisType];

  const defaultTitle =
    chassisType === 'macbook'
      ? 'MacBook Pro 16"'
      : chassisType === 'oled-display'
      ? 'Ultra-Thin Tandem OLED'
      : 'Apple M5 Max Silicon';

  const defaultSubtitle =
    chassisType === 'macbook'
      ? 'PRECISION HARDWARE ARCHITECTURE & INDUSTRIAL DESIGN'
      : chassisType === 'oled-display'
      ? 'MICRO-LENS ARRAY WITH REVOLUTIONARY DUAL-LAYER EMISSION'
      : '3NM WAFER PACKAGING WITH HIGH-DENSITY FABRIC';

  const displayTitle = title || defaultTitle;
  const displaySubtitle = subtitle || defaultSubtitle;

  // Camera Entrance Spring using shared SPR
  const entrance = spring({
    frame,
    fps,
    config: SPR.smooth,
  });

  // Exit transition in final 16 frames
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Continuous Camera Movement & Continuous 3D Orbit
  const orbitYaw = interpolate(frame, [0, durationInFrames], [-14, 12], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const orbitPitch = interpolate(frame, [0, durationInFrames], [9, 5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cameraScale = interpolate(entrance, [0, 1], [0.88, 1.0]) * (1 - exitProgress * 0.05);
  const masterOpacity = interpolate(entrance, [0, 0.4, 1], [0, 0.9, 1]) * (1 - exitProgress);
  const driftY = interpolate(frame, [0, durationInFrames], [15, -10]);

  // Specular light sweep position across surface
  const lightSweep = interpolate(frame, [0, durationInFrames], [-80, 180]);

  // Color & Aesthetic tokens derived from theme
  const studioBg = isLight
    ? 'radial-gradient(ellipse at 50% 35%, #FFFFFF 0%, #EDEDF2 65%, #DFDFE6 100%)'
    : 'radial-gradient(ellipse at 50% 40%, rgba(35, 40, 52, 0.6) 0%, #0D0E12 75%)';

  const floorLineColor = isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.08)';
  const calloutCardBg = isLight ? 'rgba(255, 255, 255, 0.88)' : 'rgba(20, 23, 32, 0.88)';
  const calloutCardBorder = isLight ? '1px solid rgba(0, 0, 0, 0.09)' : '1px solid rgba(255, 255, 255, 0.12)';
  const calloutShadow = isLight
    ? '0 16px 40px rgba(0, 0, 0, 0.08), 0 1px 1px rgba(255, 255, 255, 0.9) inset'
    : '0 20px 50px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.1) inset';

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: studioBg,
        overflow: 'hidden',
        fontFamily: theme.fontSans,
        color: theme.textPrimary,
        opacity: masterOpacity,
        ...style,
      }}
    >
      {/* Studio Floor Radial Shadow & Horizon */}
      <div
        style={{
          position: 'absolute',
          top: '56%',
          left: '50%',
          width: 1400,
          height: 480,
          transform: 'translateX(-50%)',
          background: isLight
            ? 'radial-gradient(ellipse at 50% 50%, rgba(0, 0, 0, 0.14) 0%, rgba(0, 0, 0, 0.04) 45%, transparent 70%)'
            : 'radial-gradient(ellipse at 50% 50%, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.5) 50%, transparent 80%)',
          borderRadius: '50%',
          filter: 'blur(32px)',
          pointerEvents: 'none',
        }}
      />

      {/* Subtle Studio Lighting Rim */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          width: 1100,
          height: 1,
          transform: 'translateX(-50%)',
          background: `linear-gradient(90deg, transparent, ${floorLineColor}, transparent)`,
        }}
      />

      {/* Header Bug: Brand & Model Identifier */}
      <div
        style={{
          position: 'absolute',
          top: 64,
          left: 96,
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          zIndex: 30,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {/* Authentic Apple Monochrome Vector Logo */}
          <AppleLogo size={28} color={theme.textPrimary} />
          <span
            style={{
              fontSize: 32,
              fontWeight: 800,
              letterSpacing: -0.5,
              color: theme.textPrimary,
            }}
          >
            {displayTitle}
          </span>
          <span
            style={{
              padding: '4px 12px',
              borderRadius: 20,
              background: theme.pillBg,
              border: theme.pillBorder,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1.2,
              color: theme.accent,
              textTransform: 'uppercase',
            }}
          >
            3D Studio Turnaround
          </span>
        </div>
        <span
          style={{
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: 1.2,
            color: theme.textMuted,
            textTransform: 'uppercase',
          }}
        >
          {displaySubtitle}
        </span>
      </div>

      {/* 3D Scene Viewport */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          perspective: 1400,
          perspectiveOrigin: '50% 46%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: 820,
            height: 520,
            transformStyle: 'preserve-3d',
            transform: `translateY(${driftY}px) scale(${cameraScale}) rotateX(${orbitPitch}deg) rotateY(${orbitYaw}deg)`,
          }}
        >
          {/* CHASSIS RENDER: MACBOOK UNIBODY */}
          {chassisType === 'macbook' && (
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Display Lid (Upper Shell, Angled at 110 degrees) */}
              <div
                style={{
                  position: 'absolute',
                  top: 20,
                  left: 60,
                  width: 700,
                  height: 440,
                  transformOrigin: 'bottom center',
                  transform: 'translateZ(10px) rotateX(-16deg)',
                  borderRadius: 22,
                  background: isLight
                    ? 'linear-gradient(135deg, #1C1D21 0%, #0F1014 100%)'
                    : 'linear-gradient(135deg, #18191E 0%, #08090C 100%)',
                  border: isLight ? '3px solid #2B2C33' : '3px solid #2F313B',
                  boxShadow: '0 30px 70px rgba(0, 0, 0, 0.65)',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {/* Thin Bezel & Camera Notch */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 140,
                    height: 18,
                    backgroundColor: '#000000',
                    borderBottomLeftRadius: 10,
                    borderBottomRightRadius: 10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    zIndex: 20,
                  }}
                >
                  <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#091A2E' }} />
                  <div style={{ width: 4, height: 4, borderRadius: '50%', backgroundColor: '#10B981', opacity: 0.8 }} />
                </div>

                {/* Display Screen Wallpaper / Content */}
                <div
                  style={{
                    width: '97.2%',
                    height: '96%',
                    borderRadius: 16,
                    background: 'linear-gradient(145deg, #0A1128 0%, #1C274C 45%, #050814 100%)',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  {/* Subtle Fluid Wave in Display Wallpaper */}
                  <div
                    style={{
                      position: 'absolute',
                      width: 500,
                      height: 500,
                      borderRadius: '45%',
                      background: 'radial-gradient(circle, rgba(0, 113, 227, 0.45) 0%, rgba(217, 119, 87, 0.25) 50%, transparent 75%)',
                      filter: 'blur(40px)',
                      transform: `rotate(${frame * 0.4}deg)`,
                    }}
                  />

                  {/* Specular Glare across Glass Surface */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: `linear-gradient(${lightSweep}deg, transparent 40%, rgba(255, 255, 255, 0.12) 50%, transparent 60%)`,
                      pointerEvents: 'none',
                    }}
                  />

                  {/* Retina XDR Label on Screen */}
                  <div
                    style={{
                      position: 'relative',
                      zIndex: 10,
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontSize: 26, fontWeight: 800, color: '#FFFFFF', letterSpacing: 0.5 }}>
                      Liquid Retina XDR
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#93C5FD', letterSpacing: 2, marginTop: 4 }}>
                      1,000,000:1 TANDEM CONTRAST
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Keyboard Deck Base (Lower Chassis) */}
              <div
                style={{
                  position: 'absolute',
                  top: 380,
                  left: 40,
                  width: 740,
                  height: 240,
                  transformOrigin: 'top center',
                  transform: 'translateZ(-15px) rotateX(68deg)',
                  borderRadius: 20,
                  background: isLight
                    ? 'linear-gradient(180deg, #E2E2E8 0%, #D2D2DA 100%)'
                    : 'linear-gradient(180deg, #24252D 0%, #15161B 100%)',
                  border: isLight ? '2px solid #C4C4CE' : '2px solid rgba(255, 255, 255, 0.14)',
                  boxShadow: isLight
                    ? '0 24px 60px rgba(0, 0, 0, 0.22)'
                    : '0 35px 80px rgba(0, 0, 0, 0.85)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  paddingTop: 16,
                }}
              >
                {/* Backlit Keyboard Well */}
                <div
                  style={{
                    width: 580,
                    height: 125,
                    backgroundColor: isLight ? '#1B1B1E' : '#0B0C0E',
                    borderRadius: 10,
                    boxShadow: 'inset 0 2px 6px rgba(0, 0, 0, 0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(14, 1fr)',
                      gap: 4,
                      width: '96%',
                      height: '84%',
                    }}
                  >
                    {Array.from({ length: 42 }).map((_, i) => (
                      <div
                        key={i}
                        style={{
                          backgroundColor: '#1E2024',
                          borderRadius: 3,
                          boxShadow: '0 1px 2px rgba(0,0,0,0.5)',
                          border: '1px solid rgba(255, 255, 255, 0.06)',
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Force Touch Trackpad */}
                <div
                  style={{
                    marginTop: 14,
                    width: 260,
                    height: 72,
                    borderRadius: 8,
                    background: isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.04)',
                    border: isLight ? '1px solid rgba(0,0,0,0.1)' : '1px solid rgba(255,255,255,0.08)',
                  }}
                />
              </div>

              {/* Studio Reflection Mirror under Floor */}
              <div
                style={{
                  position: 'absolute',
                  top: 540,
                  left: 60,
                  width: 700,
                  height: 220,
                  transformOrigin: 'top center',
                  transform: 'scaleY(-1) rotateX(60deg)',
                  borderRadius: 20,
                  background: isLight
                    ? 'linear-gradient(to bottom, rgba(200, 200, 210, 0.28) 0%, transparent 80%)'
                    : 'linear-gradient(to bottom, rgba(40, 45, 60, 0.35) 0%, transparent 80%)',
                  filter: 'blur(8px)',
                  opacity: 0.45,
                  pointerEvents: 'none',
                }}
              />
            </div>
          )}

          {/* CHASSIS RENDER: OLED DISPLAY SUBSTRATE */}
          {chassisType === 'oled-display' && (
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                transformStyle: 'preserve-3d',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Ultra-thin OLED Glass Slab */}
              <div
                style={{
                  width: 740,
                  height: 460,
                  borderRadius: 18,
                  background: 'linear-gradient(135deg, #060913 0%, #0F172A 100%)',
                  border: isLight ? '2px solid #D0D2DC' : '2px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: '0 30px 80px rgba(0, 0, 0, 0.75)',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {/* Tandem Dual Layer Graphic Lines */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 12,
                    border: '1px dashed rgba(56, 189, 248, 0.4)',
                    borderRadius: 12,
                  }}
                />
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 12,
                    zIndex: 10,
                  }}
                >
                  <div
                    style={{
                      padding: '6px 18px',
                      borderRadius: 16,
                      background: 'rgba(56, 189, 248, 0.15)',
                      border: '1px solid rgba(56, 189, 248, 0.35)',
                      color: '#38BDF8',
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: 2,
                    }}
                  >
                    DUAL-STACK RGB TANDEM EMITTER
                  </div>
                  <div style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF', letterSpacing: -1 }}>
                    1,600 NITS
                  </div>
                  <div style={{ fontSize: 16, color: '#94A3B8', fontWeight: 600 }}>
                    100% Sustained Full-Screen Brightness
                  </div>
                </div>

                {/* Specular Glare */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: `linear-gradient(${lightSweep}deg, transparent 35%, rgba(255, 255, 255, 0.16) 50%, transparent 65%)`,
                  }}
                />
              </div>
            </div>
          )}

          {/* CHASSIS RENDER: TSMC 3NM SILICON DIE */}
          {chassisType === 'silicon-die' && (
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                transformStyle: 'preserve-3d',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Packaging Substrate */}
              <div
                style={{
                  width: 580,
                  height: 480,
                  borderRadius: 16,
                  background: 'linear-gradient(145deg, #1A1F18 0%, #0E140C 100%)',
                  border: '3px solid #2A3824',
                  boxShadow: '0 32px 80px rgba(0, 0, 0, 0.85)',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {/* Silicon Mirror Die in Center */}
                <div
                  style={{
                    width: 360,
                    height: 280,
                    borderRadius: 10,
                    background: 'linear-gradient(135deg, #1E232F 0%, #0D1017 100%)',
                    border: '2px solid rgba(255, 255, 255, 0.28)',
                    boxShadow: '0 12px 30px rgba(0, 0, 0, 0.8), inset 0 0 20px rgba(0,0,0,0.8)',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <AppleLogo size={36} color="#FFFFFF" />
                  <div style={{ fontSize: 32, fontWeight: 900, color: '#FFFFFF', marginTop: 8 }}>M5 MAX</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#10B981', letterSpacing: 2 }}>
                    3NM FINFET ARCHITECTURE
                  </div>

                  {/* Specular Reflection Glaze */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: `linear-gradient(${lightSweep}deg, transparent 40%, rgba(255, 255, 255, 0.22) 50%, transparent 60%)`,
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* 3D FLOATING SPEC CALLOUT CARDS */}
          {activeSpecs.map((spec) => {
            const specSpring = spring({
              frame: frame - spec.delayFrames,
              fps,
              config: SPR.snappy,
            });

            const calloutScale = interpolate(specSpring, [0, 1], [0.8, 1]);
            const calloutOpacity = interpolate(specSpring, [0, 0.3, 1], [0, 0.7, 1]);
            const floatOffset = Math.sin((frame + spec.delayFrames * 8) * 0.08) * 3;

            return (
              <div
                key={spec.id}
                style={{
                  position: 'absolute',
                  top: `calc(50% + ${spec.yPercent}% + ${floatOffset}px)`,
                  left: `calc(50% + ${spec.xPercent}%)`,
                  transformStyle: 'preserve-3d',
                  transform: `translate(-50%, -50%) translateZ(${spec.zDepth}px) scale(${calloutScale})`,
                  opacity: calloutOpacity,
                  zIndex: 40,
                }}
              >
                <div
                  style={{
                    backgroundColor: calloutCardBg,
                    border: calloutCardBorder,
                    borderRadius: 14,
                    boxShadow: calloutShadow,
                    backdropFilter: 'blur(16px)',
                    padding: '12px 20px',
                    minWidth: 260,
                    maxWidth: 320,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <div
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        backgroundColor: theme.accent,
                      }}
                    />
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 800,
                        letterSpacing: 1.2,
                        color: theme.accent,
                        textTransform: 'uppercase',
                      }}
                    >
                      {spec.badge}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 18,
                      fontWeight: 800,
                      color: theme.textPrimary,
                      letterSpacing: -0.2,
                      marginBottom: 2,
                    }}
                  >
                    {spec.title}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: theme.textSecondary,
                    }}
                  >
                    {spec.metric}
                  </div>
                </div>

                {/* Precision Leader Point Indicator */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: -8,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    backgroundColor: theme.accent,
                    boxShadow: `0 0 10px ${theme.accent}`,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Lower Status Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 36,
          left: 96,
          right: 96,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: `1px solid ${floorLineColor}`,
          paddingTop: 16,
          fontSize: 12,
          fontWeight: 700,
          color: theme.textMuted,
          letterSpacing: 1.5,
          textTransform: 'uppercase',
        }}
      >
        <span>CONTINUOUS 3D PRECISION ORBIT · 60 FPS</span>
        <span style={{ color: theme.accent }}>DREAMS UNTOLD HARDWARE BENCHMARKS</span>
      </div>
    </div>
  );
};
