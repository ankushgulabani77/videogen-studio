import React from 'react';
import { AbsoluteFill, Img, Video, staticFile, useCurrentFrame, interpolate } from 'remotion';
import { ColorGrade } from '../components/ColorGrade';
import { KenBurns } from '../components/KenBurns';

export const Shot6_TheTurn: React.FC = () => {
  const frame = useCurrentFrame();

  const logoScale = interpolate(frame, [0, 9], [0.95, 1.0], { extrapolateRight: 'clamp' });
  const logoOpacity = interpolate(frame, [0, 9], [0, 1], { extrapolateRight: 'clamp' });

  const dissolveOpacity = interpolate(frame, [90, 102], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const splitOpacity = interpolate(frame, [210, 240], [0, 0.2], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <ColorGrade>
      <AbsoluteFill>
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
          <div
            style={{
              transform: `scale(${logoScale})`,
              opacity: logoOpacity,
              boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
              padding: 30,
              background: '#fff',
            }}
          >
            <Img src={staticFile('assets/papers/screenshot_006_mayo_news.png')} style={{ width: 500 }} />
          </div>
        </AbsoluteFill>

        <AbsoluteFill style={{ opacity: dissolveOpacity }}>
          <KenBurns durationInFrames={450} direction="pan-left">
            <Video src={staticFile('assets/broll/real_001_nci_spiral_ct.mp4')} muted style={{ objectFit: 'contain' }} />
          </KenBurns>
        </AbsoluteFill>

        <AbsoluteFill
          style={{
            clipPath: 'inset(0 0 0 50%)',
            background: 'linear-gradient(135deg, rgba(0,212,200,0.5), rgba(0,150,145,0.2))',
            opacity: splitOpacity,
          }}
        />
      </AbsoluteFill>
    </ColorGrade>
  );
};
