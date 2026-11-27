import React from 'react';
import { OffthreadVideo, Sequence, staticFile, Audio } from 'remotion';
import {
  LiveDemoPill,
  BlockbusterHookPunch,
  ExecutiveKeynoteBadge,
  SubscribeCalloutPill,
} from '../components';

export interface Act1DemoBlitzProps {
  durationInFrames: number;
}

export const Act1DemoBlitz: React.FC<Act1DemoBlitzProps> = ({
  durationInFrames = 2460,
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
          HOOK CUT 0 (0 to 225 / 7.5s): JENSEN HUANG UNMUTED KEYNOTE HOOK
         ========================================================================= */}
      <Sequence from={0} durationInFrames={225}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/jensen_unmuted_keynote_hook.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <Audio
          src={staticFile('nvidia_semiconductor/assets/audio/jensen_unmuted_keynote_hook.mp3')}
          volume={1.0}
        />
        <ExecutiveKeynoteBadge durationInFrames={225} />
      </Sequence>

      {/* =========================================================================
          NARRATION AUDIO (Starts immediately after Jensen completes his thought)
         ========================================================================= */}
      <Sequence from={225} durationInFrames={2235}>
        <Audio
          src={staticFile('nvidia_semiconductor/assets/audio/vo_act1_demo_blitz.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* =========================================================================
          B-ROLL CUT TIMELINE (FAST-DECODE OFFTHREAD VIDEO)
         ========================================================================= */}

      {/* Cut 1 (225 to 465 / 8.0s): ASML High-NA EUV Monolith */}
      <Sequence from={225} durationInFrames={240}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_10_asml_high_na_euv_monolith.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 2 (465 to 675 / 7.0s): ASML EUV Plasma Light & Mirror Optics */}
      <Sequence from={465} durationInFrames={210}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_11_asml_euv_mirror_optics.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 3 (675 to 945 / 9.0s): Applied Materials Deposition Chamber Cutaway */}
      <Sequence from={675} durationInFrames={270}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_04_applied_materials_chamber_cross_section.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 4 (945 to 1125 / 6.0s): Lam Research / Cleanroom Server Assembly */}
      <Sequence from={945} durationInFrames={180}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_09_wistron_cleanroom_server_assembly.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 5 (1125 to 1365 / 8.0s): Autonomous AMHS Wafer Carriers */}
      <Sequence from={1125} durationInFrames={240}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_05_amhs_cleanroom_wafer_carriers.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 6 (1365 to 1575 / 7.0s): Cleanroom Substrate Entry Automation */}
      <Sequence from={1365} durationInFrames={210}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_01_cleanroom_substrate_entry.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 7 (1575 to 1845 / 9.0s): Scanning Electron Microscope Wafer Defect Scans */}
      <Sequence from={1575} durationInFrames={270}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_07_sem_wafer_defect_inspection_cosmos.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 8 (1845 to 2040 / 6.5s): AI Agent Telemetry & Early Drift Warning */}
      <Sequence from={1845} durationInFrames={195}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_08_pegatron_gluing_robot_agent_ui.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 9 (2040 to 2460 / 14.0s): 3D AI-Defined Fab Floorplan */}
      <Sequence from={2040} durationInFrames={420}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_02_ai_fab_architecture_floorplan.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* =========================================================================
          MOTION GRAPHICS HUD OVERLAYS
         ========================================================================= */}

      {/* Live Demo 1: ASML High-NA EUV */}
      <Sequence from={235} durationInFrames={430}>
        <LiveDemoPill
          demoNumber={1}
          totalDemos={4}
          title="ASML HIGH-NA EUV MONOLITH"
          subMetric="13.5NM LIGHT · 50,000 TIN DROPLETS / SEC · $400M"
          badgeColor="#38BDF8"
          durationInFrames={430}
        />
      </Sequence>

      {/* Broadcast Subscribe Request (Triggered at 12.0s / Frame 360 for 4.0s) */}
      <Sequence from={360} durationInFrames={120}>
        <SubscribeCalloutPill
          durationInFrames={120}
          promptText="Investigative Tech Documentaries"
        />
      </Sequence>

      {/* Live Demo 2: Applied Materials & Plasma Etch */}
      <Sequence from={685} durationInFrames={430}>
        <LiveDemoPill
          demoNumber={2}
          totalDemos={4}
          title="VACUUM CHAMBER PLASMA ETCH"
          subMetric="SUB-2NM MOLECULAR PHYSICS · PREDICTED IN 4MS"
          badgeColor="#F59E0B"
          durationInFrames={430}
        />
      </Sequence>

      {/* Live Demo 3: Autonomous Cleanroom AMHS Swarm */}
      <Sequence from={1135} durationInFrames={430}>
        <LiveDemoPill
          demoNumber={3}
          totalDemos={4}
          title="AUTONOMOUS WAFER CARRIERS"
          subMetric="AMHS ROBOTIC SWARM · ZERO HUMAN CONTACT"
          badgeColor="#10B981"
          durationInFrames={430}
        />
      </Sequence>

      {/* Live Demo 4: Cosmos VLM Defect Inspection */}
      <Sequence from={1585} durationInFrames={430}>
        <LiveDemoPill
          demoNumber={4}
          totalDemos={4}
          title="NVIDIA COSMOS VLM INSPECTION"
          subMetric="SCANNING ELECTRON MICROSCOPE · >96% DEFECT ACCURACY"
          badgeColor="#76B900"
          durationInFrames={430}
        />
      </Sequence>

      {/* Master Title Slam: THE AI-DEFINED FAB (Hits at frame 2040) */}
      <Sequence from={2040} durationInFrames={110}>
        <BlockbusterHookPunch
          headline="THE AI-DEFINED FAB"
          highlightText="AI-DEFINED FAB"
          subtitle="ATOMIC SIMULATION · 40X LITHOGRAPHY · 96% DEFECT VISION"
          eyebrow="NVIDIA FULL-STACK SEMICONDUCTOR PLATFORM"
          durationInFrames={110}
        />
      </Sequence>
    </div>
  );
};
