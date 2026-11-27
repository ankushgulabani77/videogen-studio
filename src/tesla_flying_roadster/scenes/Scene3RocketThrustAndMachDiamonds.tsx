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
import { CopvSchematicCard } from '../components/CopvSchematicCard';
import { MachDiamondVisualizer } from '../components/MachDiamondVisualizer';
import { TeslaLogo, TESLA_TOKENS } from '../types';

export const SCENE_3_DURATION = 3486; // 116.2 seconds @ 30fps

export const Scene3RocketThrustAndMachDiamonds: React.FC = () => {
  const frame = useCurrentFrame();

  // Part A: VO COPV Tanks & SpaceX Rockets (Frames 0 to 870 / 29.0s)
  // Part B: VO Mach Diamonds & Supersonic Nozzles (Frames 870 to 2270 / 46.7s)
  // Part C: Unmuted Soundbite 3 · Elon 0.81s Record & Retina (Frames 2270 to 3486 / 40.5s)

  // Broadcast chyron for soundbite 3
  const soundbite3LocalFrame = frame - 2270;
  const chyronSpring3 = spring({
    frame: soundbite3LocalFrame - 15,
    fps: 30,
    config: { stiffness: 220, damping: 18 },
  });

  const chyronOpacity3 = interpolate(
    soundbite3LocalFrame,
    [0, 20, 1190, 1216],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: TESLA_TOKENS.bgDark }}>
      {/* ========================================================
          PART A: COPV TANKS & 10,000 PSI PNEUMATICS (Frames 0 - 870)
         ======================================================== */}
      <Sequence from={0} durationInFrames={870}>
        <Audio
          src={staticFile('tesla_flying_roadster/assets/audio/vo_act3_copv_tanks.mp3')}
          volume={1.0}
        />

        {/* Dynamic Cut 1: Cold Gas Plume & Internal CAD Scan (Frames 0 to 450) -> 460 <= 601 OK! */}
        <Sequence from={0} durationInFrames={450}>
          <OffthreadVideo
            src={staticFile('tesla_flying_roadster/assets/footage/clip08_trailer_thruster_plume.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={10}
          />
        </Sequence>

        {/* Dynamic Cut 2: Stage Chassis Exterior (Frames 450 to 870) -> 520 <= 1651 OK! */}
        <Sequence from={450} durationInFrames={420}>
          <OffthreadVideo
            src={staticFile('tesla_flying_roadster/assets/footage/clip04_roadster_reveal.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={100}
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

        {/* COPV Aerospace Schematic Card (Docked bottom-left, never covers car!) */}
        <Sequence from={45} durationInFrames={180}>
          <CopvSchematicCard />
        </Sequence>
      </Sequence>

      {/* ========================================================
          PART B: 80 kN THRUST & MACH DIAMONDS (Frames 870 - 2270)
         ======================================================== */}
      <Sequence from={870} durationInFrames={1400}>
        <Audio
          src={staticFile('tesla_flying_roadster/assets/audio/vo_act3_mach_diamonds.mp3')}
          volume={1.0}
        />

        {/* Dynamic Cut 1: Cockpit & Controls (Frames 0 to 700) -> 720 <= 1201 OK! */}
        <Sequence from={0} durationInFrames={700}>
          <OffthreadVideo
            src={staticFile('tesla_flying_roadster/assets/footage/clip05_cockpit_steer_by_wire.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={20}
          />
        </Sequence>

        {/* Dynamic Cut 2: High Speed Track Pass (Frames 700 to 1400) -> 750 <= 1052 OK! */}
        <Sequence from={700} durationInFrames={700}>
          <OffthreadVideo
            src={staticFile('tesla_flying_roadster/assets/footage/clip10_trailer_track_speed.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={50}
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

        {/* Mach Diamond Vector Visualizer (Docked bottom-right, never covers car!) */}
        <Sequence from={60} durationInFrames={180}>
          <MachDiamondVisualizer />
        </Sequence>
      </Sequence>

      {/* ========================================================
          PART C: UNMUTED SOUNDBITE 3 · ELON 0.81s ANNOUNCEMENT (Frames 2270 - 3486)
          Official primary soundbite with normalized audio
         ======================================================== */}
      <Sequence from={2270} durationInFrames={1216}>
        <OffthreadVideo
          src={staticFile('tesla_flying_roadster/assets/footage/clip07b_record_soundbite.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={1.0}
        />

        {/* Official broadcast chyron badge */}
        <div
          style={{
            position: 'absolute',
            top: 60,
            left: 70,
            opacity: chyronOpacity3,
            transform: `translateY(${interpolate(chyronSpring3, [0, 1], [-20, 0])}px)`,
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
            OFFICIAL KEYNOTE · ELON MUSK (WORLD RECORD 0.81s LAUNCH & RETINA LIMIT)
          </span>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
