import React from 'react';
import { OffthreadVideo, Sequence, staticFile, Audio } from 'remotion';
import { AgenticTelemetryBadge, QuantumLeakDiagram } from '../components';

export interface Act2AtomicSimulationProps {
  durationInFrames: number;
}

export const Act2AtomicSimulation: React.FC<Act2AtomicSimulationProps> = ({
  durationInFrames = 2335,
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
        src={staticFile('nvidia_semiconductor/assets/audio/vo_act2_atomic_cupotential.mp3')}
        volume={1.0}
      />

      {/* =========================================================================
          B-ROLL CUT TIMELINE (FAST-DECODE OFFTHREAD VIDEO)
         ========================================================================= */}

      {/* Cut 1 (0 to 260 / 8.67s): Sub-nanometer Nanowire Routing */}
      <Sequence from={0} durationInFrames={260}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_12_asml_curvilinear_mask_opc.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 2 (260 to 520 / 8.67s): Nanometer Circuit Mesh Split */}
      <Sequence from={260} durationInFrames={260}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_13_asml_sub_nanometer_circuit_mesh.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 3 (520 to 800 / 9.33s): NVIDIA Molecular Quantum Mesh */}
      <Sequence from={520} durationInFrames={280}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_40_nvidia_semiconductor_molecular_mesh.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 4 (800 to 1100 / 10.0s): NVIDIA GPU Thermal Physics Simulation */}
      <Sequence from={800} durationInFrames={300}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_50_nvidia_gpu_thermal_cfd_simulation.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 5 (1100 to 1380 / 9.33s): ASML Sub-nano Voxel Polymer Resist */}
      <Sequence from={1100} durationInFrames={280}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_47_asml_sub_nano_voxel_resist.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 6 (1380 to 1680 / 10.0s): ASML Wafer Stepping Stage Flyby */}
      <Sequence from={1380} durationInFrames={300}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_48_asml_wafer_stepping_stage_flyby.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 7 (1680 to 2000 / 10.67s): AI Agent Predictive Maintenance Telemetry */}
      <Sequence from={1680} durationInFrames={320}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_06_ai_agent_predictive_maintenance_telemetry.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 8 (2000 to 2335 / 11.17s): NVIDIA Nemotron Agent Telemetry */}
      <Sequence from={2000} durationInFrames={335}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_51_nvidia_ai_agents_predictive_telemetry.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* =========================================================================
          MOTION GRAPHICS HUD OVERLAYS
         ========================================================================= */}

      {/* Bespoke Explainer: 10-Atom Wire & cuPotential Quantum Leakage Shield */}
      <Sequence from={150} durationInFrames={120}>
        <QuantumLeakDiagram durationInFrames={120} />
      </Sequence>

      {/* Telemetry Badge 1: cuPotential 3X Acceleration */}
      <Sequence from={560} durationInFrames={110}>
        <AgenticTelemetryBadge
          primaryMetric="cuPotential · 3X ACCELERATION"
          subLabel="QUANTUM NON-BONDED ATOMIC FORCES · SYNOPSYS QUANTUMATK"
          badgeTag="CUDA-X PHYSICS"
          accentColor="#76B900"
          durationInFrames={110}
        />
      </Sequence>

      {/* Telemetry Badge 2: NanoVDB 30X Etch Speedup */}
      <Sequence from={1420} durationInFrames={110}>
        <AgenticTelemetryBadge
          primaryMetric="NanoVDB · 30X ETCH SPEEDUP"
          subLabel="LAM RESEARCH SEMULATOR3D · DAYS TO MILLISECONDS"
          badgeTag="PLASMA PHYSICS"
          accentColor="#F59E0B"
          durationInFrames={110}
        />
      </Sequence>
    </div>
  );
};

