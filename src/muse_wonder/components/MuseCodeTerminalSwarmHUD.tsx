import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  GitWorktreeIcon,
  MetaInfinityLogo,
  TerminalCLIIcon,
} from './BrandLogos';

export interface MuseCodeTerminalSwarmHUDProps {
  commandText?: string;
  durationInFrames?: number;
  totalDuration?: number;
  bottomOffset?: number;
  frame?: number;
}

const EFFORT_LEVELS = [
  'minimal',
  'low',
  'med',
  'high',
  'xhigh',
  'max',
  'ULTRA [64 AGENTS]',
];

const OBSERVER_AGENTS = [
  { id: 'memory', label: 'Memory Recall', detail: '.agents/memory/MEMORY.md' },
  { id: 'skill', label: 'Skill Recall', detail: '.agents/skills/ + CLAUDE.md' },
  { id: 'goal', label: 'Goal Tracker', detail: 'Blocks premature turn close' },
  { id: 'verify', label: 'Verification', detail: 'Audits test execution proof' },
];

/**
 * MuseCodeTerminalSwarmHUD — Bespoke Act 4 Terminal Telemetry Overlay
 * Modeled directly after Meta's Muse Code 1.4.6 TUI:
 * - Docked at bottom: 180px, compact <= 42% screen footprint so live B-roll stays visible
 * - Animated reasoning effort dial stepping from minimal -> ULTRA [64 AGENTS]
 * - Live animated Git worktree fan-out indicator (64 ISOLATED GIT WORKTREES ACTIVE · 0 COLLISIONS)
 * - 4 Emerald Checkmark Observer Agent badges with staggered spring entrance
 * - Lifespan: strictly 120 frames (4.0s @ 30fps)
 */
export const MuseCodeTerminalSwarmHUD: React.FC<MuseCodeTerminalSwarmHUDProps> = ({
  commandText = 'muse --effort ultra --worktrees 64',
  durationInFrames,
  totalDuration,
  bottomOffset = 180,
  frame: propFrame,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = propFrame !== undefined ? propFrame : currentFrame;
  const duration = durationInFrames ?? totalDuration ?? 120;
  const { fps } = useVideoConfig();

  // 1. Window Entrance Spring
  const enterSpring = spring({
    frame,
    fps,
    config: { stiffness: 230, damping: 19, mass: 0.85 },
  });

  const enterY = interpolate(enterSpring, [0, 1], [42, 0]);
  const enterScale = interpolate(enterSpring, [0, 1], [0.94, 1.0]);
  const enterOpacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // 2. Graceful Exit (last 15 frames)
  const exitStart = Math.max(0, duration - 15);
  const exitProgress = interpolate(frame, [exitStart, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitOpacity = 1 - exitProgress;
  const exitY = interpolate(exitProgress, [0, 1], [0, 26]);
  const exitScale = interpolate(exitProgress, [0, 1], [1.0, 0.95]);

  // 3. Effort Dial Progression (steps from index 0 to index 6 over frames 4..26)
  const activeEffortIndex = Math.min(
    EFFORT_LEVELS.length - 1,
    Math.floor(
      interpolate(frame, [4, 24], [0, EFFORT_LEVELS.length - 0.01], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    )
  );

  // 4. Worktree Counter Animation (8 -> 64 worktrees)
  const worktreeCount = Math.round(
    interpolate(frame, [8, 30], [8, 64], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <div
      style={{
        position: 'absolute',
        bottom: bottomOffset,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 45,
        opacity: enterOpacity * exitOpacity,
        transform: `translateY(${enterY + exitY}px) scale(${enterScale * exitScale})`,
      }}
    >
      {/* Compact Terminal Telemetry Window (Width: 1280px, ~38% total screen area) */}
      <div
        style={{
          width: 1280,
          borderRadius: 22,
          background:
            'linear-gradient(180deg, rgba(10, 15, 29, 0.95) 0%, rgba(7, 11, 22, 0.96) 100%)',
          border: '1.5px solid rgba(56, 189, 248, 0.55)',
          boxShadow:
            '0 20px 50px rgba(0, 0, 0, 0.82), 0 0 32px rgba(0, 100, 224, 0.32)',
          overflow: 'hidden',
        }}
      >
        {/* TOP TERMINAL HEADER BAR: Traffic Lights + Command + Reasoning Effort Dial */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 26px',
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            borderBottom: '1px solid rgba(148, 163, 184, 0.22)',
          }}
        >
          {/* Left: Traffic Lights + Muse Code CLI Prompt */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: '#EF4444',
                }}
              />
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: '#F59E0B',
                }}
              />
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: '#10B981',
                }}
              />
            </div>

            <TerminalCLIIcon size={28} color="#38BDF8" />
            <span
              style={{
                fontFamily: '"JetBrains Mono", "SF Mono", "Fira Code", monospace',
                fontSize: 24,
                fontWeight: 800,
                color: '#F8FAFC',
                letterSpacing: '0.01em',
              }}
            >
              {commandText}
            </span>
          </div>

          {/* Right: Meta Infinity Emblem + Version Tag */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <MetaInfinityLogo size={32} />
            <span
              style={{
                fontFamily: '"JetBrains Mono", "SF Mono", monospace',
                fontSize: 20,
                fontWeight: 700,
                color: '#38BDF8',
                letterSpacing: '0.05em',
              }}
            >
              MUSE CODE 1.4.6 TUI
            </span>
          </div>
        </div>

        {/* ROW 1: REASONING EFFORT DIAL (minimal -> low -> med -> high -> xhigh -> max -> ULTRA [64 AGENTS]) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 26px',
            borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
            backgroundColor: 'rgba(11, 18, 35, 0.75)',
          }}
        >
          <span
            style={{
              fontFamily: '"JetBrains Mono", "SF Mono", monospace',
              fontSize: 21,
              fontWeight: 700,
              color: '#94A3B8',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            REASONING EFFORT:
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {EFFORT_LEVELS.map((level, idx) => {
              const isSelected = idx === activeEffortIndex;
              const isUltra = idx === EFFORT_LEVELS.length - 1;
              return (
                <div
                  key={level}
                  style={{
                    padding: isUltra ? '7px 18px' : '6px 13px',
                    borderRadius: 9999,
                    backgroundColor: isSelected
                      ? isUltra
                        ? 'rgba(139, 92, 246, 0.28)'
                        : 'rgba(56, 189, 248, 0.22)'
                      : 'rgba(30, 41, 59, 0.55)',
                    border: isSelected
                      ? `1.5px solid ${isUltra ? '#A78BFA' : '#38BDF8'}`
                      : '1px solid rgba(148, 163, 184, 0.18)',
                    boxShadow:
                      isSelected && isUltra
                        ? '0 0 18px rgba(139, 92, 246, 0.45)'
                        : 'none',
                    fontFamily: '"JetBrains Mono", "SF Mono", monospace',
                    fontSize: isUltra ? 22 : 19,
                    fontWeight: isSelected ? 900 : 600,
                    color: isSelected
                      ? isUltra
                        ? '#C4B5FD'
                        : '#38BDF8'
                      : 'rgba(148, 163, 184, 0.55)',
                  }}
                >
                  {level}
                </div>
              );
            })}
          </div>
        </div>

        {/* ROW 2: LIVE GIT WORKTREE FAN-OUT BAR */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 26px',
            borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <GitWorktreeIcon size={34} color="#38BDF8" />
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
                fontSize: 30,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '-0.01em',
              }}
            >
              {worktreeCount} ISOLATED GIT WORKTREES ACTIVE ·{' '}
              <span style={{ color: '#10B981' }}>0 COLLISIONS</span>
            </span>
          </div>

          {/* 16 Visual Swarm Node Dots Representing Parallel 64-Agent Worktree Execution */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {Array.from({ length: 16 }).map((_, i) => {
              const active = (i + 1) * 4 <= worktreeCount;
              return (
                <span
                  key={i}
                  style={{
                    width: 12,
                    height: 22,
                    borderRadius: 4,
                    backgroundColor: active ? '#38BDF8' : 'rgba(51, 65, 85, 0.5)',
                    boxShadow: active ? '0 0 8px rgba(56, 189, 248, 0.6)' : 'none',
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* ROW 3: 4 ALWAYS-ON EMERALD CHECKMARK OBSERVER AGENTS */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 14,
            padding: '18px 26px',
            backgroundColor: 'rgba(6, 11, 22, 0.85)',
          }}
        >
          {OBSERVER_AGENTS.map((obs, idx) => {
            const obsDelay = 12 + idx * 5;
            const obsFrame = Math.max(0, frame - obsDelay);
            const obsSpring = spring({
              frame: obsFrame,
              fps,
              config: { stiffness: 240, damping: 18 },
            });
            const obsY = interpolate(obsSpring, [0, 1], [16, 0]);
            const obsOpacity = interpolate(obsFrame, [0, 5], [0, 1], {
              extrapolateRight: 'clamp',
            });

            return (
              <div
                key={obs.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '12px 16px',
                  borderRadius: 14,
                  backgroundColor: 'rgba(16, 185, 129, 0.11)',
                  border: '1.5px solid rgba(16, 185, 129, 0.48)',
                  opacity: obsOpacity,
                  transform: `translateY(${obsY}px)`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span
                    style={{
                      fontFamily: '"JetBrains Mono", "SF Mono", monospace',
                      fontSize: 22,
                      fontWeight: 900,
                      color: '#10B981',
                    }}
                  >
                    [✓]
                  </span>
                  <span
                    style={{
                      fontFamily:
                        'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
                      fontSize: 24,
                      fontWeight: 800,
                      color: '#FFFFFF',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {obs.label}
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: '"JetBrains Mono", "SF Mono", monospace',
                    fontSize: 17,
                    fontWeight: 600,
                    color: '#94A3B8',
                    marginTop: 4,
                  }}
                >
                  {obs.detail}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
