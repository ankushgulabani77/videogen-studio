import React from 'react';
import {
  AbsoluteFill,
  Video,
  Audio,
  staticFile,
  useCurrentFrame,
  interpolate,
} from 'remotion';
import {
  UnmutedEvidenceBadge,
  COLD_OPEN_CUES,
} from '../components/UnmutedEvidenceBadge';
import { UNMUTED_SPEECH_VOLUME } from '../constants';

interface SceneColdOpenHookUnmutedProps {
  durationInFrames?: number;
}

/**
 * Cold Open Unmuted Sequence (Frames 0–174 of Act 1)
 * Authentic broadcast hook: Katie Tarasov on CNBC
 * Video: clip1_anchor_muse_dots_hook.mp4
 * Audio: unmuted_cnbc_hook.mp3 (-18 LUFS broadcast normalized)
 * 15-frame volume ease-in/ease-out, zero VO speech collision.
 */
export const Scene_ColdOpenHookUnmuted: React.FC<SceneColdOpenHookUnmutedProps> = ({
  durationInFrames = 220,
}) => {
  const frame = useCurrentFrame();

  // Speech completes at frame 213; ease out during trailing breath pause (213–220) with zero word cut-off
  const audioVolume = interpolate(
    frame,
    [0, 10, 213, durationInFrames],
    [0, UNMUTED_SPEECH_VOLUME, UNMUTED_SPEECH_VOLUME, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#070B14' }}>
      {/* Primary Video Feed: Katie Tarasov CNBC Anchor Standup */}
      <Video
        src={staticFile('nvidia_vs_amd_agents/assets/footage/clip1_anchor_muse_dots_hook.mp4')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
        volume={0}
      />

      {/* Broadcast-Normalized -18 LUFS Primary Source Audio */}
      <Audio
        src={staticFile('nvidia_vs_amd_agents/assets/audio/unmuted_cnbc_hook.mp3')}
        volume={audioVolume}
      />

      {/* Netflix-Grade White & Peach Liquid Glass Evidence Badge with Kinetic Subtitles */}
      <UnmutedEvidenceBadge
        badgeType="broadcast"
        speakerName="Katie Tarasov"
        speakerRole="Technology Reporter · CNBC"
        sourceText="CNBC TELEVISION ARCHIVE · SEP 2026"
        cues={COLD_OPEN_CUES}
        durationInFrames={durationInFrames}
        topOffset={75}
      />
    </AbsoluteFill>
  );
};
