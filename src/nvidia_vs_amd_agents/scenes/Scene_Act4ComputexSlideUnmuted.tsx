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
  COMPUTEX_SLIDE_CUES,
} from '../components/UnmutedEvidenceBadge';
import { UNMUTED_SPEECH_VOLUME } from '../constants';

interface SceneAct4ComputexSlideUnmutedProps {
  durationInFrames?: number;
}

/**
 * Act 4 Computex Slide Unmuted Sequence
 * Jensen Huang Computex 2026 Keynote:
 * "We call it Vera. This is CPU for agents. All the CPUs of the past, we built for humans. This CPU is built for agents."
 * Video & Audio: jensen_huang_vera_cpu_specs_slide.mp4
 * 15-frame volume ease-in/ease-out, zero VO speech collision.
 */
export const Scene_Act4ComputexSlideUnmuted: React.FC<SceneAct4ComputexSlideUnmutedProps> = ({
  durationInFrames = 400,
}) => {
  const frame = useCurrentFrame();

  // 15-frame professional volume ease-in and ease-out
  const audioVolume = interpolate(
    frame,
    [0, 15, durationInFrames - 15, durationInFrames],
    [0, UNMUTED_SPEECH_VOLUME, UNMUTED_SPEECH_VOLUME, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#070B14' }}>
      {/* Primary Keynote Video with Jensen Huang Vera Specs Slide & Speech */}
      <Video
        src={staticFile('nvidia_vs_amd_agents/assets/footage/jensen_huang_vera_cpu_specs_slide.mp4')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
        volume={audioVolume}
      />

      {/* Netflix-Grade White & Peach Liquid Glass Keynote Archive Badge */}
      <UnmutedEvidenceBadge
        badgeType="keynote"
        speakerName="Jensen Huang"
        speakerRole="Founder & CEO · NVIDIA"
        sourceText="COMPUTEX 2026 OFFICIAL KEYNOTE ARCHIVE"
        cues={COMPUTEX_SLIDE_CUES}
        durationInFrames={durationInFrames}
        bottomOffset={180}
      />
    </AbsoluteFill>
  );
};
