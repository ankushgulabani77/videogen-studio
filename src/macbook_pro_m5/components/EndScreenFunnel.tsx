import React from 'react';
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPR } from '../../shared/motion';
import { VerifiedBadgeIcon, YouTubeBellIcon } from './BrandLogos';

export interface EndScreenFunnelProps {
  startFrame?: number;
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * EndScreenFunnel
 * 
 * High-conversion YouTube End Screen Funnel triggered during the final 25 seconds.
 * Provides designated slots for YouTube's native Next Video card and Channel Subscribe ring.
 */
export const EndScreenFunnel: React.FC<EndScreenFunnelProps> = ({
  startFrame = 0,
  durationInFrames = 750,
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: SPR.calm,
  });

  const opacity = interpolate(enterSpring, [0, 0.4, 1], [0, 0.8, 1]);
  const translateY = interpolate(enterSpring, [0, 1], [30, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: 'rgba(5, 8, 15, 0.75)',
        backdropFilter: 'blur(8px)',
        opacity,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '80px 100px',
        zIndex: 45,
        pointerEvents: 'none',
        ...style,
      }}
    >
      {/* Top Banner */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transform: `translateY(${translateY}px)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              overflow: 'hidden',
              border: '2px solid #38BDF8',
            }}
          >
            <Img
              src={staticFile('macbook_pro_m5/assets/images/channel_logo.png')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 24, color: '#FFFFFF' }}>
                DREAMS UNTOLD
              </span>
              <VerifiedBadgeIcon size={20} />
            </div>
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: 13, color: '#94A3B8', letterSpacing: 1 }}>
              INVESTIGATIVE TECH DOCUMENTARIES
            </span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 24px',
            backgroundColor: '#DC2626',
            borderRadius: 30,
            border: '1px solid rgba(255,255,255,0.2)',
          }}
        >
          <YouTubeBellIcon size={20} />
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 14, color: '#FFFFFF', letterSpacing: 1 }}>
            SUBSCRIBE FOR NEXT EPISODE
          </span>
        </div>
      </div>

      {/* Center Prompt & Native YouTube End Card Safe Zones */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px' }}>
        {/* Left Side: Native Channel Subscribe Circle Target with Prominent Channel Logo */}
        <div
          style={{
            width: 260,
            height: 260,
            borderRadius: '50%',
            border: '2px solid rgba(56, 189, 248, 0.6)',
            boxShadow: '0 0 35px rgba(56, 189, 248, 0.25), inset 0 0 20px rgba(56, 189, 248, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(12, 18, 32, 0.88)',
            padding: 16,
            gap: 8,
          }}
        >
          {/* Official Channel Avatar Logo */}
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: '50%',
              overflow: 'hidden',
              border: '3px solid #38BDF8',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.8), 0 0 20px rgba(56, 189, 248, 0.4)',
              backgroundColor: '#05080F',
            }}
          >
            <Img
              src={staticFile('macbook_pro_m5/assets/images/channel_logo.png')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* Channel Name */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 16, color: '#FFFFFF', letterSpacing: 0.5 }}>
              DREAMS UNTOLD
            </span>
            <VerifiedBadgeIcon size={16} />
          </div>

          {/* Subscribe Call-To-Action Pill */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '6px 16px',
              backgroundColor: '#DC2626',
              borderRadius: 20,
              boxShadow: '0 4px 14px rgba(220, 38, 38, 0.6)',
            }}
          >
            <YouTubeBellIcon size={14} />
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 12, color: '#FFFFFF', letterSpacing: 0.8 }}>
              SUBSCRIBE
            </span>
          </div>
        </div>

        {/* Right Side: Native YouTube Video Card Target */}
        <div
          style={{
            width: 680,
            height: 382,
            borderRadius: 20,
            border: '2px dashed rgba(250, 204, 21, 0.4)',
            backgroundColor: 'rgba(15, 23, 42, 0.5)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 30,
            gap: 12,
          }}
        >
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 14, color: '#FACC15', letterSpacing: 1.2 }}>
            UP NEXT: THE COMPETITOR
          </span>
          <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 32, color: '#FFFFFF', textAlign: 'center' }}>
            NVIDIA RTX SPARK SUPERCOMPUTER
          </span>
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: 14, color: '#94A3B8', textAlign: 'center' }}>
            Can Apple's M5 Max match desktop RTX 5090 compute? Click to watch.
          </span>
        </div>
      </div>

      {/* Bottom Legal / Editorial Notice */}
      <div style={{ textAlign: 'center' }}>
        <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: 13, color: 'rgba(255,255,255,0.4)', letterSpacing: 0.5 }}>
          © Dreams Untold · All Keynote & Review Materials Evaluated Under Fair Use for Journalistic Breakdown
        </span>
      </div>
    </div>
  );
};
