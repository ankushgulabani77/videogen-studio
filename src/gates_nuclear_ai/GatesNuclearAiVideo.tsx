import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2AtomicShadow } from './scenes/Scene2AtomicShadow';
import { Scene3ElectricGrid } from './scenes/Scene3ElectricGrid';
import { Scene4DesktopPathogen } from './scenes/Scene4DesktopPathogen';
import { Scene5OppenheimerSilence } from './scenes/Scene5OppenheimerSilence';

// Total frames across all 5 Acts: exactly 11,988 frames (399.60 seconds / ~6m 39s)
export const GATES_TOTAL_FRAMES = 11988;

export const GatesNuclearAiVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // Dynamic Music Ducking Function
  // USER MANDATE: "keep the music volume low"
  // Normal bed volume under voiceover: strictly 0.08
  // During live unmuted speeches: ducks to 0.03 with 15-frame ease in/out
  //
  // Unmuted Speech intervals (global frames):
  // Speech 1 (Gates Hook): 669 to 1344 (dur 675 = 22.5s)
  // Speech 2 (Gates Code Exploit): 5081 to 5765 (dur 684 = 22.8s)
  // Speech 3 (Gates Bioweapon Small Group): 7674 to 8664 (dur 990 = 33.0s)
  // Speech 4 (Gates Safety & Regulation): 10404 to 10974 (dur 570 = 19.0s)
  const getMusicVolume = (f: number) => {
    // Check Speech 1 (669 - 1344)
    if (f >= 654 && f <= 1359) {
      if (f < 669) return interpolate(f, [654, 669], [0.08, 0.03]);
      if (f > 1344) return interpolate(f, [1344, 1359], [0.03, 0.08]);
      return 0.03;
    }
    // Check Speech 2 (5081 - 5765)
    if (f >= 5066 && f <= 5780) {
      if (f < 5081) return interpolate(f, [5066, 5081], [0.08, 0.03]);
      if (f > 5765) return interpolate(f, [5765, 5780], [0.03, 0.08]);
      return 0.03;
    }
    // Check Speech 3 (7674 - 8664)
    if (f >= 7659 && f <= 8679) {
      if (f < 7674) return interpolate(f, [7659, 7674], [0.08, 0.03]);
      if (f > 8664) return interpolate(f, [8664, 8679], [0.03, 0.08]);
      return 0.03;
    }
    // Check Speech 4 (10404 - 10974)
    if (f >= 10389 && f <= 10989) {
      if (f < 10404) return interpolate(f, [10389, 10404], [0.08, 0.03]);
      if (f > 10974) return interpolate(f, [10974, 10989], [0.03, 0.08]);
      return 0.03;
    }

    // Default under narration VO: strictly calibrated low at 0.08
    return 0.08;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#0A131F' }}>
      {/* ================================================================== */}
      {/* VISUAL SCENE SEQUENCES (Frame-locked, Zero overlapping visual cuts) */}
      {/* ================================================================== */}

      {/* ACT 1: THE MANHATTAN PARADOX (Frames 0 to 2126) */}
      <Sequence from={0} durationInFrames={2126}>
        <Scene1Hook />
      </Sequence>

      {/* ACT 2: THE ATOMIC SHADOW (Frames 2126 to 4245) */}
      <Sequence from={2126} durationInFrames={2119}>
        <Scene2AtomicShadow />
      </Sequence>

      {/* ACT 3: THRESHOLD ONE — THE ELECTRIC GRID (Frames 4245 to 6757) */}
      <Sequence from={4245} durationInFrames={2512}>
        <Scene3ElectricGrid />
      </Sequence>

      {/* ACT 4: THRESHOLD TWO — THE DESKTOP PATHOGEN (Frames 6757 to 9429) */}
      <Sequence from={6757} durationInFrames={2672}>
        <Scene4DesktopPathogen />
      </Sequence>

      {/* ACT 5: THE OPPENHEIMER PARALLEL & THE SILENCE (Frames 9429 to 11988) */}
      <Sequence from={9429} durationInFrames={2559}>
        <Scene5OppenheimerSilence />
      </Sequence>

      {/* ================================================================== */}
      {/* SOUNDTRACK MUSIC BEDS (4 Original Stems with Dynamic Ducking)      */}
      {/* ================================================================== */}

      {/* Track 1: Unseen Ledger (Act 1 & Act 2: frames 0 to 4245) */}
      <Sequence from={0} durationInFrames={4245}>
        <Audio
          src={staticFile('gates_nuclear_ai/assets/audio/music_unseen_ledger.mp3')}
          volume={() => getMusicVolume(frame)}
        />
      </Sequence>

      {/* Track 2: Calculated Risk (Act 3: frames 4245 to 6757) */}
      <Sequence from={4245} durationInFrames={2512}>
        <Audio
          src={staticFile('gates_nuclear_ai/assets/audio/music_calculated_risk.mp3')}
          volume={() => getMusicVolume(frame)}
        />
      </Sequence>

      {/* Track 3: Architecture (Act 4: frames 6757 to 9429) */}
      <Sequence from={6757} durationInFrames={2672}>
        <Audio
          src={staticFile('gates_nuclear_ai/assets/audio/music_architecture.mp3')}
          volume={() => getMusicVolume(frame)}
        />
      </Sequence>

      {/* Track 4: PM Exit (Act 5 & Outro: frames 9429 to 11988) */}
      <Sequence from={9429} durationInFrames={2559}>
        <Audio
          src={staticFile('gates_nuclear_ai/assets/audio/music_pm_exit.mp3')}
          volume={() => {
            // Fade out in last 30 frames
            if (frame > 11958) return interpolate(frame, [11958, 11988], [0.08, 0]);
            return getMusicVolume(frame);
          }}
        />
      </Sequence>

      {/* ================================================================== */}
      {/* NARRATION VOICEOVER TRACKS (25 Frame-Locked Segments, Volume 1.0)  */}
      {/* ================================================================== */}

      {/* ACT 1 VOICEOVERS */}
      <Sequence from={0} durationInFrames={328}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_01_hook_studio.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={340} durationInFrames={317}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_02_gates_credibility.mp3')} volume={1.0} />
      </Sequence>
      {/* Speech 1 plays 669 -> 1344 in Scene1Hook with volume={1.0} */}
      <Sequence from={1360} durationInFrames={237}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_03_the_warning.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={1609} durationInFrames={497}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_04_nuclear_comparison.mp3')} volume={1.0} />
      </Sequence>

      {/* ACT 2 VOICEOVERS */}
      <Sequence from={2126} durationInFrames={195}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_05_atomic_shadow.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={2333} durationInFrames={259}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_06_uranium_centrifuges.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={2604} durationInFrames={436}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_07_satellites_iaea.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={3052} durationInFrames={415}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_08_only_nine_nations.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={3479} durationInFrames={368}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_09_ai_inverts_physics.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={3859} durationInFrames={370}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_10_speed_of_software.mp3')} volume={1.0} />
      </Sequence>

      {/* ACT 3 VOICEOVERS */}
      <Sequence from={4245} durationInFrames={246}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_11_threshold_one_grid.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={4503} durationInFrames={562}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_12_legacy_code.mp3')} volume={1.0} />
      </Sequence>
      {/* Speech 2 plays 5081 -> 5765 in Scene3ElectricGrid with volume={1.0} */}
      <Sequence from={5781} durationInFrames={235}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_13_the_inversion.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={6028} durationInFrames={385}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_14_hospital_water_failure.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={6425} durationInFrames={316}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_15_no_missile_needed.mp3')} volume={1.0} />
      </Sequence>

      {/* ACT 4 VOICEOVERS */}
      <Sequence from={6757} durationInFrames={183}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_16_threshold_two_bio.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={6952} durationInFrames={521}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_17_historical_bioweapons.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={7485} durationInFrames={173}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_18_dna_printers.mp3')} volume={1.0} />
      </Sequence>
      {/* Speech 3 plays 7674 -> 8664 in Scene4DesktopPathogen with volume={1.0} */}
      <Sequence from={8680} durationInFrames={433}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_19_evasive_pathogens.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={9125} durationInFrames={288}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_20_small_groups.mp3')} volume={1.0} />
      </Sequence>

      {/* ACT 5 VOICEOVERS */}
      <Sequence from={9429} durationInFrames={302}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_21_oppenheimer_parallel.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={9743} durationInFrames={375}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_22_treaties_mandated.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={10130} durationInFrames={258}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_23_complete_silence.mp3')} volume={1.0} />
      </Sequence>
      {/* Speech 4 plays 10404 -> 10974 in Scene5OppenheimerSilence with volume={1.0} */}
      <Sequence from={10990} durationInFrames={395}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_24_trillion_dollar_race.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={11397} durationInFrames={561}>
        <Audio src={staticFile('gates_nuclear_ai/assets/audio/vo_v2_25_closing_question.mp3')} volume={1.0} />
      </Sequence>
    </AbsoluteFill>
  );
};
