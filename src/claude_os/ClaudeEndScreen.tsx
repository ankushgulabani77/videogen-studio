import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { GitHubLogo } from '../motion_master/patterns/workflows/Icons';
import { THEMES } from '../motion_master/themes';
import {
  AmplitudeLogo,
  AsanaLogo,
  CanvaLogo,
  ClaudeMark,
  DriveLogo,
  ExcelLogo,
  FigmaLogo,
  NotionLogo,
  PowerPointLogo,
  SlackLogo,
} from './CompanyLogos';

interface ClaudeEndScreenProps {
  durationInFrames: number;
}

export const ClaudeEndScreen: React.FC<ClaudeEndScreenProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = THEMES.anthropicObsidian;

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.028], { extrapolateRight: 'clamp' });
  const cardSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  const secondsLeft = Math.max(0, Math.ceil((durationInFrames - frame) / 30));

  const ecosystemLogos = [
    { name: 'Claude', Logo: ClaudeMark },
    { name: 'Notion', Logo: NotionLogo },
    { name: 'Figma', Logo: FigmaLogo },
    { name: 'Asana', Logo: AsanaLogo },
    { name: 'Slack', Logo: SlackLogo },
    { name: 'Amplitude', Logo: AmplitudeLogo },
    { name: 'Canva', Logo: CanvaLogo },
    { name: 'Excel', Logo: ExcelLogo },
    { name: 'PowerPoint', Logo: PowerPointLogo },
    { name: 'Drive', Logo: DriveLogo },
  ];

  const updates = [
    '01 · Whiteboards Beta',
    '02 · Live Sheets & Data',
    '03 · Interactive Apps & UI',
    '04 · Built-In Design & Decks',
    '05 · Orchestrator Projects',
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#12131A', fontFamily: theme.fontSans }}>
      <AbsoluteFill
        style={{
          transform: `scale(${camScale})`,
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Top Full-Width Official Ecosystem Strip (single row + right clear of circular watermark) */}
        <div
          style={{
            height: 118,
            backgroundColor: '#171923',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            padding: '0 220px 0 48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
            <ClaudeMark size={30} color="#D97757" />
            <span style={{ color: '#FFFFFF', fontSize: 20, fontWeight: 900, letterSpacing: '0.02em', whiteSpace: 'nowrap' }}>
              CLAUDE · NOV 2026
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {ecosystemLogos.map(({ name, Logo }) => (
              <div
                key={name}
                style={{
                  padding: '7px 10px',
                  borderRadius: 9,
                  backgroundColor: '#1E212E',
                  border: '1px solid rgba(255,255,255,0.09)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Logo size={18} color="#D97757" />
                <span style={{ color: '#E2E8F0', fontSize: 12, fontWeight: 700 }}>{name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Full-Bleed Split Closing Canvas */}
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '0.96fr 1.04fr' }}>
          {/* Left Warm Editorial Recap + Channel CTA */}
          <div
            style={{
              backgroundColor: '#FAF7F2',
              padding: '54px 58px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: theme.fontMono, fontSize: 15, fontWeight: 800, color: '#D97757', letterSpacing: '0.08em' }}>
                COMPLETE WORKSPACE SUMMARY
              </div>
              <div style={{ fontSize: 54, fontWeight: 900, color: '#141413', lineHeight: 1.08, marginTop: 12 }}>
                5 Core Features.<br />
                <span style={{ color: '#D97757' }}>One Unified Workspace.</span>
              </div>

              <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {updates.map((u) => (
                  <div
                    key={u}
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E5E7EB',
                      borderRadius: 12,
                      padding: '13px 16px',
                      fontSize: 17,
                      fontWeight: 800,
                      color: '#1F2937',
                    }}
                  >
                    {u}
                  </div>
                ))}
                <div
                  style={{
                    backgroundColor: '#141413',
                    borderRadius: 12,
                    padding: '13px 16px',
                    fontSize: 17,
                    fontWeight: 800,
                    color: '#34D399',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <GitHubLogo size={18} color="#34D399" />
                  <span>95% Opus / 5% Fable</span>
                </div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#141413',
                borderRadius: 18,
                padding: '20px 26px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <Img
                  src={staticFile('brand/dreams_untold_channel_logo.png')}
                  style={{ width: 56, height: 56, borderRadius: '50%', border: '2px solid #D97757' }}
                />
                <div>
                  <div style={{ color: '#FFFFFF', fontSize: 22, fontWeight: 900 }}>DREAMS UNTOLD</div>
                  <div style={{ color: '#94A3B8', fontSize: 15, fontWeight: 600 }}>Deep AI Workflow Breakdowns</div>
                </div>
              </div>
              <div
                style={{
                  padding: '10px 22px',
                  borderRadius: 99,
                  backgroundColor: '#EF4444',
                  color: '#FFFFFF',
                  fontSize: 16,
                  fontWeight: 900,
                  letterSpacing: '0.06em',
                }}
              >
                SUBSCRIBE
              </div>
            </div>
          </div>

          {/* Right Obsidian YouTube End-Screen Portal Target */}
          <div
            style={{
              backgroundColor: '#12131A',
              padding: '84px 62px 54px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transform: `scale(${0.97 + 0.03 * Math.min(1, cardSpring)})`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: theme.fontMono, fontSize: 16, fontWeight: 800, color: '#D97757', letterSpacing: '0.09em' }}>
                WATCH NEXT ON DREAMS UNTOLD
              </span>
              <span
                style={{
                  padding: '8px 16px',
                  borderRadius: 99,
                  backgroundColor: '#1E202B',
                  border: '1px solid rgba(255,255,255,0.16)',
                  color: '#FFFFFF',
                  fontFamily: theme.fontMono,
                  fontSize: 15,
                  fontWeight: 800,
                }}
              >
                NEXT UP IN {secondsLeft}S
              </span>
            </div>

            {/* Dedicated 16:9 Portal Target Frame */}
            <div
              style={{
                flex: 1,
                marginTop: 26,
                marginBottom: 26,
                borderRadius: 22,
                background: 'linear-gradient(135deg, #1E202C 0%, #2A1F1D 100%)',
                border: '2px solid rgba(217,119,87,0.65)',
                padding: 36,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 28px 80px rgba(0,0,0,0.6)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    padding: '6px 14px',
                    borderRadius: 8,
                    backgroundColor: 'rgba(217,119,87,0.2)',
                    color: '#FCA5A5',
                    fontFamily: theme.fontMono,
                    fontSize: 14,
                    fontWeight: 800,
                  }}
                >
                  BENCHMARK STRESS TEST · 7:12
                </span>
                <ClaudeMark size={34} color="#D97757" />
              </div>

              <div>
                <div style={{ fontSize: 38, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15 }}>
                  Claude Opus 5.5 vs Fable 5.2:<br />
                  <span style={{ color: '#D97757' }}>Real Cost, Limits &amp; Speed</span>
                </div>
                <div style={{ fontSize: 19, color: '#CBD5E1', marginTop: 14, lineHeight: 1.5 }}>
                  Full multi-file spreadsheets, Figma &amp; Notion connectors, and end-to-end engineering tested with live token counts.
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <ExcelLogo size={24} />
                  <NotionLogo size={24} />
                  <FigmaLogo size={24} />
                  <SlackLogo size={24} />
                </div>
                <span style={{ fontFamily: theme.fontMono, fontSize: 16, fontWeight: 800, color: '#34D399' }}>
                  TAP TO WATCH NEXT →
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748B', fontFamily: theme.fontMono, fontSize: 14 }}>
              <span>YOUTUBE END-SCREEN SLOT ALIGNED</span>
              <span>NO STOCK · PRIMARY SOURCES ONLY</span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
