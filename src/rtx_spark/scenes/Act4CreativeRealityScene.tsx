import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import {
  CinematicVideoClip,
  Dave2DBatteryDuelHUD,
} from '../components';

export interface Act4CreativeRealitySceneProps {
  durationInFrames?: number;
}

/**
 * Act 4: Superpower #3 & Architectural Reality — Creative Workflows & Thermals
 * Total Duration: 1887 frames (62.90s @ 30fps)
 * 
 * 100% Authentic Documentary B-Roll Standard:
 * - ZERO synthetic HTML cards, ZERO fake browser captures!
 * - Real video editor studio timelines (Premiere Pro 4K, DaVinci Resolve HDR color wheels)
 * - Real hardware power & MagSafe charging macro (Replaced fake battery HTML card)
 * - Frames 0-1887 (62.90s): High-Retention Narration VO (1887f)
 * - Frames 1280-1365 (2.83s): Dave2DBatteryDuelHUD (14h ARM efficiency vs 3h Gaming Rig)
 * - 20 Rapid 100% Unique Documentary Cuts (90-95f each, zero repeats)
 */
export const Act4CreativeRealityScene: React.FC<Act4CreativeRealitySceneProps> = ({
  durationInFrames = 1887,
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
          HIGH-RETENTION NARRATION AUDIO (Whole Scene: 1887 frames)
         ========================================================================= */}
      <Sequence from={0} durationInFrames={1887}>
        <Audio
          src={staticFile('rtx_spark/assets/audio/vo_plain_act4.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* =========================================================================
          HIGH-RETENTION MOTION OVERLAY: DAVE2D BATTERY DUEL HUD (Frames 1280 to 1365 / 85f)
         ========================================================================= */}
      <Sequence from={1280} durationInFrames={85}>
        <Dave2DBatteryDuelHUD durationInFrames={85} />
      </Sequence>

      {/* =========================================================================
          20 RAPID UNIQUE B-ROLL CUTS (100% AUTHENTIC DOCUMENTARY FOOTAGE)
         ========================================================================= */}
      {/* CUT 1: broll_11_rtx_spark_broadcast_studio.mp4 (0 to 95 / 95f) */}
      <Sequence from={0} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_11_rtx_spark_broadcast_studio.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 2: fresh_workflow_davinci_grading_wheels_06.mp4 (95 to 190 / 95f) */}
      <Sequence from={95} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/fresh_workflow_davinci_grading_wheels_06.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 3: fresh_workflow_davinci_imac_studio_05.mp4 (190 to 280 / 90f) */}
      <Sequence from={190} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/fresh_workflow_davinci_imac_studio_05.mp4')}
          durationInFrames={90}
          direction="pan_right"
        />
      </Sequence>
      {/* CUT 4: workflow_05_blender_cycles_viewport_render.mp4 (280 to 375 / 95f) */}
      <Sequence from={280} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_05_blender_cycles_viewport_render.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 5: workflow_11_premiere_pro_4k_timeline_editing.mp4 (375 to 470 / 95f) */}
      <Sequence from={375} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_11_premiere_pro_4k_timeline_editing.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 6: workflow_premiere_playback_scrub_02.mp4 (470 to 565 / 95f) */}
      <Sequence from={470} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_premiere_playback_scrub_02.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 7: workflow_premiere_multitrack_edit_01.mp4 (565 to 660 / 95f) */}
      <Sequence from={565} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_premiere_multitrack_edit_01.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 8: fresh_workflow_apple_davinci_4monitors_02.mp4 (660 to 755 / 95f) */}
      <Sequence from={660} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/fresh_workflow_apple_davinci_4monitors_02.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 9: workflow_davinci_hdr_wheels_03.mp4 (755 to 850 / 95f) */}
      <Sequence from={755} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_davinci_hdr_wheels_03.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 10: apple_hardware_magsafe_charge_glow_12.mp4 (850 to 945 / 95f) */}
      <Sequence from={850} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/apple_hardware_magsafe_charge_glow_12.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 11: broll_21_surface_ultra_speakers_acoustics.mp4 (945 to 1040 / 95f) */}
      <Sequence from={945} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_21_surface_ultra_speakers_acoustics.mp4')}
          durationInFrames={95}
          direction="pan_left"
        />
      </Sequence>
      {/* CUT 12: laptop_18_msi_prestige_oled_panel.mp4 (1040 to 1130 / 90f) */}
      <Sequence from={1040} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/laptop_18_msi_prestige_oled_panel.mp4')}
          durationInFrames={90}
          direction="in"
        />
      </Sequence>
      {/* CUT 13: laptop_02_macbook_space_black_macro_clean.mp4 (1130 to 1225 / 95f) */}
      <Sequence from={1130} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/laptop_02_macbook_space_black_macro_clean.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 14: apple_hardware_dual_thunderbolt_profile_15.mp4 (1225 to 1320 / 95f) */}
      <Sequence from={1225} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/apple_hardware_dual_thunderbolt_profile_15.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 15: workflow_davinci_timeline_scrub_04.mp4 (1320 to 1415 / 95f) */}
      <Sequence from={1320} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_davinci_timeline_scrub_04.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 16: workflow_blender_character_viewport_01.mp4 (1415 to 1505 / 90f) */}
      <Sequence from={1415} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_blender_character_viewport_01.mp4')}
          durationInFrames={90}
          direction="in"
        />
      </Sequence>
      {/* CUT 17: workflow_blender_cycles_camera_pan_05.mp4 (1505 to 1600 / 95f) */}
      <Sequence from={1505} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_blender_cycles_camera_pan_05.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 18: workflow_davinci_color_scopes_01.mp4 (1600 to 1690 / 90f) */}
      <Sequence from={1600} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_davinci_color_scopes_01.mp4')}
          durationInFrames={90}
          direction="in"
        />
      </Sequence>
      {/* CUT 19: workflow_davinci_multicam_playback_02.mp4 (1690 to 1785 / 95f) */}
      <Sequence from={1690} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/workflow_davinci_multicam_playback_02.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 20: apple_creative_ferry_macbook_05.mp4 (1785 to 1887 / 102f) */}
      <Sequence from={1785} durationInFrames={102}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/apple_creative_ferry_macbook_05.mp4')}
          durationInFrames={102}
          direction="in"
        />
      </Sequence>
    </div>
  );
};
