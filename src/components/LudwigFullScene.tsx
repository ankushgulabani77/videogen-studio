import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { LudwigStatGraphic } from './LudwigStatGraphic';

export const LudwigFullScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#111' }}>
      {/* Background Image (The Wikipedia Article Screenshot) */}
      <AbsoluteFill>
        <Img 
          src={staticFile('Ludwig_Wiki_Article_1.png')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.5 
          }}
        />
      </AbsoluteFill>
      
      {/* Overlay Graphic (Lower Third Left) */}
      <AbsoluteFill>
        <LudwigStatGraphic 
          targetValue={3100} 
          label="HOURS STREAMED LIVE" 
          durationInFrames={150} 
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
