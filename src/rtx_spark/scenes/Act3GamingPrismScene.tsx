import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import {
  CinematicVideoClip,
  Dave2DCinebenchSplitHUD,
  Dave2DGameBenchmarkHUD,
} from '../components';

export interface Act3GamingPrismSceneProps {
  durationInFrames?: number;
}

/**
 * Act 3: Superpower #2 — Desktop-Class Gaming in a 45W Envelope
 * Total Duration: 2263 frames (75.43s @ 30fps)
 * 
 * 100% Authentic Documentary B-Roll Standard:
 * - ZERO synthetic HTML cards, ZERO fake browser captures!
 * - Real live game telemetry (Cyberpunk 2077, Black Myth Wukong, Forza, Baldur's Gate 3)
 * - Real Cinebench R24 multi-threaded rendering buckets
 * - Frames 0-2263 (75.43s): High-Retention Narration VO (2263f)
 * - Frames 380-465 (2.83s): Dave2DCinebenchSplitHUD (Single-Core vs Multi-Core reality)
 * - Frames 1700-1785 (2.83s): Dave2DGameBenchmarkHUD (Cyberpunk 2077 & Wukong FPS Telemetry)
 * - 24 Rapid 100% Unique Documentary Cuts (90-95f each, zero repeats)
 */
export const Act3GamingPrismScene: React.FC<Act3GamingPrismSceneProps> = ({
  durationInFrames = 2263,
}) => {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#020617',
        overflow: 'hidden',
      }}
    >
      {/* =========================================================================
          HIGH-RETENTION NARRATION AUDIO (Whole Scene: 2263 frames)
         ========================================================================= */}
      <Sequence from={0} durationInFrames={2263}>
        <Audio
          src={staticFile('rtx_spark/assets/audio/vo_plain_act3.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* =========================================================================
          HIGH-RETENTION MOTION OVERLAY 1: DAVE2D CINEBENCH SPLIT (Frames 380 to 465 / 85f)
         ========================================================================= */}
      <Sequence from={380} durationInFrames={85}>
        <Dave2DCinebenchSplitHUD durationInFrames={85} />
      </Sequence>

      {/* =========================================================================
          HIGH-RETENTION MOTION OVERLAY 2: DAVE2D GAME BENCHMARK HUD (Frames 1700 to 1785 / 85f)
         ========================================================================= */}
      <Sequence from={1700} durationInFrames={85}>
        <Dave2DGameBenchmarkHUD durationInFrames={85} />
      </Sequence>

      {/* =========================================================================
          24 RAPID UNIQUE B-ROLL CUTS (100% AUTHENTIC DOCUMENTARY FOOTAGE)
         ========================================================================= */}
      {/* CUT 1: silicon_06_apple_m3_max_monolithic_die_floorplan.mp4 (0 to 95 / 95f) */}
      <Sequence from={0} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/silicon_06_apple_m3_max_monolithic_die_floorplan.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 2: apple_m3_die_architecture_01.mp4 (95 to 190 / 95f) */}
      <Sequence from={95} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/apple_m3_die_architecture_01.mp4')}
          durationInFrames={95}
          direction="pan_right"
        />
      </Sequence>
      {/* CUT 3: bench_04_cinebench_r24_multicore_realtime_render.mp4 (190 to 285 / 95f) */}
      <Sequence from={190} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/bench_04_cinebench_r24_multicore_realtime_render.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 4: bench_cinebench_early_buckets_01.mp4 (285 to 375 / 90f) */}
      <Sequence from={285} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/bench_cinebench_early_buckets_01.mp4')}
          durationInFrames={90}
          direction="out"
        />
      </Sequence>
      {/* CUT 5: bench_cinebench_mid_threads_02.mp4 (375 to 470 / 95f) */}
      <Sequence from={375} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/bench_cinebench_mid_threads_02.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 6: fresh_laptop_macbook_display_game_07.mp4 (470 to 565 / 95f) */}
      <Sequence from={470} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/fresh_laptop_macbook_display_game_07.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 7: bench_cinebench_multithread_tiles_04.mp4 (565 to 655 / 90f) */}
      <Sequence from={565} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/bench_cinebench_multithread_tiles_04.mp4')}
          durationInFrames={90}
          direction="in"
        />
      </Sequence>
      {/* CUT 8: bench_04_cinebench_r24_benchmark_run.mp4 (655 to 750 / 95f) */}
      <Sequence from={655} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/bench_04_cinebench_r24_benchmark_run.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 9: bench_cinebench_final_ranking_03.mp4 (750 to 840 / 90f) */}
      <Sequence from={750} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/bench_cinebench_final_ranking_03.mp4')}
          durationInFrames={90}
          direction="in"
        />
      </Sequence>
      {/* CUT 10: fresh_bench_wukong_raytracing_01.mp4 (840 to 935 / 95f) */}
      <Sequence from={840} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/fresh_bench_wukong_raytracing_01.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 11: bench_wukong_combat_telemetry_02.mp4 (935 to 1030 / 95f) */}
      <Sequence from={935} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/bench_wukong_combat_telemetry_02.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 12: fresh_bench_forza_telemetry_01.mp4 (1030 to 1125 / 95f) */}
      <Sequence from={1030} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/fresh_bench_forza_telemetry_01.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 13: fresh_bench_forza_telemetry_02.mp4 (1125 to 1220 / 95f) */}
      <Sequence from={1125} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/fresh_bench_forza_telemetry_02.mp4')}
          durationInFrames={95}
          direction="pan_left"
        />
      </Sequence>
      {/* CUT 14: bench_cyberpunk_combat_clean_02.mp4 (1220 to 1315 / 95f) */}
      <Sequence from={1220} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/bench_cyberpunk_combat_clean_02.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 15: bench_cyberpunk_combat_fps_02.mp4 (1315 to 1410 / 95f) */}
      <Sequence from={1315} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/bench_cyberpunk_combat_fps_02.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 16: bench_02_black_myth_wukong_boss_telemetry.mp4 (1410 to 1510 / 100f) */}
      <Sequence from={1410} durationInFrames={100}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/bench_02_black_myth_wukong_boss_telemetry.mp4')}
          durationInFrames={100}
          direction="in"
        />
      </Sequence>
      {/* CUT 17: bench_wukong_boss_dodge_01.mp4 (1510 to 1605 / 95f) */}
      <Sequence from={1510} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/bench_wukong_boss_dodge_01.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 18: broll_12_rtx_spark_gaming_dlss.mp4 (1605 to 1695 / 90f) */}
      <Sequence from={1605} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_12_rtx_spark_gaming_dlss.mp4')}
          durationInFrames={90}
          direction="pan_right"
        />
      </Sequence>
      {/* CUT 19: bench_03_baldurs_gate_3_act3_city_telemetry.mp4 (1695 to 1790 / 95f) */}
      <Sequence from={1695} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/bench_03_baldurs_gate_3_act3_city_telemetry.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 20: bench_baldurs_gate_castle_clean_01.mp4 (1790 to 1885 / 95f) */}
      <Sequence from={1790} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/bench_baldurs_gate_castle_clean_01.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 21: fresh_bench_baldurs_gate_01.mp4 (1885 to 1980 / 95f) */}
      <Sequence from={1885} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/fresh_bench_baldurs_gate_01.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 22: bench_baldurs_gate_combat_02.mp4 (1980 to 2075 / 95f) */}
      <Sequence from={1980} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/bench_baldurs_gate_combat_02.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 23: bench_baldurs_gate_spells_hud_03.mp4 (2075 to 2173 / 98f) */}
      <Sequence from={2075} durationInFrames={98}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/bench_baldurs_gate_spells_hud_03.mp4')}
          durationInFrames={98}
          direction="in"
        />
      </Sequence>
      {/* CUT 24: bench_cyberpunk_combat_pure_gameplay.mp4 (2173 to 2263 / 90f) */}
      <Sequence from={2173} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/bench_cyberpunk_combat_pure_gameplay.mp4')}
          durationInFrames={90}
          direction="in"
        />
      </Sequence>
    </div>
  );
};
