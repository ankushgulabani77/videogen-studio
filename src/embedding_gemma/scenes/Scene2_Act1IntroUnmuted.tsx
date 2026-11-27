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
    endFrame: 261,
    text: "Today we're super excited to introduce Embedding Gemma 2, a lightweight open model for natively multi-modal embeddings.",
  },
];

export const Scene2_Act1IntroUnmuted: React.FC = () => {
  const frame = useCurrentFrame();

  const volume = interpolate(frame, [0, 15, 246, 261], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <Video
        src={staticFile(
          'embedding_gemma/assets/footage/clip2_engineer_intro_unmuted.mp4'
        )}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
        }}
        volume={volume}
      />

      <AuthenticBadge
        label="AUTHENTIC RECORDING · GOOGLE DEEPMIND"
        dotColor="#38BDF8"
        sourceDate="OCTOBER 6, 2026"
      />

      <KineticSubtitles
        cues={cues}
        speakerName="Sebastian Russo · Google DeepMind"
      />
    </AbsoluteFill>
  );
};
