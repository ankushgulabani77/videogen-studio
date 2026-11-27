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

export const CH06_SOUNDBITE_FRAMES = 255; // 8.50s @ 30fps
export const CH06_VO_FRAMES = 1390; // 46.33s @ 30fps
export const CH06_TOTAL_FRAMES = CH06_SOUNDBITE_FRAMES + CH06_VO_FRAMES; // 1,645 frames (54.83s)

export const Chapter06Multiplayer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#141413' }}>
      {/* ========================================================
          BEAT 1: UNMUTED KEYNOTE HOOK (Frames 0 -> 255 / 8.5s)
          Spoken: "No more downloading, sharing, and sending back.
          You can now work together right in Claude."
          Audio: Primary source audio @ 1.0 (VO paused)
          ======================================================== */}
      <Sequence from={0} durationInFrames={CH06_SOUNDBITE_FRAMES}>
        <Audio
          src={staticFile('claude_7_features/assets/audio/unmuted_06_collab.wav')}
          volume={1.0}
        />
        <AbsoluteFill>
          <div style={{ width: '100%', height: '100%' }}>
            <OffthreadVideo
              src={staticFile('claude_7_features/assets/footage/unmuted_06_collab.mp4')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <UnmutedSoundbiteChyron
            speaker="ANTHROPIC COLLAB LEAD"
            role="TEAM SYSTEMS"
            quote="No more downloading, sharing, and sending back. You can now work together right in Claude."
            delayFrames={4}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ========================================================
          BEAT 2 & 3: FORENSIC NARRATOR BREAKDOWN & LIVE PROOF
          (Frames 255 -> 1645 / 46.33s)
          ======================================================== */}
      <Sequence from={CH06_SOUNDBITE_FRAMES} durationInFrames={CH06_VO_FRAMES}>
        {/* Voiceover audio normalized to -14 LUFS */}
        <Audio
          src={staticFile('claude_7_features/assets/audio/ch06_multiplayer_vo.wav')}
          volume={1.0}
        />

        {/* Step 1: The Daily Pain - Single-player isolation (Frames 0 -> 240 / 8.0s) */}
        <Sequence from={0} durationInFrames={240}>
          <CollabCutScreen
            videoSrc="claude_7_features/assets/footage/cut_29_single_player_pain.mp4"
            category="STEP 1 // THE DAILY PAIN"
            headline="SINGLE-PLAYER ISOLATION"
            subline="Copy-Pasting Artifacts into Google Docs Breaks Live Interactivity"
            durationFrames={240}
          />
        </Sequence>

        {/* Step 2: The 1-Line Trigger - Multiplayer sharing (Frames 240 -> 540 / 10.0s) */}
        <Sequence from={240} durationInFrames={300}>
          <CollabCutScreen
            videoSrc="claude_7_features/assets/footage/cut_30_share_permissions.mp4"
            category="STEP 2 // THE 1-LINE TRIGGER"
            headline="MULTIPLAYER WORKSPACE SHARING"
            subline="Granular Editor Permissions · Invite Teammates Directly Into Canvas"
            durationFrames={300}
          />
        </Sequence>

        {/* Step 3: Live Collab Proof - Multi-Cursor Co-Authoring (Frames 540 -> 1080 / 18.0s) */}
        <Sequence from={540} durationInFrames={540}>
          <CollabCutScreen
            videoSrc="claude_7_features/assets/footage/cut_31_multi_cursor_editing.mp4"
            category="STEP 3 // LIVE COLLAB PROOF"
            headline="ACTIVE MULTI-CURSOR COWORK"
            subline="Teammates Edit Simultaneously · Tag @Claude for Instant Structural Edits"
            durationFrames={540}
          />
        </Sequence>

        {/* Step 4: Concrete Takeaway - Team Canvas & Audit Trail (Frames 1080 -> 1390 / 10.33s) */}
        <Sequence from={1080} durationInFrames={310}>
          <CollabCutScreen
            videoSrc="claude_7_features/assets/footage/cut_32_verified_audit_trail.mp4"
            category="STEP 4 // CONCRETE TAKEAWAY"
            headline="REAL-TIME TEAM CANVAS"
            subline="Claude as an Active Multi-User Participant · Unified Version Control"
            durationFrames={310}
          />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

interface CollabCutScreenProps {
  videoSrc: string;
  category: string;
  headline: string;
  subline: string;
  durationFrames: number;
}

const CollabCutScreen: React.FC<CollabCutScreenProps> = ({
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
