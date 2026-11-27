import React from 'react';
import { Audio, OffthreadVideo, Sequence, staticFile, interpolate } from 'remotion';
import { Dave2DFloatingTelemetry } from '../components';

/**
 * Act 2: The Autonomous Debugging Shock & Engineer Keynote
 * Total Duration: 2,035 frames (67.83 seconds @ 30fps)
 * 
 * 50%+ RETENTION MANDATE:
 * - 0:00 - 0:44.5 (Frames 0 - 1336): The Red-to-Green Automated Debugging Loop (vo_doc_act2_part1.mp3)
 *   100% active VS Code and terminal: Writing pytest -> test fails -> code refactored -> test passes green.
 * - 0:44.5 - 0:55.3 (Frames 1336 - 1660 / 324 frames): Official Anthropic Software Engineer Soundbite
 *   "As a software engineer, I find that writing tests and fixing code usually takes much longer..."
 * - 0:55.3 - 1:07.8 (Frames 1660 - 2035 / 375 frames): Host Transition into Model Economics (vo_doc_act2_part2.mp3)
 */
export const Act2SuperpowersScene: React.FC = () => {
  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: '#060B14',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* =========================================================================
          AUDIO LAYER: PART 1 VO + UNMUTED ENGINEER KEYNOTE + PART 2 VO
          ========================================================================= */}
      {/* 1. Host Voiceover Part 1: Red-to-Green Debugging (Frames 0 - 1336 / 44.54s) */}
      <Sequence from={0} durationInFrames={1336} name="Host VO Part 1">
        <Audio
          src={staticFile('claude_duet/assets/audio/vo_doc_act2_part1.mp3')}
          volume={1}
        />
      </Sequence>

      {/* 2. Unmuted Engineer Keynote Soundbite (Frames 1336 - 1660 / 324 frames / 10.8s) */}
      <Sequence from={1336} durationInFrames={324} name="Engineer Keynote Audio">
        <Audio
          src={staticFile('claude_duet/assets/audio/primary_03_engineer_soundbite.wav')}
          volume={(f) =>
            interpolate(f, [0, 5, 319, 324], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* 3. Host Voiceover Part 2: Transition into Economics (Frames 1660 - 2035 / 375 frames / 12.5s) */}
      <Sequence from={1660} durationInFrames={375} name="Host VO Part 2">
        <Audio
          src={staticFile('claude_duet/assets/audio/vo_doc_act2_part2.mp3')}
          volume={1}
        />
      </Sequence>

      {/* =========================================================================
          VIDEO B-ROLL CUTS (volume={0} ENFORCED TO PREVENT COLLISION)
          ========================================================================= */}
      {/* Cut 1: Writing Pytest Test (Frames 0 - 350 / dur: 350 / real: 600) */}
      <Sequence from={0} durationInFrames={350} name="Cut 1: Write Pytest Test">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/claude_26_agentic_write_pytest.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 2: Test Crashing in RED (Frames 350 - 700 / dur: 350 / real: 510) */}
      <Sequence from={350} durationInFrames={350} name="Cut 2: Failing Test Red">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/claude_27_agentic_test_failure_red.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 3: Autonomous Algorithm Refactor (Frames 700 - 1050 / dur: 350 / real: 600) */}
      <Sequence from={700} durationInFrames={350} name="Cut 3: Algorithm Fix">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/claude_28_agentic_fix_algorithm.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 4: Test Turning GREEN (Frames 1050 - 1336 / dur: 286 / real: 570) */}
      <Sequence from={1050} durationInFrames={286} name="Cut 4: Pytest Pass Green">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/claude_29_agentic_pytest_pass_green.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 5: UNMUTED ANTHROPIC ENGINEER (Frames 1336 - 1660 / dur: 324 / real: 324) */}
      <Sequence from={1336} durationInFrames={324} name="Cut 5: Anthropic Engineer Keynote">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/primary_03_engineer_soundbite.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 6: Claude Code Terminal Execution (Frames 1660 - 2035 / dur: 375 / real: 902) */}
      <Sequence from={1660} durationInFrames={375} name="Cut 6: Claude Code Terminal">
        <OffthreadVideo
          src={staticFile('claude_duet/assets/footage/claude_23_coding_terminal_execution.mp4')}
          volume={0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* =========================================================================
          MOTION GRAPHICS OVERLAYS (<15% SCREEN OCCUPANCY)
          ========================================================================= */}
      {/* 1. Debugging Telemetry (Frames 30 - 360 / 11 seconds) */}
      <Sequence from={30} durationInFrames={330} name="Telemetry: Red-to-Green Loop">
        <Dave2DFloatingTelemetry
          title="AUTONOMOUS DEBUGGING PIPELINE"
          metric="ASSERTION FAILURE TRAP"
          subtext="LIVE PYTEST EXECUTION · MEMORY LEAK ISOLATION"
          accentColor="#EF4444"
          bottom={180}
        />
      </Sequence>

      {/* 2. Green Pass Telemetry (Frames 1050 - 1330 / 9.3 seconds) */}
      <Sequence from={1050} durationInFrames={280} name="Telemetry: 100% Pass">
        <Dave2DFloatingTelemetry
          title="REFACTOR COMPLETE"
          metric="32/32 TESTS PASSED"
          subtext="ZERO HUMAN EDITS · SUB-SECOND COMPILE TIME"
          accentColor="#10B981"
          bottom={180}
        />
      </Sequence>
    </div>
  );
};
