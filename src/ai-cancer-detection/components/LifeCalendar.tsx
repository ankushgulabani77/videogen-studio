// src/ai-cancer-detection/components/LifeCalendar.tsx
// Visual representation of the "silent window" — years of cells lighting up
// Inspired by the "life in weeks" calendar visualization

import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { AI_CANCER } from '../AIDetectionDesignSystem';

interface YearLabel {
  year: number;
  color: string;
  isKeyYear: boolean;
  badge?: string;
}

export const LifeCalendar: React.FC<{
  startYear: number;
  endYear: number;
  detectionYear: number;
  diagnosisYear: number;
}> = ({ startYear, endYear, detectionYear, diagnosisYear }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const years = endYear - startYear + 1;
  const weeksPerYear = 52;
  
  const getYearColor = (year: number): string => {
    if (year === detectionYear) return AI_CANCER.lifeCalendar.normalColor;
    if (year > detectionYear && year < diagnosisYear) return AI_CANCER.lifeCalendar.asymptomaticColor;
    if (year >= diagnosisYear) return AI_CANCER.lifeCalendar.diagnosedColor;
    return AI_CANCER.lifeCalendar.normalColor;
  };

  const getYearBadge = (year: number): string | undefined => {
    if (year === detectionYear) return '🟢 AI DETECTED';
    if (year === detectionYear + 1) return '⚠️ NO SYMPTOMS';
    if (year === detectionYear + 2) return '⚠️ 8mm GROWTH';
    if (year >= diagnosisYear) return '🔴 CONFIRMED';
    return undefined;
  };
  
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 40,
      alignItems: 'center',
      padding: '0 60px',
    }}>
      <div style={{
        fontFamily: AI_CANCER.fonts.data,
        fontSize: 13,
        color: AI_CANCER.colors.warmGray,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        display: 'flex',
        gap: 40,
        alignItems: 'center',
      }}>
        <span style={{ color: AI_CANCER.lifeCalendar.normalColor }}>█ Healthy window</span>
        <span style={{ color: AI_CANCER.lifeCalendar.asymptomaticColor }}>█ Silent growth</span>
        <span style={{ color: AI_CANCER.lifeCalendar.diagnosedColor }}>█ Confirmed</span>
      </div>

      {Array.from({ length: years }, (_, yearIndex) => {
        const currentYear = startYear + yearIndex;
        const yearColor = getYearColor(currentYear);
        const badge = getYearBadge(currentYear);
        const isKeyYear = currentYear === detectionYear || currentYear === diagnosisYear;
        
        // Year label appears staggered
        const yearAppear = spring({
          frame: Math.max(0, frame - yearIndex * 15),
          fps,
          config: AI_CANCER.animation.fastSpring,
        });
        
        return (
          <div
            key={currentYear}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              opacity: yearAppear,
              transform: `translateY(${(1 - yearAppear) * 30}px)`,
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 20,
            }}>
              <div style={{
                fontFamily: AI_CANCER.fonts.display,
                fontSize: isKeyYear ? 34 : 26,
                fontWeight: 900,
                color: yearColor,
                minWidth: 80,
                textShadow: isKeyYear ? `0 0 20px ${yearColor}` : 'none',
              }}>
                {currentYear}
              </div>
              
              {badge && (
                <div style={{
                  background: `${yearColor}22`,
                  border: `1px solid ${yearColor}`,
                  padding: '4px 14px',
                  borderRadius: 20,
                  fontFamily: AI_CANCER.fonts.data,
                  fontSize: 12,
                  fontWeight: 700,
                  color: yearColor,
                  letterSpacing: '0.06em',
                  opacity: yearAppear,
                }}>
                  {badge}
                </div>
              )}
            </div>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: `repeat(52, ${AI_CANCER.lifeCalendar.cellSize}px)`,
              gap: AI_CANCER.lifeCalendar.gapSize,
            }}>
              {Array.from({ length: weeksPerYear }, (_, weekIndex) => {
                const cellIndex = yearIndex * weeksPerYear + weekIndex;
                const appear = spring({
                  frame: Math.max(0, frame - cellIndex * AI_CANCER.lifeCalendar.animationStagger),
                  fps,
                  config: AI_CANCER.animation.fastSpring,
                });
                
                return (
                  <div
                    key={weekIndex}
                    style={{
                      width: AI_CANCER.lifeCalendar.cellSize,
                      height: AI_CANCER.lifeCalendar.cellSize,
                      background: yearColor,
                      borderRadius: 2,
                      opacity: appear * 0.85,
                      transform: `scale(${appear})`,
                      boxShadow: appear > 0.8 ? `0 0 5px ${yearColor}60` : 'none',
                    }}
                  />
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
