import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { COLOR_CYAN, COLOR_WHITE } from '../constants';

export interface SubtitleCue {
  text: string;
  startFrame: number;
  endFrame: number;
}

export const KineticSubtitles: React.FC<{
  cues: SubtitleCue[];
  speakerName?: string;
}> = ({ cues, speakerName }) => {
  const frame = useCurrentFrame();

  const activeCue = cues.find(
    (cue) => frame >= cue.startFrame && frame < cue.endFrame
  );

  if (!activeCue) return null;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 175,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '90%',
        maxWidth: 960,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px 28px',
        backgroundColor: 'rgba(6, 12, 26, 0.88)',
        backdropFilter: 'blur(20px)',
        borderRadius: 16,
        border: '1px solid rgba(56, 189, 248, 0.3)',
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.6)',
        zIndex: 60,
      }}
    >
      {speakerName && (
        <div
          style={{
            fontFamily: 'Space Mono, monospace',
            fontSize: 12,
            fontWeight: 700,
            color: COLOR_CYAN,
            letterSpacing: '1.2px',
            textTransform: 'uppercase',
            marginBottom: 6,
          }}
        >
          {speakerName}
        </div>
      )}
      <div
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 22,
          fontWeight: 700,
          color: COLOR_WHITE,
          textAlign: 'center',
          lineHeight: 1.35,
          textShadow: '0 2px 8px rgba(0,0,0,0.8)',
        }}
      >
        "{activeCue.text}"
      </div>
    </div>
  );
};
