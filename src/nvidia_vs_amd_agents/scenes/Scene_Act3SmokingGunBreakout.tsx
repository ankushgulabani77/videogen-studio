import React from 'react';
import {
  AbsoluteFill,
  Video,
  staticFile,
  useCurrentFrame,
  interpolate,
} from 'remotion';
import {
  UnmutedEvidenceBadge,
  SMOKING_GUN_CUES,
} from '../components/UnmutedEvidenceBadge';
import { UNMUTED_SPEECH_VOLUME } from '../constants';

interface SceneAct3SmokingGunBreakoutProps {
  durationInFrames?: number;
}

/**
 * Act 3 Smoking Gun Breakout (Frames 0–256 of Act 3 Breakout / 814–1070 of Act 3 Total)
 * THE DEFINITIVE SMOKING GUN: Tom's Hardware investigation by Jake Roach
 * Video & Audio: smoking_gun_toms_hardware_epyc_turin.mp4
 * Authentic broadcast audio at volume 1.0, 15-frame volume ease-in/ease-out,
 * Narration VO deliberately paused (zero speech collision), background music ducked to 0.06.
 */
export const Scene_Act3SmokingGunBreakout: React.FC<SceneAct3SmokingGunBreakoutProps> = ({
  durationInFrames = 510,
}) => {
  const frame = useCurrentFrame();

  // Full statement '...on a dedicated secure virtual machine.' completes at frame 502.
  // Smoothly ease to 0 by frame 510 during trailing natural silence pause with zero word cut-off.
  const audioVolume = interpolate(
    frame,
    [0, 15, 502, durationInFrames],
    [0, UNMUTED_SPEECH_VOLUME, UNMUTED_SPEECH_VOLUME, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#070B14' }}>
      {/* Primary Broadcast Video with Authentic Embedded Audio */}
      <Video
        src={staticFile('nvidia_vs_amd_agents/assets/footage/smoking_gun_toms_hardware_epyc_turin.mp4')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
        volume={audioVolume}
      />

      {/* Netflix-Grade White & Peach Liquid Glass Evidence Badge */}
      <UnmutedEvidenceBadge
        badgeType="broadcast"
        speakerName="CNBC / Tom's Hardware Investigation"
        speakerRole="Reporter: Jake Roach · Tom's Hardware"
        sourceText="CNBC BROADCAST ARCHIVE"
        cues={SMOKING_GUN_CUES}
        durationInFrames={durationInFrames}
        bottomOffset={180}
      />
    </AbsoluteFill>
  );
};
