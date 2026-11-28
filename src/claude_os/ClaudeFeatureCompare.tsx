import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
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
  LinearLogo,
  MicrosoftLogo,
  NotionLogo,
  PowerPointLogo,
  SlackLogo,
} from './CompanyLogos';

export type CompareVariant =
  | 'sheets_old_vs_new'
  | 'connectors_matrix'
  | 'nav_plugins_map'
  | 'design_exports_hub'
  | 'claude_code_opus55';

/**
 * Full-Screen 1920x1080 Clean Step-by-Step Explainers
 * Replaces outdated Opus 4.5 / Sonnet 4.5 / Opus 4.8 / empty whitespace clips
 * with bright, zero-shadow high-clarity visuals & authentic brand logos.
 */
export const ClaudeFeatureCompare: React.FC<{ variant: CompareVariant }> = ({ variant }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = THEMES.anthropicObsidian;

  const camScale = interpolate(frame, [0, 300], [1.0, 1.028], { extrapolateRight: 'clamp' });

  if (variant === 'sheets_old_vs_new') {
    const stepPop = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 14, stiffness: 120 } });
    return (
      <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#12131A', fontFamily: theme.fontSans }}>
        <AbsoluteFill style={{ transform: `scale(${camScale})`, display: 'grid', gridTemplateColumns: '0.9fr 1.1fr' }}>
          {/* LEFT: Old Frustrating Loop */}
          <div style={{ backgroundColor: '#171923', borderRight: '1px solid rgba(255,255,255,0.1)', padding: '68px 54px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <ExcelLogo size={30} />
                <span style={{ fontFamily: theme.fontMono, fontSize: 16, fontWeight: 800, color: '#FCA5A5' }}>
                  THE OLD WORKFLOW · 5 EXTRA STEPS
                </span>
              </div>
              <div style={{ fontSize: 42, fontWeight: 900, color: '#FFFFFF', marginTop: 14, lineHeight: 1.12 }}>
                Stop Downloading &amp; Re-Uploading Files
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                '1. Ask Claude to build a sheet',
                '2. Download .XLSX file to your computer',
                '3. Spot a broken formula in Excel',
                '4. Re-upload file back into a new prompt',
              ].map((s, idx) => (
                <div
                  key={s}
                  style={{
                    backgroundColor: '#1F222E',
                    borderLeft: '5px solid #EF4444',
                    borderRadius: 12,
                    padding: '18px 22px',
                    fontSize: 21,
                    fontWeight: 700,
                    color: '#CBD5E1',
                    opacity: interpolate(stepPop, [0, 1], [0.4, 0.85 - idx * 0.04]),
                  }}
                >
                  {s}
                </div>
              ))}
            </div>

            <div style={{ fontFamily: theme.fontMono, fontSize: 15, color: '#EF4444', fontWeight: 800 }}>
              SLOW CONTEXT BREAKS ON EVERY REVISION
            </div>
          </div>

          {/* RIGHT: Bright New Native Claude Sheets Flow (Top right padded clear of circular bug) */}
          <div style={{ backgroundColor: '#FAF7F2', padding: '68px 200px 68px 58px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <ClaudeMark size={30} color="#10B981" />
                <span style={{ fontFamily: theme.fontMono, fontSize: 16, fontWeight: 900, color: '#059669' }}>
                  NEW CLAUDE SHEETS · LIVE IN THREAD
                </span>
              </div>
              <div style={{ fontSize: 44, fontWeight: 900, color: '#141413', marginTop: 14, lineHeight: 1.12 }}>
                Edit Cells, Track Formulas, Export Clean .XLSX
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {[
                { num: 'STEP 01', title: 'Generate live workbook inside chat', detail: 'Real SUM, IRR & XLOOKUP formulas ready immediately' },
                { num: 'STEP 02', title: 'Click any cell -> Ask Claude', detail: 'Pin cell D10 to rewrite just that formula & see diffs' },
                { num: 'STEP 03', title: 'Export .XLSX when done', detail: '100,000 cell Beta cap · heavy VBA stays in Microsoft Excel' },
              ].map((row, idx) => {
                const pop = spring({ frame: Math.max(0, frame - (16 + idx * 12)), fps, config: { damping: 14, stiffness: 125 } });
                return (
                  <div
                    key={row.num}
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '2px solid #10B981',
                      borderRadius: 16,
                      padding: '22px 26px',
                      boxShadow: '0 10px 26px rgba(0,0,0,0.05)',
                      transform: `translateY(${(1 - Math.min(1, pop)) * 18}px)`,
                      opacity: Math.max(0.2, Math.min(1, pop)),
                    }}
                  >
                    <div style={{ fontFamily: theme.fontMono, fontSize: 13, fontWeight: 900, color: '#059669' }}>{row.num}</div>
                    <div style={{ fontSize: 24, fontWeight: 900, color: '#141413', marginTop: 4 }}>{row.title}</div>
                    <div style={{ fontSize: 17, color: '#4B5563', marginTop: 4 }}>{row.detail}</div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <ExcelLogo size={26} />
              <MicrosoftLogo size={24} />
              <span style={{ fontSize: 17, fontWeight: 800, color: '#065F46' }}>Pro · Team · Enterprise Plans Ready</span>
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  if (variant === 'connectors_matrix') {
    const partners = [
      { name: 'Notion', role: 'Live Wiki & Launch Docs', supported: true, Logo: NotionLogo },
      { name: 'Figma', role: 'Design Files & Flowcharts', supported: true, Logo: FigmaLogo },
      { name: 'Asana', role: 'Tasks, Owners & Deadlines', supported: true, Logo: AsanaLogo },
      { name: 'Slack', role: 'Live Drafts & Code Fixes', supported: true, Logo: SlackLogo },
      { name: 'Amplitude', role: 'Funnel & Product Telemetry', supported: true, Logo: AmplitudeLogo },
      { name: 'Linear', role: 'Sprint Issues & Roadmaps', supported: true, Logo: LinearLogo },
      { name: 'Canva', role: 'Social Decks & Visuals', supported: true, Logo: CanvaLogo },
      { name: 'Custom MCPs', role: 'Background Only (No UI Yet)', supported: false, Logo: GitHubLogo },
    ];
    return (
      <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#FAF7F2', fontFamily: theme.fontSans }}>
        <AbsoluteFill style={{ transform: `scale(${camScale})`, padding: '56px 210px 56px 64px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <ClaudeMark size={30} color="#3B82F6" />
              <span style={{ fontFamily: theme.fontMono, fontSize: 16, fontWeight: 900, color: '#1D4ED8' }}>
                COMPATIBILITY CHECK · APPROVED INTERACTIVE PARTNERS
              </span>
            </div>
            <div style={{ fontSize: 48, fontWeight: 900, color: '#141413', marginTop: 10 }}>
              Which Apps Open Live Inside Chat Today?
            </div>
            <div style={{ fontSize: 21, color: '#4B5563', marginTop: 6 }}>
              Only approved partner connectors open interactive split windows beside Claude—custom plugins still run in the background.
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
            {partners.map(({ name, role, supported, Logo }, idx) => {
              const s = spring({ frame: Math.max(0, frame - idx * 6), fps, config: { damping: 14, stiffness: 125 } });
              return (
                <div
                  key={name}
                  style={{
                    backgroundColor: supported ? '#FFFFFF' : '#F3F4F6',
                    borderRadius: 16,
                    padding: 24,
                    border: supported ? '2px solid #E5E7EB' : '2px dashed #CBD5E1',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    height: 225,
                    boxShadow: supported ? '0 10px 24px rgba(0,0,0,0.04)' : 'none',
                    opacity: Math.max(0.3, Math.min(1, s)),
                    transform: `translateY(${(1 - Math.min(1, s)) * 14}px)`,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Logo size={34} color={supported ? '#141413' : '#64748B'} />
                    <span
                      style={{
                        padding: '4px 10px',
                        borderRadius: 8,
                        backgroundColor: supported ? '#DCFCE7' : '#FEE2E2',
                        color: supported ? '#047857' : '#B91C1C',
                        fontFamily: theme.fontMono,
                        fontSize: 12,
                        fontWeight: 900,
                      }}
                    >
                      {supported ? 'LIVE UI' : 'BG ONLY'}
                    </span>
                  </div>
                  <div>
                    <div style={{ fontSize: 24, fontWeight: 900, color: '#141413' }}>{name}</div>
                    <div style={{ fontSize: 16, color: '#4B5563', marginTop: 4 }}>{role}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ backgroundColor: '#141413', color: '#FFFFFF', borderRadius: 14, padding: '18px 26px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 19, fontWeight: 800 }}>Enable Partner Apps once under Left Sidebar ➔ Plugins ➔ Connectors</span>
            <span style={{ fontFamily: theme.fontMono, fontSize: 15, color: '#34D399', fontWeight: 800 }}>ZERO TAB SWITCHING</span>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  if (variant === 'nav_plugins_map') {
    return (
      <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#12131A', fontFamily: theme.fontSans }}>
        <AbsoluteFill style={{ transform: `scale(${camScale})`, padding: '64px 210px 64px 72px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <ClaudeMark size={30} color="#D97757" />
              <span style={{ fontFamily: theme.fontMono, fontSize: 16, fontWeight: 900, color: '#FDBA74' }}>
                UI NAVIGATION CLEANUP · WHERE EVERYTHING MOVED
              </span>
            </div>
            <div style={{ fontSize: 50, fontWeight: 900, color: '#FFFFFF', marginTop: 10 }}>
              Can&apos;t Find Connectors or Skills? Look Here
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.2fr 1fr', alignItems: 'center', gap: 24 }}>
            <div style={{ backgroundColor: '#1B1D28', borderRadius: 18, padding: 34, border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ fontFamily: theme.fontMono, fontSize: 14, color: '#94A3B8', fontWeight: 800, marginBottom: 16 }}>
                BEFORE NOVEMBER 2026
              </div>
              {['Customize Menu (Buried)', 'Settings -> Connectors List', 'Separate Agent Skills Menu', 'Mobile Hamburger Drawer'].map((x) => (
                <div key={x} style={{ padding: '16px 20px', borderRadius: 12, backgroundColor: '#252836', color: '#CBD5E1', fontSize: 20, fontWeight: 700, marginBottom: 12 }}>
                  {x}
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', fontSize: 54, fontWeight: 900, color: '#D97757' }}>➔</div>

            <div style={{ backgroundColor: '#FAF7F2', borderRadius: 18, padding: 34, border: '3px solid #D97757' }}>
              <div style={{ fontFamily: theme.fontMono, fontSize: 14, color: '#C2410C', fontWeight: 900, marginBottom: 16 }}>
                NEW CLAUDE SIDEBAR
              </div>
              {[
                { label: 'Plugins Tab (Desktop Sidebar)', tag: 'UNIFIED HUB' },
                { label: 'Connectors + Skills Inside Plugins', tag: '1 PLACE' },
                { label: 'Mobile Bottom Tab Bar (4 Tabs)', tag: 'THUMB EASY' },
                { label: 'Model Reasoning Effort Slider', tag: 'QUICK PICK' },
              ].map((x) => (
                <div key={x.label} style={{ padding: '16px 20px', borderRadius: 12, backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB', color: '#141413', fontSize: 20, fontWeight: 800, marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>{x.label}</span>
                  <span style={{ fontFamily: theme.fontMono, fontSize: 12, color: '#D97757', fontWeight: 900 }}>{x.tag}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16, color: '#94A3B8', fontSize: 18, fontWeight: 700 }}>
            <NotionLogo size={24} />
            <FigmaLogo size={24} />
            <SlackLogo size={24} />
            <AsanaLogo size={24} />
            <span>Open Left Sidebar ➔ Click Plugins to toggle any partner integration</span>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  if (variant === 'design_exports_hub') {
    const cards = [
      { title: 'Pitch Decks (.PPTX)', desc: 'Matching typography & brand colors exported straight to PowerPoint', Icon: PowerPointLogo, accent: '#D24726' },
      { title: 'Social Campaigns', desc: '1:1 & 4:5 ad layouts synced directly into Canva templates', Icon: CanvaLogo, accent: '#3B82F6' },
      { title: 'Brand Tokens', desc: 'Locked hex palettes & UI styles imported cleanly from Figma', Icon: FigmaLogo, accent: '#A259FF' },
      { title: 'Web Prototypes', desc: 'Interactive HTML/CSS previews ready to hand off to Claude Code', Icon: ClaudeMark, accent: '#D97757' },
    ];
    return (
      <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#FAF7F2', fontFamily: theme.fontSans }}>
        <AbsoluteFill style={{ transform: `scale(${camScale})`, padding: '64px 210px 64px 68px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <ClaudeMark size={30} color="#EC4899" />
              <span style={{ fontFamily: theme.fontMono, fontSize: 16, fontWeight: 900, color: '#BE185D' }}>
                INVOKE FROM ANY THREAD · ONE BRAND KIT
              </span>
            </div>
            <div style={{ fontSize: 48, fontWeight: 900, color: '#141413', marginTop: 10 }}>
              4 Finished Formats From One Locked Style
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            {cards.map(({ title, desc, Icon, accent }, idx) => {
              const s = spring({ frame: Math.max(0, frame - idx * 10), fps, config: { damping: 14, stiffness: 125 } });
              return (
                <div
                  key={title}
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: 18,
                    padding: 32,
                    borderLeft: `7px solid ${accent}`,
                    borderTop: '1px solid #E5E7EB',
                    borderRight: '1px solid #E5E7EB',
                    borderBottom: '1px solid #E5E7EB',
                    boxShadow: '0 10px 28px rgba(0,0,0,0.05)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    height: 250,
                    opacity: Math.max(0.25, Math.min(1, s)),
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 28, fontWeight: 900, color: '#141413' }}>{title}</span>
                    <Icon size={36} color={accent} />
                  </div>
                  <div style={{ fontSize: 20, color: '#4B5563', lineHeight: 1.45 }}>{desc}</div>
                </div>
              );
            })}
          </div>

          <div style={{ fontSize: 18, fontWeight: 800, color: '#374151', display: 'flex', justifyContent: 'space-between' }}>
            <span>Set your Brand Kit once ➔ mention Design in any normal chat</span>
            <span style={{ color: '#DC2626', fontFamily: theme.fontMono }}>MIGRATE CLAUDE.AI/DESIGN BEFORE DEC 14</span>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // variant === 'claude_code_opus55': Crisp high-contrast terminal showing Opus 5.5 speed vs Fable 5.2 quota drain
  const prog = interpolate(frame, [10, 140], [18, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#12131A', fontFamily: theme.fontSans }}>
      <AbsoluteFill style={{ transform: `scale(${camScale})`, padding: '60px 210px 60px 68px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <GitHubLogo size={32} color="#FFFFFF" />
            <span style={{ fontSize: 28, fontWeight: 900, color: '#FFFFFF' }}>Claude Code + Workspace Benchmark</span>
          </div>
          <span style={{ padding: '7px 14px', borderRadius: 10, backgroundColor: '#065F46', color: '#6EE7B7', fontFamily: theme.fontMono, fontSize: 14, fontWeight: 800 }}>
            MODEL: OPUS 5.5 (MEDIUM)
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 28 }}>
          {/* Bright High-Contrast Terminal */}
          <div style={{ backgroundColor: '#1A1D28', borderRadius: 18, border: '1px solid rgba(52,211,153,0.45)', padding: 32, fontFamily: theme.fontMono, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ color: '#34D399', fontSize: 16, fontWeight: 800 }}>
              &gt; claude --model claude-opus-5-5 &quot;Refactor billing webhooks &amp; run suite&quot;
            </div>
            <div style={{ color: '#E2E8F0', fontSize: 18, lineHeight: 1.65 }}>
              ✓ Read 14 files across repo &amp; Slack thread<br />
              ✓ Updated TypeScript handlers + schema checks<br />
              ✓ Ran integration suite: 42 / 42 passing<br />
              ✓ Weekly Quota Remaining: <strong style={{ color: '#34D399' }}>88% (Low Token Burn)</strong>
            </div>
            <div style={{ marginTop: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#94A3B8', marginBottom: 8 }}>
                <span>TASK COMPLETION SPEED (OPUS 5.5)</span>
                <span style={{ color: '#34D399', fontWeight: 800 }}>{Math.round(prog)}%</span>
              </div>
              <div style={{ height: 12, borderRadius: 99, backgroundColor: '#272B3B', overflow: 'hidden' }}>
                <div style={{ width: `${prog}%`, height: '100%', backgroundColor: '#34D399' }} />
              </div>
            </div>
          </div>

          {/* Weekly Quota Warning Panel */}
          <div style={{ backgroundColor: '#FAF7F2', borderRadius: 18, padding: 32, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontFamily: theme.fontMono, fontSize: 14, color: '#DC2626', fontWeight: 900 }}>
                QUOTA PROTECTION RULE
              </div>
              <div style={{ fontSize: 30, fontWeight: 900, color: '#141413', marginTop: 8 }}>
                Why Pro ($20) &amp; Max ($100) Users Hit Walls
              </div>
              <div style={{ fontSize: 18, color: '#4B5563', marginTop: 10, lineHeight: 1.45 }}>
                Leaving Fable 5.2 enabled for routine coding &amp; chat costs <strong>2x tokens ($8/$40 vs $4/$20)</strong> and burns weekly session limits twice as fast.
              </div>
            </div>

            <div style={{ backgroundColor: '#141413', color: '#FFFFFF', borderRadius: 12, padding: '16px 20px', fontSize: 18, fontWeight: 800 }}>
              Use Opus 5.5 Default ➔ Upgrade to Fable 5.2 Only When Stuck
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14, color: '#94A3B8', fontSize: 17 }}>
          <ClaudeMark size={24} color="#D97757" />
          <ExcelLogo size={24} />
          <NotionLogo size={24} />
          <DriveLogo size={24} />
          <span>Works identically across Desktop Code, Sheets, Connectors &amp; Projects</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
