import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { ShortsHeader, ShortsTelemetryCard, ShortsCaption } from '../../shared/shorts/ShortsUI';
import { ShortsStartSubscribeBadge } from '../../robotics_war/components/ShortsSubscribeAndWatchFull';

/**
 * Gemini 4 Argon — Short #1: 1 Prompt = 5-Story 3D Temple
 * Resolution: 1080x1920 @ 30fps
 * Total Duration: 1,104 frames (36.80s)
 *
 * Flow:
 * - 0:00 - 0:04.5 (0 - 135): UNMUTED George DeepMind Producer: "This build was technically generated from a single prompt..."
 * - 0:04.5 - 0:25.2 (135 - 756): VO Part 1 + Headless Python CLI & 3D Pagoda construction
 * - 0:25.2 - 0:29.2 (756 - 876): UNMUTED George: Adversarial generator vs critic loop
 * - 0:29.2 - 0:36.8 (876 - 1104): VO Part 2 (Infinite loop back to frame 0)
 */
export const GEMINI_SHORT_01_DURATION = 1104;

export const GeminiShort01_BlenderPagoda: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#050811', width: 1080, height: 1920, overflow: 'hidden' }}>
      {/* =========================================================================
          AMBIENT LAYER: Dynamic Blurred Backdrop
          ========================================================================= */}
      <AbsoluteFill style={{ filter: 'blur(28px) brightness(0.55)', transform: 'scale(1.2)' }}>
        {frame < 135 ? (
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/unmuted/unmuted_act3_george_blender_intro.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        ) : frame < 435 ? (
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/subclips/broll_04_blender_headless_cli.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        ) : (
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/02_gemini_argon_3d_world_in_blender.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        )}
      </AbsoluteFill>

      {/* Dark gradient overlay to frame the central view */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(5,8,17,0.3) 0%, rgba(5,8,17,0.92) 80%)',
          pointerEvents: 'none',
        }}
      />

      {/* =========================================================================
          CENTER VIDEO VIEWPORT (Native 16:9 in 9:16 Sweet Spot)
          Docked from y=360 to y=1160 (height: 800px) with sleek border
          ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          top: 360,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '94%',
          maxWidth: 960,
          height: 800,
          borderRadius: 20,
          overflow: 'hidden',
          border: '1.5px solid rgba(255, 255, 255, 0.16)',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.95), 0 0 40px rgba(56, 189, 248, 0.15)',
          backgroundColor: '#000000',
          zIndex: 40,
        }}
      >
        {/* Cut 1: George Intro (0 - 135 / 4.5s) */}
        <Sequence from={0} durationInFrames={135} name="George Intro Footage">
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/unmuted/unmuted_act3_george_blender_intro.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        </Sequence>

        {/* Cut 2: Headless Python CLI (135 - 435 / 10.0s) */}
        <Sequence from={135} durationInFrames={300} name="Headless Python CLI">
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/subclips/broll_04_blender_headless_cli.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        </Sequence>

        {/* Cut 3: Blender 3D Pagoda (435 - 756 / 10.7s) */}
        <Sequence from={435} durationInFrames={321} name="Blender 3D Pagoda Pan">
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/02_gemini_argon_3d_world_in_blender.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={120}
            muted
          />
        </Sequence>

        {/* Cut 4: George Adversarial Loop (756 - 876 / 4.0s) */}
        <Sequence from={756} durationInFrames={120} name="George Adversarial Loop">
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/unmuted/unmuted_act3_george_adversarial_loop.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        </Sequence>

        {/* Cut 5: 3D Pagoda Majestic Reveal (876 - 1104 / 7.6s) */}
        <Sequence from={876} durationInFrames={228} name="Pagoda Outro Reveal">
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/02_gemini_argon_3d_world_in_blender.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={450}
            muted
          />
        </Sequence>
      </div>

      {/* =========================================================================
          AUDIO ORCHESTRATION
          ========================================================================= */}
      {/* 1. George Unmuted Intro Soundbite */}
      <Sequence from={0} durationInFrames={135} name="Audio: George Intro">
        <Audio
          src={staticFile('gemini_argon/assets/audio/soundbites/unmuted_act3_george_blender_intro.wav')}
          volume={(f) =>
            interpolate(f, [0, 4, 131, 135], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* 2. VO Part 1 (Procedural Python in Blender) */}
      <Sequence from={135} durationInFrames={621} name="Audio: VO Part 1">
        <Audio
          src={staticFile('gemini_argon/assets/audio/shorts/vo_short01_blender.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* 3. George Unmuted Adversarial Loop Soundbite */}
      <Sequence from={756} durationInFrames={120} name="Audio: George Adversarial">
        <Audio
          src={staticFile('gemini_argon/assets/audio/soundbites/unmuted_act3_george_adversarial_loop.wav')}
          volume={(f) =>
            interpolate(f, [0, 4, 116, 120], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* 4. VO Loop Outro */}
      <Sequence from={876} durationInFrames={228} name="Audio: VO Loop">
        <Audio
          src={staticFile('gemini_argon/assets/audio/shorts/vo_short01_blender_loop.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* Subtle background ambient score */}
      <Audio
        src={staticFile('gemini_argon/assets/audio/master_documentary_soundtrack.mp3')}
        volume={0.12}
      />

      {/* =========================================================================
          TOP HEADER HOOK (Sticky at top: 240px)
          ========================================================================= */}
      <ShortsHeader
        category="GEMINI 4 ARGON // 3D SYNTHESIS"
        title="1 Prompt = 5-Story 3D Temple"
        accentColor="#38BDF8"
      />

      {/* Channel Subscribe Badge (Frames 30 - 180) */}
      <ShortsStartSubscribeBadge />

      {/* =========================================================================
          DYNAMIC CAPTIONS (bottom: 740px)
          ========================================================================= */}
      {frame < 135 && (
        <ShortsCaption
          text="This build was generated from a single prompt"
          highlightWord="single prompt"
          accentColor="#38BDF8"
        />
      )}
      {frame >= 135 && frame < 300 && (
        <ShortsCaption
          text="Artists spend 40 hours building this in Blender"
          highlightWord="40 hours"
          accentColor="#FACC15"
        />
      )}
      {frame >= 300 && frame < 520 && (
        <ShortsCaption
          text="Gemini wrote 1,000 lines of procedural Python"
          highlightWord="procedural Python"
          accentColor="#38BDF8"
        />
      )}
      {frame >= 520 && frame < 756 && (
        <ShortsCaption
          text="Constructed every beam and lantern headless"
          highlightWord="headless"
          accentColor="#4ADE80"
        />
      )}
      {frame >= 756 && frame < 876 && (
        <ShortsCaption
          text="Adversarial loop: Critic fixes geometry mistakes"
          highlightWord="Critic fixes"
          accentColor="#F43F5E"
        />
      )}
      {frame >= 876 && (
        <ShortsCaption
          text="When you ask AI to build a temple..."
          highlightWord="temple"
          accentColor="#38BDF8"
        />
      )}

      {/* =========================================================================
          LOWER-THIRD TELEMETRY CARDS (bottom: 500px)
          ========================================================================= */}
      {/* Card 0: Frame 0 Hook */}
      <ShortsTelemetryCard
        fromFrame={10}
        durationFrames={125}
        tag="AI ARCHITECTURE GENERATION"
        headline="1 Single Prompt = 5 Stories"
        accentColor="#38BDF8"
        metrics={[
          { label: 'INPUT', value: '1 PROMPT', sub: 'Natural Language' },
          { label: 'OUTPUT', value: '3D TEMPLE', sub: 'Blender Viewport', highlight: true },
        ]}
      />

      {/* Card 1: Headless Architecture */}
      <ShortsTelemetryCard
        fromFrame={135}
        durationFrames={300}
        tag="PROCEDURAL ENGINE"
        headline="Headless Blender Synthesis"
        accentColor="#38BDF8"
        metrics={[
          { label: 'OUTPUT CODE', value: '1,024 LINES', sub: 'Procedural Python' },
          { label: 'MANUAL MESHES', value: '0 ASSETS', sub: 'Pure Algorithmic', highlight: true },
        ]}
      />

      {/* Card 2: Adversarial Loop */}
      <ShortsTelemetryCard
        fromFrame={500}
        durationFrames={360}
        tag="MULTI-AGENT CRITIC"
        headline="Adversarial Geometry Loop"
        accentColor="#F43F5E"
        metrics={[
          { label: 'GENERATOR', value: 'ARGON CLI', sub: 'Builds Wireframe' },
          { label: 'CRITIC AGENT', value: 'GEOMETRY FIX', sub: '0 Collisions', highlight: true },
        ]}
      />

      {/* Card 3: Final Production Verdict */}
      <ShortsTelemetryCard
        fromFrame={880}
        durationFrames={210}
        tag="STUDIO PRODUCTION"
        headline="Game Asset Automation"
        accentColor="#4ADE80"
        metrics={[
          { label: 'HUMAN TIME', value: '40 HOURS', sub: 'Legacy Manual' },
          { label: 'AI DURATION', value: '180 SECONDS', sub: 'Ready to Render', highlight: true },
        ]}
      />
    </AbsoluteFill>
  );
};
