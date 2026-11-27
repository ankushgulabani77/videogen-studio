import React from 'react';
import {
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { Act1SuperpowersScene } from './scenes/Act1SuperpowersScene';
import { Act2LocalAiScene } from './scenes/Act2LocalAiScene';
import { Act3GamingPrismScene } from './scenes/Act3GamingPrismScene';
import { Act4CreativeRealityScene } from './scenes/Act4CreativeRealityScene';
import { Act5BuyingVerdictScene } from './scenes/Act5BuyingVerdictScene';
import { MasterDocumentaryEndCard } from './components';

// Exact Act Durations measured @ 30fps from apify_retention_audio_manifest.json
// Act 1: Jensen unmuted hook (270f) + VO (2375f) = 2645 frames (88.17s)
export const ACT1_FRAMES = 2645;
// Act 2: Jensen unmuted specs (660f) + VO (2518f) = 3178 frames (105.93s)
export const ACT2_FRAMES = 3178;
// Act 3: VO (2263f) = 2263 frames (75.43s)
export const ACT3_FRAMES = 2263;
// Act 4: VO (1887f) with BroadcastSplitScreenComparison = 1887 frames (62.90s)
export const ACT4_FRAMES = 1887;
// Act 5: VO (1934f) = 1934 frames (64.46s)
export const ACT5_FRAMES = 1934;
// Outro End Card: 150 frames (5.00s)
export const OUTRO_FRAMES = 150;

export const TOTAL_DOCUMENTARY_FRAMES =
  ACT1_FRAMES + ACT2_FRAMES + ACT3_FRAMES + ACT4_FRAMES + ACT5_FRAMES + OUTRO_FRAMES; // 12,057 frames (6:41.90 min)

export const RtxSparkDocumentary: React.FC = () => {
  const frame = useCurrentFrame();

  // Dynamic Scene Offsets
  const act1Offset = 0;
  const act2Offset = act1Offset + ACT1_FRAMES; // 2645
  const act3Offset = act2Offset + ACT2_FRAMES; // 5823
  const act4Offset = act3Offset + ACT3_FRAMES; // 8086
  const act5Offset = act4Offset + ACT4_FRAMES; // 9973
  const outroOffset = act5Offset + ACT5_FRAMES; // 11907

  // Dynamic Soundtrack Crossfade Architecture (120-frame crossfades)
  const music1End = act3Offset; // 5823
  const music2End = act5Offset; // 9973

  const music1Duration = music1End;
  const music2Start = music1End - 120;
  const music2Duration = music2End - music2Start;
  const music3Start = music2End - 120;
  const music3Duration = TOTAL_DOCUMENTARY_FRAMES - music3Start;

  // Music 1 Volume Envelope (ducked during Jensen unmuted hook & Act 2 unmuted specs, swells to 0.13 for narration)
  const music1Vol = interpolate(
    frame,
    [0, 270, 310, 2620, 2645, 3305, 3335, music1End - 120, music1End],
    [0, 0, 0.13, 0.13, 0.03, 0.03, 0.13, 0.13, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Music 2 Volume Envelope
  const music2Vol = interpolate(
    frame,
    [music2Start, music2Start + 120, music2End - 120, music2End],
    [0, 0.13, 0.13, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Music 3 Volume Envelope (swells up slightly in outro)
  const music3Vol = interpolate(
    frame,
    [music3Start, music3Start + 120, outroOffset, outroOffset + 60, TOTAL_DOCUMENTARY_FRAMES - 30, TOTAL_DOCUMENTARY_FRAMES],
    [0, 0.13, 0.13, 0.22, 0.22, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: '#020617',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* =========================================================================
          DYNAMIC SOUNDTRACK SYSTEM (120-FRAME CROSSFADES, DUCKED UNDER JENSEN HOOK)
         ========================================================================= */}
      <Sequence from={0} durationInFrames={music1Duration}>
        <Audio
          src={staticFile('rtx_spark/assets/audio/music_part1.mp3')}
          volume={music1Vol}
        />
      </Sequence>

      <Sequence from={music2Start} durationInFrames={music2Duration}>
        <Audio
          src={staticFile('rtx_spark/assets/audio/music_part2.mp3')}
          volume={music2Vol}
        />
      </Sequence>

      <Sequence from={music3Start} durationInFrames={music3Duration}>
        <Audio
          src={staticFile('rtx_spark/assets/audio/music_part3.mp3')}
          volume={music3Vol}
        />
      </Sequence>

      {/* =========================================================================
          SCENE SEQUENCES (HIGH-RETENTION MASTER DOCTRINE)
         ========================================================================= */}
      {/* ACT 1: The $6,500 Shock & The Breakthrough (Unmuted Hook 270f + VO 2375f = 2645f) */}
      <Sequence from={act1Offset} durationInFrames={ACT1_FRAMES}>
        <Act1SuperpowersScene durationInFrames={ACT1_FRAMES} />
      </Sequence>

      {/* ACT 2: Local AI & 128GB Unified Memory (Unmuted Specs 660f + VO 2518f = 3178f) */}
      <Sequence from={act2Offset} durationInFrames={ACT2_FRAMES}>
        <Act2LocalAiScene durationInFrames={ACT2_FRAMES} />
      </Sequence>

      {/* ACT 3: Gaming on ARM & The CPU Reality Check (VO 2263f) */}
      <Sequence from={act3Offset} durationInFrames={ACT3_FRAMES}>
        <Act3GamingPrismScene durationInFrames={ACT3_FRAMES} />
      </Sequence>

      {/* ACT 4: The Fatal Flaws & The Battery Wall (VO 1887f with Split-Screen Duels) */}
      <Sequence from={act4Offset} durationInFrames={ACT4_FRAMES}>
        <Act4CreativeRealityScene durationInFrames={ACT4_FRAMES} />
      </Sequence>

      {/* ACT 5: The Dave2D Spec Table & Buying Verdict (VO 1934f) */}
      <Sequence from={act5Offset} durationInFrames={ACT5_FRAMES}>
        <Act5BuyingVerdictScene durationInFrames={ACT5_FRAMES} />
      </Sequence>

      {/* MASTER END CARD & CHANNEL BRANDING OUTRO */}
      <Sequence from={outroOffset} durationInFrames={OUTRO_FRAMES}>
        <MasterDocumentaryEndCard durationInFrames={OUTRO_FRAMES} />
      </Sequence>
    </div>
  );
};
