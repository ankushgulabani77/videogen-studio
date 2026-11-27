import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface HookCounterProps {
  startFrame: number;
  topLabel: string;
  bigNumber: string;
  bottomLabel: string;
  accentColor?: string;
  numberColor?: string;
}

export const HookCounter: React.FC<HookCounterProps> = ({
  startFrame,
  topLabel,
  bigNumber,
  bottomLabel,
  accentColor = '#b5453a',
  numberColor = '#ffffff',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Top label types in character by character
  const charCount = Math.floor(
    interpolate(
      frame,
      [startFrame, startFrame + 20],
      [0, topLabel.length],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      }
    )
  );
  const visibleLabel = topLabel.slice(0, charCount);
  // Cursor blink
  const cursorVisible =
    charCount < topLabel.length ||
    Math.floor((frame - startFrame) / 8) % 2 === 0;

  // Big number slams in
  const numDriver = Math.max(0, frame - (startFrame + 18));
  const numSpring = spring({
    frame: numDriver,
    fps,
    config: { damping: 7, stiffness: 480, mass: 0.6 },
  });
  const numScale = interpolate(numSpring, [0, 1], [0.2, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const numOpacity = interpolate(numSpring, [0, 0.08], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const numRotate = interpolate(numSpring, [0, 0.3, 0.7, 1], [-2, 1, -0.3, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Shockwave
  const shockScale = interpolate(
    frame,
    [startFrame + 20, startFrame + 42],
    [0.8, 5],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );
  const shockOpacity = interpolate(
    frame,
    [startFrame + 20, startFrame + 42],
    [0.4, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Impact flash
  const flashOpacity = interpolate(
    frame,
    [startFrame + 20, startFrame + 23, startFrame + 32],
    [0, 0.7, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Bottom label wipe in
  const bottomWipe = interpolate(
    frame,
    [startFrame + 30, startFrame + 46],
    [0, 100],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );

  // Red underline grows
  const underlineWidth = interpolate(
    frame,
    [startFrame + 24, startFrame + 44],
    [0, 280],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );

  // ── ADD: Shimmer sweep on bigNumber (after frame startFrame+22) ──
  const shimmerActive = frame >= startFrame + 22;
  const shimmerCycleFrame = shimmerActive
    ? (frame - (startFrame + 22)) % 90
    : 0;
  const shimmerX = interpolate(
    shimmerCycleFrame,
    [0, 60],
    [-400, 1200],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── ADD: Chromatic aberration on slam impact (frames startFrame+20 to startFrame+24) ──
  const isChromaticFrame =
    frame >= startFrame + 20 && frame <= startFrame + 24;

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      {/* Deep radial backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(0,0,0,0.75) 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Shockwave ring */}
      <div
        style={{
          position: 'absolute',
          width: 240,
          height: 120,
          border: `2px solid ${accentColor}`,
          transform: `scale(${shockScale})`,
          opacity: shockOpacity,
          pointerEvents: 'none',
        }}
      />

      {/* Impact flash */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#ffffff',
          opacity: flashOpacity,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Top typewriter label */}
        <div
          style={{
            fontFamily: '"IBM Plex Mono", "Courier New", monospace',
            fontSize: 34,
            fontWeight: 600,
            color: accentColor,
            letterSpacing: '5px',
            textTransform: 'uppercase',
            marginBottom: 24,
            minHeight: 40,
            textShadow: '0 4px 20px rgba(0,0,0,0.9)',
          }}
        >
          {visibleLabel}
          {cursorVisible && (
            <span
              style={{
                display: 'inline-block',
                width: 12,
                height: 20,
                backgroundColor: accentColor,
                marginLeft: 3,
                verticalAlign: 'middle',
              }}
            />
          )}
        </div>

        {/* Big number */}
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            {isChromaticFrame && (
              <>
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                  fontSize: 200, fontWeight: 900, letterSpacing: '-10px', lineHeight: 0.85,
                  color: 'rgba(255,50,50,0.5)',
                  mixBlendMode: 'screen',
                  transform: `scale(${numScale}) rotate(${numRotate}deg) translateX(3px)`,
                  transformOrigin: 'center center',
                  textAlign: 'center',
                }}>
                  {bigNumber}
                </div>
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                  fontSize: 200, fontWeight: 900, letterSpacing: '-10px', lineHeight: 0.85,
                  color: 'rgba(50,255,220,0.5)',
                  mixBlendMode: 'screen',
                  transform: `scale(${numScale}) rotate(${numRotate}deg) translateX(-3px)`,
                  transformOrigin: 'center center',
                  textAlign: 'center',
                }}>
                  {bigNumber}
                </div>
              </>
            )}

            <span
              style={{
                fontFamily:
                  'Inter, Helvetica Neue, Helvetica, Arial, sans-serif',
                fontWeight: 900,
                fontSize: 200,
                color: numberColor,
                letterSpacing: '-10px',
                lineHeight: 0.85,
                display: 'block',
                textAlign: 'center',
                transform: `scale(${numScale}) rotate(${numRotate}deg)`,
                transformOrigin: 'center center',
                opacity: numOpacity,
                textShadow: `0 8px 80px rgba(0,0,0,0.95), 0 0 120px ${accentColor}15`,
              }}
            >
              {bigNumber}
            </span>

            {shimmerActive && (
              <span style={{
                position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                display: 'block',
                fontSize: 200,
                fontWeight: 900,
                letterSpacing: '-10px',
                lineHeight: 0.85,
                textAlign: 'center',
                transform: `scale(${numScale}) rotate(${numRotate}deg)`,
                transformOrigin: 'center center',
                background: `linear-gradient(
                  105deg,
                  transparent 25%,
                  rgba(255,255,255,0.45) 50%,
                  transparent 75%
                )`,
                backgroundSize: '600px 100%',
                backgroundPositionX: `${shimmerX}px`,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                pointerEvents: 'none',
              }}>
                {bigNumber}
              </span>
            )}
          </div>

          {/* Accent underline */}
          <div
            style={{
              position: 'absolute',
              bottom: -8,
              left: '50%',
              transform: 'translateX(-50%)',
              width: underlineWidth,
              height: 5,
              backgroundColor: accentColor,
              boxShadow: `0 0 24px ${accentColor}70`,
            }}
          />
        </div>

        {/* Bottom label */}
        <div
          style={{
            fontFamily: '"IBM Plex Mono", "Courier New", monospace',
            fontSize: 34,
            fontWeight: 600,
            color: '#8a9ab0',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginTop: 40,
            clipPath: `inset(0 ${100 - bottomWipe}% 0 0)`,
            textShadow: '0 4px 20px rgba(0,0,0,0.9)',
          }}
        >
          {bottomLabel}
        </div>
      </div>
    </AbsoluteFill>
  );
};
