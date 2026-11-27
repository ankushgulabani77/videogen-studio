import React from 'react';
import { 
  AbsoluteFill, 
  Series,
  Audio,
  staticFile
} from 'remotion';

import { PromoBlock1 } from './PromoBlock1';
import { PromoBlock2 } from './PromoBlock2';
import { SubtitleTrack } from '../components/SubtitleTrack';

export const PromoMaster: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      
      {/* Voice Over */}
      <Audio 
        src={staticFile("vo.mp3")} 
        volume={1} 
      />

      <Series>
        <Series.Sequence durationInFrames={288}>
          <PromoBlock1 />
        </Series.Sequence>
        
        <Series.Sequence durationInFrames={240}>
          <PromoBlock2 />
        </Series.Sequence>
      </Series>

      {/* Global Subtitles Layer */}
      <SubtitleTrack />
      
    </AbsoluteFill>
  );
};
