import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { MKBHDStatGraphic } from './MKBHDStatGraphic';

export const MKBHDFullScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0f0f0f' }}>
      {/* Background Image (The Wikipedia Article Screenshot) */}
      <AbsoluteFill>
        <Img 
          src={staticFile('MKBHD_Wiki_Article_1.png')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.4 // Dim it slightly for the sleek tech vibe
          }}
        />
      </AbsoluteFill>
      
      {/* Overlay Graphic (Lower Third) */}
      <AbsoluteFill>
        <MKBHDStatGraphic 
          targetValue={1500} 
          label="TECH REVIEWS COMPLETED" 
          durationInFrames={150} 
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
