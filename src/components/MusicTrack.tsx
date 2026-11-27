// src/components/MusicTrack.tsx
// Cinematic background music player — loops seamlessly, fixed volume, no fade math errors.
import React from 'react';
import { Audio, staticFile } from 'remotion';

interface MusicTrackProps {
  src: string;
  volume?: number;
  fadeInFrames?: number;  // kept for API compatibility, ignored
  fadeOutFrames?: number; // kept for API compatibility, ignored
}

export const MusicTrack: React.FC<MusicTrackProps> = ({
  src,
  volume = 0.25,
}) => {
  return (
    <Audio
      src={staticFile(src)}
      volume={volume}
      loop={true}
    />
  );
};
