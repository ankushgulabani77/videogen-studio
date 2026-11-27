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

export const CH02_SOUNDBITE_FRAMES = 330; // 11.00s @ 30fps
export const CH02_VO_FRAMES = 1029; // 34.30s @ 30fps
export const CH02_TOTAL_FRAMES = CH02_SOUNDBITE_FRAMES + CH02_VO_FRAMES; // 1,359 frames (45.30s)

export const Chapter02Duet: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#141413' }}>
      {/* ========================================================
          BEAT 1: UNMUTED KEYNOTE HOOK (Frames 0 -> 330 / 11.0s)
          Spoken: "You can really see it with Opus 5.5 where it can have
          the discernment and judgment around when to be proactive..."
          Audio: Primary source audio @ 1.0 (VO paused)
          ======================================================== */}
      <Sequence from={0} durationInFrames={CH02_SOUNDBITE_FRAMES}>
        <Audio
          src={staticFile('claude_7_features/assets/audio/unmuted_02_duet.wav')}
          volume={1.0}
        />
        <AbsoluteFill>
          <div style={{ width: '100%', height: '100%' }}>
            <OffthreadVideo
              src={staticFile('claude_7_features/assets/footage/unmuted_02_duet.mp4')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <UnmutedSoundbiteChyron
            speaker="ANTHROPIC RESEARCH"
            role="MOBILE & AGENT SYSTEMS"
            quote="With Opus 5.5, it has the judgment around when to be proactive and act on your behalf."
            delayFrames={4}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ========================================================
          BEAT 2 & 3: FORENSIC NARRATOR BREAKDOWN & LIVE PROOF
          (Frames 330 -> 1359 / 34.30s)
          ======================================================== */}
      <Sequence from={CH02_SOUNDBITE_FRAMES} durationInFrames={CH02_VO_FRAMES}>
        <Audio
          src={staticFile('claude_7_features/assets/audio/ch02_duet_vo.wav')}
          volume={1.0}
        />

        {/* Step 1: The Reactive Bot Trap (Frames 0 -> 220 / 7.3s) */}
        <Sequence from={0} durationInFrames={220}>
          <DuetCutScreen
            videoSrc="claude_7_features/assets/footage/cut_12_reactive_bot_pain.mp4"
            category="STEP 1 // THE DAILY PAIN"
            headline="THE REACTIVE BOT TRAP"
            subline="Traditional AI Halts The Moment You Step Away From Your Desk"
            durationFrames={220}
          />
        </Sequence>

        {/* Step 2: The 1-Line Trigger - Proactive Duet background goal (Frames 220 -> 480 / 8.7s) */}
        <Sequence from={220} durationInFrames={260}>
          <DuetCutScreen
            videoSrc="claude_7_features/assets/footage/cut_13_duet_command.mp4"
            category="STEP 2 // THE 1-LINE TRIGGER"
            headline="BACKGROUND AGENT ENGINE"
            subline="Assign Autonomous Objective & Lock Your Phone · Zero Manual Prompting"
            durationFrames={260}
          />
        </Sequence>

        {/* Step 3: Live Proof - Autonomous execution log (Frames 480 -> 760 / 9.3s) */}
        <Sequence from={480} durationInFrames={280}>
          <DuetCutScreen
            videoSrc="claude_7_features/assets/footage/cut_14_duet_execution_log.mp4"
            category="STEP 3 // LIVE AGENT PROOF"
            headline="AUTONOMOUS DECISION FILTER"
            subline="Silent Database & Email Triage · Only Alerts for Invoice Authorization"
            durationFrames={280}
          />
        </Sequence>

        {/* Step 4: Concrete Takeaway - Native Mobile Remote & Background Notification (Frames 760 -> 1029 / 9.0s) */}
        <Sequence from={760} durationInFrames={269}>
          <DuetCutScreen
            videoSrc="claude_7_features/assets/footage/cut_15_duet_mobile_notification.mp4"
            category="STEP 4 // CONCRETE TAKEAWAY"
            headline="ZERO CHAT BABYSITTING"
            subline="94% Autonomous Execution · Alerts Only For Critical Decision Points"
            durationFrames={269}
          />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

interface DuetCutScreenProps {
  videoSrc: string;
  category: string;
  headline: string;
  subline: string;
  durationFrames: number;
}

const DuetCutScreen: React.FC<DuetCutScreenProps> = ({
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
