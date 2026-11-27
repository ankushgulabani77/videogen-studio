import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  AbsoluteFill,
  interpolate,
} from 'remotion';
import { MOTION_CATALOG_100, MOTION_PALETTES } from '../components/motion/library';

// Each component gets 60 frames (2 seconds @ 30 FPS) for rapid review in Studio
export const FRAMES_PER_COMPONENT = 60;
export const TOTAL_CATALOG_FRAMES = MOTION_CATALOG_100.length * FRAMES_PER_COMPONENT; // 6,000 Frames = 3.33 Minutes

const GROUP_COLORS: Record<string, string> = {
  'Financial Data': '#F59E0B',          // Gold / Amber (FT / Wall Street)
  'Investigative Dossiers': '#D32F2F',  // Stamp Red (Johnny Harris / Leaks)
  'Geopolitics & Maps': '#0284C7',      // Cyan / Blue (Vox Borders)
  'YouTube Conversions': '#10B981',     // Emerald Green (High-CTR / Growth)
  'Deep Tech & Physics': '#8B5CF6',     // Violet / Neon (Apple / 3Blue1Brown)
};

export const MasterMotionCatalog100: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Active component index (0 to 99)
  const activeIndex = Math.min(
    MOTION_CATALOG_100.length - 1,
    Math.max(0, Math.floor(frame / FRAMES_PER_COMPONENT))
  );

  const activeItem = MOTION_CATALOG_100[activeIndex];
  const itemLocalFrame = frame % FRAMES_PER_COMPONENT;

  // Running Timecode
  const totalSeconds = Math.floor(frame / fps);
  const remainingFrames = frame % fps;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const timecode = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(remainingFrames).padStart(2, '0')}`;

  const masterProgress = frame / TOTAL_CATALOG_FRAMES;
  const groupColor = GROUP_COLORS[activeItem.group] || MOTION_PALETTES.hazardOrange;

  const ActiveComponent = activeItem.component;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#07090E',
        color: '#FFFFFF',
        fontFamily: '"Space Mono", monospace',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* ─────────────────────────────────────────────────────────────
          GLOBAL AMBIENT BLUEPRINT GRID
          ───────────────────────────────────────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to right, rgba(255, 255, 255, 0.015) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.015) 1px, transparent 1px)
          `,
          backgroundSize: '32px 32px, 160px 160px, 160px 160px',
          opacity: 0.8,
          pointerEvents: 'none',
        }}
      />

      {/* ─────────────────────────────────────────────────────────────
          TOP CONTROL HUD (Component #, Name, Group Badge, Timecode)
          ───────────────────────────────────────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          top: 28,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: 16,
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
          zIndex: 100,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {/* Index Counter Pill */}
          <div
            style={{
              padding: '6px 14px',
              borderRadius: 6,
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: `1.5px solid ${groupColor}`,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: groupColor,
                boxShadow: `0 0 10px ${groupColor}`,
              }}
            />
            <span style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.08em', color: groupColor }}>
              #{String(activeItem.id).padStart(3, '0')} / 100
            </span>
          </div>

          {/* Component Name */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: '0.05em', color: '#FFFFFF' }}>
              {activeItem.name}
            </span>
            <span style={{ fontSize: 11, color: 'rgba(255, 255, 255, 0.5)' }}>
              {activeItem.description}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {/* Group Category Tag */}
          <div
            style={{
              padding: '4px 12px',
              borderRadius: 4,
              backgroundColor: `${groupColor}22`,
              border: `1px solid ${groupColor}66`,
              fontSize: 12,
              fontWeight: 600,
              color: groupColor,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            {activeItem.group}
          </div>

          {/* Timecode */}
          <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: '0.1em', color: '#FFFFFF' }}>
            {timecode}
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          ACTIVE COMPONENT CANVAS STAGE
          ───────────────────────────────────────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          top: 90,
          bottom: 110,
          left: 40,
          right: 40,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          borderRadius: 12,
        }}
      >
        <ActiveComponent
          frame={itemLocalFrame}
          fps={fps}
          width={width}
          height={height}
        />
      </div>

      {/* ─────────────────────────────────────────────────────────────
          BOTTOM HUD: 100-ITEM PROGRESS RAIL WITH GROUP SEGMENTS
          ───────────────────────────────────────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          bottom: 24,
          left: 60,
          right: 60,
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'rgba(255, 255, 255, 0.45)' }}>
          <span>DREAMS UNTOLD MASTER MOTION SUITE // 100 PRODUCTION-READY GRAPHICS</span>
          <span>{Math.floor(masterProgress * 100)}% COMPLETED</span>
        </div>

        {/* 100 Segment Tick Rail */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 10,
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            borderRadius: 5,
            display: 'flex',
            overflow: 'hidden',
          }}
        >
          {/* Active Fill */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: `${masterProgress * 100}%`,
              backgroundColor: groupColor,
              boxShadow: `0 0 10px ${groupColor}`,
              transition: 'width 0.05s linear',
            }}
          />

          {/* 5 Group Category Boundary Markers */}
          {[20, 40, 60, 80].map((boundary, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${boundary}%`,
                top: 0,
                bottom: 0,
                width: 2,
                backgroundColor: 'rgba(255, 255, 255, 0.4)',
                zIndex: 3,
              }}
            />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
