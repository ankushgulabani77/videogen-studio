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

export const CH05_SOUNDBITE_FRAMES = 300; // 10.00s @ 30fps
export const CH05_VO_FRAMES = 1202; // 40.07s @ 30fps
export const CH05_TOTAL_FRAMES = CH05_SOUNDBITE_FRAMES + CH05_VO_FRAMES; // 1,502 frames (50.07s)

export const Chapter05Design: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#141413' }}>
      {/* ========================================================
          BEAT 1: UNMUTED KEYNOTE HOOK (Frames 0 -> 300 / 10.0s)
          Spoken: "Now I have Claude Design so I can do a quick design
          spike on it and get something better."
          Audio: Primary source audio @ 1.0 (VO paused)
          ======================================================== */}
      <Sequence from={0} durationInFrames={CH05_SOUNDBITE_FRAMES}>
        <Audio
          src={staticFile('claude_7_features/assets/audio/unmuted_05_design.wav')}
          volume={1.0}
        />
        <AbsoluteFill>
          <div style={{ width: '100%', height: '100%' }}>
            <OffthreadVideo
              src={staticFile('claude_7_features/assets/footage/unmuted_05_design.mp4')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <UnmutedSoundbiteChyron
            speaker="NATE"
            role="PRODUCT DESIGNER · ANTHROPIC"
            quote="Now I have Claude Design so I can do a quick design spike on it and get something better."
            delayFrames={4}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ========================================================
          BEAT 2 & 3: FORENSIC NARRATOR BREAKDOWN & LIVE PROOF
          (Frames 300 -> 1502 / 40.07s)
          ======================================================== */}
      <Sequence from={CH05_SOUNDBITE_FRAMES} durationInFrames={CH05_VO_FRAMES}>
        {/* Voiceover audio normalized to -14 LUFS */}
        <Audio
          src={staticFile('claude_7_features/assets/audio/ch05_design_vo.wav')}
          volume={1.0}
        />

        {/* Step 1: The Daily Pain - Figma handoff friction (Frames 0 -> 240 / 8.0s) */}
        <Sequence from={0} durationInFrames={240}>
          <DesignCutScreen
            videoSrc="claude_7_features/assets/footage/cut_25_figma_handoff_pain.mp4"
            category="STEP 1 // THE DAILY PAIN"
            headline="THE FIGMA-TO-CODE HANDOFF"
            subline="Design Mockups Get Lost In Translation During Frontend Rebuilds"
            durationFrames={240}
          />
        </Sequence>

        {/* Step 2: Architecture Reveal - Live browser sandbox (Frames 240 -> 440 / 6.67s) */}
        <Sequence from={240} durationInFrames={200}>
          <DesignCutScreen
            videoSrc="claude_7_features/assets/footage/sb03_nate_design.mp4"
            category="STEP 2 // INTERACTIVE CANVAS"
            headline="DIRECT VISUAL MANIPULATION"
            subline="Live React Preview Running In Sandbox · Instant Component Inspection"
            durationFrames={200}
          />
        </Sequence>

        {/* Step 3: Live UI Proof - Interactive Pinning (Frames 440 -> 840 / 13.33s) */}
        <Sequence from={440} durationInFrames={400}>
          <DesignCutScreen
            videoSrc="claude_7_features/assets/footage/cut_27_interactive_pinning.mp4"
            category="STEP 3 // LIVE UI PROOF"
            headline="INTERACTIVE VISUAL PINNING"
            subline="Click Components Directly · Drop Comment Pins · Instant React Refactoring"
            durationFrames={400}
          />
        </Sequence>

        {/* Step 4: Concrete Takeaway - Production Deploy (Frames 840 -> 1202 / 12.07s) */}
        <Sequence from={840} durationInFrames={362}>
          <DesignCutScreen
            videoSrc="claude_7_features/assets/footage/cut_28_deployed_react_app.mp4"
            category="STEP 4 // CONCRETE TAKEAWAY"
            headline="IDEA TO DEPLOY IN 10 MINUTES"
            subline="Production-Ready Vite + Tailwind Code Exported Directly"
            durationFrames={362}
          />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

interface DesignCutScreenProps {
  videoSrc: string;
  category: string;
  headline: string;
  subline: string;
  durationFrames: number;
}

const DesignCutScreen: React.FC<DesignCutScreenProps> = ({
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
