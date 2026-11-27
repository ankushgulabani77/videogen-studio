import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { ShortsHeader } from '../../shared/shorts/ShortsUI';
import { SUBTITLES_7M48S } from './subtitles_7m48s';

/**
 * Gemini 4 Argon — Option 2: The YouTuber Dynamic Multi-Ratio Short
 * Topic: Building 3D Pagoda in Blender with Headless Python & Adversarial Loop
 * 
 * Dynamic YouTuber Framing:
 * - 0:00 - 0:08 (Frames 0 - 240): FULL 9:16 VERTICAL PUNCH — George DeepMind speaking directly to camera.
 * - 0:08 - 0:18 (Frames 240 - 540): FULL 9:16 VERTICAL PUNCH — Towering 5-story Pagoda rises vertically on mobile!
 * - 0:18 - 0:40 (Frames 540 - 1200): ZOOM OUT TO 4:5 RATIO (1080x1350) — Blender 10,000 buttons panic & nodes.
 * - 0:40 - 0:57.2 (Frames 1200 - 1716): 4:5 HERO RATIO — Headless Python CLI synthesis & procedural generation.
 * 
 * Audio: 100% authentic running master video audio (VO, unmuted soundbites, music bed). Zero new VO!
 * 
 * Target Duration: 1,716 frames (57.20 seconds @ 30fps)
 */
export const GEMINI_SHORT_YOUTUBER_BLENDER_DURATION = 1716;

interface SlimMetric {
  label: string;
  value: string;
  sub?: string;
  highlight?: boolean;
}

interface SlimTelemetryProps {
  tag: string;
  headline: string;
  metrics: SlimMetric[];
  accentColor?: string;
  fromFrame: number;
  durationFrames: number;
}

const SlimTelemetryHUD: React.FC<SlimTelemetryProps> = ({
  tag,
  headline,
  metrics,
  accentColor = '#38BDF8',
  fromFrame,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = frame - fromFrame;
  if (relFrame < 0 || relFrame > durationFrames) return null;

  const enterSpring = spring({
    frame: relFrame,
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  const exitProgress = interpolate(
    relFrame,
    [durationFrames - 15, durationFrames],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * (1 - exitProgress);
  const translateY = interpolate(enterSpring, [0, 1], [25, 0]) + exitProgress * 15;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 24,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: '92%',
        maxWidth: 960,
        backgroundColor: 'rgba(8, 12, 22, 0.94)',
        backdropFilter: 'blur(20px)',
        border: '1.5px solid rgba(255, 255, 255, 0.16)',
        borderLeft: `5px solid ${accentColor}`,
        borderRadius: 14,
        padding: '14px 20px',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.9)',
        zIndex: 60,
        opacity,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span
          style={{
            color: accentColor,
            fontFamily: 'system-ui, Inter, sans-serif',
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          {tag}
        </span>
        <span
          style={{
            color: '#FFFFFF',
            fontFamily: 'system-ui, Inter, sans-serif',
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: '-0.01em',
          }}
        >
          {headline}
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${metrics.length}, 1fr)`,
          gap: 12,
          paddingTop: 8,
          borderTop: '1px solid rgba(255, 255, 255, 0.10)',
        }}
      >
        {metrics.map((m, idx) => (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span
              style={{
                fontFamily: 'system-ui, Inter, sans-serif',
                fontSize: 11,
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.55)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              {m.label}
            </span>
            <span
              style={{
                fontFamily: 'system-ui, Inter, sans-serif',
                fontSize: 22,
                fontWeight: 900,
                color: m.highlight ? accentColor : '#FFFFFF',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
              }}
            >
              {m.value}
            </span>
            {m.sub && (
              <span
                style={{
                  fontFamily: 'system-ui, Inter, sans-serif',
                  fontSize: 11,
                  fontWeight: 600,
                  color: 'rgba(255, 255, 255, 0.40)',
                }}
              >
                {m.sub}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export const GeminiShort01_YouTuber_Blender: React.FC = () => {
  const frame = useCurrentFrame();

  // Find active subtitle phrase
  const activeSub = SUBTITLES_7M48S.find(
    (s) => frame >= s.start && frame < s.end
  );

  // Dynamic Aspect Ratio Switch: Full 9:16 (frames 0 - 540) vs 4:5 Centered (frames 540 - 1716)
  const isFull9x16 = frame < 540;

  // Smooth zoom transition from 9:16 to 4:5 between frames 520 and 555
  const transitionProgress = interpolate(frame, [520, 555], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const videoTop = interpolate(transitionProgress, [0, 1], [0, 240]);
  const videoHeight = interpolate(transitionProgress, [0, 1], [1920, 1350]);
  const videoBorderRadius = interpolate(transitionProgress, [0, 1], [0, 16]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#050811', width: 1080, height: 1920, overflow: 'hidden' }}>
      {/* 100% Authentic Running VO & Master Audio Bed */}
      <Audio
        src={staticFile('gemini_argon/assets/footage/shorts_cuts/gemini_master_7m48s_raw.mp4')}
        volume={1.0}
      />

      {/* Procedural sleek documentary background */}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 30%, #0d1e38 0%, #050811 100%)',
        }}
      />

      {/* Subtle vignette scrim */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(5,8,17,0.85) 0%, rgba(5,8,17,0.2) 15%, transparent 30%, transparent 68%, rgba(5,8,17,0.5) 82%, rgba(5,8,17,0.95) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* =========================================================================
          TOP HEADER HOOK (Sticky at top: 120px)
          ========================================================================= */}
      <ShortsHeader
        category="GOOGLE DEEPMIND // 3D SYNTHESIS"
        title="1 Prompt = 5-Story 3D Temple"
        accentColor="#38BDF8"
        top={120}
      />

      {/* =========================================================================
          DYNAMIC HERO VIDEO WINDOW (9:16 Full Bleed -> 4:5 Centered Card)
          ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          top: videoTop,
          left: 0,
          width: 1080,
          height: videoHeight,
          overflow: 'hidden',
          backgroundColor: '#000000',
          borderRadius: videoBorderRadius,
          boxShadow: isFull9x16 ? 'none' : '0 30px 90px rgba(0, 0, 0, 0.95), 0 0 50px rgba(56, 189, 248, 0.20)',
          borderTop: isFull9x16 ? 'none' : '1.5px solid rgba(255, 255, 255, 0.16)',
          borderBottom: isFull9x16 ? 'none' : '1.5px solid rgba(255, 255, 255, 0.16)',
          zIndex: 40,
        }}
      >
        {/* Clip 1 (Frames 0 - 240 / 0:00 - 0:08): George Kenwright speaking to camera */}
        <Sequence from={0} durationInFrames={240}>
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/shorts_cuts/blender_george_hook.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.70)',
              transformOrigin: '50% 36%',
            }}
            muted
          />
        </Sequence>

        {/* Clip 2 (Frames 240 - 540 / 0:08 - 0:18): 3D Pagoda rises dramatically in 9:16 */}
        <Sequence from={240} durationInFrames={300}>
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/shorts_cuts/blender_pagoda_rise.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.40)',
              transformOrigin: '35% 50%',
            }}
            muted
          />
        </Sequence>

        {/* Clip 3 (Frames 540 - 1200 / 0:18 - 0:40): 4:5 Zoom Out — Blender UI & Node Trees */}
        <Sequence from={540} durationInFrames={660}>
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/shorts_cuts/blender_nodes_ui.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.25)',
              transformOrigin: '32% 45%',
            }}
            muted
          />
        </Sequence>

        {/* Clip 4 (Frames 1200 - 1716 / 0:40 - 0:57.2): 4:5 Hero — Headless Python & Voxel Models */}
        <Sequence from={1200} durationInFrames={516}>
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/shorts_cuts/blender_headless_cli.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.12)',
              transformOrigin: 'center 40%',
            }}
            muted
          />
        </Sequence>

        {/* Bottom gradient scrim: provides subtle contrast backing for HUD */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: isFull9x16 ? 360 : 280,
            background:
              'linear-gradient(to top, rgba(5,8,17,0.96) 0%, rgba(5,8,17,0.80) 45%, transparent 100%)',
            zIndex: 45,
            pointerEvents: 'none',
          }}
        />

        {/* =========================================================================
            DYNAMIC KINETIC CAPTIONS
            ========================================================================= */}
        {activeSub && (
          <div
            style={{
              position: 'absolute',
              bottom: isFull9x16 ? 240 : 155,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '90%',
              maxWidth: 880,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '6px 10px',
              zIndex: 55,
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(5, 8, 16, 0.88)',
                backdropFilter: 'blur(16px)',
                padding: '10px 22px',
                borderRadius: 12,
                border: '1.5px solid rgba(255, 255, 255, 0.18)',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.8)',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '6px 10px',
              }}
            >
              {activeSub.text.split(' ').map((w, idx) => {
                const isHighlighted =
                  activeSub.highlight &&
                  w.toLowerCase().includes(activeSub.highlight.toLowerCase());
                return (
                  <span
                    key={idx}
                    style={{
                      fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
                      fontSize: 30,
                      fontWeight: 900,
                      color: isHighlighted ? '#38BDF8' : '#FFFFFF',
                      textTransform: 'uppercase',
                      letterSpacing: '-0.01em',
                      lineHeight: 1.2,
                      textShadow: isHighlighted
                        ? '0 0 16px rgba(56, 189, 248, 0.65)'
                        : '0 2px 8px rgba(0,0,0,0.9)',
                    }}
                  >
                    {w}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* =========================================================================
            SLIMLINE TELEMETRY HUD
            ========================================================================= */}
        {/* Act 1 (0 - 540): George DeepMind Intro */}
        <SlimTelemetryHUD
          fromFrame={0}
          durationFrames={540}
          tag="DEEPMIND CREATIVE ENGINE"
          headline="1 Single Prompt = 5 Stories"
          accentColor="#38BDF8"
          metrics={[
            { label: 'INPUT', value: '1 PROMPT', sub: 'Natural Language' },
            { label: 'OUTPUT', value: '3D COMPLEX', sub: 'Blender Viewport', highlight: true },
          ]}
        />

        {/* Act 2 (540 - 1200): The 10,000 Buttons Dread */}
        <SlimTelemetryHUD
          fromFrame={540}
          durationFrames={660}
          tag="3D CREATIVE BOTTLENECK"
          headline="The 10,000 Buttons Dread"
          accentColor="#F59E0B"
          metrics={[
            { label: 'BLENDER MENUS', value: '10,000 BTNS', sub: 'Labyrinth Nodes' },
            { label: 'DONUT TUTORIALS', value: '3 WEEKS', sub: 'To Model Anything', highlight: true },
          ]}
        />

        {/* Act 3 (1200 - 1716): Headless Python Synthesis */}
        <SlimTelemetryHUD
          fromFrame={1200}
          durationFrames={516}
          tag="PROCEDURAL ENGINE"
          headline="Headless CLI Synthesis"
          accentColor="#22C55E"
          metrics={[
            { label: 'MANUAL MESHES', value: '0 ASSETS', sub: 'Pure Python Scripts' },
            { label: 'OUTPUT CODE', value: '1,024 LINES', sub: 'Procedural Vertices', highlight: true },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};
