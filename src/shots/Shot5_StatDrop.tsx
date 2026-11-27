import React from 'react';
import { AbsoluteFill, Video, Audio, staticFile, useCurrentFrame, interpolate, Sequence } from 'remotion';
import { ColorGrade } from '../components/ColorGrade';
import { KenBurns } from '../components/KenBurns';
import { TickCounter } from '../components/TickCounter';

export const Shot5_StatDrop: React.FC = () => {
  const frame = useCurrentFrame();

  const card1In = interpolate(frame, [60, 72], [40, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const card1Opacity = interpolate(frame, [60, 72], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const subLabelOpacity = interpolate(frame, [84, 92], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const card2Opacity = interpolate(frame, [210, 222], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <ColorGrade>
      <AbsoluteFill>
        <KenBurns durationInFrames={390} direction="zoom-out">
          <Video src={staticFile('assets/broll/real_012_nci_xray.mp4')} muted />
        </KenBurns>
      </AbsoluteFill>

      <div
        style={{
          position: 'absolute',
          bottom: 220,
          left: '50%',
          transform: `translate(-50%, ${card1In}px)`,
          opacity: card1Opacity,
          textAlign: 'center',
        }}
      >
        <TickCounter
          from={0}
          to={85}
          startFrame={60}
          durationFrames={24}
          suffix="%"
          style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 100, color: '#fff' }}
        />
        <div
          style={{
            fontFamily: 'Source Sans Pro, sans-serif',
            fontSize: 32,
            color: '#ccc',
            opacity: subLabelOpacity,
          }}
        >
          Diagnosed too late
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 140,
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: card2Opacity,
          textAlign: 'center',
        }}
      >
        <TickCounter
          from={0}
          to={15}
          startFrame={210}
          durationFrames={20}
          suffix="% 5-yr survival"
          prefix="<"
          style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 56, color: '#fff' }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 40,
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: 'Source Sans Pro, sans-serif',
          fontSize: 12,
          color: '#999',
          opacity: card1Opacity,
        }}
      >
        National Cancer Institute / Mayo Clinic, Gut, April 2026
      </div>

      <Sequence from={59} durationInFrames={26}>
        <Audio src={staticFile('assets/audio/sfx_data_scan.wav')} volume={0.3} />
      </Sequence>
    </ColorGrade>
  );
};
