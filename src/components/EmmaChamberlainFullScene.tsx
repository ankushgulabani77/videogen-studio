import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { EmmaChamberlainStatGraphic } from './EmmaChamberlainStatGraphic';

export const EmmaChamberlainFullScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#1a1814' }}>
      {/* Background Image (The Wikipedia Article Screenshot) */}
      <AbsoluteFill>
        <Img 
          src={staticFile('EmmaChamberlain_Wiki_Article_1.png')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.5 
          }}
        />
      </AbsoluteFill>
      
      {/* Overlay Graphic (Lower Third Center) */}
      <AbsoluteFill>
        <EmmaChamberlainStatGraphic 
          targetValue={10000000} 
          label="COFFEE BEANS ROASTED" 
          durationInFrames={150} 
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
