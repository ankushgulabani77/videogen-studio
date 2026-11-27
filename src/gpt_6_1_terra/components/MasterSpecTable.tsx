import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { E, SPR, tw } from '../../shared/motion';
import {
  ClaudeSparkLogo,
  GoogleGLogo,
  OpenAILogo,
  TerraOrbitalEmblem,
} from './BrandLogos';

export interface SpecTableRow {
  id: string;
  model: string;
  tier: string;
  standardApi: string;
  cachedInput: string;
  cachedNote?: string;
  contextOutput: string;
  coreStrength: string;
  logo: React.ReactNode;
  isHero?: boolean;
}

export interface MasterSpecTableProps {
  startFrame?: number;
  durationInFrames?: number;
  title?: string;
  subtitle?: string;
  style?: React.CSSProperties;
}

const DEFAULT_ROWS: SpecTableRow[] = [
  {
    id: 'terra',
    model: 'GPT-6.1 Terra',
    tier: 'HERO WORKHORSE',
    standardApi: '$1.00 / $5.00',
    cachedInput: '$0.05 / 1M',
    cachedNote: '95% DISCOUNT',
    contextOutput: '1.05M / 128K',
    coreStrength: '3x Faster · 9x Cheaper Desktop Use',
    logo: <OpenAILogo size={24} color="#10B981" />,
    isHero: true,
  },
  {
    id: 'sol',
    model: 'GPT-6.1 Sol',
    tier: 'HEAVYWEIGHT',
    standardApi: '$2.00 / $10.00',
    cachedInput: '$0.10 / 1M',
    cachedNote: '90% DISCOUNT',
    contextOutput: '1.05M / 128K',
    coreStrength: 'Heavy Repo Coding Workhorse',
    logo: <OpenAILogo size={24} color="#94A3B8" />,
    isHero: false,
  },
  {
    id: 'argon',
    model: 'Gemini 4 Argon',
    tier: 'ENDURANCE',
    standardApi: '$2.00 / $10.00',
    cachedInput: '$0.10 / 1M',
    cachedNote: '90% DISCOUNT',
    contextOutput: '1.00M / 1,000K',
    coreStrength: 'Massive 1M Output Endurance',
    logo: <GoogleGLogo size={24} />,
    isHero: false,
  },
  {
    id: 'opus',
    model: 'Claude Opus 5.5',
    tier: 'FRONTIER MATH',
    standardApi: '$15.00 / $75.00',
    cachedInput: '$1.50 / 1M',
    cachedNote: '90% DISCOUNT',
    contextOutput: '200K / 16K',
    coreStrength: '#1 Pure OSWorld Accuracy (9x Cost)',
    logo: <ClaudeSparkLogo size={24} color="#D97757" />,
    isHero: false,
  },
];

/**
 * MasterSpecTable
 * 
 * Scene 7.2 Full Dave2D 2026 Frontier Spec Table:
 * - Transparent frosted Dave2D minimalist architecture
 * - 1px hairline horizontal divider rules, zero vertical box lines
 * - Staggered row reveals using Cinetic SPR.calm physics (4-5 frames delay per row)
 * - Screen occupancy disciplined (<20% screen area, docked at bottom: 180px)
 * - Official authentic vector brand logos for every model
 */
export const MasterSpecTable: React.FC<MasterSpecTableProps> = ({
  startFrame = 0,
  durationInFrames = 240,
  title = '2026 FRONTIER AUTONOMOUS SPEC FACE-OFF',
  subtitle = 'SYSTEM PRICING · CONTEXT CEILINGS · CORE STRENGTHS',
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // Header spring entrance
  const headerSpring = spring({
    frame: localFrame,
    fps,
    config: SPR.calm,
  });

  // Exit Slide & Fade in final 16 frames
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = tw(localFrame, exitStart, durationInFrames, 0, 1, E.exit);

  const tableOpacity = headerSpring * (1 - exitProgress);
  const tableTranslateY =
    interpolate(headerSpring, [0, 1], [30, 0]) + interpolate(exitProgress, [0, 1], [0, 20]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: '50%',
        transform: `translateX(-50%) translateY(${tableTranslateY}px)`,
        width: 1280,
        zIndex: 50,
        pointerEvents: 'none',
        opacity: tableOpacity,
        display: 'flex',
        flexDirection: 'column',
        background: 'rgba(8, 12, 22, 0.94)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: 16,
        padding: '16px 28px 14px 28px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        fontFamily: 'Inter, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Table Header Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255, 255, 255, 0.16)',
          paddingBottom: 10,
          marginBottom: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <TerraOrbitalEmblem size={24} color="#10B981" />
          <span
            style={{
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
            }}
          >
            {title}
          </span>
        </div>

        <span
          style={{
            fontSize: 12,
            fontFamily: 'ui-monospace, monospace',
            color: 'rgba(255, 255, 255, 0.6)',
            letterSpacing: '0.04em',
          }}
        >
          {subtitle}
        </span>
      </div>

      {/* Column Headers */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '2.1fr 1.3fr 1.3fr 1.3fr 2.4fr',
          padding: '6px 14px',
          fontSize: 12,
          fontFamily: 'ui-monospace, monospace',
          fontWeight: 700,
          color: 'rgba(255, 255, 255, 0.5)',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}
      >
        <span>MODEL</span>
        <span>STANDARD API</span>
        <span>CACHED INPUT</span>
        <span>CONTEXT / MAX</span>
        <span>CORE STRENGTH</span>
      </div>

      {/* Staggered Rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {DEFAULT_ROWS.map((row, idx) => {
          const rowDelay = 6 + idx * 5;
          const rowSpring = spring({
            frame: Math.max(0, localFrame - rowDelay),
            fps,
            config: SPR.calm,
          });

          const rowOpacity = localFrame >= rowDelay ? rowSpring : 0;
          const rowTranslateX = interpolate(rowSpring, [0, 1], [16, 0]);

          return (
            <div
              key={row.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '2.1fr 1.3fr 1.3fr 1.3fr 2.4fr',
                alignItems: 'center',
                padding: '8px 14px',
                borderRadius: 8,
                background: row.isHero
                  ? 'rgba(16, 185, 129, 0.12)'
                  : idx % 2 === 1
                  ? 'rgba(255, 255, 255, 0.02)'
                  : 'transparent',
                border: row.isHero
                  ? '1px solid rgba(16, 185, 129, 0.36)'
                  : '1px solid transparent',
                borderBottom: row.isHero
                  ? '1px solid rgba(16, 185, 129, 0.36)'
                  : '1px solid rgba(255, 255, 255, 0.06)',
                opacity: rowOpacity,
                transform: `translateX(${rowTranslateX}px)`,
              }}
            >
              {/* Model & Logo */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {row.logo}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 800,
                      color: row.isHero ? '#10B981' : '#FFFFFF',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {row.model}
                  </span>
                  <span
                    style={{
                      fontSize: 10,
                      fontFamily: 'ui-monospace, monospace',
                      fontWeight: 700,
                      color: row.isHero ? '#10B981' : 'rgba(255, 255, 255, 0.45)',
                      letterSpacing: '0.06em',
                    }}
                  >
                    {row.tier}
                  </span>
                </div>
              </div>

              {/* Standard API */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: '#FFFFFF',
                    fontFamily: 'ui-monospace, monospace',
                  }}
                >
                  {row.standardApi}
                </span>
                <span style={{ fontSize: 10, color: 'rgba(255, 255, 255, 0.4)' }}>
                  In / Out per 1M
                </span>
              </div>

              {/* Cached Input */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 800,
                    color: row.isHero ? '#10B981' : '#FFFFFF',
                    fontFamily: 'ui-monospace, monospace',
                  }}
                >
                  {row.cachedInput}
                </span>
                {row.cachedNote && (
                  <span
                    style={{
                      fontSize: 10,
                      fontFamily: 'ui-monospace, monospace',
                      color: row.isHero ? '#10B981' : '#38BDF8',
                      fontWeight: 600,
                    }}
                  >
                    {row.cachedNote}
                  </span>
                )}
              </div>

              {/* Context / Max Output */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: '#FFFFFF',
                    fontFamily: 'ui-monospace, monospace',
                  }}
                >
                  {row.contextOutput}
                </span>
                <span style={{ fontSize: 10, color: 'rgba(255, 255, 255, 0.4)' }}>
                  Window / Output
                </span>
              </div>

              {/* Core Strength */}
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: row.isHero ? 700 : 500,
                    color: row.isHero ? '#FFFFFF' : 'rgba(255, 255, 255, 0.75)',
                    letterSpacing: '0.01em',
                  }}
                >
                  {row.coreStrength}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
