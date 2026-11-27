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

export const CH04_SOUNDBITE_FRAMES = 420; // 14.00s @ 30fps
export const CH04_VO_FRAMES = 1456; // 48.53s @ 30fps
export const CH04_TOTAL_FRAMES = CH04_SOUNDBITE_FRAMES + CH04_VO_FRAMES; // 1,876 frames (62.53s)

export const Chapter04Projects: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#141413' }}>
      {/* ========================================================
          BEAT 1: UNMUTED KEYNOTE HOOK (Frames 0 -> 420 / 14.0s)
          Spoken: "Claude broke my goal into smaller tasks and assigned
          a team to work on each task in parallel."
          Audio: Primary source audio @ 1.0 (VO paused)
          ======================================================== */}
      <Sequence from={0} durationInFrames={CH04_SOUNDBITE_FRAMES}>
        <Audio
          src={staticFile('claude_7_features/assets/audio/unmuted_04_projects.wav')}
          volume={1.0}
        />
        <AbsoluteFill>
          <div style={{ width: '100%', height: '100%' }}>
            <OffthreadVideo
              src={staticFile('claude_7_features/assets/footage/unmuted_04_projects.mp4')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <UnmutedSoundbiteChyron
            speaker="PROJECTS ARCHITECTURE LEAD"
            role="ANTHROPIC ENGINEERING"
            quote="Claude broke my goal into smaller tasks and assigned a team to work on each task in parallel."
            delayFrames={4}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ========================================================
          BEAT 2 & 3: FORENSIC NARRATOR BREAKDOWN & LIVE PROOF
          (Frames 420 -> 1876 / 48.53s)
          ======================================================== */}
      <Sequence from={CH04_SOUNDBITE_FRAMES} durationInFrames={CH04_VO_FRAMES}>
        {/* Voiceover audio normalized to -14 LUFS */}
        <Audio
          src={staticFile('claude_7_features/assets/audio/ch04_projects_vo.wav')}
          volume={1.0}
        />

        {/* Step 1: The Daily Pain - Multi-tab chaos (Frames 0 -> 240 / 8.0s) */}
        <Sequence from={0} durationInFrames={240}>
          <ProjectsCutScreen
            videoSrc="claude_7_features/assets/footage/cut_21_tab_chaos_pain.mp4"
            category="STEP 1 // THE DAILY PAIN"
            headline="CONTEXT COLLAPSE IN CHATS"
            subline="Multi-Tab Chaos · Copying Diffs Across Git Branches"
            durationFrames={240}
          />
        </Sequence>

        {/* Step 2: Architecture Reveal - Parallel Task Decomposition (Frames 240 -> 599 / 11.97s) */}
        <Sequence from={240} durationInFrames={359}>
          <ProjectsCutScreen
            videoSrc="claude_7_features/assets/footage/sb02_projects_lead.mp4"
            category="STEP 2 // ARCHITECTURE REVEAL"
            headline="PARALLEL TASK DECOMPOSITION"
            subline="Anthropic Core · Breaking Single Prompts Into Concurrently Executing Threads"
            durationFrames={359}
          />
        </Sequence>

        {/* Step 3: Live Agent Proof - Multi-Thread Concurrency (Frames 599 -> 1100 / 16.7s) */}
        <Sequence from={599} durationInFrames={501}>
          <ProjectsCutScreen
            videoSrc="claude_7_features/assets/footage/cut_23_threads_concurrency.mp4"
            category="STEP 3 // LIVE AGENT PROOF"
            headline="MULTI-THREAD CONCURRENCY"
            subline="Thread A: SQLite Schema · Thread B: Playwright Tests · Local Verification"
            durationFrames={501}
          />
        </Sequence>

        {/* Step 4: Concrete Takeaway - Automated Pull Request (Frames 1100 -> 1456 / 11.87s) */}
        <Sequence from={1100} durationInFrames={356}>
          <ProjectsCutScreen
            videoSrc="claude_7_features/assets/footage/cut_24_automated_pr_summary.mp4"
            category="STEP 4 // CONCRETE TAKEAWAY"
            headline="AUTONOMOUS VERIFIED PULL REQUEST"
            subline="Filing Production Branches with Comprehensive Markdown Summary"
            durationFrames={356}
          />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

interface ProjectsCutScreenProps {
  videoSrc: string;
  category: string;
  headline: string;
  subline: string;
  durationFrames: number;
}

const ProjectsCutScreen: React.FC<ProjectsCutScreenProps> = ({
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
