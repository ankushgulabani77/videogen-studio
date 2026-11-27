// src/ai-cancer-detection/components/MultiCaseSplit.tsx
// Show 3 patients simultaneously with staggered reveal and glowing nameplates

import React from 'react';
import { AbsoluteFill, Video, staticFile, useCurrentFrame, spring, useVideoConfig } from 'remotion';
import { AI_CANCER } from '../AIDetectionDesignSystem';

export const MultiCaseSplit: React.FC<{
  cases: Array<{
    name: string;
    location: string;
    videoFile: string;
    color: string;
    doctorVerdict?: string;
  }>;
}> = ({ cases }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: `repeat(${cases.length}, 1fr)`,
      gap: 3,
      height: '100%',
      background: AI_CANCER.colors.void,
    }}>
      {cases.map((caseData, i) => {
        const appear = spring({
          frame: Math.max(0, frame - i * 10),
          fps,
          config: AI_CANCER.animation.fastSpring,
        });
        
        return (
          <div key={i} style={{
            position: 'relative',
            overflow: 'hidden',
            opacity: appear,
            transform: `scale(${0.9 + appear * 0.1})`,
          }}>
            <Video
              src={staticFile(caseData.videoFile)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'brightness(0.72) contrast(1.1) saturate(0.9)',
              }}
              muted
            />
            
            {/* Gradient overlay */}
            <div style={{
              position: 'absolute',
              inset: 0,
              background: `linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.75) 100%)`,
            }} />
            
            {/* Side accent line */}
            <div style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: 0,
              width: 4,
              background: caseData.color,
              boxShadow: `0 0 20px ${caseData.color}`,
              opacity: appear,
            }} />

            {/* Case number top-left */}
            <div style={{
              position: 'absolute',
              top: 24,
              left: 20,
              fontFamily: AI_CANCER.fonts.data,
              fontSize: 11,
              fontWeight: 700,
              color: caseData.color,
              letterSpacing: '0.14em',
              background: 'rgba(10,12,16,0.8)',
              padding: '5px 12px',
              borderRadius: 4,
              border: `1px solid ${caseData.color}44`,
            }}>
              CASE {String(i + 1).padStart(2, '0')}
            </div>
            
            {/* Nameplate bottom */}
            <div style={{
              position: 'absolute',
              bottom: 24,
              left: 20,
              right: 20,
            }}>
              <div style={{
                background: 'rgba(10,12,16,0.92)',
                backdropFilter: 'blur(16px)',
                padding: '14px 18px',
                borderRadius: 10,
                borderLeft: `4px solid ${caseData.color}`,
                border: `1px solid ${AI_CANCER.colors.glassBorder}`,
                boxShadow: `0 8px 24px rgba(0,0,0,0.7), 0 0 20px ${caseData.color}20`,
              }}>
                <div style={{
                  fontFamily: AI_CANCER.fonts.display,
                  fontSize: 20,
                  fontWeight: 900,
                  color: caseData.color,
                  letterSpacing: '0.06em',
                  textShadow: `0 0 10px ${caseData.color}60`,
                }}>
                  {caseData.name}
                </div>
                <div style={{
                  fontFamily: AI_CANCER.fonts.data,
                  fontSize: 12,
                  color: AI_CANCER.colors.warmGray,
                  marginTop: 4,
                  letterSpacing: '0.04em',
                }}>
                  📍 {caseData.location}
                </div>
                {caseData.doctorVerdict && (
                  <div style={{
                    fontFamily: AI_CANCER.fonts.body,
                    fontSize: 13,
                    color: AI_CANCER.colors.safeZone,
                    marginTop: 8,
                    fontStyle: 'italic',
                    opacity: 0.9,
                  }}>
                    "{caseData.doctorVerdict}"
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
