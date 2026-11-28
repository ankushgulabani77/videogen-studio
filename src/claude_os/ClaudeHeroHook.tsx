import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CursorArrow } from '../motion_master/patterns/workflows/Icons';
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

/**
 * Full-Screen 1920x1080 Modern Opening Hook (Zero Opus 4.5!)
 * Immediately establishes the November 2026 Claude Workspace:
 * - Shows active Opus 5.5 + Fable 5.2 toggle on top bar (latest!)
 * - Replaces 5 fragmented daily tools directly inside one unified thread.
 */
export const ClaudeHeroHook: React.FC<{ mode?: 'opener' | 'roadmap' }> = ({ mode = 'opener' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = THEMES.anthropicObsidian;

  const camScale = interpolate(frame, [0, 260], [1.0, 1.032], { extrapolateRight: 'clamp' });

  // Animated cursor selects Opus 5.5 & clicks through unified tools
  const cursorT = interpolate(frame, [12, 48, 86, 128], [0, 0.35, 0.72, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const cursorX = interpolate(cursorT, [0, 0.35, 0.72, 1], [860, 1340, 1390, 960]);
  const cursorY = interpolate(cursorT, [0, 0.35, 0.72, 1], [540, 220, 420, 620]);

  const fivePillars = [
    { num: '01', name: 'Whiteboards', sub: 'Sticky Notes -> Decks', color: '#D97757', Icons: [FigmaLogo, PowerPointLogo], at: 6 },
    { num: '02', name: 'Live Sheets & Data', sub: 'Formulas + Visual Charts', color: '#10B981', Icons: [ExcelLogo, AmplitudeLogo], at: 18 },
    { num: '03', name: 'Interactive Apps', sub: 'Notion, Slack, Asana in Chat', color: '#3B82F6', Icons: [NotionLogo, SlackLogo, AsanaLogo], at: 30 },
    { num: '04', name: 'Built-In Design', sub: 'Brand Kits, Ads & .PPTX', color: '#EC4899', Icons: [CanvaLogo, PowerPointLogo], at: 42 },
    { num: '05', name: 'Projects & Models', sub: 'Orchestrator + Opus 5.5 Rule', color: '#F59E0B', Icons: [DriveLogo, ClaudeMark], at: 54 },
  ];

  const modelDropdownOpen = frame >= 36 && frame < 115;

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#12131A', fontFamily: theme.fontSans }}>
      <Sequence from={36} durationInFrames={4}>
        <Audio src={staticFile('claude_os/assets/audio/sfx_ui_click.wav')} volume={0.28} />
      </Sequence>

      <AbsoluteFill
        style={{
          transform: `scale(${camScale})`,
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'row',
        }}
      >
        {/* Left Modern Dark Obsidian Sidebar (Updated Plugins, Design, Projects) */}
        <div
          style={{
            width: 310,
            backgroundColor: '#12131A',
            borderRight: '1px solid rgba(255,255,255,0.1)',
            padding: '44px 24px 36px',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 18, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <ClaudeMark size={30} color="#D97757" />
            <span style={{ color: '#FFFFFF', fontSize: 23, fontWeight: 900 }}>Claude.ai</span>
            <span style={{ marginLeft: 'auto', fontFamily: theme.fontMono, fontSize: 12, color: '#34D399', fontWeight: 800 }}>
              NOV 2026
            </span>
          </div>

          {[
            { name: 'Whiteboards', active: frame < 55, badge: 'BETA' },
            { name: 'Sheets & Data', active: frame >= 55 && frame < 110, badge: '.XLSX' },
            { name: 'Plugins', active: frame >= 110 && frame < 165, badge: 'APPS' },
            { name: 'Design', active: frame >= 165, badge: 'NEW' },
            { name: 'Projects', active: false, badge: 'SYNC' },
          ].map((nav) => (
            <div
              key={nav.name}
              style={{
                padding: '14px 16px',
                borderRadius: 12,
                backgroundColor: nav.active ? 'rgba(217,119,87,0.18)' : 'transparent',
                border: nav.active ? '1px solid rgba(217,119,87,0.5)' : '1px solid transparent',
                color: nav.active ? '#FFFFFF' : '#94A3B8',
                fontSize: 18,
                fontWeight: nav.active ? 800 : 600,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>{nav.name}</span>
              <span style={{ fontFamily: theme.fontMono, fontSize: 11, color: nav.active ? '#FDBA74' : '#64748B', fontWeight: 800 }}>
                {nav.badge}
              </span>
            </div>
          ))}

          <div
            style={{
              marginTop: 'auto',
              backgroundColor: '#1B1E29',
              borderRadius: 14,
              padding: 18,
              border: '1px solid rgba(52,211,153,0.32)',
            }}
          >
            <div style={{ fontFamily: theme.fontMono, fontSize: 12, color: '#34D399', fontWeight: 800 }}>
              ACTIVE MODEL
            </div>
            <div style={{ fontSize: 21, fontWeight: 900, color: '#FFFFFF', marginTop: 4 }}>Claude Opus 5.5</div>
            <div style={{ fontSize: 13, color: '#94A3B8', marginTop: 4 }}>Fast daily driver ($4 / $20)</div>
          </div>
        </div>

        {/* Right Full-Height Cream Workspace Canvas */}
        <div style={{ flex: 1, backgroundColor: '#FAF7F2', display: 'flex', flexDirection: 'column', position: 'relative' }}>
          {/* Modern Top App Bar (right padded 220px clear of circular channel watermark) */}
          <div
            style={{
              height: 86,
              backgroundColor: '#FFFFFF',
              borderBottom: '1px solid #E5E7EB',
              padding: '0 225px 0 42px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <ClaudeMark size={28} color="#D97757" />
              <span style={{ fontSize: 24, fontWeight: 900, color: '#141413' }}>
                {mode === 'roadmap' ? 'The 5 Major Updates Explained' : 'Claude All-In-One Workspace'}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  padding: '9px 16px',
                  borderRadius: 10,
                  backgroundColor: '#141413',
                  color: '#FFFFFF',
                  fontSize: 16,
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#34D399' }} />
                <span>Opus 5.5 · Medium ▾</span>
              </div>
              <div
                style={{
                  padding: '9px 16px',
                  borderRadius: 10,
                  backgroundColor: '#FFF7ED',
                  border: '1px solid rgba(217,119,87,0.4)',
                  color: '#C2410C',
                  fontSize: 15,
                  fontWeight: 800,
                }}
              >
                Fable 5.2 Available
              </div>
            </div>
          </div>

          {/* Model Dropdown Overlay (replaces old Opus 4.5 shot clearly!) */}
          {modelDropdownOpen && mode === 'opener' && (
            <div
              style={{
                position: 'absolute',
                top: 96,
                right: 225,
                width: 390,
                backgroundColor: '#14151C',
                borderRadius: 18,
                padding: 18,
                border: '1px solid rgba(255,255,255,0.16)',
                boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
                zIndex: 30,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{ padding: '12px 14px', borderRadius: 12, backgroundColor: '#1E212E', border: '1px solid rgba(217,119,87,0.4)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#FFFFFF', fontWeight: 900, fontSize: 18 }}>Fable 5.2</span>
                  <span style={{ color: '#FCA5A5', fontFamily: theme.fontMono, fontSize: 13, fontWeight: 800 }}>$8 / $40</span>
                </div>
                <div style={{ color: '#94A3B8', fontSize: 14, marginTop: 2 }}>Deepest reasoning &amp; complex design</div>
              </div>
              <div style={{ padding: '12px 14px', borderRadius: 12, backgroundColor: '#065F46', border: '2px solid #34D399' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#FFFFFF', fontWeight: 900, fontSize: 18 }}>✓ Opus 5.5</span>
                  <span style={{ color: '#6EE7B7', fontFamily: theme.fontMono, fontSize: 13, fontWeight: 800 }}>$4 / $20</span>
                </div>
                <div style={{ color: '#D1FAE5', fontSize: 14, marginTop: 2 }}>95% daily work — fast without burning limits</div>
              </div>
            </div>
          )}

          {/* Main Grid: Clear 5 Main Capabilities + Replaced App Logos */}
          <div style={{ flex: 1, padding: '38px 50px 185px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ maxWidth: 880 }}>
              <div style={{ fontSize: 44, fontWeight: 900, color: '#141413', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                {mode === 'roadmap'
                  ? '5 Features Replacing Your Separate Tabs'
                  : 'One Thread Replaces 5 Daily Apps'}
              </div>
              <div style={{ fontSize: 21, color: '#4B5563', marginTop: 10, lineHeight: 1.38 }}>
                {mode === 'roadmap'
                  ? 'Step-by-step walkthrough: what each update does, how to prompt it, and which model saves your quota.'
                  : 'Whiteboards, Excel sheets, partner apps, brand design kits, and multi-thread projects inside Claude.'}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 20, marginTop: 26 }}>
              {fivePillars.map(({ num, name, sub, color, Icons, at }) => {
                const s = spring({ frame: Math.max(0, frame - at), fps, config: { damping: 14, stiffness: 130 } });
                return (
                  <div
                    key={num}
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: 18,
                      borderTop: `6px solid ${color}`,
                      borderRight: '1px solid #E5E7EB',
                      borderBottom: '1px solid #E5E7EB',
                      borderLeft: '1px solid #E5E7EB',
                      padding: 24,
                      height: 360,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      boxShadow: '0 12px 32px rgba(0,0,0,0.05)',
                      transform: `translateY(${(1 - Math.min(1, s)) * 22}px)`,
                      opacity: Math.max(0.25, Math.min(1, s)),
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span
                        style={{
                          fontFamily: theme.fontMono,
                          fontSize: 15,
                          fontWeight: 900,
                          color,
                          backgroundColor: `${color}18`,
                          padding: '5px 10px',
                          borderRadius: 8,
                        }}
                      >
                        {num}
                      </span>
                      <div style={{ display: 'flex', gap: 6 }}>
                        {Icons.map((IconComp, idx) => (
                          <IconComp key={idx} size={24} />
                        ))}
                      </div>
                    </div>

                    <div>
                      <div style={{ fontSize: 26, fontWeight: 900, color: '#141413', lineHeight: 1.15 }}>{name}</div>
                      <div style={{ fontSize: 16, color: '#4B5563', marginTop: 10, lineHeight: 1.4 }}>{sub}</div>
                    </div>

                    <div style={{ height: 5, borderRadius: 99, backgroundColor: `${color}30`, overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${interpolate(frame, [at, at + 45], [20, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}%`,
                          height: '100%',
                          backgroundColor: color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </AbsoluteFill>

      {frame < 135 && (
        <div style={{ position: 'absolute', left: cursorX, top: cursorY, zIndex: 40, pointerEvents: 'none' }}>
          <CursorArrow size={36} />
        </div>
      )}
    </AbsoluteFill>
  );
};
