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
    endFrame: 240,
    text: 'To make this run efficiently on edge hardware, it comes in a modular form factor with a maximum of 740 million parameters.',
  },
  {
    startFrame: 240,
    endFrame: 546,
    text: 'It outputs 768 dimension vectors, but thanks to Matryoshka representation learning, you can truncate outputs down to as low as 128 dimensions.',
  },
];

export const Scene5_Act2ArchitectureUnmuted: React.FC = () => {
  const frame = useCurrentFrame();

  const volume = interpolate(frame, [0, 15, 530, 546], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <Video
        src={staticFile(
          'embedding_gemma/assets/footage/clip5_sahil_modular_matryoshka.mp4'
        )}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
        }}
        volume={volume}
      />

      <AuthenticBadge
        label="AUTHENTIC RECORDING · ARCHITECTURE BREAKDOWN"
        dotColor="#38BDF8"
        sourceDate="OCTOBER 6, 2026"
      />

      <KineticSubtitles
        cues={cues}
        speakerName="Sahil Dua · Google DeepMind"
      />
    </AbsoluteFill>
  );
};
