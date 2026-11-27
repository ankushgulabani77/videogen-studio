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

export const CH01_SOUNDBITE_FRAMES = 258; // 8.60s @ 30fps
export const CH01_VO_FRAMES = 1357; // 45.24s @ 30fps
export const CH01_TOTAL_FRAMES = CH01_SOUNDBITE_FRAMES + CH01_VO_FRAMES; // 1,615 frames (53.83s)

export const Chapter01Motion: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#141413' }}>
      {/* ========================================================
          BEAT 1: UNMUTED KEYNOTE HOOK (Frames 0 -> 258 / 8.6s)
          Spoken: "Today I want to show you two new artifact types:
          Claude Dashboards and Claude Motion."
          Audio: Primary source audio @ 1.0 (VO paused)
          ======================================================== */}
      <Sequence from={0} durationInFrames={CH01_SOUNDBITE_FRAMES}>
        <Audio
          src={staticFile('claude_7_features/assets/audio/unmuted_01_motion.wav')}
          volume={1.0}
        />
        <AbsoluteFill>
          <div style={{ width: '100%', height: '100%' }}>
            <OffthreadVideo
              src={staticFile('claude_7_features/assets/footage/unmuted_01_motion.mp4')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <UnmutedSoundbiteChyron
            speaker="ANTHROPIC DEMO LEAD"
            role="PRODUCT ENGINEERING"
            quote="Today I want to show you two new artifact types: Claude Dashboards and Claude Motion."
            delayFrames={4}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ========================================================
          BEAT 2 & 3: FORENSIC NARRATOR BREAKDOWN & LIVE PROOF
          (Frames 258 -> 1615 / 45.24s)
          ======================================================== */}
      <Sequence from={CH01_SOUNDBITE_FRAMES} durationInFrames={CH01_VO_FRAMES}>
        {/* Voiceover audio normalized to -14 LUFS */}
        <Audio
          src={staticFile('claude_7_features/assets/audio/ch01_motion_vo.wav')}
          volume={1.0}
        />

        {/* Step 1: The Daily Pain - Manual spreadsheet friction (Frames 0 -> 240 / 8.0s) */}
        <Sequence from={0} durationInFrames={240}>
          <MotionCutScreen
            videoSrc="claude_7_features/assets/footage/cut_07_csv_friction.mp4"
            category="STEP 1 // THE DAILY PAIN"
            headline="MANUAL SPREADSHEET FRICTION"
            subline="Exporting CSVs & Building Decks by Hand · 3 Hours Wasted"
            durationFrames={240}
          />
        </Sequence>

        {/* Step 2: The 1-Line Trigger - One prompt to generate motion (Frames 240 -> 540 / 10.0s) */}
        <Sequence from={240} durationInFrames={300}>
          <MotionCutScreen
            videoSrc="claude_7_features/assets/footage/cut_08_prompt_trigger.mp4"
            category="STEP 2 // THE 1-LINE TRIGGER"
            headline="PROMPT-TO-MOTION WORKFLOW"
            subline="Connect Data Platform & Type Intent · Zero Manual Formatting"
            durationFrames={300}
          />
        </Sequence>

        {/* Step 3: Live Proof - Dynamic motion graphics assembling (Frames 540 -> 1080 / 18.0s) */}
        <Sequence from={540} durationInFrames={540}>
          <MotionCutScreen
            videoSrc="claude_7_features/assets/footage/cut_09_motion_animation.mp4"
            category="STEP 3 // LIVE CODE PROOF"
            headline="100% CODE-DRAWN MOTION"
            subline="Generates Keyframed Transitions · Broadcast-Ready Video Output"
            durationFrames={540}
          />
        </Sequence>

        {/* Step 4: Concrete Takeaway - Notion embed & time saved (Frames 1080 -> 1357 / 9.2s) */}
        <Sequence from={1080} durationInFrames={277}>
          <MotionCutScreen
            videoSrc="claude_7_features/assets/footage/cut_11_notion_embed.mp4"
            category="STEP 4 // CONCRETE TAKEAWAY"
            headline="3 HOURS SAVED IN 30 SECONDS"
            subline="Live Embedded Explainer · Eliminates PowerPoint Forever"
            durationFrames={277}
          />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

interface MotionCutScreenProps {
  videoSrc: string;
  category: string;
  headline: string;
  subline: string;
  durationFrames: number;
}

const MotionCutScreen: React.FC<MotionCutScreenProps> = ({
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
