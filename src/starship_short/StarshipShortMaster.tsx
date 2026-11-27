import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

import { StarshipTelemetryHUD } from './StarshipTelemetryHUD';
import { StarshipSubtitles } from './StarshipSubtitles';
import transcriptsData from './transcripts.json';

// Total frames: 49.00s @ 30fps = 1,470 frames (clean spliced master)
export const STARSHIP_SHORT_TOTAL_FRAMES = 1470;

export const StarshipShortMaster: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  // Key timestamps in clean video:
  // 29.65s - 32.74s: Redmond Starlink Facility exterior (NO ZOOM / FULL 16:9 CARD)
  // 32.74s - 48.97s: Authentic speech & engineers face-to-face (focus on faces)
  const isRedmondFacility = currentSec >= 29.65 && currentSec < 32.74;
  const isFaceCloseUp = currentSec >= 32.74;

  // Video, Clean Original Audio, and Voiceover paths
  const videoSrc = staticFile('starship_short/assets/footage/starship_short_clean.mp4');
  const cleanAudioSrc = staticFile('starship_short/assets/audio/source_audio_clean.mp3');
  const voSrc = staticFile('starship_short/assets/audio/vo_narrator.mp3');

  // ========================================================
  // MATHEMATICAL CAMERA VIEWPORT ENGINE (100% FORENSIC CALIBRATION)
  // Maps source rocket coordinates directly to (540, 960) center.
  // ========================================================
  let targetSourceX = 960;
  let targetSourceY = 540;
  let zoom = 1.35;

  if (currentSec < 0.25) {
    // Shot 1 (0.00s to 0.25s): Rocket clearing pad on left
    targetSourceX = 490;
    targetSourceY = 600;
    zoom = 1.25;
  } else if (currentSec >= 0.25 && currentSec < 2.75) {
    // Shot 2 (0.25s to 2.75s): Rocket ascends right next to tower (rocket at X=875-915)
    const p = (currentSec - 0.25) / (2.75 - 0.25);
    targetSourceX = interpolate(p, [0, 1], [875, 915]);
    targetSourceY = interpolate(p, [0, 1], [520, 430]);
    zoom = 1.35;
  } else if (currentSec >= 2.75 && currentSec < 6.17) {
    // Shot 3 (2.75s to 6.17s): Wide tracking ascent (solidly locked at X=692)
    const p = (currentSec - 2.75) / (6.17 - 2.75);
    targetSourceX = 692;
    targetSourceY = interpolate(p, [0, 1], [700, 560]);
    zoom = 1.35;
  } else if (currentSec >= 6.17 && currentSec < 10.64) {
    // Shot 4 (6.17s to 10.64s): Long-range telephoto ascent (rocket at X=920-960)
    const p = (currentSec - 6.17) / (10.64 - 6.17);
    targetSourceX = interpolate(p, [0, 1], [920, 960]);
    targetSourceY = 590;
    zoom = 1.35;
  } else if (currentSec >= 10.64 && currentSec < 15.43) {
    // Shot 5 (10.64s to 15.43s): Stratospheric ascent tracking (rocket at X=804-850)
    const p = (currentSec - 10.64) / (15.43 - 10.64);
    targetSourceX = interpolate(p, [0, 1], [804, 850]);
    targetSourceY = 510;
    zoom = 1.35;
  } else if (currentSec >= 15.43 && currentSec < 19.77) {
    // Shot 6 (15.43s to 19.77s): Onboard staging camera
    targetSourceX = 380;
    targetSourceY = 350;
    zoom = 1.45;
  } else if (currentSec >= 19.77 && currentSec < 29.65) {
    // Shot 7 (19.77s to 29.65s): Super Heavy booster flip & Ship anomaly in space
    targetSourceX =
      currentSec < 23.0
        ? interpolate(currentSec, [19.77, 23.0], [570, 495])
        : 495;
    targetSourceY = 530;
    zoom = 1.40;
  } else if (isFaceCloseUp) {
    // Shots 9 to 13 (32.74s to 48.97s): Focus on the female engineer's face
    targetSourceX = 998;
    targetSourceY = 356;
    zoom = 1.55;
  }

  // Calculate scaled dimension and exact CSS offsets
  const scaleFactor = (1920.0 / 1080.0) * zoom;
  const scaledWidth = 1920 * scaleFactor;
  const scaledHeight = 1080 * scaleFactor;
  const videoLeft = 540 - targetSourceX * scaleFactor;
  const videoTop = 960 - targetSourceY * scaleFactor;

  // Audio volume curve for the unmuted video audio:
  // - 0 to 15 frames (0 to 0.5s): liftoff roar hook (0.75)
  // - 15 to 630 frames (0.5s to 21.0s): ducked during voiceover (0.20)
  // - 630 to 685 frames (21.0s to 22.86s): smooth rise to 1.00 as VO ends
  // - 685 to 885 frames (22.86s to 29.5s): flight controller comms (1.00)
  // - 885 to 1470 frames (29.5s to 48.97s): calibrated 2.7x boost (+8.5dB) bringing authentic dialogue to -16.9 LUFS
  const getVideoVolume = (f: number) => {
    if (f < 15) return 0.75;
    if (f >= 15 && f < 630) return 0.20;
    if (f >= 630 && f < 685) {
      return interpolate(f, [630, 685], [0.20, 1.0]);
    }
    if (f >= 685 && f < 885) return 1.0;
    return 2.7; // Crisp, broadcast-normalized speech volume
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#05070B', overflow: 'hidden' }}>
      {/* ========================================================
          AUDIO ENGINE (DEDICATED CRISP AUDIO TRACKS - ZERO ECHO)
          ======================================================== */}
      {/* 1. Unmuted Video Audio with broadcast loudness calibration */}
      <Audio src={cleanAudioSrc} volume={getVideoVolume} />

      {/* 2. Master Voiceover: en-US-AndrewMultilingualNeural (starts at 0.5s / frame 15, duration 630 frames / 21.0s) */}
      <Sequence from={15} durationInFrames={630}>
        <Audio src={voSrc} volume={1.0} />
      </Sequence>

      {/* ========================================================
          VIDEO PRESENTATION ENGINE (ALL OFFTHREADVIDEOS EXPLICITLY MUTED TO PREVENT ECHO)
          ======================================================== */}
      {isRedmondFacility ? (
        /* SPECIAL PROFESSIONAL PRESENTATION FOR REDMOND ESTABLISHING SHOT (NO ZOOM / FULL SCREEN LIKE TOP PROS) */
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          {/* A. Blurred Ambient Backdrop for cinematic glow matching lights */}
          <AbsoluteFill
            style={{
              transform: 'scale(1.2)',
              filter: 'blur(35px) brightness(0.32) saturate(1.3)',
            }}
          >
            <OffthreadVideo
              src={videoSrc}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </AbsoluteFill>

          {/* B. Dark Vignette Over Ambient Glow */}
          <AbsoluteFill
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(0,0,0,0.2) 0%, rgba(5,7,11,0.85) 100%)',
            }}
          />

          {/* C. Tactical Frame Container (Full Widescreen 16:9 Uncropped Window) */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '1020px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '18px',
              zIndex: 30,
            }}
          >
            {/* Top Tactical Label */}
            <div
              style={{
                alignSelf: 'flex-start',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(10, 15, 25, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '8px',
                padding: '8px 16px',
                backdropFilter: 'blur(10px)',
              }}
            >
              <div
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#64D2FF',
                  boxShadow: '0 0 8px rgba(100, 210, 255, 0.8)',
                }}
              />
              <span
                style={{
                  fontSize: '20px',
                  fontWeight: 700,
                  fontFamily:
                    "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                  letterSpacing: '0.06em',
                  color: 'rgba(255, 255, 255, 0.85)',
                  textTransform: 'uppercase',
                }}
              >
                Satellite Operations // Ground Stations
              </span>
            </div>

            {/* Pristine 16:9 Landscape Card (Zero Zoom / Zero Crop) */}
            <div
              style={{
                width: '1020px',
                height: '574px', // Exact 16:9 ratio
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid rgba(255, 255, 255, 0.22)',
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.9)',
                position: 'relative',
              }}
            >
              <OffthreadVideo
                src={videoSrc}
                muted
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                }}
              />
            </div>

            {/* Bottom Coordinate Telemetry */}
            <div
              style={{
                alignSelf: 'flex-end',
                fontSize: '18px',
                fontWeight: 600,
                fontFamily: "'Courier New', Courier, monospace",
                letterSpacing: '0.05em',
                color: 'rgba(255, 255, 255, 0.65)',
              }}
            >
              REDMOND, WA · 47.6740° N, 122.1215° W · 05:57 AM PDT
            </div>
          </div>
        </AbsoluteFill>
      ) : (
        /* STANDARD DYNAMIC 9:16 VERTICAL STAGE (MATHEMATICALLY CENTERED ON ROCKET) */
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <div
            style={{
              position: 'absolute',
              width: scaledWidth,
              height: scaledHeight,
              left: videoLeft,
              top: videoTop,
            }}
          >
            <OffthreadVideo
              src={videoSrc}
              muted
              style={{
                width: '100%',
                height: '100%',
              }}
            />
          </div>

          {/* Cinematic subtle top & bottom shadow gradients for text legibility */}
          <AbsoluteFill
            style={{
              background:
                'linear-gradient(180deg, rgba(5,7,11,0.65) 0%, transparent 18%, transparent 75%, rgba(5,7,11,0.85) 100%)',
              pointerEvents: 'none',
            }}
          />
        </AbsoluteFill>
      )}

      {/* ========================================================
          TACTICAL HUD & FLIGHT TELEMETRY
          ======================================================== */}
      <StarshipTelemetryHUD currentSec={currentSec} />

      {/* ========================================================
          SYNCHRONIZED DYNAMIC KINETIC SUBTITLES
          ======================================================== */}
      <StarshipSubtitles
        chunks={transcriptsData.all_chunks}
        currentSec={currentSec}
        top={isRedmondFacility ? 1420 : 1380}
      />
    </AbsoluteFill>
  );
};
