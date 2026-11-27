import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';
import { SPR } from '../../shared/motion';
import { AppleLogo } from '../../shared/BrandLogos';

export interface DisplayLayerInfo {
  id: string;
  name: string;
  thicknessMicrons: number;
  functionDesc: string;
  color: string;
  borderColor: string;
}

export interface DisplayLayerStackProps {
  theme?: MotionTheme;
  title?: string;
  subtitle?: string;
  layers?: DisplayLayerInfo[];
  durationInFrames?: number;
  style?: React.CSSProperties;
}

const DEFAULT_DISPLAY_LAYERS: DisplayLayerInfo[] = [
  {
    id: 'cover-glass',
    name: 'Nano-Texture Cover Glass',
    thicknessMicrons: 400,
    functionDesc: 'Anti-Reflective Micro-Etched Etch · Oleophobic Seal',
    color: 'rgba(224, 242, 254, 0.3)',
    borderColor: 'rgba(186, 230, 253, 0.8)',
  },
  {
    id: 'polarizer',
    name: 'Circular Polarizer & Touch Sensor',
    thicknessMicrons: 50,
    functionDesc: 'Ambient Light Suppression & Low-Latency Touch Grid',
    color: 'rgba(100, 116, 139, 0.35)',
    borderColor: 'rgba(148, 163, 184, 0.7)',
  },
  {
    id: 'tandem-top',
    name: 'Tandem Layer 2 (Top RGB Emitter)',
    thicknessMicrons: 120,
    functionDesc: 'Fluorescent High-Luminance Subpixels (800 Nits)',
    color: 'rgba(14, 165, 233, 0.45)',
    borderColor: 'rgba(56, 189, 248, 0.9)',
  },
  {
    id: 'cgl-junction',
    name: 'Charge Generation Layer (CGL)',
    thicknessMicrons: 20,
    functionDesc: 'Quantum Tunneling Interconnect Between Emitter Stacks',
    color: 'rgba(234, 179, 8, 0.5)',
    borderColor: 'rgba(250, 204, 21, 0.9)',
  },
  {
    id: 'tandem-bottom',
    name: 'Tandem Layer 1 (Bottom RGB Emitter)',
    thicknessMicrons: 120,
    functionDesc: 'Phosphorescent High-Efficiency Subpixels (800 Nits)',
    color: 'rgba(99, 102, 241, 0.45)',
    borderColor: 'rgba(129, 140, 248, 0.9)',
  },
  {
    id: 'ltpo-backplane',
    name: 'LTPO 3.0 Oxide TFT Backplane',
    thicknessMicrons: 80,
    functionDesc: '1Hz to 120Hz ProMotion Adaptive Frequency Gate',
    color: 'rgba(16, 185, 129, 0.45)',
    borderColor: 'rgba(52, 211, 153, 0.9)',
  },
  {
    id: 'substrate-spreader',
    name: 'Substrate & Graphite Heat Spreader',
    thicknessMicrons: 150,
    functionDesc: 'Ultra-Thin Flexible Polyimide & Thermal Dissipation Film',
    color: 'rgba(30, 41, 59, 0.7)',
    borderColor: 'rgba(71, 85, 105, 0.7)',
  },
];

export const DisplayLayerStack: React.FC<DisplayLayerStackProps> = ({
  theme = THEMES.appleKeynote,
  title = 'TANDEM OLED DISPLAY ARCHITECTURE',
  subtitle = 'MICROSCOPIC CROSS-SECTION & DUAL-STACK EMISSION MATRIX',
  layers = DEFAULT_DISPLAY_LAYERS,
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

  // Layer explosion spread spring
  const spreadSpring = spring({
    frame: frame - 10,
    fps,
    config: SPR.calm,
  });

  // Exit transition in final 16 frames
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Continuous orbital camera rotation
  const cameraYaw = interpolate(frame, [0, durationInFrames], [-16, 12], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cameraPitch = interpolate(frame, [0, durationInFrames], [20, 14], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cameraScale = interpolate(entrance, [0, 1], [0.88, 1.0]) * (1 - exitProgress * 0.05);
  const opacity = interpolate(entrance, [0, 0.4, 1], [0, 0.85, 1]) * (1 - exitProgress);
  const driftY = interpolate(frame, [0, durationInFrames], [12, -10]);

  // Photon emission upward wave
  const photonPulse = (frame * 3) % 180;

  // Total thickness calculation
  const totalMicrons = layers.reduce((acc, l) => acc + l.thicknessMicrons, 0);

  // Styling tokens
  const containerBg = isLight
    ? 'radial-gradient(ellipse at 50% 35%, #FFFFFF 0%, #EDEDF2 65%, #DFDFE6 100%)'
    : 'radial-gradient(ellipse at 50% 40%, rgba(20, 24, 38, 0.9) 0%, #0A0C10 85%)';

  const cardBacking = isLight ? 'rgba(255, 255, 255, 0.88)' : 'rgba(18, 22, 30, 0.88)';
  const cardBorder = isLight ? '1px solid rgba(0, 0, 0, 0.1)' : '1px solid rgba(255, 255, 255, 0.12)';
  const shadowStyle = isLight
    ? '0 16px 40px rgba(0, 0, 0, 0.08), 0 1px 1px rgba(255, 255, 255, 0.8) inset'
    : '0 20px 50px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.1) inset';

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

      {/* Header Bug */}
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
              background: 'rgba(56, 189, 248, 0.15)',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 1.2,
              color: '#38BDF8',
              textTransform: 'uppercase',
            }}
          >
            {(totalMicrons / 1000).toFixed(2)}MM TOTAL CALIPER
          </span>
        </div>
        <span style={{ fontSize: 13, fontWeight: 700, color: theme.textMuted, letterSpacing: 1.5 }}>
          {subtitle}
        </span>
      </div>

      {/* 3D Exploded Layer Stack Viewport */}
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
          {/* Render Stacked Display Layers */}
          {layers.map((layer, index) => {
            const spreadDistance = 58;
            const zDistance = (index - 3) * spreadDistance * spreadSpring;
            const yOffset = (index - 3) * 16 * spreadSpring;

            const calloutSpring = spring({
              frame: frame - (16 + index * 4),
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
                }}
              >
                {/* Physical Glass/Polymer Plate */}
                <div
                  style={{
                    position: 'absolute',
                    top: 50,
                    left: 90,
                    width: 680,
                    height: 380,
                    borderRadius: 18,
                    background: layer.color,
                    border: `2px solid ${layer.borderColor}`,
                    boxShadow: isLight
                      ? '0 16px 40px rgba(0, 0, 0, 0.12), inset 0 1px 2px rgba(255,255,255,0.4)'
                      : '0 24px 60px rgba(0, 0, 0, 0.8), inset 0 1px 2px rgba(255,255,255,0.2)',
                    backdropFilter: 'blur(8px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}
                >
                  {/* Subtle Grid or Emitter Pattern */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 12,
                      border: '1px dashed rgba(255, 255, 255, 0.15)',
                      borderRadius: 12,
                    }}
                  />

                  {/* Upward Photon Stream Arrows */}
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 800,
                      color: '#FFFFFF',
                      letterSpacing: 2,
                      textTransform: 'uppercase',
                      opacity: 0.9,
                      textAlign: 'center',
                    }}
                  >
                    {layer.name}
                  </div>
                </div>

                {/* Floating Telemetry Callout on Right */}
                <div
                  style={{
                    position: 'absolute',
                    top: 50 + index * 12,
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
                      {layer.thicknessMicrons} µm
                    </span>
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: theme.textMuted, marginTop: 2 }}>
                    {layer.functionDesc}
                  </div>
                </div>

                {/* Hairline Leader Line */}
                <div
                  style={{
                    position: 'absolute',
                    top: 90 + index * 10,
                    left: 770,
                    width: 140,
                    height: 1,
                    backgroundColor: layer.borderColor,
                    opacity: interpolate(calloutSpring, [0, 1], [0, 0.6]),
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
        <span>DUAL-STACK RGB EMISSION · 1,600 NITS SUSTAINED XDR</span>
        <span style={{ color: theme.accent }}>DREAMS UNTOLD OPTICAL BENCHMARKS</span>
      </div>
    </div>
  );
};
