import React from 'react';
import { Sequence } from 'remotion';
import {
  VeraRubinSpecTable,
  AssemblyTimeDuelHUD,
  Nvlink6OpticalFabricHUD,
  DsxPodContainerCard,
  GigawattAnxietyCalculator,
  OpenShellKernelSandboxHUD,
  RtxSparkVsDgx1HUD,
  PhysicalAiPipelineCard,
  CompetitiveShowdownMatrix,
  MasterDocumentaryEndCard,
} from './components';

/**
 * GtcBerlinMotionShowcase
 * Interactive and renderable showcase of all 10 Cinetic motion graphics components
 * for the documentary "How NVIDIA Just Locked Down the Next Decade of AI".
 * 
 * Total Duration: 1,400 frames (~46.6s @ 30fps)
 */
export const GtcBerlinMotionShowcase: React.FC = () => {
  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: '#05070D',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      {/* Background Ambient Dark Hardware Scrim */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 50%, rgba(10, 18, 30, 0.5) 0%, rgba(5, 7, 13, 0.95) 80%)',
          pointerEvents: 'none',
        }}
      />

      {/* 1. Vera Rubin Spec Table (Frames 0 - 140) */}
      <Sequence from={0} durationInFrames={140} name="Vera Rubin Spec Table">
        <VeraRubinSpecTable durationInFrames={140} />
      </Sequence>

      {/* 2. Assembly Time Duel HUD (Frames 140 - 280) */}
      <Sequence from={140} durationInFrames={140} name="Assembly Time Duel HUD">
        <AssemblyTimeDuelHUD durationInFrames={140} />
      </Sequence>

      {/* 3. NVLink 6 Optical Fabric HUD (Frames 280 - 420) */}
      <Sequence from={280} durationInFrames={140} name="NVLink 6 Optical Fabric HUD">
        <Nvlink6OpticalFabricHUD durationInFrames={140} />
      </Sequence>

      {/* 4. DSX-POD Modular Factory Card (Frames 420 - 560) */}
      <Sequence from={420} durationInFrames={140} name="DSX-POD Container Card">
        <DsxPodContainerCard durationInFrames={140} />
      </Sequence>

      {/* 5. Gigawatt Anxiety Calculator (Frames 560 - 700) */}
      <Sequence from={560} durationInFrames={140} name="Gigawatt Anxiety Calculator">
        <GigawattAnxietyCalculator durationInFrames={140} />
      </Sequence>

      {/* 6. OpenShell Kernel Sandbox HUD (Frames 700 - 840) */}
      <Sequence from={700} durationInFrames={140} name="OpenShell Kernel Sandbox HUD">
        <OpenShellKernelSandboxHUD durationInFrames={140} />
      </Sequence>

      {/* 7. RTX Spark vs DGX-1 Handheld Comparison (Frames 840 - 980) */}
      <Sequence from={840} durationInFrames={140} name="RTX Spark vs DGX-1 HUD">
        <RtxSparkVsDgx1HUD durationInFrames={140} />
      </Sequence>

      {/* 8. Physical AI 3-Computer Pipeline (Frames 980 - 1120) */}
      <Sequence from={980} durationInFrames={140} name="Physical AI Pipeline Card">
        <PhysicalAiPipelineCard durationInFrames={140} />
      </Sequence>

      {/* 9. Competitive Showdown Matrix (Frames 1120 - 1260) */}
      <Sequence from={1120} durationInFrames={140} name="Competitive Showdown Matrix">
        <CompetitiveShowdownMatrix durationInFrames={140} />
      </Sequence>

      {/* 10. Master Documentary End Card (Frames 1260 - 1400) */}
      <Sequence from={1260} durationInFrames={140} name="Master Documentary End Card">
        <MasterDocumentaryEndCard durationInFrames={140} />
      </Sequence>
    </div>
  );
};
