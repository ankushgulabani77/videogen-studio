import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface BulletItem {
  iconType: 'cross' | 'star' | 'arrow' | 'bolt' | 'check';
  text: string;
  delay: number; // frames
  color?: string;
  highlightWords?: string[];
}

interface StudioAnimatedBulletListProps {
  items: BulletItem[];
  hasConnectingLine?: boolean;
  maxWidth?: number;
  fontSize?: number;
  gap?: number;
}

export const StudioAnimatedBulletList: React.FC<StudioAnimatedBulletListProps> = ({
  items,
  hasConnectingLine = false,
  maxWidth = 880,
  fontSize = 42,
  gap = 42,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const renderIcon = (type: BulletItem['iconType'], color = '#0F172A') => {
    switch (type) {
      case 'cross':
        return (
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              backgroundColor: '#1E293B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontSize: 26,
              fontWeight: 900,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              flexShrink: 0,
            }}
          >
            ✕
          </div>
        );
      case 'star':
        return (
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              backgroundColor: '#0F172A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#F8FAFC',
              fontSize: 26,
              fontWeight: 900,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              flexShrink: 0,
            }}
          >
            ✦
          </div>
        );
      case 'arrow':
        return (
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              backgroundColor: '#0F172A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontSize: 28,
              fontWeight: 900,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              flexShrink: 0,
            }}
          >
            ➔
          </div>
        );
      case 'bolt':
        return (
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              backgroundColor: '#F59E0B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#000000',
              fontSize: 26,
              fontWeight: 900,
              boxShadow: '0 4px 14px rgba(245, 158, 11, 0.35)',
              flexShrink: 0,
            }}
          >
            ⚡
          </div>
        );
      case 'check':
        return (
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              backgroundColor: '#10B981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontSize: 26,
              fontWeight: 900,
              boxShadow: '0 4px 14px rgba(16, 185, 129, 0.35)',
              flexShrink: 0,
            }}
          >
            ✓
          </div>
        );
    }
  };

  return (
    <div
      style={{
        width: maxWidth,
        display: 'flex',
        flexDirection: 'column',
        gap,
        position: 'relative',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* Connecting Vertical Line (Reference Style) */}
      {hasConnectingLine && items.length > 1 && (
        <div
          style={{
            position: 'absolute',
            left: 25,
            top: 26,
            bottom: 26,
            width: 2.5,
            backgroundColor: '#CBD5E1',
            zIndex: 1,
          }}
        />
      )}

      {items.map((item, index) => {
        const spr = spring({
          frame: frame - item.delay,
          fps,
          config: { damping: 14, stiffness: 120, mass: 0.7 },
        });

        const opacity = interpolate(frame - item.delay, [0, 8], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        const translateX = interpolate(spr, [0, 1], [-35, 0]);
        const scale = interpolate(spr, [0, 1], [0.85, 1]);

        return (
          <div
            key={index}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              transform: `translateX(${translateX}px) scale(${scale})`,
              opacity,
              zIndex: 2,
            }}
          >
            {renderIcon(item.iconType, item.color)}

            <div
              style={{
                fontSize,
                fontWeight: 700,
                color: '#0F172A',
                letterSpacing: '-0.025em',
                lineHeight: 1.25,
              }}
            >
              {item.text}
            </div>
          </div>
        );
      })}
    </div>
  );
};
