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

export const SCENE_4_DURATION = 2800; // 93.3 seconds @ 30fps

export const Scene4AerospaceChassisAndAvionics: React.FC = () => {
  const frame = useCurrentFrame();

  // Part A: VO Aerospace SR-71 Packaging & Avionics (Frames 0 to 1780 / 59.3s)
  // Part B: UNMUTED SOUNDBITE 4 · Franz von Holzhausen & Engineer on Steer-by-Wire (Frames 1780 to 2800 / 34.0s)

  // Broadcast chyron for soundbite 4
  const soundbite4LocalFrame = frame - 1780;
  const chyronSpring4 = spring({
    frame: soundbite4LocalFrame - 15,
    fps: 30,
    config: { stiffness: 220, damping: 18 },
  });

  const chyronOpacity4 = interpolate(
    soundbite4LocalFrame,
    [0, 20, 990, 1020],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: TESLA_TOKENS.bgDark }}>
      {/* ========================================================
          PART A: SR-71 AERO & STEER-BY-WIRE AVIONICS (Frames 0 - 1780)
         ======================================================== */}
      <Sequence from={0} durationInFrames={1780}>
        <Audio
          src={staticFile('tesla_flying_roadster/assets/audio/vo_act4_sr71_aero.mp3')}
          volume={1.0}
        />

        {/* Dynamic Cut 1: SR-71 Active Aerodynamics (Frames 0 to 600) -> 610 <= 901 OK! */}
        <Sequence from={0} durationInFrames={600}>
          <OffthreadVideo
            src={staticFile('tesla_flying_roadster/assets/footage/clip09_trailer_active_aero.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={10}
          />
        </Sequence>

        {/* Dynamic Cut 2: Cockpit Steer-by-Wire & Molded Monocoque (Frames 600 to 1200) -> 650 <= 1201 OK! */}
        <Sequence from={600} durationInFrames={600}>
          <OffthreadVideo
            src={staticFile('tesla_flying_roadster/assets/footage/clip05_cockpit_steer_by_wire.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={50}
          />
        </Sequence>

        {/* Dynamic Cut 3: Kickflip Flight Jump Stunt (Frames 1200 to 1780) -> 600 <= 842 OK! */}
        <Sequence from={1200} durationInFrames={580}>
          <OffthreadVideo
            src={staticFile('tesla_flying_roadster/assets/footage/clip03_kickflip_stunt.mp4')}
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

        {/* Translucent racing telemetry HUD overlay */}
        <Sequence from={120} durationInFrames={180}>
          <TeslaTelemetryOverlay />
        </Sequence>
      </Sequence>

      {/* ========================================================
          PART B: UNMUTED SOUNDBITE 4 (NEW!) · STEER-BY-WIRE & TRANSFORMING AERO
          Franz von Holzhausen & Lead Engineer (Frames 1780 - 2800)
         ======================================================== */}
      <Sequence from={1780} durationInFrames={1020}>
        <OffthreadVideo
          src={staticFile('tesla_flying_roadster/assets/footage/clip11_steer_by_wire_soundbite.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={1.0}
        />

        {/* Official broadcast chyron badge */}
        <div
          style={{
            position: 'absolute',
            top: 60,
            left: 70,
            opacity: chyronOpacity4,
            transform: `translateY(${interpolate(chyronSpring4, [0, 1], [-20, 0])}px)`,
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
            OFFICIAL KEYNOTE · FRANZ VON HOLZHAUSEN & ENGINEERING LEAD (STEER-BY-WIRE & TRANSFORMING AERO)
          </span>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
