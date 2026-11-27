import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface RetentionHookProps {
  startFrame: number;
  questionText: string;
  answerText: string;
  accentColor?: string;
}

export const RetentionHook: React.FC<RetentionHookProps> = ({
  startFrame,
  questionText,
  answerText,
  accentColor = '#c8a24d',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Question fades in
  const questionOpacity = interpolate(
    frame,
    [startFrame, startFrame + 12],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const questionY = interpolate(
    frame,
    [startFrame, startFrame + 12],
    [16, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );

  // Answer slams in later
  const answerDriver = Math.max(0, frame - (startFrame + 28));
  const answerSpring = spring({
    frame: answerDriver,
    fps,
    config: { damping: 10, stiffness: 420, mass: 0.55 },
  });
  const answerScale = interpolate(answerSpring, [0, 1], [0.5, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const answerOpacity = interpolate(answerSpring, [0, 0.12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Scanning bar that sweeps across question text
  const scanX = interpolate(
    frame,
    [startFrame + 4, startFrame + 24],
    [-5, 110],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );
  const scanOpacity = interpolate(
    frame,
    [startFrame + 4, startFrame + 10, startFrame + 22, startFrame + 26],
    [0, 0.8, 0.8, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Answer flash
  const answerFlash = interpolate(
    frame,
    [startFrame + 28, startFrame + 31, startFrame + 40],
    [0, 0.5, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Progress bar: "This video explains it"
  const progressW = interpolate(
    frame,
    [startFrame + 38, startFrame + 55],
    [0, 100],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );
  const progressOpacity = interpolate(
    frame,
    [startFrame + 36, startFrame + 44],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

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
      {/* Depth panel */}
      <div
        style={{
          position: 'absolute',
          inset: '25% 8%',
          background:
            'linear-gradient(135deg, rgba(5,5,10,0.72) 0%, rgba(5,5,10,0.45) 100%)',
          border: '1px solid rgba(255,255,255,0.04)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 32,
          maxWidth: 1100,
          padding: '0 60px',
        }}
      >
        {/* Question */}
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            opacity: questionOpacity,
            transform: `translateY(${questionY}px)`,
          }}
        >
          {/* Scan line */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${scanX}%`,
              width: 3,
              backgroundColor: accentColor,
              boxShadow: `0 0 20px ${accentColor}`,
              opacity: scanOpacity,
              zIndex: 3,
            }}
          />
          <span
            style={{
              fontFamily: '"IBM Plex Mono", "Courier New", monospace',
              fontSize: 40,
              fontWeight: 600,
              color: '#8a9ab0',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              textAlign: 'center',
              display: 'block',
              textShadow: '0 4px 20px rgba(0,0,0,0.95)',
            }}
          >
            {questionText}
          </span>
        </div>

        {/* Answer */}
        <div
          style={{
            position: 'relative',
            transform: `scale(${answerScale})`,
            transformOrigin: 'center center',
            opacity: answerOpacity,
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: '-30px -50px',
              background: `radial-gradient(ellipse, ${accentColor}25 0%, transparent 70%)`,
              opacity: answerFlash,
              pointerEvents: 'none',
            }}
          />
          <span
            style={{
              fontFamily:
                'Inter, Helvetica Neue, Helvetica, Arial, sans-serif',
              fontWeight: 900,
              fontSize: 120,
              color: '#f0f4f8',
              letterSpacing: '-0.05em',
              lineHeight: 1.0,
              textAlign: 'center',
              display: 'block',
              textShadow: '0 8px 60px rgba(0,0,0,0.98), 0 4px 20px rgba(0,0,0,0.9)',
              position: 'relative',
              zIndex: 1,
            }}
          >
            {answerText}
          </span>
        </div>

        {/* CTA progress bar */}
        <div
          style={{
            opacity: progressOpacity,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div
            style={{
              width: 400,
              height: 2,
              backgroundColor: 'rgba(255,255,255,0.08)',
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                height: '100%',
                width: `${progressW}%`,
                background: `linear-gradient(90deg, ${accentColor}60, ${accentColor})`,
                boxShadow: `0 0 12px ${accentColor}40`,
              }}
            />
          </div>
          <span
            style={{
              fontFamily: '"IBM Plex Mono", "Courier New", monospace',
              fontSize: 15,
              color: '#8a9ab0',
              letterSpacing: '3px',
              textTransform: 'uppercase',
            }}
          >
            This video explains everything
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
