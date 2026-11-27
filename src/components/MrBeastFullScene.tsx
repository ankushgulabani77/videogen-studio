import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { MrBeastStatGraphic } from './MrBeastStatGraphic';

export const MrBeastFullScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: 'black' }}>
      {/* Background Image (The Charity Article Screenshot) */}
      <AbsoluteFill>
        <Img 
          src={staticFile('MrBeast_Charity_Article.png')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.6 // Dim it slightly so the neon graphic pops
          }}
        />
      </AbsoluteFill>
      
      {/* Overlay Graphic (Lower Third) */}
      <AbsoluteFill>
        <MrBeastStatGraphic 
          targetValue={100000000} 
          label="TOTAL DONATED" 
          durationInFrames={150} 
          primaryColor="#0ff"
          usePieChart={false}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
