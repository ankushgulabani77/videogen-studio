import React from 'react';
import { OffthreadVideo, Sequence, staticFile, Audio } from 'remotion';
import { AgenticTelemetryBadge } from '../components';

export interface Act4AutonomousCleanroomProps {
  durationInFrames: number;
}

export const Act4AutonomousCleanroom: React.FC<Act4AutonomousCleanroomProps> = ({
  durationInFrames = 2285,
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
      {/* NARRATION AUDIO */}
      <Audio
        src={staticFile('nvidia_semiconductor/assets/audio/vo_act4_omniverse_cosmos.mp3')}
        volume={1.0}
      />

      {/* =========================================================================
          B-ROLL CUT TIMELINE (FAST-DECODE OFFTHREAD VIDEO)
         ========================================================================= */}

      {/* Cut 1 (0 to 280 / 9.33s): Wistron AMHS Conveyor Routing */}
      <Sequence from={0} durationInFrames={280}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_31_wistron_amhs_conveyor_routing.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 2 (280 to 560 / 9.33s): Wistron Server Tray Robotic Mount */}
      <Sequence from={280} durationInFrames={280}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_32_wistron_server_tray_robotic_mount.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 3 (560 to 860 / 10.0s): Cleanroom Server Racks Digital Twin */}
      <Sequence from={560} durationInFrames={300}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_33_wistron_cleanroom_racks_digital_twin.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 4 (860 to 1160 / 10.0s): Wistron Omniverse Twin Flythrough */}
      <Sequence from={860} durationInFrames={300}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_16_wistron_omniverse_twin_flythrough.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 5 (1160 to 1460 / 10.0s): Omniverse Simulation Grid */}
      <Sequence from={1160} durationInFrames={300}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_34_wistron_omniverse_simulation_grid.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 6 (1460 to 1740 / 9.33s): Pegatron Robotic Dispensing Close-Up */}
      <Sequence from={1460} durationInFrames={280}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_35_pegatron_robotic_dispensing_close_up.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 7 (1740 to 2020 / 9.33s): Pegatron Thermal Paste Application */}
      <Sequence from={1740} durationInFrames={280}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_36_pegatron_thermal_paste_application.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 8 (2020 to 2285 / 8.83s): Pegatron Automated Inspection Sensor */}
      <Sequence from={2020} durationInFrames={265}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_38_pegatron_automated_inspection_sensor.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* =========================================================================
          MOTION GRAPHICS HUD OVERLAYS
         ========================================================================= */}

      {/* Telemetry Badge 1: Omniverse Digital Twin */}
      <Sequence from={900} durationInFrames={110}>
        <AgenticTelemetryBadge
          primaryMetric="OMNIVERSE DIGITAL TWIN"
          subLabel="WISTRON & PEGATRON · REAL-TIME SIMULATION"
          badgeTag="VIRTUAL FACTORY"
          accentColor="#38BDF8"
          durationInFrames={110}
        />
      </Sequence>

      {/* Telemetry Badge 2: Cosmos VLM Defect Accuracy */}
      <Sequence from={2050} durationInFrames={110}>
        <AgenticTelemetryBadge
          primaryMetric="COSMOS VLM · >96% ACCURACY"
          subLabel="SEM METROLOGY · 36-CYCLE EARLY WARNING"
          badgeTag="VISION AI"
          accentColor="#76B900"
          durationInFrames={110}
        />
      </Sequence>
    </div>
  );
};
