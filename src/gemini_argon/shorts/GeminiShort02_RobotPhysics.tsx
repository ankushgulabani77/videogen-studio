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
 * Gemini 4 Argon — Short #2: The Robot That Learned Physics From Video
 * Resolution: 1080x1920 @ 30fps
 * Total Duration: 1,049 frames (34.97s)
 *
 * Flow:
 * - 0:00 - 0:04.0 (0 - 120): UNMUTED beanbag launch + THUD + Researcher cheering "Wahoo!"
 * - 0:04.0 - 0:29.7 (120 - 891): VO (MuJoCo 87% ERQA record, 0 lines of physics code)
 * - 0:29.7 - 0:34.97 (891 - 1049): VO Loop Outro ("Robots no longer need human programmers... to do this")
 * - Infinite retention loop directly back to frame 0!
 */
export const GEMINI_SHORT_02_DURATION = 1049;

export const GeminiShort02_RobotPhysics: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#050811', width: 1080, height: 1920, overflow: 'hidden' }}>
      {/* =========================================================================
          AMBIENT LAYER: Dynamic Blurred Backdrop
          ========================================================================= */}
      <AbsoluteFill style={{ filter: 'blur(28px) brightness(0.55)', transform: 'scale(1.2)' }}>
        {frame < 120 ? (
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/unmuted/unmuted_act0_robot_airmail.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        ) : frame < 660 ? (
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/04_gemini_argon_humanoid_robot_cornhole.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        ) : (
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/subclips/broll_01_robot_airmail.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        )}
      </AbsoluteFill>

      {/* Radial vignette scrim */}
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
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.95), 0 0 40px rgba(250, 204, 21, 0.15)',
          backgroundColor: '#000000',
          zIndex: 40,
        }}
      >
        {/* Cut 1: Robot Beanbag Airmail Throw & Wahoo! (0 - 120 / 4.0s) */}
        <Sequence from={0} durationInFrames={120} name="Robot Beanbag Airmail">
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/unmuted/unmuted_act0_robot_airmail.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        </Sequence>

        {/* Cut 2: Robot 4-Step Kinematics (120 - 390 / 9.0s) */}
        <Sequence from={120} durationInFrames={270} name="Robot 4-Step Analysis">
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/subclips/broll_03_robot_four_steps.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        </Sequence>

        {/* Cut 3: Full Lab Wide Angle (390 - 660 / 9.0s) */}
        <Sequence from={390} durationInFrames={270} name="Lab Cornhole Setup">
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/04_gemini_argon_humanoid_robot_cornhole.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={90}
            muted
          />
        </Sequence>

        {/* Cut 4: Parabolic Trajectory Release (660 - 891 / 7.7s) */}
        <Sequence from={660} durationInFrames={231} name="Parabolic Arc Release">
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/subclips/broll_01_robot_airmail.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        </Sequence>

        {/* Cut 5: Researcher Celebration (891 - 1049 / 5.28s) */}
        <Sequence from={891} durationInFrames={158} name="Researcher Wahoo">
          <OffthreadVideo
            src={staticFile('gemini_argon/assets/footage/unmuted/unmuted_act2_researcher_wahoo.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        </Sequence>
      </div>

      {/* =========================================================================
          AUDIO ORCHESTRATION
          ========================================================================= */}
      {/* 1. Beanbag Launch + Researcher Wahoo! */}
      <Sequence from={0} durationInFrames={120} name="Audio: Robot Airmail + Wahoo">
        <Audio
          src={staticFile('gemini_argon/assets/audio/soundbites/unmuted_act2_researcher_wahoo.wav')}
          volume={(f) =>
            interpolate(f, [0, 4, 116, 120], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* 2. VO Body (Multimodal endurance & MuJoCo record) */}
      <Sequence from={120} durationInFrames={771} name="Audio: VO Robot Body">
        <Audio
          src={staticFile('gemini_argon/assets/audio/shorts/vo_short02_robot.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* 3. VO Loop Outro */}
      <Sequence from={891} durationInFrames={158} name="Audio: VO Loop Outro">
        <Audio
          src={staticFile('gemini_argon/assets/audio/shorts/vo_short02_robot_loop.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* Ambient background score */}
      <Audio
        src={staticFile('gemini_argon/assets/audio/master_documentary_soundtrack.mp3')}
        volume={0.12}
      />

      {/* =========================================================================
          TOP HEADER HOOK (Sticky at top: 240px)
          ========================================================================= */}
      <ShortsHeader
        category="GOOGLE DEEPMIND // PHYSICAL AI"
        title="AI Learned Physics From Video"
        accentColor="#FACC15"
      />

      {/* Channel Subscribe Badge (Frames 30 - 180) */}
      <ShortsStartSubscribeBadge />

      {/* =========================================================================
          DYNAMIC CAPTIONS (bottom: 740px)
          ========================================================================= */}
      {frame < 120 && (
        <ShortsCaption
          text="AIRMAIL! PERFECT CORNHOLE TOSS"
          highlightWord="PERFECT"
          accentColor="#FACC15"
        />
      )}
      {frame >= 120 && frame < 320 && (
        <ShortsCaption
          text="Robots usually need 50,000 lines of kinematics"
          highlightWord="50,000 lines"
          accentColor="#EF4444"
        />
      )}
      {frame >= 320 && frame < 550 && (
        <ShortsCaption
          text="Google wrote ZERO lines of physics code"
          highlightWord="ZERO lines"
          accentColor="#22C55E"
        />
      )}
      {frame >= 550 && frame < 750 && (
        <ShortsCaption
          text="Gemini watched human video and calculated wrist torque"
          highlightWord="wrist torque"
          accentColor="#38BDF8"
        />
      )}
      {frame >= 750 && frame < 891 && (
        <ShortsCaption
          text="World record 87% score on physical reasoning"
          highlightWord="87%"
          accentColor="#FACC15"
        />
      )}
      {frame >= 891 && (
        <ShortsCaption
          text="Robots no longer need human programmers..."
          highlightWord="programmers"
          accentColor="#FACC15"
        />
      )}

      {/* =========================================================================
          LOWER-THIRD TELEMETRY CARDS (bottom: 500px)
          ========================================================================= */}
      {/* Card 0: Frame 0 Airmail Hook */}
      <ShortsTelemetryCard
        fromFrame={10}
        durationFrames={110}
        tag="AUTONOMOUS LAUNCH"
        headline="Airmail Toss Detected"
        accentColor="#FACC15"
        metrics={[
          { label: 'TRAJECTORY', value: '4.2 METERS', sub: 'Parabolic Arc' },
          { label: 'ACCURACY', value: '100% HOLE', sub: 'Zero Kinematics Code', highlight: true },
        ]}
      />

      {/* Card 1: Embodied Reasoning Record */}
      <ShortsTelemetryCard
        fromFrame={125}
        durationFrames={365}
        tag="PHYSICAL EMBODIED AI"
        headline="MuJoCo Kinematics Bypass"
        accentColor="#FACC15"
        metrics={[
          { label: 'PHYSICS CODE', value: '0 LINES', sub: 'Learned from Video', highlight: true },
          { label: 'WORLD RECORD', value: '87.0% ERQA', sub: 'Embodied Reasoning' },
        ]}
      />

      {/* Card 2: Real-Time Torque Loop */}
      <ShortsTelemetryCard
        fromFrame={520}
        durationFrames={350}
        tag="AUTONOMOUS EXECUTION"
        headline="End-to-End Motor Policy"
        accentColor="#38BDF8"
        metrics={[
          { label: 'TORQUE LOOP', value: '100 HZ', sub: 'Joint Feedback' },
          { label: 'TELEOPERATION', value: 'NONE', sub: '100% Autonomous', highlight: true },
        ]}
      />

      {/* Card 3: Final Loop Bridge */}
      <ShortsTelemetryCard
        fromFrame={890}
        durationFrames={150}
        tag="DEEPMIND BENCHMARK"
        headline="Next-Gen Robotics"
        accentColor="#22C55E"
        metrics={[
          { label: 'CALCULATION', value: '0.4 SEC', sub: 'Parabolic Arc' },
          { label: 'SUCCESS RATE', value: '10/10 TOSS', sub: 'Lab Verified', highlight: true },
        ]}
      />
    </AbsoluteFill>
  );
};
