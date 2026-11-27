import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, staticFile, Audio } from 'remotion';

interface RivalrySplitScreenProps {
  leftTitle?: string;
  leftSub?: string;
  leftTag?: string;
  rightTitle?: string;
  rightSub?: string;
  rightTag?: string;
  delay?: number;
  duration?: number;
}

export const RivalrySplitScreen: React.FC<RivalrySplitScreenProps> = ({
  leftTitle = 'OLD PARADIGM',
  leftSub = 'Passive prompts · Single turn · Session resets',
  leftTag = 'LEGACY ARCHITECTURE',
  rightTitle = 'AUTONOMOUS AGENT',
  rightSub = '24/7 background loop · OS execution · Tollbooth monetization',
  rightTag = 'META MUSE PARADIGM',
  delay = 0,
  duration = 240,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  if (frame < delay) return null;

  // Exit transition in final 15 frames
  const exitStart = delay + duration - 15;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const exitScale = interpolate(exitProgress, [0, 1], [1, 1.03]);

  const splitProgress = interpolate(entrance, [0, 1], [0, 50]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]) * exitOpacity;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        zIndex: 20,
        opacity,
        transform: `scale(${exitScale})`,
        backgroundColor: '#050811',
      }}
    >
      {frame === delay && (
        <Audio src={staticFile('stargate/audio/sub_impact.wav')} volume={0.4} />
      )}

      {/* LEFT HALF */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: `${splitProgress}%`,
          height: '100%',
          overflow: 'hidden',
          borderRight: '2px solid rgba(239, 68, 68, 0.6)',
          backgroundColor: '#080d1a',
          backgroundImage: `
            radial-gradient(circle at 20% 30%, rgba(220, 38, 38, 0.15) 0%, transparent 60%),
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 40px 40px, 40px 40px',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 80px 0 100px',
            gap: 20,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              alignSelf: 'flex-start',
              backgroundColor: 'rgba(239, 68, 68, 0.18)',
              border: '1px solid rgba(239, 68, 68, 0.45)',
              padding: '6px 16px',
              borderRadius: 8,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: '#EF4444',
                boxShadow: '0 0 10px #EF4444',
              }}
            />
            <span
              style={{
                color: '#FCA5A5',
                fontSize: 12,
                fontWeight: 900,
                letterSpacing: '2px',
                fontFamily: 'Space Mono, monospace',
                textTransform: 'uppercase',
              }}
            >
              {leftTag}
            </span>
          </div>

          <div
            style={{
              color: '#FFFFFF',
              fontSize: 48,
              fontWeight: 900,
              fontFamily: 'Inter, sans-serif',
              lineHeight: 1.1,
              letterSpacing: '-1px',
              textShadow: '0 4px 20px rgba(0,0,0,0.8)',
            }}
          >
            {leftTitle}
          </div>

          <div
            style={{
              color: 'rgba(255, 255, 255, 0.72)',
              fontSize: 20,
              fontWeight: 500,
              lineHeight: 1.4,
              fontFamily: 'Inter, sans-serif',
              maxWidth: 620,
            }}
          >
            {leftSub}
          </div>

          <div
            style={{
              marginTop: 15,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 20px',
              borderRadius: 10,
              backgroundColor: 'rgba(0, 0, 0, 0.4)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              width: 'fit-content',
            }}
          >
            <span style={{ color: '#EF4444', fontSize: 13, fontFamily: 'Space Mono, monospace', fontWeight: 700 }}>
              LIMITATION:
            </span>
            <span style={{ color: '#E2E8F0', fontSize: 14, fontFamily: 'Inter, sans-serif' }}>
              Requires active human attendance & continuous prompt iterations
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT HALF */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: `${splitProgress}%`,
          height: '100%',
          overflow: 'hidden',
          borderLeft: '2px solid rgba(56, 189, 248, 0.6)',
          backgroundColor: '#060f1d',
          backgroundImage: `
            radial-gradient(circle at 80% 30%, rgba(56, 189, 248, 0.15) 0%, transparent 60%),
            linear-gradient(rgba(56, 189, 248, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(56, 189, 248, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 40px 40px, 40px 40px',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 100px 0 80px',
            gap: 20,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              alignSelf: 'flex-start',
              backgroundColor: 'rgba(56, 189, 248, 0.18)',
              border: '1px solid rgba(56, 189, 248, 0.45)',
              padding: '6px 16px',
              borderRadius: 8,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: '#38BDF8',
                boxShadow: '0 0 10px #38BDF8',
              }}
            />
            <span
              style={{
                color: '#38BDF8',
                fontSize: 12,
                fontWeight: 900,
                letterSpacing: '2px',
                fontFamily: 'Space Mono, monospace',
                textTransform: 'uppercase',
              }}
            >
              {rightTag}
            </span>
          </div>

          <div
            style={{
              color: '#FFFFFF',
              fontSize: 48,
              fontWeight: 900,
              fontFamily: 'Inter, sans-serif',
              lineHeight: 1.1,
              letterSpacing: '-1px',
              textShadow: '0 4px 20px rgba(0,0,0,0.8)',
            }}
          >
            {rightTitle}
          </div>

          <div
            style={{
              color: 'rgba(255, 255, 255, 0.85)',
              fontSize: 20,
              fontWeight: 500,
              lineHeight: 1.4,
              fontFamily: 'Inter, sans-serif',
              maxWidth: 620,
            }}
          >
            {rightSub}
          </div>

          <div
            style={{
              marginTop: 15,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 20px',
              borderRadius: 10,
              backgroundColor: 'rgba(56, 189, 248, 0.08)',
              border: '1px solid rgba(56, 189, 248, 0.25)',
              width: 'fit-content',
            }}
          >
            <span style={{ color: '#38BDF8', fontSize: 13, fontFamily: 'Space Mono, monospace', fontWeight: 700 }}>
              SUPERPOWER:
            </span>
            <span style={{ color: '#E0F2FE', fontSize: 14, fontFamily: 'Inter, sans-serif' }}>
              Autonomous browser execution, background API calls & automated checkout
            </span>
          </div>
        </div>
      </div>

      {/* CENTER CLASH EMBLEM */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          backgroundColor: '#060C1A',
          border: '2px solid rgba(255, 255, 255, 0.8)',
          borderRadius: '50%',
          width: 80,
          height: 80,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 35px rgba(255, 107, 74, 0.6), 0 0 50px rgba(56, 189, 248, 0.6)',
          zIndex: 30,
        }}
      >
        <span
          style={{
            color: '#FFFFFF',
            fontSize: 24,
            fontWeight: 900,
            fontFamily: 'Inter, sans-serif',
            letterSpacing: '1px',
          }}
        >
          VS
        </span>
      </div>
    </div>
  );
};
