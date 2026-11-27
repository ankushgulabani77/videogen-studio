import React from 'react';
import { Img, staticFile } from 'remotion';

/**
 * Dreams Untold Broadcast Watermark Cover
 * 
 * Permanently and stably mounted across the entire documentary.
 * Conforms strictly to user instruction:
 * - Uses ONLY the official circular Dreams Untold channel logo
 * - ZERO text, ZERO boxes, ZERO borders, ZERO metadata lines around it
 * - Sized (124px) and positioned (top: 58px, right: 53px) to seamlessly cover the Bloomberg "3" logo
 * - Constant opacity 1 (zero flickering or fading between clips)
 * - Subtle natural drop shadow matching broadcast documentary standards
 */
export const DreamsUntoldWatermarkCover: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 58,
        right: 53,
        width: 124,
        height: 124,
        zIndex: 90,
        opacity: 1,
        pointerEvents: 'none',
        filter: 'drop-shadow(0 4px 14px rgba(0, 0, 0, 0.75))',
      }}
    >
      <Img
        src={staticFile('brand/dreams_untold_channel_logo.png')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          borderRadius: '50%',
        }}
      />
    </div>
  );
};

export const DreamsUntoldChannelBug = DreamsUntoldWatermarkCover;
