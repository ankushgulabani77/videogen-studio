// src/ai-cancer-detection/components/DataTicker.tsx
// Constant scrolling data feed — creates constant data density like a financial terminal

import React from 'react';
import { useCurrentFrame } from 'remotion';
import { AI_CANCER } from '../AIDetectionDesignSystem';

export const DataTicker: React.FC<{
  stats: string[];
  speed?: number;
  color?: string;
  accentColor?: string;
}> = ({ stats, speed = 2, color = AI_CANCER.colors.electricBlue, accentColor = AI_CANCER.colors.lifeGreen }) => {
  const frame = useCurrentFrame();
  
  const itemWidth = 380;
  const totalWidth = stats.length * itemWidth;
  const offset = (frame * speed) % totalWidth;
  
  const repeatedStats = [...stats, ...stats, ...stats]; // triple to prevent gap
  
  return (
    <div style={{
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 52,
      background: 'rgba(5,7,9,0.97)',
      borderTop: `2px solid ${color}`,
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      zIndex: 100,
    }}>
      {/* Left accent label */}
      <div style={{
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: 160,
        background: color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2,
        flexShrink: 0,
      }}>
        <div style={{
          fontFamily: AI_CANCER.fonts.data,
          fontSize: 12,
          fontWeight: 900,
          color: '#000',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}>
          ⚡ LIVE DATA
        </div>
      </div>
      
      {/* Scrolling strip */}
      <div style={{
        marginLeft: 160,
        display: 'flex',
        gap: 0,
        transform: `translateX(-${offset}px)`,
        whiteSpace: 'nowrap',
        alignItems: 'center',
      }}>
        {repeatedStats.map((stat, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 0,
              width: itemWidth,
              flexShrink: 0,
            }}
          >
            <div style={{
              fontFamily: AI_CANCER.fonts.data,
              fontSize: 13,
              color: i % 2 === 0 ? color : accentColor,
              fontWeight: 700,
              letterSpacing: '0.06em',
              paddingRight: 30,
            }}>
              {stat}
            </div>
            <div style={{
              width: 1,
              height: 24,
              background: `${color}40`,
              flexShrink: 0,
              marginRight: 30,
            }} />
          </div>
        ))}
      </div>
    </div>
  );
};
