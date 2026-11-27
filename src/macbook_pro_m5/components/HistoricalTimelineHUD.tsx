import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPR } from '../../shared/motion';
import { AppleLogo } from './BrandLogos';

export interface HistoricalTimelineHUDProps {
  startFrame?: number;
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * HistoricalTimelineHUD
 * 
 * Provides clear historical motion graphics context for Scene 01 so viewers
 * immediately understand whether the archival footage playing is from 2016,
 * 1999–2015, or the present 2026 launch.
 * 
 * Features 3 progressive historical phases:
 * - Phase 1 (0 to 571f / 12.0s to 31.0s): 2016 Touch Bar Introduction & 2021 Developer Backlash Removal
 * - Phase 2 (571 to 953f / 31.0s to 43.8s): 1999–2015 Iconic Glowing Logo Era & 2016 Removal
 * - Phase 3 (953 to 1339f / 43.8s to 56.6s): October 2026 PROLED XDR Hardware Architecture
 */
export const HistoricalTimelineHUD: React.FC<HistoricalTimelineHUDProps> = ({
  startFrame = 0,
  durationInFrames = 1339,
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // Determine current historical phase
  let phase = 1;
  let phaseLocalFrame = localFrame;
  let phaseDuration = 571;

  if (localFrame < 571) {
    phase = 1;
    phaseLocalFrame = localFrame;
    phaseDuration = 571;
  } else if (localFrame < 953) {
    phase = 2;
    phaseLocalFrame = localFrame - 571;
    phaseDuration = 382;
  } else {
    phase = 3;
    phaseLocalFrame = localFrame - 953;
    phaseDuration = 386;
  }

  // Phase entrance and exit spring
  const enterProgress = spring({
    frame: phaseLocalFrame,
    fps,
    config: SPR.calm,
  });

  const exitStart = Math.max(0, phaseDuration - 14);
  const exitProgress = interpolate(phaseLocalFrame, [exitStart, phaseDuration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const translateY = interpolate(enterProgress, [0, 1], [24, 0]) + exitProgress * 18;
  const opacity = interpolate(enterProgress, [0, 0.3, 1], [0, 0.8, 1]) * (1 - exitProgress);

  const appleFont = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", sans-serif';

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        opacity,
        width: 1220,
        height: 126,
        backgroundColor: 'rgba(16, 20, 28, 0.92)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: 20,
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        backdropFilter: 'blur(20px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 32px',
        zIndex: 35,
        pointerEvents: 'none',
        ...style,
      }}
    >
      {/* Brand & Archival Event Anchor */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, borderRight: '1px solid rgba(255, 255, 255, 0.12)', paddingRight: 24 }}>
        <AppleLogo size={36} color="#FFFFFF" />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span
            style={{
              fontFamily: appleFont,
              fontWeight: 700,
              fontSize: 12,
              letterSpacing: '0.08em',
              color: phase === 1 ? '#F59E0B' : phase === 2 ? '#38BDF8' : '#34D399',
              textTransform: 'uppercase',
            }}
          >
            {phase === 1 && 'Apple Archive · October 2016'}
            {phase === 2 && 'Apple Archive · 1999 – 2015'}
            {phase === 3 && 'Apple Special Event · October 2026'}
          </span>
          <span
            style={{
              fontFamily: appleFont,
              fontWeight: 700,
              fontSize: 22,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
            }}
          >
            {phase === 1 && 'The Touch Bar Experiment'}
            {phase === 2 && 'The Iconic Glowing Logo'}
            {phase === 3 && 'MacBook Pro PROLED XDR'}
          </span>
        </div>
      </div>

      {/* Center Historical Timeline Strip */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        {phase === 1 && (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontFamily: appleFont, fontWeight: 700, fontSize: 26, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                2016
              </span>
              <span style={{ fontFamily: appleFont, fontWeight: 600, fontSize: 11, color: '#94A3B8', letterSpacing: '0.04em' }}>
                INTRODUCED
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', color: '#EF4444', fontSize: 18, fontWeight: 700 }}>
              ➔
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontFamily: appleFont, fontWeight: 700, fontSize: 26, color: '#EF4444', letterSpacing: '-0.02em' }}>
                2021
              </span>
              <span style={{ fontFamily: appleFont, fontWeight: 600, fontSize: 11, color: '#EF4444', letterSpacing: '0.04em' }}>
                KILLED BY POPULAR DEMAND
              </span>
            </div>
          </>
        )}

        {phase === 2 && (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontFamily: appleFont, fontWeight: 700, fontSize: 26, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                16 Years
              </span>
              <span style={{ fontFamily: appleFont, fontWeight: 600, fontSize: 11, color: '#94A3B8', letterSpacing: '0.04em' }}>
                DISPLAY BACKLIGHT GLOW
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', color: '#F59E0B', fontSize: 18, fontWeight: 700 }}>
              ➔
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontFamily: appleFont, fontWeight: 700, fontSize: 26, color: '#F59E0B', letterSpacing: '-0.02em' }}>
                2016
              </span>
              <span style={{ fontFamily: appleFont, fontWeight: 600, fontSize: 11, color: '#F59E0B', letterSpacing: '0.04em' }}>
                REMOVED FOR THIN LID
              </span>
            </div>
          </>
        )}

        {phase === 3 && (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontFamily: appleFont, fontWeight: 700, fontSize: 26, color: '#34D399', letterSpacing: '-0.02em' }}>
                Tandem OLED
              </span>
              <span style={{ fontFamily: appleFont, fontWeight: 600, fontSize: 11, color: '#34D399', letterSpacing: '0.04em' }}>
                IN-CELL TOUCH SENSORS
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', color: '#38BDF8', fontSize: 18, fontWeight: 700 }}>
              +
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontFamily: appleFont, fontWeight: 700, fontSize: 26, color: '#38BDF8', letterSpacing: '-0.02em' }}>
                Rear Micro-OLED
              </span>
              <span style={{ fontFamily: appleFont, fontWeight: 600, fontSize: 11, color: '#38BDF8', letterSpacing: '0.04em' }}>
                INDEPENDENT GLOWING LOGO
              </span>
            </div>
          </>
        )}
      </div>

      {/* Contextual Technical Fact Strip */}
      <div
        style={{
          borderLeft: '1px solid rgba(255, 255, 255, 0.12)',
          paddingLeft: 24,
          display: 'flex',
          flexDirection: 'column',
          maxWidth: 320,
        }}
      >
        <span style={{ fontFamily: appleFont, fontWeight: 600, fontSize: 12, color: '#E2E8F0', lineHeight: 1.4 }}>
          {phase === 1 && 'Replaced physical Esc key with OLED strip. Removed in M1 Pro redesign after massive developer backlash.'}
          {phase === 2 && 'Classic white lid glow was completely dark for a decade across all M-series unibodies.'}
          {phase === 3 && 'Re-engineered from scratch with stiffened dual-cam hinge and ambient light sensor synchronization.'}
        </span>
      </div>
    </div>
  );
};
