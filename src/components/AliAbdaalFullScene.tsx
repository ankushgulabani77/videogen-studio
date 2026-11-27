import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { AliAbdaalStatGraphic } from './AliAbdaalStatGraphic';

export const AliAbdaalFullScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0f0f0f' }}>
      {/* Background Image (The Wikipedia Article Screenshot) */}
      <AbsoluteFill>
        <Img 
          src={staticFile('AliAbdaal_Wiki_Article_1.png')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.6 
          }}
        />
      </AbsoluteFill>
      
      {/* Overlay Graphic (Lower Third Right) */}
      <AbsoluteFill>
        <AliAbdaalStatGraphic 
          targetValue={500000} 
          label="STUDENTS ENROLLED" 
          durationInFrames={150} 
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
