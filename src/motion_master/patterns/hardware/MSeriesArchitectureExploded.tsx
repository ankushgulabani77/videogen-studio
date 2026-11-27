import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';
import { SPR } from '../../shared/motion';
import { AppleLogo } from '../../shared/BrandLogos';

export interface HardwareLayerInfo {
  id: string;
  name: string;
  thickness: string;
  material: string;
  callout: string;
  color: string;
  accentBorder: string;
}

export interface MSeriesArchitectureExplodedProps {
  theme?: MotionTheme;
  title?: string;
  subtitle?: string;
  layers?: HardwareLayerInfo[];
  durationInFrames?: number;
  style?: React.CSSProperties;
}

const DEFAULT_LAYERS: HardwareLayerInfo[] = [
  {
    id: 'layer-glass',
    name: 'Nano-Texture Cover Glass',
    thickness: '0.45mm',
    material: 'Ion-Strengthened Chemically Etched Glass',
    callout: 'Anti-Reflective Micro-Etched Surface',
    color: 'rgba(180, 210, 240, 0.25)',
    accentBorder: 'rgba(186, 230, 253, 0.6)',
  },
  {
    id: 'layer-oled',
    name: 'Tandem OLED Display Panel',
    thickness: '0.80mm',
    material: 'Dual-Stack RGB Organic Emitters + Oxide TFT',
    callout: '1,600 Nits Peak · 120Hz ProMotion Matrix',
    color: 'rgba(14, 165, 233, 0.35)',
    accentBorder: 'rgba(56, 189, 248, 0.8)',
  },
  {
    id: 'layer-midframe',
    name: 'Structural Magnesium Midframe',
    thickness: '1.20mm',
    material: 'Die-Cast Magnesium-Aluminum Alloy',
    callout: 'Torsional Rigidity & Thermal Heat Conduit',
    color: 'rgba(71, 85, 105, 0.5)',
    accentBorder: 'rgba(148, 163, 184, 0.7)',
  },
  {
    id: 'layer-vapor',
    name: 'Sintered Copper Vapor Chamber',
    thickness: '0.95mm',
    material: 'Pure Deoxidized Copper + Phase-Change Fluid',
    callout: '45W Continuous Heat Dissipation to Exhaust',
    color: 'rgba(217, 119, 6, 0.55)',
    accentBorder: 'rgba(245, 158, 11, 0.9)',
  },
  {
    id: 'layer-soc',
    name: 'Apple Silicon M5 Max SoC',
    thickness: '1.60mm',
    material: 'TSMC N3E FinFET + 128GB Unified LPDDR5X',
    callout: '16-Core CPU · 40-Core GPU · 800 GB/s Fabric',
    color: 'rgba(16, 185, 129, 0.55)',
    accentBorder: 'rgba(52, 211, 153, 0.9)',
  },
  {
    id: 'layer-battery',
    name: 'Stepped High-Density Battery Cells',
    thickness: '3.40mm',
    material: 'Cobalt-Free High Energy Density Li-Ion Pouch',
    callout: '100Wh Flight-Legal Maximum Capacity',
    color: 'rgba(30, 41, 59, 0.7)',
    accentBorder: 'rgba(99, 102, 241, 0.7)',
  },
  {
    id: 'layer-chassis',
    name: 'Space Black CNC Aluminum Bottom Enclosure',
    thickness: '1.80mm',
    material: '100% Recycled 7000-Series Aerospace Alloy',
    callout: 'Anodized Micro-Vapor Blast Finish',
    color: 'rgba(15, 23, 42, 0.85)',
    accentBorder: 'rgba(203, 213, 225, 0.5)',
  },
];

export const MSeriesArchitectureExploded: React.FC<MSeriesArchitectureExplodedProps> = ({
  theme = THEMES.appleKeynote,
  title = 'M-SERIES ARCHITECTURAL EXPLOSION',
  subtitle = '7-LAYER HIGH-PRECISION Z-AXIS CHASSIS DISASSEMBLY',
  layers = DEFAULT_LAYERS,
  durationInFrames = 140,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isLight = theme.isLight;

  // Master Entrance Spring
  const entrance = spring({
    frame,
    fps,
    config: SPR.smooth,
  });

  // Explosion expansion spring
  const explosionSpring = spring({
    frame: frame - 12,
    fps,
    config: SPR.calm,
  });

  // Exit transition in final 16 frames
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Continuous orbital camera rotation & drift
  const cameraYaw = interpolate(frame, [0, durationInFrames], [-20, 8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cameraPitch = interpolate(frame, [0, durationInFrames], [24, 18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cameraScale = interpolate(entrance, [0, 1], [0.85, 0.98]) * (1 - exitProgress * 0.05);
  const opacity = interpolate(entrance, [0, 0.4, 1], [0, 0.85, 1]) * (1 - exitProgress);
  const driftY = interpolate(frame, [0, durationInFrames], [15, -12]);

  // Light sweep reflection angle
  const sweepAngle = interpolate(frame, [0, durationInFrames], [-60, 200]);

  // Styling tokens
  const containerBg = isLight
    ? 'radial-gradient(ellipse at 50% 30%, #FFFFFF 0%, #EDEDF2 65%, #DFDFE6 100%)'
    : 'radial-gradient(ellipse at 50% 40%, rgba(20, 25, 38, 0.8) 0%, #08090C 85%)';

  const cardBacking = isLight ? 'rgba(255, 255, 255, 0.85)' : 'rgba(18, 22, 32, 0.88)';
  const cardBorder = isLight ? '1px solid rgba(0, 0, 0, 0.1)' : '1px solid rgba(255, 255, 255, 0.14)';
  const shadowStyle = isLight
    ? '0 12px 30px rgba(0, 0, 0, 0.07), 0 1px 1px rgba(255, 255, 255, 0.8) inset'
    : '0 20px 50px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.12) inset';

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: containerBg,
        overflow: 'hidden',
        fontFamily: theme.fontSans,
        color: theme.textPrimary,
        opacity,
        ...style,
      }}
    >
      {/* Studio Floor Radial Shadow */}
      <div
        style={{
          position: 'absolute',
          bottom: '8%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 1300,
          height: 380,
          background: isLight
            ? 'radial-gradient(ellipse at 50% 50%, rgba(0, 0, 0, 0.12) 0%, transparent 70%)'
            : 'radial-gradient(ellipse at 50% 50%, rgba(0, 0, 0, 0.9) 0%, transparent 75%)',
          borderRadius: '50%',
          filter: 'blur(36px)',
          pointerEvents: 'none',
        }}
      />

      {/* Top Header Bug */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          left: 96,
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          zIndex: 40,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <AppleLogo size={28} color={theme.textPrimary} />
          <span style={{ fontSize: 32, fontWeight: 900, letterSpacing: -0.5, color: theme.textPrimary }}>
            {title}
          </span>
          <span
            style={{
              padding: '4px 12px',
              borderRadius: 20,
              background: theme.pillBg,
              border: theme.pillBorder,
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 1.2,
              color: theme.accent,
              textTransform: 'uppercase',
            }}
          >
            EXPLODED CAD VIEW
          </span>
        </div>
        <span style={{ fontSize: 13, fontWeight: 700, color: theme.textMuted, letterSpacing: 1.5 }}>
          {subtitle}
        </span>
      </div>

      {/* 3D Exploded Viewport */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          perspective: 1400,
          perspectiveOrigin: '50% 48%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: 860,
            height: 480,
            transformStyle: 'preserve-3d',
            transform: `translateY(${driftY}px) scale(${cameraScale}) rotateX(${cameraPitch}deg) rotateY(${cameraYaw}deg)`,
          }}
        >
          {/* Render Exploded Hardware Layers */}
          {layers.map((layer, index) => {
            const spreadDistance = 64; // Distance between layers when exploded
            const zDistance = (index - 3) * spreadDistance * explosionSpring;
            const yOffset = (index - 3) * 18 * explosionSpring;

            // Staggered inspection callout entrance
            const calloutSpring = spring({
              frame: frame - (18 + index * 4),
              fps,
              config: SPR.snappy,
            });

            return (
              <div
                key={layer.id}
                style={{
                  position: 'absolute',
                  inset: 0,
                  transformStyle: 'preserve-3d',
                  transform: `translateZ(${zDistance}px) translateY(${yOffset}px)`,
                  transition: 'transform 0.1s ease-out',
                }}
              >
                {/* Physical Layer Slab */}
                <div
                  style={{
                    position: 'absolute',
                    top: 40,
                    left: 80,
                    width: 700,
                    height: 400,
                    borderRadius: 20,
                    background: layer.color,
                    border: `2px solid ${layer.accentBorder}`,
                    boxShadow: isLight
                      ? '0 16px 40px rgba(0, 0, 0, 0.15), inset 0 1px 2px rgba(255,255,255,0.4)'
                      : '0 24px 60px rgba(0, 0, 0, 0.8), inset 0 1px 2px rgba(255,255,255,0.2)',
                    backdropFilter: 'blur(8px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}
                >
                  {/* Internal Texture Details depending on layer type */}
                  {layer.id === 'layer-soc' && (
                    <div
                      style={{
                        width: 220,
                        height: 180,
                        borderRadius: 12,
                        backgroundColor: '#0F172A',
                        border: '2px solid rgba(52, 211, 153, 0.8)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 25px rgba(52, 211, 153, 0.3)',
                      }}
                    >
                      <AppleLogo size={32} color="#FFFFFF" />
                      <div style={{ fontSize: 20, fontWeight: 900, color: '#FFFFFF', marginTop: 4 }}>M5 MAX</div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: '#34D399', letterSpacing: 1.5 }}>
                        3NM TSMC SILICON
                      </div>
                    </div>
                  )}

                  {layer.id === 'layer-vapor' && (
                    <div
                      style={{
                        width: '80%',
                        height: '70%',
                        borderRadius: 10,
                        border: '2px dashed rgba(245, 158, 11, 0.6)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-around',
                      }}
                    >
                      <div style={{ width: 140, height: 18, backgroundColor: '#D97706', borderRadius: 9 }} />
                      <div style={{ width: 140, height: 18, backgroundColor: '#D97706', borderRadius: 9 }} />
                    </div>
                  )}

                  {layer.id === 'layer-oled' && (
                    <div
                      style={{
                        position: 'absolute',
                        inset: 20,
                        border: '1px solid rgba(56, 189, 248, 0.5)',
                        borderRadius: 14,
                        background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.1) 0%, transparent 80%)',
                      }}
                    />
                  )}

                  {/* Specular Sweep across Slab */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: `linear-gradient(${sweepAngle}deg, transparent 40%, rgba(255, 255, 255, 0.2) 50%, transparent 60%)`,
                      pointerEvents: 'none',
                    }}
                  />
                </div>

                {/* Floating Dimension Callout Badge */}
                <div
                  style={{
                    position: 'absolute',
                    top: 40 + index * 10,
                    right: -240,
                    transform: `translateX(${interpolate(calloutSpring, [0, 1], [30, 0])}px)`,
                    opacity: interpolate(calloutSpring, [0, 0.3, 1], [0, 0.7, 1]),
                    backgroundColor: cardBacking,
                    border: cardBorder,
                    borderRadius: 10,
                    padding: '8px 16px',
                    boxShadow: shadowStyle,
                    minWidth: 280,
                    zIndex: 50,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: theme.textPrimary }}>
                      {layer.name}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        padding: '2px 6px',
                        borderRadius: 4,
                        backgroundColor: theme.pillBg,
                        color: theme.accent,
                      }}
                    >
                      {layer.thickness}
                    </span>
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: theme.textMuted, marginTop: 2 }}>
                    {layer.callout}
                  </div>
                </div>

                {/* Hairline Leader Line Connecting Slab to Callout */}
                <div
                  style={{
                    position: 'absolute',
                    top: 100 + index * 8,
                    left: 780,
                    width: 140,
                    height: 1,
                    backgroundColor: layer.accentBorder,
                    opacity: interpolate(calloutSpring, [0, 1], [0, 0.6]),
                    transformOrigin: 'left center',
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Telemetry Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 36,
          left: 96,
          right: 96,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: isLight ? '1px solid rgba(0,0,0,0.08)' : '1px solid rgba(255,255,255,0.08)',
          paddingTop: 16,
          fontSize: 12,
          fontWeight: 700,
          color: theme.textMuted,
          letterSpacing: 1.5,
          textTransform: 'uppercase',
        }}
      >
        <span>DYNAMIC Z-AXIS SEPARATION · SPRING PHYSICS</span>
        <span style={{ color: theme.accent }}>DREAMS UNTOLD PRECISION TEARDOWN</span>
      </div>
    </div>
  );
};

// Aliased export for compatibility with both naming conventions
export const HardwareTeardownExplodedView = MSeriesArchitectureExploded;
