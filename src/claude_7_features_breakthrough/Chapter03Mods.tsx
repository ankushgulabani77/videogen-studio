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
import { ChyronBadge } from './ChyronBadge';
import { UnmutedSoundbiteChyron } from './UnmutedSoundbiteChyron';
import { ClaudeTerminalFlat } from './ClaudeTerminalFlat';

export const CH03_SOUNDBITE_FRAMES = 354; // 11.80s @ 30fps
export const CH03_PART1_FRAMES = 1052; // 35.08s
export const CH03_PART2_FRAMES = 374; // 12.46s
export const CH03_VO_TOTAL_FRAMES = CH03_PART1_FRAMES + CH03_PART2_FRAMES; // 1,426 frames
export const CH03_TOTAL_FRAMES = CH03_SOUNDBITE_FRAMES + CH03_VO_TOTAL_FRAMES; // 1,780 frames (59.33s @ 30fps)

export const Chapter03Mods: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#141413' }}>
      {/* ========================================================
          BEAT 1: UNMUTED KEYNOTE HOOK (Frames 0 -> 354 / 11.8s)
          Spoken: "We just added mods to Claude Code, and with a mod,
          you can directly change how Claude Code itself works..."
          Audio: Primary source audio @ 1.0 (VO paused)
          ======================================================== */}
      <Sequence from={0} durationInFrames={CH03_SOUNDBITE_FRAMES}>
        <Audio
          src={staticFile('claude_7_features/assets/audio/unmuted_03_mods.wav')}
          volume={1.0}
        />
        <AbsoluteFill>
          <div style={{ width: '100%', height: '100%' }}>
            <OffthreadVideo
              src={staticFile('claude_7_features/assets/footage/unmuted_03_mods.mp4')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <UnmutedSoundbiteChyron
            speaker="LYDIA"
            role="CLI RUNTIME TEAM · ANTHROPIC"
            quote="We just added mods to Claude Code, and with a mod, you can directly change how Claude Code itself works."
            delayFrames={4}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ========================================================
          BEAT 2 & 3: FORENSIC NARRATOR BREAKDOWN & LIVE PROOF
          (Frames 354 -> 1780 / 47.53s)
          ======================================================== */}
      <Sequence from={CH03_SOUNDBITE_FRAMES} durationInFrames={CH03_VO_TOTAL_FRAMES}>
        {/* Part 1 Voiceover */}
        <Sequence from={0} durationInFrames={CH03_PART1_FRAMES}>
          <Audio
            src={staticFile('claude_7_features/assets/audio/ch03_mods_part1_vo.wav')}
            volume={1.0}
          />
        </Sequence>

        {/* Part 2 Voiceover */}
        <Sequence from={CH03_PART1_FRAMES} durationInFrames={CH03_PART2_FRAMES}>
          <Audio
            src={staticFile('claude_7_features/assets/audio/ch03_mods_part2_vo.wav')}
            volume={1.0}
          />
        </Sequence>

        {/* Cut 16: Flat Claude Terminal Intro (Frames 0 -> 210 / 7.0s) */}
        <Sequence from={0} durationInFrames={210}>
          <AbsoluteFill>
            <ClaudeTerminalFlat />

            <ChyronBadge
              category="STEP 1 // THE DAILY PAIN"
              headline="FIXED CLI BOUNDARIES"
              subline="Standard Terminal Copilots Cannot Be Extended Or Monitored"
              delayFrames={8}
            />
          </AbsoluteFill>
        </Sequence>

        {/* Cut 17: TypeScript Mods Directory (Frames 210 -> 580 / 12.3s) */}
        <Sequence from={210} durationInFrames={370}>
          <ModsCutScreen
            videoSrc="claude_7_features/assets/footage/cut_17_mods_directory.mp4"
            category="STEP 2 // THE 1-LINE TRIGGER"
            headline="TYPESCRIPT MODS API"
            subline="Intercept Prompts · Inject Custom Tool Verification Scripts"
            durationFrames={370}
          />
        </Sequence>

        {/* Cut 18: Live Context Inspector (Frames 580 -> 1052 / 15.7s) */}
        <Sequence from={580} durationInFrames={472}>
          <ModsCutScreen
            videoSrc="claude_7_features/assets/footage/cut_18_mods_context_inspector.mp4"
            category="STEP 3 // LIVE CODE PROOF"
            headline="REAL-TIME TOKEN MONITOR"
            subline="Live Split Pane Renders Memory & Token Costs in Real Time"
            durationFrames={472}
          />
        </Sequence>

        {/* Cut 20: Security Masking & Takeaway (Frames 1052 -> 1426 / 12.46s) */}
        <Sequence from={CH03_PART1_FRAMES} durationInFrames={CH03_PART2_FRAMES}>
          <ModsCutScreen
            videoSrc="claude_7_features/assets/footage/cut_20_mods_security_mask.mp4"
            category="STEP 4 // CONCRETE TAKEAWAY"
            headline="TAILORED SECURITY POLICIES"
            subline="Automated Sensitive Data Masking Directly In CLI Output"
            durationFrames={CH03_PART2_FRAMES}
          />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

interface ModsCutScreenProps {
  videoSrc: string;
  category: string;
  headline: string;
  subline: string;
  durationFrames: number;
}

const ModsCutScreen: React.FC<ModsCutScreenProps> = ({
  videoSrc,
  category,
  headline,
  subline,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationFrames], [1.0, 1.03], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <OffthreadVideo
          src={staticFile(videoSrc)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      <ChyronBadge
        category={category}
        headline={headline}
        subline={subline}
        delayFrames={8}
      />
    </AbsoluteFill>
  );
};
