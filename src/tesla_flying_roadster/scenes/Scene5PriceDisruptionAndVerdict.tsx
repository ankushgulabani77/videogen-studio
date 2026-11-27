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
import { TeslaSupercarDuelTable } from '../components/TeslaSupercarDuelTable';
import { TeslaTelemetryOverlay } from '../components/TeslaTelemetryOverlay';
import { TeslaLogo, TESLA_TOKENS } from '../types';

export const SCENE_5_DURATION = 4440; // 148.0 seconds @ 30fps

export const Scene5PriceDisruptionAndVerdict: React.FC = () => {
  const frame = useCurrentFrame();

  // Part A: VO Pricing Verdict (Frames 0 to 1400 / 46.7s)
  // Part B: UNMUTED SOUNDBITE 5 · Elon on Mach 0.5 & 2028 Target (Frames 1400 to 2900 / 50.0s)
  // Part C: VO Reality Check & Production Hurdles (Frames 2900 to 4080 / 39.3s)
  // Part D: Channel Outro & End Card (Frames 4080 to 4440 / 12.0s)

  // Broadcast chyron for soundbite 5
  const soundbite5LocalFrame = frame - 1400;
  const chyronSpring5 = spring({
    frame: soundbite5LocalFrame - 15,
    fps: 30,
    config: { stiffness: 220, damping: 18 },
  });

  const chyronOpacity5 = interpolate(
    soundbite5LocalFrame,
    [0, 20, 1470, 1500],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Outro card spring entrance
  const outroLocalFrame = frame - 4080;
  const outroSpring = spring({
    frame: outroLocalFrame - 15,
    fps: 30,
    config: { stiffness: 220, damping: 18 },
  });

  const outroOpacity = interpolate(
    outroLocalFrame,
    [0, 20],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: TESLA_TOKENS.bgDark }}>
      {/* ========================================================
          PART A: THE PRICE DISRUPTION & SPEC FACE-OFF (Frames 0 - 1400)
         ======================================================== */}
      <Sequence from={0} durationInFrames={1400}>
        <Audio
          src={staticFile('tesla_flying_roadster/assets/audio/vo_act5_pricing_verdict.mp3')}
          volume={1.0}
        />

        {/* Dynamic Cut A1: Blurred hardware wash behind Dave2D Hypercar Duel Table (Frames 0 to 380) */}
        <Sequence from={0} durationInFrames={380}>
          <OffthreadVideo
            src={staticFile('tesla_flying_roadster/assets/footage/clip04_roadster_reveal.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.32) blur(12px)',
            }}
            startFrom={100}
          />
          <Sequence from={20} durationInFrames={345}>
            <TeslaSupercarDuelTable />
          </Sequence>
        </Sequence>

        {/* Dynamic Cut A2: Crisp Unblurred High-Speed Track B-Roll + Racing Telemetry HUD (Frames 380 to 890) */}
        <Sequence from={380} durationInFrames={510}>
          <OffthreadVideo
            src={staticFile('tesla_flying_roadster/assets/footage/clip10_trailer_track_speed.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={40}
          />
          <Sequence from={20} durationInFrames={180}>
            <TeslaTelemetryOverlay />
          </Sequence>
        </Sequence>

        {/* Dynamic Cut A3: Crisp Unblurred 0-60 Record Acceleration Run (Frames 890 to 1400) */}
        <Sequence from={890} durationInFrames={510}>
          <OffthreadVideo
            src={staticFile('tesla_flying_roadster/assets/footage/clip07_zero_to_sixty_record.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={50}
          />
        </Sequence>

        {/* Dark subtle vignette wash */}
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(180deg, rgba(9, 10, 12, 0.35) 0%, transparent 40%, rgba(9, 10, 12, 0.55) 100%)',
            pointerEvents: 'none',
          }}
        />
      </Sequence>

      {/* ========================================================
          PART B: UNMUTED SOUNDBITE 5 (NEW!) · MACH 0.5 TARGET & 2028 PRODUCTION
          Elon Musk on stage (Frames 1400 - 2900)
         ======================================================== */}
      <Sequence from={1400} durationInFrames={1500}>
        <OffthreadVideo
          src={staticFile('tesla_flying_roadster/assets/footage/clip12_speed_production_soundbite.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={1.0}
        />

        {/* Official broadcast chyron badge */}
        <div
          style={{
            position: 'absolute',
            top: 60,
            left: 70,
            opacity: chyronOpacity5,
            transform: `translateY(${interpolate(chyronSpring5, [0, 1], [-20, 0])}px)`,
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
            OFFICIAL KEYNOTE · ELON MUSK (MACH 0.5 SPEED TARGET & 2028 PRODUCTION TIMELINE)
          </span>
        </div>
      </Sequence>

      {/* ========================================================
          PART C: REALITY CHECK & PRODUCTION HURDLES (Frames 2900 - 4080)
         ======================================================== */}
      <Sequence from={2900} durationInFrames={1180}>
        <Audio
          src={staticFile('tesla_flying_roadster/assets/audio/vo_act5_reality_check.mp3')}
          volume={1.0}
        />

        {/* Dynamic Cut 1: Launch Run Stage (Frames 0 to 590) -> 650 <= 1351 OK! */}
        <Sequence from={0} durationInFrames={590}>
          <OffthreadVideo
            src={staticFile('tesla_flying_roadster/assets/footage/clip07_zero_to_sixty_record.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={60}
          />
        </Sequence>

        {/* Dynamic Cut 2: Vertical Flying Ramp Flight (Frames 590 to 1180) -> 630 <= 962 OK! */}
        <Sequence from={590} durationInFrames={590}>
          <OffthreadVideo
            src={staticFile('tesla_flying_roadster/assets/footage/clip02_flying_ramp_stunt.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={40}
          />
        </Sequence>

        {/* Racing Telemetry HUD */}
        <Sequence from={60} durationInFrames={180}>
          <TeslaTelemetryOverlay />
        </Sequence>

        {/* Subtle dark gradient wash */}
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(180deg, rgba(9, 10, 12, 0.35) 0%, transparent 40%, rgba(9, 10, 12, 0.55) 100%)',
            pointerEvents: 'none',
          }}
        />
      </Sequence>

      {/* ========================================================
          PART D: DREAMS UNTOLD OUTRO & END SCREEN (Frames 4080 - 4440)
         ======================================================== */}
      <Sequence from={4080} durationInFrames={360}>
        <OffthreadVideo
          src={staticFile('tesla_flying_roadster/assets/footage/clip10_trailer_track_speed.mp4')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.35) blur(6px)',
          }}
          startFrom={40}
        />

        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 20,
            opacity: outroOpacity,
            transform: `translateY(${interpolate(outroSpring, [0, 1], [30, 0])}px)`,
          }}
        >
          <div
            style={{
              padding: '6px 18px',
              backgroundColor: 'rgba(232, 33, 39, 0.2)',
              border: `1px solid ${TESLA_TOKENS.red}`,
              borderRadius: 4,
            }}
          >
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: '0.14em',
                color: TESLA_TOKENS.red,
                textTransform: 'uppercase',
              }}
            >
              INVESTIGATIVE DOCUMENTARY
            </span>
          </div>

          <h1
            style={{
              fontFamily: 'Impact, sans-serif',
              fontSize: 76,
              color: '#FFFFFF',
              margin: 0,
              letterSpacing: '0.04em',
              textAlign: 'center',
              textTransform: 'uppercase',
            }}
          >
            DREAMS UNTOLD
          </h1>

          <p
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 24,
              color: 'rgba(255, 255, 255, 0.75)',
              margin: 0,
              maxWidth: 750,
              textAlign: 'center',
              lineHeight: 1.4,
            }}
          >
            What do you think of Tesla's SpaceX thruster package? Will they deliver in 2028?
            <br />
            <strong style={{ color: '#FFFFFF' }}>Subscribe for more deep dives.</strong>
          </p>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
