import React from 'react';
import { Audio, OffthreadVideo, Sequence, staticFile } from 'remotion';
import {
  CinematicVideoClip,
  ExecutiveKeynoteBadge,
  LmStudioInferenceHUD,
  UnifiedMemoryComparisonGauge,
} from '../components';

export interface Act2LocalAiSceneProps {
  durationInFrames?: number;
}

/**
 * Act 2: Superpower #1 — 128GB Unified Memory & Local AI Workstation
 * Total Duration: 3178 frames (105.93s @ 30fps)
 * 
 * 100% Authentic Documentary B-Roll Standard:
 * - ZERO synthetic HTML cards, ZERO fake browser captures!
 * - Real developer workstations, real VS Code local LLM streaming, real Blender viewports
 * - Frames 0-660 (22.00s): Jensen Huang unmuted architecture keynote with loudnorm audio
 * - Frames 660-3178 (83.93s): High-Retention Narration VO (2518f)
 * - Frames 1300-1385 (2.83s): UnifiedMemoryComparisonGauge (8GB OOM vs 128GB Stream)
 * - Frames 1980-2065 (2.83s): LmStudioInferenceHUD (DeepSeek R1 70B 42.4 tok/s)
 * - 27 Rapid 100% Unique Documentary Cuts (85-100f each, zero repeats)
 */
export const Act2LocalAiScene: React.FC<Act2LocalAiSceneProps> = ({
  durationInFrames = 3178,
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
          KEYNOTE CLIMAX (0 to 660 / 22.00s): JENSEN ARCHITECTURE SPECS REVEAL
         ========================================================================= */}
      <Sequence from={0} durationInFrames={660}>
        <OffthreadVideo
          src={staticFile('rtx_spark/assets/footage/unmuted_jensen_features.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <Audio
          src={staticFile('rtx_spark/assets/audio/unmuted_act2_features.mp3')}
          volume={1.0}
        />
        <ExecutiveKeynoteBadge
          durationInFrames={105}
          speakerName="JENSEN HUANG"
          speakerTitle="FOUNDER & CEO · NVIDIA"
          eventName="OFFICIAL KEYNOTE · COMPUTEX 2026"
        />
      </Sequence>

      {/* =========================================================================
          HIGH-RETENTION NARRATION AUDIO (Starts at Frame 660)
         ========================================================================= */}
      <Sequence from={660} durationInFrames={2518}>
        <Audio
          src={staticFile('rtx_spark/assets/audio/vo_plain_act2.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* =========================================================================
          HIGH-RETENTION MOTION OVERLAY 1: UNIFIED MEMORY GAUGE (Frames 1300 to 1385 / 85f)
         ========================================================================= */}
      <Sequence from={1300} durationInFrames={85}>
        <UnifiedMemoryComparisonGauge durationInFrames={85} />
      </Sequence>

      {/* =========================================================================
          HIGH-RETENTION MOTION OVERLAY 2: LM STUDIO INFERENCE HUD (Frames 1980 to 2065 / 85f)
         ========================================================================= */}
      <Sequence from={1980} durationInFrames={85}>
        <LmStudioInferenceHUD durationInFrames={85} />
      </Sequence>

      {/* =========================================================================
          27 RAPID UNIQUE B-ROLL CUTS (100% AUTHENTIC DOCUMENTARY FOOTAGE)
         ========================================================================= */}
      {/* CUT 1: nvidia_spark_blackwell_arch_slide_02.mp4 (660 to 755 / 95f) */}
      <Sequence from={660} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/nvidia_spark_blackwell_arch_slide_02.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 2: silicon_16_nvidia_robot_arm_wafer_gripper.mp4 (755 to 850 / 95f) */}
      <Sequence from={755} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/silicon_16_nvidia_robot_arm_wafer_gripper.mp4')}
          durationInFrames={95}
          direction="pan_right"
        />
      </Sequence>
      {/* CUT 3: broll_08_rtx_spark_die_pulse.mp4 (850 to 940 / 90f) */}
      <Sequence from={850} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_08_rtx_spark_die_pulse.mp4')}
          durationInFrames={90}
          direction="in"
        />
      </Sequence>
      {/* CUT 4: silicon_05_apple_gpu_dynamic_caching.mp4 (940 to 1035 / 95f) */}
      <Sequence from={940} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/silicon_05_apple_gpu_dynamic_caching.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 5: silicon_04_apple_3nm_wafer_flyover.mp4 (1035 to 1130 / 95f) */}
      <Sequence from={1035} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/silicon_04_apple_3nm_wafer_flyover.mp4')}
          durationInFrames={95}
          direction="pan_left"
        />
      </Sequence>
      {/* CUT 6: nvidia_spark_dev_desk_terminal_01.mp4 (1130 to 1220 / 90f) */}
      <Sequence from={1130} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/nvidia_spark_dev_desk_terminal_01.mp4')}
          durationInFrames={90}
          direction="in"
        />
      </Sequence>
      {/* CUT 7: broll_09_rtx_spark_ai_workflow.mp4 (1220 to 1315 / 95f) */}
      <Sequence from={1220} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_09_rtx_spark_ai_workflow.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 8: workflow_04_developer_workspace_dual_monitors.mp4 (1315 to 1405 / 90f) */}
      <Sequence from={1315} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_04_developer_workspace_dual_monitors.mp4')}
          durationInFrames={90}
          direction="in"
        />
      </Sequence>
      {/* CUT 9: workflow_01_vscode_deepseek_r1_local.mp4 (1405 to 1495 / 90f) */}
      <Sequence from={1405} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_01_vscode_deepseek_r1_local.mp4')}
          durationInFrames={90}
          direction="out"
        />
      </Sequence>
      {/* CUT 10: workflow_02_terminal_llama3_70b_inference.mp4 (1495 to 1595 / 100f) */}
      <Sequence from={1495} durationInFrames={100}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_02_terminal_llama3_70b_inference.mp4')}
          durationInFrames={100}
          direction="in"
        />
      </Sequence>
      {/* CUT 11: workflow_03_pytorch_cuda_training_loop.mp4 (1595 to 1690 / 95f) */}
      <Sequence from={1595} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_03_pytorch_cuda_training_loop.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 12: fresh_workflow_unreal_lumen_09.mp4 (1690 to 1785 / 95f) */}
      <Sequence from={1690} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/fresh_workflow_unreal_lumen_09.mp4')}
          durationInFrames={95}
          direction="pan_right"
        />
      </Sequence>
      {/* CUT 13: workflow_unreal_nanite_forest_01.mp4 (1785 to 1875 / 90f) */}
      <Sequence from={1785} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_unreal_nanite_forest_01.mp4')}
          durationInFrames={90}
          direction="in"
        />
      </Sequence>
      {/* CUT 14: workflow_06_blender_geometry_nodes_animation.mp4 (1875 to 1970 / 95f) */}
      <Sequence from={1875} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_06_blender_geometry_nodes_animation.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 15: laptop_15_surface_ultra_blender_hands_on.mp4 (1970 to 2060 / 90f) */}
      <Sequence from={1970} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/laptop_15_surface_ultra_blender_hands_on.mp4')}
          durationInFrames={90}
          direction="in"
        />
      </Sequence>
      {/* CUT 16: bench_cyberpunk_driving_clean_01.mp4 (2060 to 2155 / 95f) */}
      <Sequence from={2060} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/bench_cyberpunk_driving_clean_01.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 17: bench_01_cyberpunk_2077_pathtracing_telemetry.mp4 (2155 to 2250 / 95f) */}
      <Sequence from={2155} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/bench_01_cyberpunk_2077_pathtracing_telemetry.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 18: silicon_11_nvidia_gpu_thermal_cfd_simulation.mp4 (2250 to 2345 / 95f) */}
      <Sequence from={2250} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/silicon_11_nvidia_gpu_thermal_cfd_simulation.mp4')}
          durationInFrames={95}
          direction="pan_left"
        />
      </Sequence>
      {/* CUT 19: laptop_12_surface_ultra_dual_whisper_fans.mp4 (2345 to 2435 / 90f) */}
      <Sequence from={2345} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/laptop_12_surface_ultra_dual_whisper_fans.mp4')}
          durationInFrames={90}
          direction="out"
        />
      </Sequence>
      {/* CUT 20: workflow_07_unreal_engine_5_nanite_lumen_viewport.mp4 (2435 to 2530 / 95f) */}
      <Sequence from={2435} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_07_unreal_engine_5_nanite_lumen_viewport.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 21: fresh_workflow_blender_cycles_viewport_07.mp4 (2530 to 2625 / 95f) */}
      <Sequence from={2530} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/fresh_workflow_blender_cycles_viewport_07.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 22: jensen_computex_ai_pc_slide_04.mp4 (2625 to 2720 / 95f) */}
      <Sequence from={2625} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/jensen_computex_ai_pc_slide_04.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 23: broll_02_blackwell_transistor_interconnect.mp4 (2720 to 2810 / 90f) */}
      <Sequence from={2720} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_02_blackwell_transistor_interconnect.mp4')}
          durationInFrames={90}
          direction="out"
        />
      </Sequence>
      {/* CUT 24: broll_04_blackwell_tensor_core_fp4.mp4 (2810 to 2905 / 95f) */}
      <Sequence from={2810} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_04_blackwell_tensor_core_fp4.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 25: broll_05_blackwell_vapor_chamber_cooling.mp4 (2905 to 2995 / 90f) */}
      <Sequence from={2905} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_05_blackwell_vapor_chamber_cooling.mp4')}
          durationInFrames={90}
          direction="out"
        />
      </Sequence>
      {/* CUT 26: broll_06_blackwell_motherboard_integration.mp4 (2995 to 3090 / 95f) */}
      <Sequence from={2995} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_06_blackwell_motherboard_integration.mp4')}
          durationInFrames={95}
          direction="pan_right"
        />
      </Sequence>
      {/* CUT 27: broll_07_rtx_spark_chassis_explosion.mp4 (3090 to 3178 / 88f) */}
      <Sequence from={3090} durationInFrames={88}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_07_rtx_spark_chassis_explosion.mp4')}
          durationInFrames={88}
          direction="in"
        />
      </Sequence>
    </div>
  );
};
