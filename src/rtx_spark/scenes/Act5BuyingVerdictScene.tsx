import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import {
  CinematicVideoClip,
  Dave2DAppleRamTaxHUD,
  Dave2DSparkSpecTable,
} from '../components';

export interface Act5BuyingVerdictSceneProps {
  durationInFrames?: number;
}

/**
 * Act 5: The Buying Verdict — The $2,600 Sweet Spot vs The $6,500 Mirage
 * Total Duration: 1934 frames (64.46s @ 30fps)
 * 
 * 100% Authentic Documentary B-Roll Standard:
 * - ZERO synthetic HTML cards, ZERO fake browser captures!
 * - Real hardware beauty shots, real physical unibody macros, real studio desks
 * - Frames 0-1934 (64.46s): High-Retention Narration VO (1934f)
 * - Frames 40-125 (2.83s): Dave2DSparkSpecTable (Clean 3-Tier Matrix)
 * - Frames 540-625 (2.83s): Dave2DAppleRamTaxHUD ($2,600 Spark vs $7,199 MacBook M4 Max)
 * - 21 Rapid 100% Unique Documentary Cuts (90-95f each, zero repeats)
 */
export const Act5BuyingVerdictScene: React.FC<Act5BuyingVerdictSceneProps> = ({
  durationInFrames = 1934,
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
          HIGH-RETENTION NARRATION AUDIO (Whole Scene: 1934 frames)
         ========================================================================= */}
      <Sequence from={0} durationInFrames={1934}>
        <Audio
          src={staticFile('rtx_spark/assets/audio/vo_plain_act5.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* =========================================================================
          HIGH-RETENTION MOTION OVERLAY 1: DAVE2D SPEC TABLE (Frames 40 to 125 / 85f)
         ========================================================================= */}
      <Sequence from={40} durationInFrames={85}>
        <Dave2DSparkSpecTable durationInFrames={85} />
      </Sequence>

      {/* =========================================================================
          HIGH-RETENTION MOTION OVERLAY 2: DAVE2D APPLE RAM TAX HUD (Frames 540 to 625 / 85f)
         ========================================================================= */}
      <Sequence from={540} durationInFrames={85}>
        <Dave2DAppleRamTaxHUD durationInFrames={85} />
      </Sequence>

      {/* =========================================================================
          21 RAPID UNIQUE B-ROLL CUTS (100% AUTHENTIC DOCUMENTARY FOOTAGE)
         ========================================================================= */}
      {/* CUT 1: laptop_20_msi_prestige_aluminum_hinge.mp4 (0 to 90 / 90f) */}
      <Sequence from={0} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/laptop_20_msi_prestige_aluminum_hinge.mp4')}
          durationInFrames={90}
          direction="in"
        />
      </Sequence>
      {/* CUT 2: fresh_bench_wukong_raytracing_02.mp4 (90 to 185 / 95f) */}
      <Sequence from={90} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/fresh_bench_wukong_raytracing_02.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 3: apple_hardware_keyboard_backlight_13.mp4 (185 to 275 / 90f) */}
      <Sequence from={185} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/apple_hardware_keyboard_backlight_13.mp4')}
          durationInFrames={90}
          direction="pan_right"
        />
      </Sequence>
      {/* CUT 4: workflow_08_3d_artist_studio_sculpting.mp4 (275 to 370 / 95f) */}
      <Sequence from={275} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_08_3d_artist_studio_sculpting.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 5: broll_10_rtx_spark_comfyui_diffusion.mp4 (370 to 465 / 95f) */}
      <Sequence from={370} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_10_rtx_spark_comfyui_diffusion.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 6: workflow_04_unreal_engine_5_forest_nanite.mp4 (465 to 560 / 95f) */}
      <Sequence from={465} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_04_unreal_engine_5_forest_nanite.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 7: workflow_unreal_editor_telemetry_05.mp4 (560 to 650 / 90f) */}
      <Sequence from={560} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_unreal_editor_telemetry_05.mp4')}
          durationInFrames={90}
          direction="out"
        />
      </Sequence>
      {/* CUT 8: workflow_12_video_editor_studio_desk.mp4 (650 to 745 / 95f) */}
      <Sequence from={650} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_12_video_editor_studio_desk.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 9: fresh_workflow_apple_substance_3d_01.mp4 (745 to 840 / 95f) */}
      <Sequence from={745} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/fresh_workflow_apple_substance_3d_01.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 10: workflow_blender_lighting_rig_02.mp4 (840 to 935 / 95f) */}
      <Sequence from={840} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_blender_lighting_rig_02.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 11: workflow_blender_material_shading_02.mp4 (935 to 1025 / 90f) */}
      <Sequence from={935} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_blender_material_shading_02.mp4')}
          durationInFrames={90}
          direction="out"
        />
      </Sequence>
      {/* CUT 12: workflow_blender_final_cycles_03.mp4 (1025 to 1120 / 95f) */}
      <Sequence from={1025} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_blender_final_cycles_03.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 13: workflow_unreal_lumen_lighting_02.mp4 (1120 to 1210 / 90f) */}
      <Sequence from={1120} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_unreal_lumen_lighting_02.mp4')}
          durationInFrames={90}
          direction="out"
        />
      </Sequence>
      {/* CUT 14: workflow_unreal_lumen_reflections_04.mp4 (1210 to 1305 / 95f) */}
      <Sequence from={1210} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_unreal_lumen_reflections_04.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 15: workflow_unreal_viewport_stats_03.mp4 (1305 to 1400 / 95f) */}
      <Sequence from={1305} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_unreal_viewport_stats_03.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 16: fresh_workflow_apple_houdini_simulation_03.mp4 (1400 to 1495 / 95f) */}
      <Sequence from={1400} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/fresh_workflow_apple_houdini_simulation_03.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 17: fresh_workflow_apple_128gb_callout_04.mp4 (1495 to 1590 / 95f) */}
      <Sequence from={1495} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/fresh_workflow_apple_128gb_callout_04.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 18: apple_hardware_liquid_retina_notch_16.mp4 (1590 to 1680 / 90f) */}
      <Sequence from={1590} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/apple_hardware_liquid_retina_notch_16.mp4')}
          durationInFrames={90}
          direction="in"
        />
      </Sequence>
      {/* CUT 19: apple_cinema4d_redshift_render_02.mp4 (1680 to 1775 / 95f) */}
      <Sequence from={1680} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/apple_cinema4d_redshift_render_02.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 20: apple_maya_arnold_render_04.mp4 (1775 to 1870 / 95f) */}
      <Sequence from={1775} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/apple_maya_arnold_render_04.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 21: apple_logic_pro_music_studio_10.mp4 (1870 to 1934 / 64f) */}
      <Sequence from={1870} durationInFrames={64}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/apple_logic_pro_music_studio_10.mp4')}
          durationInFrames={64}
          direction="out"
        />
      </Sequence>
    </div>
  );
};
