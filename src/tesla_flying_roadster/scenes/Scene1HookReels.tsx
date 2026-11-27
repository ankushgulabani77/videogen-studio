import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  OffthreadVideo,
  Audio,
  staticFile,
  interpolate,
  useCurrentFrame,
  spring,
} from 'remotion';
import { ZeroToSixtyTimer } from '../components/ZeroToSixtyTimer';
import { DreamsUntoldSubscribeHookBadge } from '../components/DreamsUntoldSubscribeHookBadge';
import { TeslaLogo, TESLA_TOKENS } from '../types';

export const SCENE_1_REELS_DURATION = 1740; // 58.0 seconds @ 30fps

export const Scene1HookReels: React.FC = () => {
  const frame = useCurrentFrame();

  const chyronSpring = spring({
    frame: frame - 135,
    fps: 30,
    config: { stiffness: 220, damping: 18 },
  });

  const chyronOpacity = interpolate(
    frame,
    [120, 140, 895, 915],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: TESLA_TOKENS.bgDark, width: 1080, height: 1920 }}>
      {/* PART A: INTRO THRUSTER TEASER (Frames 0 - 120) */}
      <Sequence from={0} durationInFrames={120}>
        <OffthreadVideo
          src={staticFile('tesla_flying_roadster/assets/footage/clip08_trailer_thruster_plume.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          startFrom={10}
        />
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 40%, rgba(9, 10, 12, 0.75) 100%)',
            pointerEvents: 'none',
          }}
        />
      </Sequence>

      {/* PART B: UNMUTED LAUNCH HOOK · ELON MUSK (Frames 120 - 915) */}
      <Sequence from={120} durationInFrames={795}>
        <OffthreadVideo
          src={staticFile('tesla_flying_roadster/assets/footage/clip01_launch_soundbite.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={1.0}
        />

        {/* Mobile Safe-Zone Responsive Chyron Badge: Centered, width 90%, top 200px */}
        <div
          style={{
            position: 'absolute',
            top: 200,
            left: '50%',
            transform: `translateX(-50%) translateY(${interpolate(chyronSpring, [0, 1], [-20, 0])}px)`,
            width: '90%',
            maxWidth: 960,
            opacity: chyronOpacity,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            padding: '16px 24px',
            backgroundColor: 'rgba(11, 14, 20, 0.92)',
            backdropFilter: 'blur(16px)',
            borderLeft: `4px solid ${TESLA_TOKENS.red}`,
            borderTop: '1px solid rgba(255, 255, 255, 0.15)',
            borderRight: '1px solid rgba(255, 255, 255, 0.15)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: 8,
            boxShadow: '0 12px 40px rgba(0,0,0,0.7)',
          }}
        >
          <TeslaLogo size={28} color={TESLA_TOKENS.red} />
          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
              textAlign: 'center',
            }}
          >
            OFFICIAL KEYNOTE · ELON MUSK (SPACEX MCGREGOR)
          </span>
        </div>
      </Sequence>

      {/* PART C: NARRATION VO HOOK & 0.81s TIMER (Frames 915 - 1740) */}
      <Sequence from={915} durationInFrames={825}>
        <Audio
          src={staticFile('tesla_flying_roadster/assets/audio/vo_act1_hook.mp3')}
          volume={1.0}
        />

        {/* Cut 1: Roadster Reveal */}
        <Sequence from={0} durationInFrames={400}>
          <OffthreadVideo
            src={staticFile('tesla_flying_roadster/assets/footage/clip04_roadster_reveal.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={30}
          />
        </Sequence>

        {/* Cut 2: Flying Ramp Stunt */}
        <Sequence from={400} durationInFrames={425}>
          <OffthreadVideo
            src={staticFile('tesla_flying_roadster/assets/footage/clip02_flying_ramp_stunt.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={20}
          />
        </Sequence>

        {/* Subtle dark gradient wash */}
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(180deg, rgba(9, 10, 12, 0.45) 0%, transparent 40%, rgba(9, 10, 12, 0.65) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Centered Mobile Safe-Zone HUD Container */}
        <div
          style={{
            position: 'absolute',
            bottom: 320,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '90%',
            maxWidth: 960,
          }}
        >
          <Sequence from={60} durationInFrames={135}>
            <div style={{ position: 'relative', width: '100%' }}>
              <ZeroToSixtyTimer />
            </div>
          </Sequence>
        </div>

        {/* Centered Channel Subscribe Request Hook Badge */}
        <div
          style={{
            position: 'absolute',
            top: 200,
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        >
          <Sequence from={230} durationInFrames={160}>
            <DreamsUntoldSubscribeHookBadge />
          </Sequence>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
