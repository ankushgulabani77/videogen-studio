import React from 'react';
import {
  AbsoluteFill,
  Video,
  staticFile,
  useCurrentFrame,
  interpolate,
} from 'remotion';
import { AuthenticBadge } from '../components/AuthenticBadge';
import { KineticSubtitles, SubtitleCue } from '../components/KineticSubtitles';

const cues: SubtitleCue[] = [
  {
    startFrame: 0,
    endFrame: 120,
    text: 'I can also search within videos using video moment finder.',
  },
  {
    startFrame: 120,
    endFrame: 210,
    text: 'Say I want to find a specific part of a birthday video.',
  },
  {
    startFrame: 210,
    endFrame: 410,
    text: 'I can search for blowing out candles, and it will find that exact moment immediately.',
  },
  {
    startFrame: 410,
    endFrame: 630,
    text: 'This all happens directly on my phone without any intermediate transcription and no external API calls are required.',
  },
  {
    startFrame: 630,
    endFrame: 745,
    text: 'So my entire search can happen completely offline.',
  },
];

export const Scene0_ColdOpenUnmuted: React.FC = () => {
  const frame = useCurrentFrame();

  // Volume ease in and out across the entire 745 frames
  const volume = interpolate(frame, [0, 15, 730, 745], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <Video
        src={staticFile(
          'embedding_gemma/assets/footage/clip1_hook_unmuted_moment_finder.mp4'
        )}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
        }}
        volume={volume}
      />

      <AuthenticBadge
        label="AUTHENTIC RECORDING · ON-DEVICE DEMO"
        dotColor="#10B981"
        sourceDate="OCTOBER 6, 2026"
      />

      <KineticSubtitles
        cues={cues}
        speakerName="Ivan Llanos · Google DeepMind"
      />
    </AbsoluteFill>
  );
};
