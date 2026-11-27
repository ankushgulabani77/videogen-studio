import React, { useMemo } from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from 'remotion';
import { TickItem } from './types';

export interface TactileTickSequenceProps {
  items: TickItem[];
  totalDurationFrames: number;
}

export const TactileTickSequence: React.FC<TactileTickSequenceProps> = ({
  items,
  totalDurationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Compute frame ranges for each tick item
  const schedule = useMemo(() => {
    if (!items || items.length === 0) return [];
    
    // Check if custom durations are provided
    const totalCustom = items.reduce((acc, it) => acc + (it.duration_frames || 0), 0);
    const useEqual = totalCustom !== totalDurationFrames;

    let currentStart = 0;
    return items.map((item, idx) => {
      let dur: number;
      if (useEqual) {
        dur = Math.round(totalDurationFrames / items.length);
        if (idx === items.length - 1) {
          dur = Math.max(1, totalDurationFrames - currentStart);
        }
      } else {
        dur = item.duration_frames || Math.round(totalDurationFrames / items.length);
      }
      const start = currentStart;
      const end = start + dur;
      currentStart = end;
      return { item, start, end, duration: dur, index: idx };
    });
  }, [items, totalDurationFrames]);

  // Find active item
  const activeEntry = useMemo(() => {
    if (schedule.length === 0) return null;
    const found = schedule.find((s) => frame >= s.start && frame < s.end);
    return found || schedule[schedule.length - 1];
  }, [schedule, frame]);

  if (!activeEntry) {
    return <AbsoluteFill style={{ backgroundColor: '#05070B' }} />;
  }

  const frameInItem = Math.max(0, frame - activeEntry.start);
  const itemDuration = Math.max(1, activeEntry.duration);

  // Subtle continuous camera drift (ZERO FROZEN FRAMES)
  const driftScale = interpolate(frameInItem, [0, itemDuration], [1.0, 1.03], {
    extrapolateRight: 'clamp',
  });

  // Entrance spring for image snap
  const snapSpring = spring({
    frame: frameInItem,
    fps,
    config: { damping: 16, mass: 0.6, stiffness: 180 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#06090F', overflow: 'hidden' }}>
      {/* 1. Main Visual Image with Continuous Scale Drift */}
      <AbsoluteFill
        style={{
          transform: `scale(${driftScale})`,
          opacity: snapSpring,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Img
          src={staticFile(activeEntry.item.src)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </AbsoluteFill>

      {/* 2. Top-Right Tactile Tick Progress Stepper */}
      <div
        style={{
          position: 'absolute',
          top: 50,
          right: 70,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          backgroundColor: 'rgba(10, 15, 25, 0.92)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          borderRadius: 30,
          padding: '10px 22px',
          boxShadow: '0 12px 36px rgba(0, 0, 0, 0.8)',
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            color: '#94A3B8',
            fontFamily: 'ui-monospace, monospace',
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginRight: 6,
          }}
        >
          {activeEntry.item.badge || `STEP ${activeEntry.index + 1}/${items.length}`}
        </span>

        {/* Tick Progress Segments */}
        <div style={{ display: 'flex', gap: 6 }}>
          {items.map((_, i) => {
            const isCompleted = i < activeEntry.index;
            const isCurrent = i === activeEntry.index;
            return (
              <div
                key={i}
                style={{
                  width: isCurrent ? 26 : 14,
                  height: 7,
                  borderRadius: 4,
                  backgroundColor: isCurrent
                    ? '#F59E0B'
                    : isCompleted
                    ? '#10B981'
                    : 'rgba(255, 255, 255, 0.18)',
                  transition: 'all 0.15s ease',
                  boxShadow: isCurrent ? '0 0 10px rgba(245, 158, 11, 0.8)' : 'none',
                }}
              />
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
