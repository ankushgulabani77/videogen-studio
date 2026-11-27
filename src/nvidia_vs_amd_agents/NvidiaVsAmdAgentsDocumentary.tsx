import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import {
  Act1ImperialShift,
  Act2CognitiveDisruption,
  Act3LisaAmbush,
  Act4SantaClaraPanic,
  Act5DynastyVerdict,
} from './scenes';
import { DocumentarySoundtrack } from './components/DocumentarySoundtrack';
import { TIMINGS, OBSIDIAN } from './constants';

/**
 * Dreams Untold Master Documentary Composition:
 * "AI Agents Just Exposed Nvidia's Fatal Flaw: The Secret Machine Running Muse & Dots"
 *
 * Total Runtime: 7,854 frames @ 30fps (4 minutes 21.8 seconds)
 * 100% Verified GOP 1 Broadcast/Keynote Assets
 * Zero Stock Footage · Zero Muted Talking Heads · Netflix-Grade Motion Graphics
 */
export const NvidiaVsAmdAgentsDocumentary: React.FC = () => {
  // Calculated Act Start Frames (7,596 total frames / 4m 13.2s)
  const ACT1_START = 0;
  const ACT2_START = TIMINGS.ACT1_TOTAL; // 1451
  const ACT3_START = ACT2_START + TIMINGS.ACT2_TOTAL; // 2836
  const ACT4_START = ACT3_START + TIMINGS.ACT3_TOTAL; // 5155
  const ACT5_START = ACT4_START + TIMINGS.ACT4_TOTAL; // 6425

  return (
    <AbsoluteFill style={{ backgroundColor: OBSIDIAN }}>
      {/* 1. MASTER DOCUMENTARY SOUNDTRACK (Continuous dynamic volume ducking) */}
      <DocumentarySoundtrack />

      {/* 2. ACT 1: THE COLD OPEN & THE IMPERIAL SHIFT (Frames 0–1553, 51.77s) */}
      <Sequence
        from={ACT1_START}
        durationInFrames={TIMINGS.ACT1_TOTAL}
        name="Act1_ImperialShift"
      >
        <Act1ImperialShift />
      </Sequence>

      {/* 3. ACT 2: THE COGNITIVE DISRUPTION — MOUTHS VS HANDS (Frames 1553–3039, 49.53s) */}
      <Sequence
        from={ACT2_START}
        durationInFrames={TIMINGS.ACT2_TOTAL}
        name="Act2_CognitiveDisruption"
      >
        <Act2CognitiveDisruption />
      </Sequence>

      {/* 4. ACT 3: THE MIDPOINT REVERSAL — LISA SU'S AMBUSH (Frames 3039–5242, 73.43s) */}
      <Sequence
        from={ACT3_START}
        durationInFrames={TIMINGS.ACT3_TOTAL}
        name="Act3_LisaAmbush"
      >
        <Act3LisaAmbush />
      </Sequence>

      {/* 5. ACT 4: THE PANIC IN SANTA CLARA (Frames 5242–6580, 44.60s) */}
      <Sequence
        from={ACT4_START}
        durationInFrames={TIMINGS.ACT4_TOTAL}
        name="Act4_SantaClaraPanic"
      >
        <Act4SantaClaraPanic />
      </Sequence>

      {/* 6. ACT 5: THE SILICON DYNASTY & CLIMACTIC VERDICT (Frames 6580–7854, 42.47s) */}
      <Sequence
        from={ACT5_START}
        durationInFrames={TIMINGS.ACT5_TOTAL}
        name="Act5_DynastyVerdict"
      >
        <Act5DynastyVerdict />
      </Sequence>
    </AbsoluteFill>
  );
};
