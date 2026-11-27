import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Video, staticFile, Audio } from 'remotion';

interface RivalrySplitScreenProps {
  delay?: number;
  duration?: number;
}

export const RivalrySplitScreen: React.FC<RivalrySplitScreenProps> = ({
  delay = 0,
  duration = 170,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  if (frame < delay) return null;

  // Exit transition in final 15 frames
  const exitStart = delay + duration - 15;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const exitScale = interpolate(exitProgress, [0, 1], [1, 1.04]);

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
      }}
    >
      {frame === delay && (
        <Audio src={staticFile('stargate/audio/sub_impact.wav')} volume={0.5} />
      )}

      {/* LEFT HALF: Satya Nadella / Microsoft */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: `${splitProgress}%`,
          height: '100%',
          overflow: 'hidden',
          borderRight: '3px solid #38BDF8',
        }}
      >
        <Video
          src={staticFile('stargate/footage/nadella_cnbc.mp4')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            filter: 'contrast(1.1) brightness(0.85)',
          }}
          volume={0}
        />
        {/* Blue Gradient Tint */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to right, rgba(6, 12, 26, 0.8) 0%, rgba(14, 116, 144, 0.4) 100%)',
          }}
        />

        {/* Microsoft Label Card */}
        <div
          style={{
            position: 'absolute',
            top: 80,
            left: 70,
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          <div
            style={{
              backgroundColor: '#0284C7',
              color: '#FFFFFF',
              fontSize: 13,
              fontWeight: 900,
              padding: '4px 14px',
              borderRadius: 20,
              letterSpacing: '1px',
              textTransform: 'uppercase',
              alignSelf: 'flex-start',
            }}
          >
            MICROSOFT · $3.2 TRILLION
          </div>
          <div
            style={{
              color: '#FFFFFF',
              fontSize: 32,
              fontWeight: 900,
              fontFamily: 'Inter, sans-serif',
              textShadow: '0 2px 12px rgba(0,0,0,0.9)',
            }}
          >
            Satya Nadella
          </div>
          <div
            style={{
              color: '#38BDF8',
              fontSize: 18,
              fontWeight: 700,
              fontFamily: 'Inter, sans-serif',
              textShadow: '0 2px 8px rgba(0,0,0,0.8)',
            }}
          >
            Demand: "Azure Exclusive Forever"
          </div>
        </div>
      </div>

      {/* RIGHT HALF: Sam Altman / OpenAI */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: `${splitProgress}%`,
          height: '100%',
          overflow: 'hidden',
          borderLeft: '3px solid #FF6B4A',
        }}
      >
        <Video
          src={staticFile('stargate/footage/altman_senate.mp4')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            filter: 'contrast(1.1) brightness(0.85)',
          }}
          volume={0}
        />
        {/* Coral Gradient Tint */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to left, rgba(6, 12, 26, 0.8) 0%, rgba(220, 38, 38, 0.35) 100%)',
          }}
        />

        {/* OpenAI Label Card */}
        <div
          style={{
            position: 'absolute',
            top: 80,
            right: 70,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: 6,
          }}
        >
          <div
            style={{
              backgroundColor: '#FF6B4A',
              color: '#FFFFFF',
              fontSize: 13,
              fontWeight: 900,
              padding: '4px 14px',
              borderRadius: 20,
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            OPENAI · SAM ALTMAN
          </div>
          <div
            style={{
              color: '#FFFFFF',
              fontSize: 32,
              fontWeight: 900,
              fontFamily: 'Inter, sans-serif',
              textShadow: '0 2px 12px rgba(0,0,0,0.9)',
            }}
          >
            Sam Altman
          </div>
          <div
            style={{
              color: '#FF8A65',
              fontSize: 18,
              fontWeight: 700,
              fontFamily: 'Inter, sans-serif',
              textShadow: '0 2px 8px rgba(0,0,0,0.8)',
            }}
          >
            Action: Courted Oracle & SoftBank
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
          border: '2px solid #FFFFFF',
          borderRadius: '50%',
          width: 84,
          height: 84,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 30px rgba(255, 107, 74, 0.7), 0 0 50px rgba(56, 189, 248, 0.7)',
          zIndex: 30,
        }}
      >
        <span
          style={{
            color: '#FFFFFF',
            fontSize: 26,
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
