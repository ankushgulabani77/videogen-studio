import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';

export interface MilestoneItem {
  id: string;
  year: string;
  date: string;
  title: string;
  subtitle: string;
  badge: string;
  status: 'completed' | 'active' | 'upcoming';
  metrics?: { label: string; value: string }[];
}

export interface TimelineMilestoneScrollerProps {
  theme?: MotionTheme;
  frame?: number;
  fps?: number;
  title?: string;
  subtitle?: string;
  milestones?: MilestoneItem[];
  activeMilestoneIndex?: number;
}

export const TimelineMilestoneScroller: React.FC<TimelineMilestoneScrollerProps> = ({
  theme = THEMES.bloombergNavy,
  frame: propFrame,
  fps: propFps,
  title = 'GENERATIVE WORLD MODEL EVOLUTION',
  subtitle = 'FROM TEXT-TO-IMAGE EXPERIMENTS TO 60FPS PERSISTENT VIRTUAL REALITY',
  milestones = [
    {
      id: 'm1',
      year: '2024',
      date: 'FEBRUARY 2024',
      title: 'FOUNDATION DIFFUSION',
      subtitle: 'Static text-to-video batch generation with high frame latency and drifting physics.',
      badge: 'PHASE 01 // FOUNDATION',
      status: 'completed',
      metrics: [
        { label: 'LATENCY', value: '45,000ms' },
        { label: 'FRAME RATE', value: '24 FPS BATCH' },
      ],
    },
    {
      id: 'm2',
      year: '2025',
      date: 'NOVEMBER 2025',
      title: 'SPATIAL LATENT CACHE',
      subtitle: 'Autoregressive temporal tokens enable 15-second coherent video persistence.',
      badge: 'PHASE 02 // COHERENCE',
      status: 'completed',
      metrics: [
        { label: 'LATENCY', value: '1,200ms' },
        { label: 'HORIZON', value: '15 SECONDS' },
      ],
    },
    {
      id: 'm3',
      year: '2026',
      date: 'OCTOBER 2026',
      title: 'REAL-TIME WORLD ENGINE',
      subtitle: 'Sub-41ms flow matching enables interactive WASD physics and persistent worlds.',
      badge: 'BREAKTHROUGH // ACTIVE',
      status: 'active',
      metrics: [
        { label: 'FRAME LATENCY', value: '41.2ms' },
        { label: 'THROUGHPUT', value: '60 FPS REALTIME' },
        { label: 'WORLDS', value: '100K CONCURRENT' },
      ],
    },
    {
      id: 'm4',
      year: '2027',
      date: 'PROJECTED 2027',
      title: 'AUTONOMOUS EMBODIMENT',
      subtitle: 'Zero-shot physical robotics simulation at scale with continuous action tokens.',
      badge: 'PHASE 04 // EMBODIED',
      status: 'upcoming',
      metrics: [
        { label: 'LATENCY', value: '< 10ms' },
        { label: 'POLICY', value: 'MULTIMODAL 3D' },
      ],
    },
  ],
  activeMilestoneIndex = 2,
}) => {
  const videoConfig = useVideoConfig();
  const currentFrame = propFrame ?? useCurrentFrame();
  const currentFps = propFps ?? videoConfig.fps;

  // ── 1. Camera Flight & Horizontal Rail Motion ──────────────────────────────
  // The camera flies horizontally along the timeline track:
  // Starts showing Milestone 1 & 2, then smoothly flies forward to lock in Milestone 3
  const trackTravelProgress = spring({
    frame: currentFrame,
    fps: currentFps,
    config: { damping: 16, stiffness: 75, mass: 1.1 },
  });

  // Track horizontal translation (scrolls from left to center the active milestone)
  const trackTranslateX = interpolate(trackTravelProgress, [0, 1], [300, -560]);

  // Continuous subtle 3D tilt & zoom
  const rotateX = interpolate(currentFrame, [0, 180], [7, 3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rotateY = interpolate(currentFrame, [0, 180], [-5, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateZ = interpolate(currentFrame, [0, 180], [-20, 30], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Active milestone lock-in spring
  const activeLockSpring = spring({
    frame: Math.max(0, currentFrame - 16),
    fps: currentFps,
    config: { damping: 12, stiffness: 140, mass: 0.8 },
  });

  const accentColor = theme.accent || '#F59E0B';
  const accentSecondary = theme.accentSecondary || '#38BDF8';
  const isLight = theme.isLight;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        background: theme.bgGradient || theme.bg,
        overflow: 'hidden',
        perspective: '1400px',
        padding: '50px 70px',
        fontFamily: theme.fontSans,
      }}
    >
      {/* ── Background Grid & Subtle Coordinate Ticks ────────────────────── */}
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: isLight ? 0.06 : 0.09,
          pointerEvents: 'none',
        }}
      >
        <defs>
          <pattern id="timeline-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="60" y2="0" stroke={accentColor} strokeWidth="0.6" />
            <line x1="0" y1="0" x2="0" y2="60" stroke={accentColor} strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#timeline-grid)" />
      </svg>

      {/* ── Ambient Radial Lighting ──────────────────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          top: '35%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '950px',
          height: '550px',
          borderRadius: '50%',
          background: `radial-gradient(circle at center, ${theme.accentGlow || 'rgba(245, 158, 11, 0.20)'} 0%, transparent 75%)`,
          filter: 'blur(80px)',
          pointerEvents: 'none',
        }}
      />

      {/* ── Top Header Bar (Fixed HUD) ───────────────────────────────────── */}
      <div
        style={{
          width: '100%',
          maxWidth: '1440px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          borderBottom: isLight ? '1px solid rgba(0,0,0,0.1)' : '1px solid rgba(255,255,255,0.12)',
          paddingBottom: '16px',
          marginBottom: '36px',
          position: 'relative',
          zIndex: 10,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: theme.fontMono,
              fontSize: '12px',
              fontWeight: 800,
              letterSpacing: '2px',
              color: accentColor,
              textTransform: 'uppercase',
              marginBottom: '4px',
            }}
          >
            HISTORICAL TIMELINE // ROADMAP TO COHERENCE
          </div>
          <h2
            style={{
              margin: 0,
              fontFamily: theme.fontSans,
              fontSize: '32px',
              fontWeight: 900,
              letterSpacing: '-0.5px',
              color: isLight ? '#0F172A' : '#FFFFFF',
            }}
          >
            {title}
          </h2>
          <div
            style={{
              fontFamily: theme.fontMono,
              fontSize: '13px',
              color: isLight ? '#64748B' : '#94A3B8',
              letterSpacing: '0.6px',
              marginTop: '4px',
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* Global Progress Pill */}
        <div
          style={{
            backgroundColor: theme.cardBg,
            border: theme.cardBorder,
            borderRadius: '999px',
            padding: '8px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: accentColor,
              boxShadow: `0 0 10px ${accentColor}`,
            }}
          />
          <span
            style={{
              fontFamily: theme.fontMono,
              fontSize: '12px',
              fontWeight: 800,
              color: isLight ? '#0F172A' : '#FFFFFF',
              letterSpacing: '1px',
            }}
          >
            TRACK: ACTIVE CONVERGENCE
          </span>
        </div>
      </div>

      {/* ── 3D Horizontal Timeline Stage ─────────────────────────────────── */}
      <div
        style={{
          width: '100%',
          flex: 1,
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          transformStyle: 'preserve-3d',
          transform: `
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateZ(${translateZ}px)
          `,
          willChange: 'transform',
        }}
      >
        {/* Horizontal Moving Milestone Carrier */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '50px',
            position: 'absolute',
            left: '50%',
            transform: `translateX(${trackTranslateX}px)`,
            willChange: 'transform',
            padding: '0 40px',
          }}
        >
          {milestones.map((item, index) => {
            const isActive = index === activeMilestoneIndex;
            const isPast = index < activeMilestoneIndex;

            // Active milestone scale and glow calculation
            const cardScale = isActive ? interpolate(activeLockSpring, [0, 1], [0.95, 1.06]) : 0.94;
            const cardOpacity = isActive ? 1 : isPast ? 0.75 : 0.5;

            return (
              <div
                key={item.id}
                style={{
                  width: isActive ? '460px' : '380px',
                  backgroundColor: isActive ? theme.cardBg : isLight ? '#FFFFFF' : 'rgba(20, 26, 42, 0.7)',
                  border: isActive
                    ? `2px solid ${accentColor}`
                    : isPast
                    ? `1px solid ${isLight ? 'rgba(0,0,0,0.14)' : 'rgba(255,255,255,0.14)'}`
                    : `1px dashed ${isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'}`,
                  borderRadius: '18px',
                  padding: isActive ? '28px 32px' : '22px 26px',
                  boxShadow: isActive
                    ? `0 32px 80px rgba(0, 0, 0, 0.85), 0 0 35px ${accentColor}30`
                    : theme.cardShadow,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                  transform: `scale(${cardScale})`,
                  opacity: cardOpacity,
                  position: 'relative',
                  transition: 'none',
                }}
              >
                {/* Milestone Badge & Status Tag */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      fontFamily: theme.fontMono,
                      fontSize: '11px',
                      fontWeight: 800,
                      letterSpacing: '1.5px',
                      color: isActive ? accentColor : isPast ? accentSecondary : isLight ? '#64748B' : '#94A3B8',
                      backgroundColor: isActive
                        ? theme.pillBg || 'rgba(245, 158, 11, 0.15)'
                        : isLight
                        ? 'rgba(0,0,0,0.05)'
                        : 'rgba(255,255,255,0.06)',
                      border: isActive
                        ? theme.pillBorder || `1px solid ${accentColor}60`
                        : '1px solid transparent',
                      padding: '4px 10px',
                      borderRadius: '4px',
                    }}
                  >
                    {item.badge}
                  </span>

                  <span
                    style={{
                      fontFamily: theme.fontMono,
                      fontSize: '13px',
                      fontWeight: 800,
                      color: isActive ? accentColor : isLight ? '#64748B' : '#94A3B8',
                    }}
                  >
                    {item.year}
                  </span>
                </div>

                {/* Milestone Title & Description */}
                <div>
                  <div
                    style={{
                      fontFamily: theme.fontMono,
                      fontSize: '11px',
                      color: isLight ? '#64748B' : '#94A3B8',
                      letterSpacing: '1px',
                      marginBottom: '4px',
                    }}
                  >
                    {item.date}
                  </div>
                  <h3
                    style={{
                      margin: '0 0 6px 0',
                      fontFamily: theme.fontSans,
                      fontSize: isActive ? '26px' : '20px',
                      fontWeight: 900,
                      color: isLight ? '#0F172A' : '#FFFFFF',
                      letterSpacing: '-0.3px',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontFamily: theme.fontSans,
                      fontSize: '13px',
                      lineHeight: 1.5,
                      color: isLight ? '#475569' : '#CBD5E1',
                    }}
                  >
                    {item.subtitle}
                  </p>
                </div>

                {/* Metrics Badges */}
                {item.metrics && item.metrics.length > 0 && (
                  <div
                    style={{
                      display: 'flex',
                      gap: '10px',
                      marginTop: '6px',
                      paddingTop: '12px',
                      borderTop: isLight ? '1px solid rgba(0,0,0,0.08)' : '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    {item.metrics.map((metric, mIdx) => (
                      <div
                        key={`m-${mIdx}`}
                        style={{
                          flex: 1,
                          backgroundColor: isLight ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.03)',
                          border: isLight ? '1px solid rgba(0,0,0,0.06)' : '1px solid rgba(255,255,255,0.06)',
                          borderRadius: '6px',
                          padding: '6px 10px',
                          display: 'flex',
                          flexDirection: 'column',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: theme.fontMono,
                            fontSize: '9px',
                            color: isLight ? '#64748B' : '#94A3B8',
                          }}
                        >
                          {metric.label}
                        </span>
                        <span
                          style={{
                            fontFamily: theme.fontMono,
                            fontSize: '13px',
                            fontWeight: 800,
                            color: isActive ? accentColor : isLight ? '#1E293B' : '#FFFFFF',
                          }}
                        >
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ── Glowing Horizontal Timeline Rail & Center Pointer ─────────────── */}
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            left: 0,
            right: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            pointerEvents: 'none',
          }}
        >
          {/* Active Center Lock Pointer Beacon */}
          <div
            style={{
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              backgroundColor: accentColor,
              boxShadow: `0 0 20px 4px ${accentColor}`,
              marginBottom: '-9px',
              zIndex: 3,
            }}
          />

          {/* Continuous Glowing Rail Line */}
          <div
            style={{
              width: '100%',
              height: '3px',
              background: `linear-gradient(90deg, transparent 0%, ${accentColor} 50%, transparent 100%)`,
              opacity: 0.85,
            }}
          />

          <div
            style={{
              marginTop: '10px',
              fontFamily: theme.fontMono,
              fontSize: '11px',
              fontWeight: 800,
              color: accentColor,
              letterSpacing: '2px',
              textTransform: 'uppercase',
            }}
          >
            FOCUS TARGET: BREAKTHROUGH ACCELERATION POINT
          </div>
        </div>
      </div>
    </div>
  );
};
