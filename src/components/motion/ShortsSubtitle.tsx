import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring } from 'remotion';

export const ShortsSubtitle: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();

  if (!text || text.trim() === '') return null;

  // Split text into words for word-by-word pop effect
  const words = text.split(' ');

  return (
    <AbsoluteFill style={{
      justifyContent: 'center',
      alignItems: 'center',
      padding: '80px',
    }}>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '20px',
      }}>
        {words.map((word, i) => {
          // Stagger each word by 3 frames
          const delay = i * 3;
          const scale = spring({
            frame: frame - delay,
            fps: 30,
            config: {
              damping: 12,
              stiffness: 200,
            },
          });

          // Only render if the word has started animating
          if (frame < delay) {
            return <span key={i} style={{ opacity: 0 }}>{word}</span>;
          }

          return (
            <span
              key={i}
              style={{
                fontFamily: '"Inter", sans-serif',
                fontWeight: 900,
                fontSize: '85px', // Large TikTok style font
                color: '#ffffff',
                textAlign: 'center',
                textTransform: 'uppercase',
                lineHeight: 1.2,
                // Heavy black stroke/shadow for visibility over any footage
                WebkitTextStroke: '6px black',
                textShadow: '0px 10px 20px rgba(0,0,0,0.8), 0px 4px 8px rgba(0,0,0,0.9)',
                transform: `scale(${scale})`,
                display: 'inline-block',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
