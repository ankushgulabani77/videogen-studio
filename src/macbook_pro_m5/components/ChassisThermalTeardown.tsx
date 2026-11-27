import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPR } from '../../shared/motion';
import { AppleLogo } from './BrandLogos';

export interface ChassisThermalTeardownProps {
  startFrame?: number;
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * ChassisThermalTeardown
 * 
 * Dave2D-style minimalist lower-third telemetry card for Chassis Weight Drop & OLED Thermal Protection.
 * - Docked at bottom: 180px (clears 160px CC zone)
 * - Screen occupancy < 18% (1180px x 140px)
 * - Large legible mobile numbers (48px)
 * - Zero neon glow, matte dark frosted backing
 */
export const ChassisThermalTeardown: React.FC<ChassisThermalTeardownProps> = ({
  startFrame = 0,
  durationInFrames = 120,
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // Entrance spring
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: SPR.calm,
  });

  // Exit transition (last 16 frames)
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(localFrame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const translateY = interpolate(enterSpring, [0, 1], [35, 0]) + exitProgress * 25;
  const opacity = interpolate(enterSpring, [0, 0.4, 1], [0, 0.8, 1]) * (1 - exitProgress);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        opacity,
        width: 1180,
        height: 140,
        backgroundColor: 'rgba(8, 12, 22, 0.88)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: 20,
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 40px',
        zIndex: 30,
        pointerEvents: 'none',
        ...style,
      }}
    >
      {/* Brand Anchor */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, borderRight: '1px solid rgba(255, 255, 255, 0.1)', paddingRight: 32 }}>
        <AppleLogo size={38} color="#FFFFFF" />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 20, color: '#FFFFFF', letterSpacing: 1 }}>
            CHASSIS SURGERY
          </span>
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: 13, color: '#94A3B8', letterSpacing: 1 }}>
            THERMAL & WEIGHT REDESIGN
          </span>
        </div>
      </div>

      {/* Metric 1: Weight Drop */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
          <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 48, color: '#10B981', letterSpacing: 1 }}>
            -0.6
          </span>
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 16, color: '#10B981' }}>
            LBS
          </span>
        </div>
        <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 12, color: 'rgba(255,255,255,0.7)', letterSpacing: 1 }}>
          3.0 LBS (14") / 4.1 LBS (16")
        </span>
      </div>

      {/* Metric 2: Sunken Rubber Feet */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
          <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 48, color: '#38BDF8', letterSpacing: 1 }}>
            FLUSH
          </span>
        </div>
        <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 12, color: 'rgba(255,255,255,0.7)', letterSpacing: 1 }}>
          CNC RECESSED RUBBER FEET
        </span>
      </div>

      {/* Metric 3: Relocated Thermal Exhaust */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
          <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 48, color: '#EF4444', letterSpacing: 1 }}>
            0°C
          </span>
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 14, color: '#94A3B8' }}>
            ON CHIN
          </span>
        </div>
        <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 12, color: 'rgba(255,255,255,0.7)', letterSpacing: 1 }}>
          EXHAUST MOVED TO KEYBOARD
        </span>
      </div>
    </div>
  );
};
