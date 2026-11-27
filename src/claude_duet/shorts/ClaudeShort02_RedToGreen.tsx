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
 * Claude Code — Short #2: Red to Green in 10 Seconds
 * Resolution: 1080x1920 @ 30fps
 * Total Duration: 1,114 frames (37.13s)
 *
 * Flow:
 * - 0:00 - 0:04.5 (0 - 135): 14 FAILED tests (Crimson Red) turning neon GREEN (14 PASSED in 0.42s)
 * - 0:04.5 - 0:27.7 (135 - 832): VO (Terminal subagent reads traceback, patches C code, re-runs pytest)
 * - 0:27.7 - 0:30.7 (832 - 922): UNMUTED Boris Cherny (Creator of Claude Code): "Senior engineer inside CLI"
 * - 0:30.7 - 0:37.13 (922 - 1114): VO Loop Outro ("Autocomplete extensions obsolete... watch tests fail")
 * - Infinite retention loop directly back to frame 0!
 */
export const CLAUDE_SHORT_02_DURATION = 1114;

export const ClaudeShort02_RedToGreen: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#0A080C', width: 1080, height: 1920, overflow: 'hidden' }}>
      {/* =========================================================================
          AMBIENT LAYER: Dynamic Blurred Backdrop
          ========================================================================= */}
      <AbsoluteFill style={{ filter: 'blur(28px) brightness(0.55)', transform: 'scale(1.2)' }}>
        {frame < 105 ? (
          <OffthreadVideo
            src={staticFile('claude_duet/assets/footage/claude_27_agentic_test_failure_red.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        ) : frame < 135 ? (
          <OffthreadVideo
            src={staticFile('claude_duet/assets/footage/claude_29_agentic_pytest_pass_green.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        ) : frame < 832 ? (
          <OffthreadVideo
            src={staticFile('claude_duet/assets/footage/claude_28_agentic_fix_algorithm.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        ) : (
          <OffthreadVideo
            src={staticFile('claude_duet/assets/footage/unmuted_04_boris_verdict.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        )}
      </AbsoluteFill>

      {/* Radial vignette scrim */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(10,8,12,0.3) 0%, rgba(10,8,12,0.92) 80%)',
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
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.95), 0 0 40px rgba(34, 197, 94, 0.18)',
          backgroundColor: '#000000',
          zIndex: 40,
        }}
      >
        {/* Cut 1: Red Test Failure (0 - 105 / 3.5s) */}
        <Sequence from={0} durationInFrames={105} name="Pytest Red Failure">
          <OffthreadVideo
            src={staticFile('claude_duet/assets/footage/claude_27_agentic_test_failure_red.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        </Sequence>

        {/* Cut 2: Green Miracle Pass (105 - 135 / 1.0s) */}
        <Sequence from={105} durationInFrames={30} name="Pytest Green Pass">
          <OffthreadVideo
            src={staticFile('claude_duet/assets/footage/claude_29_agentic_pytest_pass_green.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        </Sequence>

        {/* Cut 3: User Prompts Claude (135 - 345 / 7.0s) */}
        <Sequence from={135} durationInFrames={210} name="User Bug Prompt">
          <OffthreadVideo
            src={staticFile('claude_duet/assets/footage/claude_25_agentic_bug_request.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        </Sequence>

        {/* Cut 4: Claude Fixes C Algorithm (345 - 585 / 8.0s) */}
        <Sequence from={345} durationInFrames={240} name="Fix C Algorithm">
          <OffthreadVideo
            src={staticFile('claude_duet/assets/footage/claude_28_agentic_fix_algorithm.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        </Sequence>

        {/* Cut 5: Bash Execution in Terminal (585 - 832 / 8.23s) */}
        <Sequence from={585} durationInFrames={247} name="Terminal Execution">
          <OffthreadVideo
            src={staticFile('claude_duet/assets/footage/claude_23_coding_terminal_execution.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        </Sequence>

        {/* Cut 6: Boris Cherny Verdict (832 - 922 / 3.0s) */}
        <Sequence from={832} durationInFrames={90} name="Boris Cherny Soundbite">
          <OffthreadVideo
            src={staticFile('claude_duet/assets/footage/unmuted_04_boris_verdict.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            muted
          />
        </Sequence>

        {/* Cut 7: Red Terminal Close-Up (922 - 1114 / 6.4s) */}
        <Sequence from={922} durationInFrames={192} name="Terminal Close-Up Outro">
          <OffthreadVideo
            src={staticFile('claude_duet/assets/footage/claude_27_agentic_test_failure_red.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            startFrom={120}
            muted
          />
        </Sequence>
      </div>

      {/* =========================================================================
          AUDIO ORCHESTRATION
          ========================================================================= */}
      {/* 1. Engineer Soundbite at Hook */}
      <Sequence from={0} durationInFrames={135} name="Audio: Hook Soundbite">
        <Audio
          src={staticFile('claude_duet/assets/audio/primary_03_engineer_soundbite.wav')}
          volume={(f) =>
            interpolate(f, [0, 4, 131, 135], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* 2. VO Body (Red to green, terminal subagent, C code patch) */}
      <Sequence from={135} durationInFrames={697} name="Audio: VO Claude Pytest">
        <Audio
          src={staticFile('claude_duet/assets/audio/shorts/vo_short02_red_to_green.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* 3. Boris Cherny Unmuted Soundbite */}
      <Sequence from={832} durationInFrames={90} name="Audio: Boris Soundbite">
        <Audio
          src={staticFile('claude_duet/assets/audio/unmuted_04_boris_verdict.wav')}
          volume={(f) =>
            interpolate(f, [0, 4, 86, 90], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* 4. VO Loop Outro */}
      <Sequence from={922} durationInFrames={192} name="Audio: VO Loop Outro">
        <Audio
          src={staticFile('claude_duet/assets/audio/shorts/vo_short02_red_to_green_loop.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* Ambient background score */}
      <Audio
        src={staticFile('claude_duet/assets/audio/master_documentary_soundtrack.mp3')}
        volume={0.12}
      />

      {/* =========================================================================
          TOP HEADER HOOK (Sticky at top: 240px)
          ========================================================================= */}
      <ShortsHeader
        category="ANTHROPIC // CLAUDE CODE"
        title="Red to Green in 10 Seconds"
        accentColor="#22C55E"
      />

      {/* Channel Subscribe Badge (Frames 30 - 180) */}
      <ShortsStartSubscribeBadge />

      {/* =========================================================================
          DYNAMIC CAPTIONS (bottom: 740px)
          ========================================================================= */}
      {frame < 105 && (
        <ShortsCaption
          text="14 FAILED TESTS IN TERMINAL"
          highlightWord="14 FAILED"
          accentColor="#EF4444"
        />
      )}
      {frame >= 105 && frame < 135 && (
        <ShortsCaption
          text="14 PASSED IN 0.42 SECONDS!"
          highlightWord="14 PASSED"
          accentColor="#22C55E"
        />
      )}
      {frame >= 135 && frame < 345 && (
        <ShortsCaption
          text="Autocomplete assistants leave you to debug alone"
          highlightWord="debug alone"
          accentColor="#F59E0B"
        />
      )}
      {frame >= 345 && frame < 585 && (
        <ShortsCaption
          text="Claude Code lives inside your command line"
          highlightWord="command line"
          accentColor="#38BDF8"
        />
      )}
      {frame >= 585 && frame < 832 && (
        <ShortsCaption
          text="Reads traceback, fixes C code, commits passing build"
          highlightWord="passing build"
          accentColor="#22C55E"
        />
      )}
      {frame >= 832 && frame < 922 && (
        <ShortsCaption
          text="Senior engineer living inside your terminal"
          highlightWord="Senior engineer"
          accentColor="#A855F7"
        />
      )}
      {frame >= 922 && (
        <ShortsCaption
          text="Watch what happens when tests fail..."
          highlightWord="tests fail"
          accentColor="#EF4444"
        />
      )}

      {/* =========================================================================
          LOWER-THIRD TELEMETRY CARDS (bottom: 500px)
          ========================================================================= */}
      {/* Card 0: Frame 0 Hook */}
      <ShortsTelemetryCard
        fromFrame={10}
        durationFrames={120}
        tag="TEST SUITE CRASH"
        headline="14 Assertion Failures"
        accentColor="#EF4444"
        metrics={[
          { label: 'STATUS', value: '14 FAILED', sub: 'Pytest Traceback' },
          { label: 'FIX TIME', value: '10 SECONDS', sub: 'Claude Code Agent', highlight: true },
        ]}
      />

      {/* Card 1: Test Suite Fix */}
      <ShortsTelemetryCard
        fromFrame={135}
        durationFrames={365}
        tag="TEST-DRIVEN SUBAGENT"
        headline="Pytest Automated Resolution"
        accentColor="#22C55E"
        metrics={[
          { label: 'INITIAL TESTS', value: '14 FAILED', sub: 'Assertion Error' },
          { label: 'POST-FIX RESULT', value: '14 PASSED', sub: 'In 0.42 Seconds', highlight: true },
        ]}
      />

      {/* Card 2: CLI Subagent Architecture */}
      <ShortsTelemetryCard
        fromFrame={520}
        durationFrames={310}
        tag="AUTONOMOUS CLI"
        headline="Subagent Bash Execution"
        accentColor="#38BDF8"
        metrics={[
          { label: 'TRACEBACK', value: 'PARSED', sub: 'Full AST Tree' },
          { label: 'GIT COMMIT', value: 'AUTO-PUSH', sub: 'Verified Passing', highlight: true },
        ]}
      />

      {/* Card 3: Boris Cherny Verdict */}
      <ShortsTelemetryCard
        fromFrame={835}
        durationFrames={270}
        tag="ANTHROPIC LEADERSHIP"
        headline="The End of Autocomplete"
        accentColor="#A855F7"
        metrics={[
          { label: 'FOUNDER', value: 'BORIS CHERNY', sub: 'Head of Claude Code' },
          { label: 'PARADIGM', value: 'TERMINAL', sub: 'Replaces IDE Plugins', highlight: true },
        ]}
      />
    </AbsoluteFill>
  );
};
