import React from 'react';
import { Audio, Sequence, staticFile, interpolate } from 'remotion';
import { Act1NotificationScene } from './scenes/Act1NotificationScene';
import { Act2SuperpowersScene } from './scenes/Act2SuperpowersScene';
import { Act3RealityCheckScene } from './scenes/Act3RealityCheckScene';
import { Act4FrontierWarsScene } from './scenes/Act4FrontierWarsScene';
import { Act5BuyingVerdictScene } from './scenes/Act5BuyingVerdictScene';

/**
 * ClaudeDuetMasterVideo
 * 
 * Total Duration: 9,835 frames @ 30 FPS (327.83 seconds / 5:27 min)
 * 
 * MASTER 50%+ RETENTION DOCTRINE:
 * - Act 1: The 18-Cent Website Hook & Token Shock (0 - 2,196 frames / 73.20s)
 * - Act 2: The Autonomous Debugging Shock & Engineer Keynote (2,196 - 4,231 frames / 67.83s)
 * - Act 3: The $20 vs $200 Dilemma & 5-Hour Lockout Truth (4,231 - 5,800 frames / 52.31s)
 * - Act 4: The 3 Claude Models: Why Opus is a $200 Trap (5,800 - 7,551 frames / 58.36s)
 * - Act 5: Claude Code CLI, Decision Matrix & Outro (7,551 - 9,835 frames / 76.13s)
 * 
 * 100% PURE PRODUCTION QUALITY:
 * - 100% authentic official Anthropic screen recordings and keynotes.
 * - ZERO overruns: seq_dur <= real_clip_dur across all 19 cuts.
 * - Dynamic ducking: Ambient music drops to 0.04 during keynote speech.
 */
export const ClaudeDuetMasterVideo: React.FC = () => {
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
          MASTER DOCUMENTARY AMBIENT SOUNDTRACK (Stereo with Dynamic Ducking)
          ========================================================================= */}
      <Audio
        src={staticFile('claude_duet/assets/audio/master_documentary_soundtrack.mp3')}
        volume={(f) => {
          // Keynote Ducking Zone: Act 2 Engineer Keynote (Global frames 3530 - 3860)
          if (f >= 3520 && f <= 3870) {
            return interpolate(f, [3520, 3535, 3850, 3870], [0.12, 0.04, 0.04, 0.12], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }

          // Outro End Card: 9,655 - 9,835 (Swell to 0.20, then fade to pure silence)
          if (f >= 9655) {
            return interpolate(f, [9655, 9685, 9785, 9835], [0.12, 0.20, 0.20, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }

          return 0.12;
        }}
      />

      {/* =========================================================================
          ACT 1: THE 18-CENT WEBSITE HOOK & TOKEN SHOCK (0 - 2,196 frames)
          ========================================================================= */}
      <Sequence from={0} durationInFrames={2196} name="Act 1: Website Hook & 18c Token Shock">
        <Act1NotificationScene />
      </Sequence>

      {/* =========================================================================
          ACT 2: THE AUTONOMOUS DEBUGGING SHOCK (2,196 - 4,231 frames)
          ========================================================================= */}
      <Sequence from={2196} durationInFrames={2035} name="Act 2: Red-to-Green Dev Loop">
        <Act2SuperpowersScene />
      </Sequence>

      {/* =========================================================================
          ACT 3: THE $20 VS $200 DILEMMA & LOCKOUT TRUTH (4,231 - 5,800 frames)
          ========================================================================= */}
      <Sequence from={4231} durationInFrames={1569} name="Act 3: The 5-Hour Lockout Truth">
        <Act3RealityCheckScene />
      </Sequence>

      {/* =========================================================================
          ACT 4: THE 3 CLAUDE MODELS: THE OPUS TRAP (5,800 - 7,551 frames)
          ========================================================================= */}
      <Sequence from={5800} durationInFrames={1751} name="Act 4: Why Opus is a $200 Trap">
        <Act4FrontierWarsScene />
      </Sequence>

      {/* =========================================================================
          ACT 5: CLAUDE CODE CLI & FINAL VERDICT (7,551 - 9,835 frames)
          ========================================================================= */}
      <Sequence from={7551} durationInFrames={2284} name="Act 5: Final Decision Matrix">
        <Act5BuyingVerdictScene />
      </Sequence>
    </div>
  );
};
