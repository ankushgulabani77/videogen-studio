import React from 'react';
import {
  AbsoluteFill,
  Video,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { AuthenticBadge } from '../components/AuthenticBadge';
import { KineticSubtitles, SubtitleCue } from '../components/KineticSubtitles';

const cues: SubtitleCue[] = [
  {
    startFrame: 0,
    endFrame: 186,
    text: 'Download the model weights today on Hugging Face and explore our notebooks in the Gemma Cookbook to get started.',
  },
];

export const Scene10_Act4ReleaseUnmuted: React.FC = () => {
  const frame = useCurrentFrame();

  const volume = interpolate(frame, [0, 15, 170, 186], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <Video
        src={staticFile(
          'embedding_gemma/assets/footage/clip8_huggingface_open_weights.mp4'
        )}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
        }}
        volume={volume}
      />

      <AuthenticBadge
        label="AUTHENTIC RECORDING · OPEN WEIGHTS RELEASE"
        dotColor="#10B981"
        sourceDate="OCTOBER 6, 2026"
      />

      <KineticSubtitles
        cues={cues}
        speakerName="Google DeepMind Team"
      />
    </AbsoluteFill>
  );
};
