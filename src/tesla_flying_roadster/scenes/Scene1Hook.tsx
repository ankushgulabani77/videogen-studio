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

export const SCENE_1_DURATION = 2100; // 70.0 seconds @ 30fps

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();

  // Part A: Intro supersonic cold gas plume (frames 0 to 120 / 4s)
  // Part B: Unmuted Soundbite 1 · Elon Musk Peter Thiel Hook (frames 120 to 915 / 26.5s)
  // Part C: Narration VO Hook + ZeroToSixtyTimer (frames 915 to 2100 / 39.5s)

  // Broadcast chyron badge spring entrance for soundbite 1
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
    <AbsoluteFill style={{ backgroundColor: TESLA_TOKENS.bgDark }}>
      {/* ========================================================
          PART A: INTRO THRUSTER TEASER (Frames 0 - 120)
         ======================================================== */}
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

      {/* ========================================================
          PART B: UNMUTED LAUNCH HOOK · ELON MUSK (Frames 120 - 915)
          Official primary soundbite with normalized audio
         ======================================================== */}
      <Sequence from={120} durationInFrames={795}>
        <OffthreadVideo
          src={staticFile('tesla_flying_roadster/assets/footage/clip01_launch_soundbite.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={1.0}
        />

        {/* Official broadcast badge in top-left corner */}
        <div
          style={{
            position: 'absolute',
            top: 60,
            left: 70,
            opacity: chyronOpacity,
            transform: `translateY(${interpolate(chyronSpring, [0, 1], [-20, 0])}px)`,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '12px 22px',
            backgroundColor: 'rgba(11, 14, 20, 0.88)',
            backdropFilter: 'blur(12px)',
            borderLeft: `4px solid ${TESLA_TOKENS.red}`,
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            borderRight: '1px solid rgba(255, 255, 255, 0.12)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 4,
            boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
          }}
        >
          <TeslaLogo size={24} color={TESLA_TOKENS.red} />
          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: '0.12em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
            }}
          >
            OFFICIAL KEYNOTE · ELON MUSK (SPACEX MCGREGOR TEST FACILITY)
          </span>
        </div>
      </Sequence>

      {/* ========================================================
          PART C: NARRATION VO HOOK & 0.81s TIMER (Frames 915 - 2100)
         ======================================================== */}
      <Sequence from={915} durationInFrames={1185}>
        <Audio
          src={staticFile('tesla_flying_roadster/assets/audio/vo_act1_hook.mp3')}
          volume={1.0}
        />

        {/* Video Cut 1: Roadster Stage Reveal (Frames 0 to 600) -> 600 frames <= 1651 total OK! */}
        <Sequence from={0} durationInFrames={600}>
          <OffthreadVideo
            src={staticFile('tesla_flying_roadster/assets/footage/clip04_roadster_reveal.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={30}
          />
        </Sequence>

        {/* Video Cut 2: Vertical Flying Ramp Flight (Frames 600 to 1185) -> 585 frames <= 962 total OK! */}
        <Sequence from={600} durationInFrames={585}>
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
              'linear-gradient(180deg, rgba(9, 10, 12, 0.35) 0%, transparent 40%, rgba(9, 10, 12, 0.55) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Precision Racing Sprint HUD (Docked bottom-left, transparent, NEVER covers the car!) */}
        <Sequence from={60} durationInFrames={135}>
          <ZeroToSixtyTimer />
        </Sequence>

        {/* Dreams Untold Channel Logo & Subscribe Request Hook Badge (Top-right, animated bell pulse) */}
        <Sequence from={230} durationInFrames={160}>
          <DreamsUntoldSubscribeHookBadge />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
