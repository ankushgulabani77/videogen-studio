import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill } from 'remotion';

export interface HundredDollarLoopProps {
  enterFrame?: number;
}

export const HundredDollarLoop: React.FC<HundredDollarLoopProps> = ({ enterFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < enterFrame) {
    return null;
  }

  const relFrame = Math.max(0, frame - enterFrame);
  const loopFrame = relFrame % 120;

  // Bill animation (120-frame loop using frame % 120):
  // f=0–55: bill moves left (x=410) to right (x=1530), top stays at 520
  // f=55–60: bill at right, right hand scales 1→1.15→1 (spring bounce)
  // f=60–115: bill moves right (1530) back to left (410)
  // f=115–120: left hand scales 1→1.15→1
  let billLeft = 410;
  if (loopFrame < 55) {
    billLeft = interpolate(loopFrame, [0, 55], [410, 1530], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else if (loopFrame < 60) {
    billLeft = 1530;
  } else if (loopFrame < 115) {
    billLeft = interpolate(loopFrame, [60, 115], [1530, 410], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else {
    billLeft = 410;
  }

  // Hand scale bounces:
  let rightHandScale = 1;
  if (loopFrame >= 55 && loopFrame < 60) {
    rightHandScale = interpolate(loopFrame, [55, 57.5, 60], [1, 1.15, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  let leftHandScale = 1;
  if (loopFrame >= 115 && loopFrame < 120) {
    leftHandScale = interpolate(loopFrame, [115, 117.5, 120], [1, 1.15, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  // Labels fade in/out with interpolate
  const label1Opacity = interpolate(loopFrame, [0, 6, 49, 55], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const label2Opacity = interpolate(loopFrame, [60, 66, 109, 115], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Entry spring for top pill
  const pillSpring = spring({
    frame: relFrame,
    fps,
    config: { damping: 15, mass: 0.8, stiffness: 100 },
  });
  const pillTranslateY = interpolate(pillSpring, [0, 1], [-20, 0]);
  const pillOpacity = interpolate(pillSpring, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: 'transparent', overflow: 'hidden' }}>
      {/* Top Center Label Pill (y=180) */}
      <div
        style={{
          position: 'absolute',
          top: 180,
          left: '50%',
          transform: `translateX(-50%) translateY(${pillTranslateY}px)`,
          opacity: pillOpacity,
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: '6px solid #FF6B4A',
          borderRadius: 20,
          boxShadow: 'none',
          padding: '10px 28px',
          color: '#FFFFFF',
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: '0.06em',
          textShadow: '0 1px 2px rgba(0,0,0,0.4)',
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10,
        }}
      >
        HOW AI REVENUE IS BEING COUNTED
      </div>

      {/* Arrow direction label 1: You give → your friend */}
      <div
        style={{
          position: 'absolute',
          top: 460,
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: label1Opacity,
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: '4px solid #FF6B4A',
          borderRadius: 12,
          padding: '6px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          color: '#FF6B4A',
          fontSize: 16,
          fontWeight: 700,
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          textShadow: '0 1px 2px rgba(0,0,0,0.4)',
          boxShadow: 'none',
          pointerEvents: 'none',
        }}
      >
        <span>You give</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF6B4A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
        <span>your friend</span>
      </div>

      {/* Arrow direction label 2: Friend buys → from YOUR store */}
      <div
        style={{
          position: 'absolute',
          top: 460,
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: label2Opacity,
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: '4px solid #FF6B4A',
          borderRadius: 12,
          padding: '6px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          color: '#FFFFFF',
          fontSize: 16,
          fontWeight: 700,
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          textShadow: '0 2px 10px rgba(0,0,0,0.85)',
          boxShadow: 'none',
          pointerEvents: 'none',
        }}
      >
        <span>Friend buys</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
        <span>from YOUR store</span>
      </div>

      {/* Left Hand SVG (left: 340, top: 490) */}
      <div
        style={{
          position: 'absolute',
          left: 340,
          top: 490,
          width: 70,
          height: 90,
          transform: `scale(${leftHandScale})`,
          transformOrigin: 'center center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg viewBox="0 0 60 80" width="70" height="90">
          <rect x="10" y="30" width="40" height="45" rx="8" fill="rgba(255,255,255,0.9)" />
          <rect x="15" y="15" width="9" height="22" rx="4" fill="rgba(255,255,255,0.9)" />
          <rect x="26" y="10" width="9" height="25" rx="4" fill="rgba(255,255,255,0.9)" />
          <rect x="37" y="13" width="9" height="22" rx="4" fill="rgba(255,255,255,0.9)" />
        </svg>
      </div>

      {/* Right Hand SVG (left: 1500, top: 490) */}
      <div
        style={{
          position: 'absolute',
          left: 1500,
          top: 490,
          width: 70,
          height: 90,
          transform: `scale(${rightHandScale}) scaleX(-1)`,
          transformOrigin: 'center center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg viewBox="0 0 60 80" width="70" height="90">
          <rect x="10" y="30" width="40" height="45" rx="8" fill="rgba(255,255,255,0.9)" />
          <rect x="15" y="15" width="9" height="22" rx="4" fill="rgba(255,255,255,0.9)" />
          <rect x="26" y="10" width="9" height="25" rx="4" fill="rgba(255,255,255,0.9)" />
          <rect x="37" y="13" width="9" height="22" rx="4" fill="rgba(255,255,255,0.9)" />
        </svg>
      </div>

      {/* $100 Bill */}
      <div
        style={{
          position: 'absolute',
          left: billLeft,
          top: 520,
          width: 110,
          height: 65,
          backgroundColor: '#10B981',
          borderRadius: 8,
          border: '2px solid rgba(255, 255, 255, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'none',
        }}
      >
        <span
          style={{
            fontSize: 28,
            fontWeight: 900,
            color: '#FFFFFF',
            textShadow: '0 2px 10px rgba(0,0,0,0.85)',
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            letterSpacing: '0.04em',
          }}
        >
          $100
        </span>
      </div>
    </AbsoluteFill>
  );
};
