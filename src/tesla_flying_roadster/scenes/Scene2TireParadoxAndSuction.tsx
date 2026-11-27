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
import { TeslaTelemetryOverlay } from '../components/TeslaTelemetryOverlay';
import { TeslaLogo, TESLA_TOKENS } from '../types';

export const SCENE_2_DURATION = 3436; // 114.5 seconds @ 30fps

export const Scene2TireParadoxAndSuction: React.FC = () => {
  const frame = useCurrentFrame();

  // Part A: VO Tire Paradox (Frames 0 to 1350 / 45.0s)
  // Part B: Unmuted Soundbite 2 · Lead Engineer Fan Suction (Frames 1350 to 2176 / 27.5s)
  // Part C: VO Vacuum Math & Inverted Physics (Frames 2176 to 3436 / 42.0s)

  // Broadcast chyron for soundbite 2
  const soundbite2LocalFrame = frame - 1350;
  const chyronSpring2 = spring({
    frame: soundbite2LocalFrame - 15,
    fps: 30,
    config: { stiffness: 220, damping: 18 },
  });

  const chyronOpacity2 = interpolate(
    soundbite2LocalFrame,
    [0, 20, 800, 826],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: TESLA_TOKENS.bgDark }}>
      {/* ========================================================
          PART A: THE TIRE FRICTION PARADOX (Frames 0 - 1350)
         ======================================================== */}
      <Sequence from={0} durationInFrames={1350}>
        <Audio
          src={staticFile('tesla_flying_roadster/assets/audio/vo_act2_tire_paradox.mp3')}
          volume={1.0}
        />

        {/* Dynamic Video Cut 1: Track Speed Cornering (Frames 0 to 650) -> 660 <= 1052 total OK! */}
        <Sequence from={0} durationInFrames={650}>
          <OffthreadVideo
            src={staticFile('tesla_flying_roadster/assets/footage/clip10_trailer_track_speed.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={10}
          />
        </Sequence>

        {/* Dynamic Video Cut 2: Launch Pad Acceleration (Frames 650 to 1350) -> 730 <= 1351 total OK! */}
        <Sequence from={650} durationInFrames={700}>
          <OffthreadVideo
            src={staticFile('tesla_flying_roadster/assets/footage/clip07_zero_to_sixty_record.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={30}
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

        {/* Live G-Meter & Telemetry HUD Overlay (Translucent racing glass HUD) */}
        <Sequence from={60} durationInFrames={180}>
          <TeslaTelemetryOverlay />
        </Sequence>
      </Sequence>

      {/* ========================================================
          PART B: UNMUTED SOUNDBITE 2 · FAN SUCTION REVEAL (Frames 1350 - 2176)
          Official primary soundbite with normalized audio
         ======================================================== */}
      <Sequence from={1350} durationInFrames={826}>
        <OffthreadVideo
          src={staticFile('tesla_flying_roadster/assets/footage/clip02b_suction_soundbite.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={1.0}
        />

        {/* Official broadcast chyron badge */}
        <div
          style={{
            position: 'absolute',
            top: 60,
            left: 70,
            opacity: chyronOpacity2,
            transform: `translateY(${interpolate(chyronSpring2, [0, 1], [-20, 0])}px)`,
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
            OFFICIAL KEYNOTE · TESLA POWERTRAIN & CHASSIS LEAD (FAN SUCTION DOWNFORCE)
          </span>
        </div>
      </Sequence>

      {/* ========================================================
          PART C: VACUUM MATH & 2G INVERTED CEILING (Frames 2176 - 3436)
         ======================================================== */}
      <Sequence from={2176} durationInFrames={1260}>
        <Audio
          src={staticFile('tesla_flying_roadster/assets/audio/vo_act2_vacuum_math.mp3')}
          volume={1.0}
        />

        {/* Dynamic Video Cut 1: Active Underbody Suction Fans (Frames 0 to 630) -> 650 <= 1351 OK! */}
        <Sequence from={0} durationInFrames={630}>
          <OffthreadVideo
            src={staticFile('tesla_flying_roadster/assets/footage/clip06_suction_fans_active.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={20}
          />
        </Sequence>

        {/* Dynamic Video Cut 2: Active Diffuser & Aero Skirts (Frames 630 to 1260) -> 660 <= 901 OK! */}
        <Sequence from={630} durationInFrames={630}>
          <OffthreadVideo
            src={staticFile('tesla_flying_roadster/assets/footage/clip09_trailer_active_aero.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={30}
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

        {/* Translucent racing telemetry HUD overlay */}
        <Sequence from={60} durationInFrames={180}>
          <TeslaTelemetryOverlay />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
