import React from 'react';
import { Img, staticFile } from 'remotion';

export interface ChannelWatermarkBugProps {
  style?: React.CSSProperties;
}

/**
 * ChannelWatermarkBug
 * 
 * Persistent, discreet brand mark in the top-right corner.
 * Conveys documentary authority without occluding keynote or review footage.
 */
export const ChannelWatermarkBug: React.FC<ChannelWatermarkBugProps> = ({ style }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 36,
        right: 48,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '6px 14px',
        backgroundColor: 'rgba(8, 12, 22, 0.65)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: 20,
        backdropFilter: 'blur(10px)',
        zIndex: 40,
        pointerEvents: 'none',
        ...style,
      }}
    >
      <div
        style={{
          width: 20,
          height: 20,
          borderRadius: '50%',
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        <Img
          src={staticFile('macbook_pro_m5/assets/images/channel_logo.png')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <span
        style={{
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 700,
          fontSize: 12,
          color: 'rgba(255, 255, 255, 0.75)',
          letterSpacing: 1.2,
          textTransform: 'uppercase',
        }}
      >
        DREAMS UNTOLD
      </span>
    </div>
  );
};
