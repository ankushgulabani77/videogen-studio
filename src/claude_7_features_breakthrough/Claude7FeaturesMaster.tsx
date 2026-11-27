import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
} from 'remotion';

// Import All 8 Acts & Chapters
import { Claude7FeaturesHook, CLAUDE_7_HOOK_TOTAL_FRAMES } from './Claude7FeaturesHook';
import { Chapter01Motion, CH01_TOTAL_FRAMES } from './Chapter01Motion';
import { Chapter02Duet, CH02_TOTAL_FRAMES } from './Chapter02Duet';
import { Chapter03Mods, CH03_TOTAL_FRAMES } from './Chapter03Mods';
import { Chapter04Projects, CH04_TOTAL_FRAMES } from './Chapter04Projects';
import { Chapter05Design, CH05_TOTAL_FRAMES } from './Chapter05Design';
import { Chapter06Multiplayer, CH06_TOTAL_FRAMES } from './Chapter06Multiplayer';
import { Chapter07Finance, CH07_TOTAL_FRAMES } from './Chapter07Finance';
import { Chapter08EconomicsOutro, CH08_TOTAL_FRAMES } from './Chapter08EconomicsOutro';

// Master Frame Calculations (30fps CFR BT.709)
// Each feature starts with Beat 1: Authentic Unmuted Engineer Keynote Soundbite (vol: 1.0)
// Followed by Beat 2 & 3: Forensic Narrator VO over 100% literal screen recordings
export const START_HOOK = 0;
export const DUR_HOOK = CLAUDE_7_HOOK_TOTAL_FRAMES; // 1,540 frames (51.33s)

export const START_CH01 = START_HOOK + DUR_HOOK; // 1,540
export const DUR_CH01 = CH01_TOTAL_FRAMES; // 1,615 frames (53.83s: 258f soundbite + 1357f VO)

export const START_CH02 = START_CH01 + DUR_CH01; // 3,155
export const DUR_CH02 = CH02_TOTAL_FRAMES; // 1,359 frames (45.30s: 330f soundbite + 1029f VO)

export const START_CH03 = START_CH02 + DUR_CH02; // 4,514
export const DUR_CH03 = CH03_TOTAL_FRAMES; // 1,780 frames (59.33s: 354f soundbite + 1426f VO)

export const START_CH04 = START_CH03 + DUR_CH03; // 6,294
export const DUR_CH04 = CH04_TOTAL_FRAMES; // 1,876 frames (62.53s: 420f soundbite + 1456f VO)

export const START_CH05 = START_CH04 + DUR_CH04; // 8,170
export const DUR_CH05 = CH05_TOTAL_FRAMES; // 1,502 frames (50.07s: 300f soundbite + 1202f VO)

export const START_CH06 = START_CH05 + DUR_CH05; // 9,672
export const DUR_CH06 = CH06_TOTAL_FRAMES; // 1,645 frames (54.83s: 255f soundbite + 1390f VO)

export const START_CH07 = START_CH06 + DUR_CH06; // 11,317
export const DUR_CH07 = CH07_TOTAL_FRAMES; // 1,834 frames (61.13s: 375f soundbite + 1459f VO)

export const START_CH08 = START_CH07 + DUR_CH07; // 13,151
export const DUR_CH08 = CH08_TOTAL_FRAMES; // 1,070 frames (35.67s)

export const CLAUDE_7_MASTER_TOTAL_FRAMES = START_CH08 + DUR_CH08; // 14,221 frames (474.03s / 7m 54.0s)

export const Claude7FeaturesMaster: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#141413' }}>
      {/* Global Ducked Ambient Tech Score (Looping at 0.08) */}
      <Audio
        src={staticFile('claude_7_features/assets/audio/soundtrack.mp3')}
        loop
        volume={0.08}
      />

      {/* ========================================================
          ACT 0: THE HOOK & THE AI OS SHIFT (Frames 0 -> 1540)
          ======================================================== */}
      <Sequence from={START_HOOK} durationInFrames={DUR_HOOK}>
        <Claude7FeaturesHook />
      </Sequence>

      {/* ========================================================
          CHAPTER 1: CLAUDE MOTION & LIVE DASHBOARDS (Frames 1540 -> 3155)
          ======================================================== */}
      <Sequence from={START_CH01} durationInFrames={DUR_CH01}>
        <Chapter01Motion />
      </Sequence>

      {/* ========================================================
          CHAPTER 2: CLAUDE DUET BACKGROUND AGENT (Frames 3155 -> 4514)
          ======================================================== */}
      <Sequence from={START_CH02} durationInFrames={DUR_CH02}>
        <Chapter02Duet />
      </Sequence>

      {/* ========================================================
          CHAPTER 3: CLAUDE CODE MODS & LYDIA SOUNDBITE (Frames 4514 -> 6294)
          ======================================================== */}
      <Sequence from={START_CH03} durationInFrames={DUR_CH03}>
        <Chapter03Mods />
      </Sequence>

      {/* ========================================================
          CHAPTER 4: CLAUDE CODE PROJECTS & LEAD SOUNDBITE (Frames 6294 -> 8170)
          ======================================================== */}
      <Sequence from={START_CH04} durationInFrames={DUR_CH04}>
        <Chapter04Projects />
      </Sequence>

      {/* ========================================================
          CHAPTER 5: CLAUDE DESIGN & NATE SOUNDBITE (Frames 8170 -> 9672)
          ======================================================== */}
      <Sequence from={START_CH05} durationInFrames={DUR_CH05}>
        <Chapter05Design />
      </Sequence>

      {/* ========================================================
          CHAPTER 6: MULTIPLAYER ARTIFACTS (Frames 9672 -> 11317)
          ======================================================== */}
      <Sequence from={START_CH06} durationInFrames={DUR_CH06}>
        <Chapter06Multiplayer />
      </Sequence>

      {/* ========================================================
          CHAPTER 7: PERSONAL FINANCE IN CLAUDE (Frames 11317 -> 13151)
          ======================================================== */}
      <Sequence from={START_CH07} durationInFrames={DUR_CH07}>
        <Chapter07Finance />
      </Sequence>

      {/* ========================================================
          CHAPTER 8: ECONOMIC VERDICT & OUTRO (Frames 13151 -> 14221)
          ======================================================== */}
      <Sequence from={START_CH08} durationInFrames={DUR_CH08}>
        <Chapter08EconomicsOutro />
      </Sequence>
    </AbsoluteFill>
  );
};
