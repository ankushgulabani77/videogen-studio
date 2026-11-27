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

export const CH07_SOUNDBITE_FRAMES = 375; // 12.50s @ 30fps
export const CH07_VO_FRAMES = 1459; // 48.63s @ 30fps
export const CH07_TOTAL_FRAMES = CH07_SOUNDBITE_FRAMES + CH07_VO_FRAMES; // 1,834 frames (61.13s)

export const Chapter07Finance: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#141413' }}>
      {/* ========================================================
          BEAT 1: UNMUTED KEYNOTE HOOK (Frames 0 -> 375 / 12.5s)
          Spoken: "Opus 5.5 is faster, better at explaining what it did,
          and 20% cheaper per token."
          Audio: Primary source audio @ 1.0 (VO paused)
          ======================================================== */}
      <Sequence from={0} durationInFrames={CH07_SOUNDBITE_FRAMES}>
        <Audio
          src={staticFile('claude_7_features/assets/audio/unmuted_07_opus55.wav')}
          volume={1.0}
        />
        <AbsoluteFill>
          <div style={{ width: '100%', height: '100%' }}>
            <OffthreadVideo
              src={staticFile('claude_7_features/assets/footage/unmuted_07_opus55.mp4')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <UnmutedSoundbiteChyron
            speaker="SYSTEMS ENGINEERING LEAD"
            role="ANTHROPIC CORE"
            quote="Opus 5.5 is faster, better at explaining what it did, and 20% cheaper per token."
            delayFrames={4}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ========================================================
          BEAT 2 & 3: FORENSIC NARRATOR BREAKDOWN & LIVE PROOF
          (Frames 375 -> 1834 / 48.63s)
          ======================================================== */}
      <Sequence from={CH07_SOUNDBITE_FRAMES} durationInFrames={CH07_VO_FRAMES}>
        {/* Voiceover audio normalized to -14 LUFS */}
        <Audio
          src={staticFile('claude_7_features/assets/audio/ch07_finance_vo.wav')}
          volume={1.0}
        />

        {/* Step 1: The Daily Pain - Banking fragmentation (Frames 0 -> 240 / 8.0s) */}
        <Sequence from={0} durationInFrames={240}>
          <FinanceCutScreen
            videoSrc="claude_7_features/assets/footage/cut_33_banking_fragmentation.mp4"
            category="STEP 1 // THE DAILY PAIN"
            headline="FINANCIAL DATA FRAGMENTATION"
            subline="5 Bank Logins · Sensitive Statement Upload Cloud Privacy Risks"
            durationFrames={240}
          />
        </Sequence>

        {/* Step 2: The 1-Line Trigger - Statement Ingestion (Frames 240 -> 540 / 10.0s) */}
        <Sequence from={240} durationInFrames={300}>
          <FinanceCutScreen
            videoSrc="claude_7_features/assets/footage/cut_34_statement_ingestion.mp4"
            category="STEP 2 // THE 1-LINE TRIGGER"
            headline="LOCAL STATEMENT INGESTION"
            subline="Drop Encrypted PDFs Directly · Strict Zero Data Training Retention"
            durationFrames={300}
          />
        </Sequence>

        {/* Step 3: Live Analysis Proof - Subscription burn rate (Frames 540 -> 1080 / 18.0s) */}
        <Sequence from={540} durationInFrames={540}>
          <FinanceCutScreen
            videoSrc="claude_7_features/assets/footage/cut_35_subscription_burn_rate.mp4"
            category="STEP 3 // LIVE ANALYSIS PROOF"
            headline="RECURRING BURN RATE AUDIT"
            subline="Flags Duplicate SaaS Subscriptions · Generates Net Worth Forecaster"
            durationFrames={540}
          />
        </Sequence>

        {/* Step 4: Concrete Takeaway - Local Privacy Architecture (Frames 1080 -> 1459 / 12.63s) */}
        <Sequence from={1080} durationInFrames={379}>
          <FinanceCutScreen
            videoSrc="claude_7_features/assets/footage/cut_36_local_privacy_model.mp4"
            category="STEP 4 // CONCRETE TAKEAWAY"
            headline="ENTERPRISE FINANCIAL INTELLIGENCE"
            subline="Eliminates $100/mo Specialized Accounting Tools · 100% Private"
            durationFrames={379}
          />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

interface FinanceCutScreenProps {
  videoSrc: string;
  category: string;
  headline: string;
  subline: string;
  durationFrames: number;
}

const FinanceCutScreen: React.FC<FinanceCutScreenProps> = ({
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
