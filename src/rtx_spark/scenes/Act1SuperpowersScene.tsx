import React from 'react';
import { Audio, OffthreadVideo, Sequence, staticFile } from 'remotion';
import {
  AudienceCommentCallout,
  CinematicVideoClip,
  Dave2DPriceShockCard,
  ExecutiveKeynoteBadge,
  SiliconDieArchitectureHUD,
  SubscribeButton12s,
} from '../components';

export interface Act1SuperpowersSceneProps {
  durationInFrames?: number;
}

/**
 * Act 1: The $6,500 Shock & The Breakthrough
 * Total Duration: 2645 frames (88.17s @ 30fps)
 * 
 * 100% Authentic Documentary B-Roll Standard:
 * - Frames 0-270 (9.00s): Jensen Huang unmuted Computex live keynote hook
 * - Frames 0-105 (3.50s): ExecutiveKeynoteBadge (introduces Jensen and cleanly exits)
 * - Frame 270-2645 (79.17s): Narration VO (2375f)
 * - Frames 290-395 (3.50s): SubscribeButton12s in Hook with official channel logo (Zero fake count!)
 * - Frames 420-510 (3.00s): Dave2DPriceShockCard ($2,600 Base -> $6,500 Spike)
 * - Frames 760-845 (2.83s): AudienceCommentCallout ("overpriced AI slop")
 * - Frames 1600-1690 (3.00s): SiliconDieArchitectureHUD (Sleek Lower-Third Telemetry Banner)
 * - 25 Rapid 100% Unique Documentary Cuts (85-100f each, zero repeats)
 */
export const Act1SuperpowersScene: React.FC<Act1SuperpowersSceneProps> = ({
  durationInFrames = 2645,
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
          HOOK CUT (0 to 270 / 9.00s): JENSEN HUANG UNMUTED KEYNOTE HOOK
         ========================================================================= */}
      <Sequence from={0} durationInFrames={270}>
        <OffthreadVideo
          src={staticFile('rtx_spark/assets/footage/unmuted_hook_clean.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <Audio
          src={staticFile('rtx_spark/assets/audio/unmuted_act1_hook.mp3')}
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
          HIGH-RETENTION NARRATION AUDIO (Starts at Frame 270)
         ========================================================================= */}
      <Sequence from={270} durationInFrames={2375}>
        <Audio
          src={staticFile('rtx_spark/assets/audio/vo_plain_act1.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* =========================================================================
          HOOK SUBSCRIBE CTA (Frames 290 to 395 / 105f @ 30fps)
          Official channel avatar + clean @dreamsuntold (Zero fake subscriber count)
         ========================================================================= */}
      <Sequence from={290} durationInFrames={105}>
        <SubscribeButton12s startFrame={0} forceActive={true} durationInFrames={105} />
      </Sequence>

      {/* =========================================================================
          HIGH-RETENTION MOTION OVERLAY 1: DAVE2D PRICE SHOCK CARD (Frames 420 to 510 / 90f)
         ========================================================================= */}
      <Sequence from={420} durationInFrames={90}>
        <Dave2DPriceShockCard durationInFrames={90} />
      </Sequence>

      {/* =========================================================================
          HIGH-RETENTION MOTION OVERLAY 2: AUDIENCE COMMENT CALLOUT (Frames 760 to 845 / 85f)
         ========================================================================= */}
      <Sequence from={760} durationInFrames={85}>
        <AudienceCommentCallout
          durationInFrames={85}
          authorName="Tech In-Depth"
          authorHandle="@techindepth_review"
          upvotes="1.4K"
          timeAgo="2 days ago"
          commentBodyPrefix="It jumps from $2,600 to $7,000. Absolutely insane price... pure "
          highlightText="overpriced AI slop"
          commentBodySuffix=" for corporate suckers."
        />
      </Sequence>

      {/* =========================================================================
          HIGH-RETENTION MOTION OVERLAY 3: SILICON DIE ARCHITECTURE HUD (Frames 1600 to 1690 / 90f)
         ========================================================================= */}
      <Sequence from={1600} durationInFrames={90}>
        <SiliconDieArchitectureHUD durationInFrames={90} />
      </Sequence>

      {/* =========================================================================
          25 RAPID UNIQUE B-ROLL CUTS (100% AUTHENTIC DOCUMENTARY FOOTAGE)
         ========================================================================= */}
      {/* CUT 1: broll_14_surface_ultra_chassis_profile.mp4 (270 to 365 / 95f) */}
      <Sequence from={270} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_14_surface_ultra_chassis_profile.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 2: fresh_laptop_asus_rog_milled_logo_05.mp4 (365 to 455 / 90f) */}
      <Sequence from={365} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/fresh_laptop_asus_rog_milled_logo_05.mp4')}
          durationInFrames={90}
          direction="out"
        />
      </Sequence>
      {/* CUT 3: keynote_01_jensen_reinvent_pc_spark_slide.mp4 (455 to 550 / 95f) */}
      <Sequence from={455} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/keynote_01_jensen_reinvent_pc_spark_slide.mp4')}
          durationInFrames={95}
          direction="pan_right"
        />
      </Sequence>
      {/* CUT 4: broll_34_surface_ultra_display_tilt_easel.mp4 (550 to 640 / 90f) */}
      <Sequence from={550} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_34_surface_ultra_display_tilt_easel.mp4')}
          durationInFrames={90}
          direction="in"
        />
      </Sequence>
      {/* CUT 5: laptop_11_surface_ultra_stylus_drawing.mp4 (640 to 725 / 85f) */}
      <Sequence from={640} durationInFrames={85}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/laptop_11_surface_ultra_stylus_drawing.mp4')}
          durationInFrames={85}
          direction="out"
        />
      </Sequence>
      {/* CUT 6: broll_17_surface_ultra_haptic_trackpad.mp4 (725 to 815 / 90f) */}
      <Sequence from={725} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_17_surface_ultra_haptic_trackpad.mp4')}
          durationInFrames={90}
          direction="pan_left"
        />
      </Sequence>
      {/* CUT 7: fresh_laptop_asus_rog_deck_01.mp4 (815 to 905 / 90f) */}
      <Sequence from={815} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/fresh_laptop_asus_rog_deck_01.mp4')}
          durationInFrames={90}
          direction="in"
        />
      </Sequence>
      {/* CUT 8: broll_16_surface_ultra_woven_hinge.mp4 (905 to 1000 / 95f) */}
      <Sequence from={905} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_16_surface_ultra_woven_hinge.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 9: fresh_workflow_blender_geometry_08.mp4 (1000 to 1095 / 95f) */}
      <Sequence from={1000} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/fresh_workflow_blender_geometry_08.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 10: clean_surface_dual_fans.mp4 (1095 to 1185 / 90f) */}
      <Sequence from={1095} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/clean_surface_dual_fans.mp4')}
          durationInFrames={90}
          direction="out"
        />
      </Sequence>
      {/* CUT 11: fresh_laptop_asus_rog_cooling_04.mp4 (1185 to 1275 / 90f) */}
      <Sequence from={1185} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/fresh_laptop_asus_rog_cooling_04.mp4')}
          durationInFrames={90}
          direction="pan_right"
        />
      </Sequence>
      {/* CUT 12: broll_15_surface_ultra_display_poweron.mp4 (1275 to 1370 / 95f) */}
      <Sequence from={1275} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_15_surface_ultra_display_poweron.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 13: laptop_16_msi_prestige_chassis_lid.mp4 (1370 to 1460 / 90f) */}
      <Sequence from={1370} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/laptop_16_msi_prestige_chassis_lid.mp4')}
          durationInFrames={90}
          direction="out"
        />
      </Sequence>
      {/* CUT 14: fresh_laptop_asus_rog_keyboard_03.mp4 (1460 to 1550 / 90f) */}
      <Sequence from={1460} durationInFrames={90}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/fresh_laptop_asus_rog_keyboard_03.mp4')}
          durationInFrames={90}
          direction="in"
        />
      </Sequence>
      {/* CUT 15: broll_01_blackwell_die_macro.mp4 (1550 to 1650 / 100f) */}
      <Sequence from={1550} durationInFrames={100}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_01_blackwell_die_macro.mp4')}
          durationInFrames={100}
          direction="out"
        />
      </Sequence>
      {/* CUT 16: nvidia_spark_motherboard_package_03.mp4 (1650 to 1745 / 95f) */}
      <Sequence from={1650} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/nvidia_spark_motherboard_package_03.mp4')}
          durationInFrames={95}
          direction="pan_left"
        />
      </Sequence>
      {/* CUT 17: broll_03_blackwell_dual_die_packaging.mp4 (1745 to 1840 / 95f) */}
      <Sequence from={1745} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_03_blackwell_dual_die_packaging.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 18: laptop_14_surface_ultra_gaming_controller.mp4 (1840 to 1935 / 95f) */}
      <Sequence from={1840} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/laptop_14_surface_ultra_gaming_controller.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 19: broll_25_msi_prestige_keyboard_copilot.mp4 (1935 to 2030 / 95f) */}
      <Sequence from={1935} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_25_msi_prestige_keyboard_copilot.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 20: broll_51_surface_ultra_desk_overhead.mp4 (2030 to 2125 / 95f) */}
      <Sequence from={2030} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_51_surface_ultra_desk_overhead.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 21: broll_32_jensen_keynote_holding_laptop.mp4 (2125 to 2225 / 100f) */}
      <Sequence from={2125} durationInFrames={100}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_32_jensen_keynote_holding_laptop.mp4')}
          durationInFrames={100}
          direction="pan_right"
        />
      </Sequence>
      {/* CUT 22: jensen_computex_stage_wide_01.mp4 (2225 to 2320 / 95f) */}
      <Sequence from={2225} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/jensen_computex_stage_wide_01.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 23: broll_24_msi_prestige_oled_panel.mp4 (2320 to 2415 / 95f) */}
      <Sequence from={2320} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_24_msi_prestige_oled_panel.mp4')}
          durationInFrames={95}
          direction="out"
        />
      </Sequence>
      {/* CUT 24: broll_23_msi_prestige_cooler_boost_fans.mp4 (2415 to 2510 / 95f) */}
      <Sequence from={2415} durationInFrames={95}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_23_msi_prestige_cooler_boost_fans.mp4')}
          durationInFrames={95}
          direction="in"
        />
      </Sequence>
      {/* CUT 25: broll_33_jensen_keynote_architecture_slide.mp4 (2510 to 2645 / 135f) */}
      <Sequence from={2510} durationInFrames={135}>
        <CinematicVideoClip
          src={staticFile('rtx_spark/assets/footage/broll_33_jensen_keynote_architecture_slide.mp4')}
          durationInFrames={135}
          direction="out"
        />
      </Sequence>
    </div>
  );
};
