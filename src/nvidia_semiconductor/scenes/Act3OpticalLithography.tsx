import React from 'react';
import { OffthreadVideo, Sequence, staticFile, Audio } from 'remotion';
import { LightDiffractionExplainer, CityPowerComparisonGauge } from '../components';

export interface Act3OpticalLithographyProps {
  durationInFrames: number;
}

export const Act3OpticalLithography: React.FC<Act3OpticalLithographyProps> = ({
  durationInFrames = 2480,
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
        src={staticFile('nvidia_semiconductor/assets/audio/vo_act3_litho_culitho.mp3')}
        volume={1.0}
      />

      {/* =========================================================================
          B-ROLL CUT TIMELINE (FAST-DECODE OFFTHREAD VIDEO)
         ========================================================================= */}

      {/* Cut 1 (0 to 300 / 10.0s): ASML Cleanroom Stage Assembly */}
      <Sequence from={0} durationInFrames={300}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_22_asml_cleanroom_stage_assembly.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 2 (300 to 600 / 10.0s): ASML Anamorphic Lens Chamber */}
      <Sequence from={300} durationInFrames={300}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_23_asml_anamorphic_lens_chamber.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 3 (600 to 900 / 10.0s): ASML Molten Tin Droplet Laser Plasma */}
      <Sequence from={600} durationInFrames={300}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_25_asml_euv_plasma_glow_droplets.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 4 (900 to 1200 / 10.0s): OPC Mask Diffraction Grid */}
      <Sequence from={900} durationInFrames={300}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_27_asml_opc_mask_diffraction_grid.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 5 (1200 to 1520 / 10.67s): Inverse Lithography Curvilinear Patterns */}
      <Sequence from={1200} durationInFrames={320}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_29_asml_inverse_lithography_pattern.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 6 (1520 to 1840 / 10.67s): Photomask Laser Etching on Substrate */}
      <Sequence from={1520} durationInFrames={320}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_30_asml_photomask_laser_etching.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 7 (1840 to 2160 / 10.67s): High-NA EUV Reticle Stage Alignment */}
      <Sequence from={1840} durationInFrames={320}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_24_asml_reticle_stage_alignment.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Cut 8 (2160 to 2480 / 10.67s): Multi-layer Sub-nanometer Wafer Interconnects */}
      <Sequence from={2160} durationInFrames={320}>
        <OffthreadVideo
          src={staticFile('nvidia_semiconductor/assets/footage/broll_28_asml_wafer_nanometer_layers.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* =========================================================================
          MOTION GRAPHICS HUD OVERLAYS
         ========================================================================= */}

      {/* Explainer 1: Light Diffraction (Square Mask -> Puddle vs cuLitho Warped Mask -> Sharp Square) */}
      <Sequence from={930} durationInFrames={120}>
        <LightDiffractionExplainer durationInFrames={120} />
      </Sequence>

      {/* Explainer 2: City Power Comparison Gauge (40,000 CPUs / 35 MW vs 500 GPUs / 5 MW) */}
      <Sequence from={1560} durationInFrames={120}>
        <CityPowerComparisonGauge durationInFrames={120} />
      </Sequence>
    </div>
  );
};
