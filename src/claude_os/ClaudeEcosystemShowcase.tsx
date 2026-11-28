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
import { CursorArrow, GitHubLogo } from '../motion_master/patterns/workflows/Icons';
import { THEMES } from '../motion_master/themes';
import {
  AmplitudeLogo,
  AsanaLogo,
  ClaudeMark,
  ExcelLogo,
  FigmaLogo,
  NotionLogo,
  SlackLogo,
} from './CompanyLogos';

interface ClaudeEcosystemShowcaseProps {
  mode: 'connectors_hub' | 'plugins_and_mobile';
}

export const ClaudeEcosystemShowcase: React.FC<ClaudeEcosystemShowcaseProps> = ({ mode }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = THEMES.anthropicObsidian;

  const camScale = interpolate(frame, [0, 460], [1.0, 1.028], { extrapolateRight: 'clamp' });

  if (mode === 'plugins_and_mobile') {
    const pluginsHighlight = spring({
      frame: Math.max(0, frame - 28),
      fps,
      config: { damping: 14, stiffness: 135 },
    });
    const drawerPop = spring({
      frame: Math.max(0, frame - 140),
      fps,
      config: { damping: 14, stiffness: 120 },
    });
    const effortMove = interpolate(frame, [215, 310], [0.28, 0.85], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    });
    const effortLabel = effortMove < 0.45 ? 'Standard' : effortMove < 0.7 ? 'Extended' : 'High Effort';

    const mobileTabs = [
      { name: 'Chat', active: frame < 120 },
      { name: 'Projects', active: frame >= 120 && frame < 200 },
      { name: 'Code', active: frame >= 200 },
      { name: 'Artifacts', active: false },
    ];

    return (
      <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#12131A', fontFamily: theme.fontSans }}>
        <AbsoluteFill
          style={{
            transform: `scale(${camScale})`,
            transformOrigin: 'center center',
            display: 'flex',
            flexDirection: 'row',
          }}
        >
          {/* LEFT 1310px: Full-Height Claude Desktop Navigation + Plugins Directory (bottom 225px padded clear of title_punch) */}
          <div style={{ width: 1310, display: 'flex', flexDirection: 'row', backgroundColor: '#FAF7F2' }}>
            {/* Dark Obsidian Sidebar */}
            <div
              style={{
                width: 295,
                backgroundColor: '#12131A',
                borderRight: '1px solid rgba(255,255,255,0.09)',
                padding: '44px 24px 235px',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 18, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <ClaudeMark size={28} color="#D97757" />
                <span style={{ color: '#FFFFFF', fontSize: 22, fontWeight: 800 }}>Claude.ai</span>
              </div>

              {['New chat', 'Projects', 'Artifacts', 'Code', 'Design'].map((item) => (
                <div key={item} style={{ padding: '12px 14px', borderRadius: 10, color: '#94A3B8', fontSize: 18, fontWeight: 600 }}>
                  {item}
                </div>
              ))}

              <div
                style={{
                  marginTop: 10,
                  padding: '15px 18px',
                  borderRadius: 12,
                  backgroundColor: frame >= 28 ? '#D97757' : '#1E202B',
                  color: '#FFFFFF',
                  border: '2px solid #D97757',
                  fontSize: 20,
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  transform: `scale(${interpolate(pluginsHighlight, [0, 1], [0.96, 1.03])})`,
                }}
              >
                <span>Plugins</span>
                <span style={{ fontFamily: theme.fontMono, fontSize: 13 }}>UNIFIED HUB</span>
              </div>
            </div>

            {/* Light Editorial Plugins Workspace */}
            <div style={{ flex: 1, padding: '44px 52px 235px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span style={{ fontSize: 34, fontWeight: 900, color: '#141413' }}>Connectors + Skills Unified</span>
                  <span
                    style={{
                      fontFamily: theme.fontMono,
                      fontSize: 14,
                      fontWeight: 800,
                      color: '#D97757',
                      backgroundColor: '#FFF7ED',
                      border: '1px solid rgba(217,119,87,0.3)',
                      padding: '6px 14px',
                      borderRadius: 8,
                    }}
                  >
                    SIDEBAR OVERHAUL
                  </span>
                </div>
                <div style={{ fontSize: 19, color: '#6B7280', marginBottom: 28 }}>
                  All live partner apps and portable agent skills live cleanly inside Plugins.
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  {[
                    {
                      title: 'Interactive Connectors',
                      desc: 'Notion, Figma, Asana, Amplitude & Slack inside chat',
                      tag: 'ACTIVE',
                      c: '#10B981',
                      logos: [
                        <NotionLogo key="n" size={24} />,
                        <FigmaLogo key="f" size={24} />,
                        <AsanaLogo key="a" size={24} />,
                        <SlackLogo key="s" size={24} />,
                      ],
                    },
                    {
                      title: 'Agent Skills Playbooks',
                      desc: 'Domain workflows shared across Chat, Projects & Code',
                      tag: 'INSTALLED',
                      c: '#3B82F6',
                      logos: [<ClaudeMark key="c" size={24} color="#D97757" />],
                    },
                    {
                      title: 'Claude Data Reports',
                      desc: 'Renamed from Dashboards — live telemetry insights',
                      tag: 'RENAMED',
                      c: '#D97757',
                      logos: [<AmplitudeLogo key="amp" size={24} />],
                    },
                  ].map((row, idx) => {
                    const slide = spring({
                      frame: Math.max(0, frame - (38 + idx * 14)),
                      fps,
                      config: { damping: 14, stiffness: 125 },
                    });
                    return (
                      <div
                        key={row.title}
                        style={{
                          backgroundColor: '#FFFFFF',
                          border: '1px solid #E5E7EB',
                          borderRadius: 16,
                          padding: '22px 26px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          boxShadow: '0 8px 24px rgba(0,0,0,0.04)',
                          opacity: slide,
                          transform: `translateX(${interpolate(slide, [0, 1], [24, 0])}px)`,
                        }}
                      >
                        <div>
                          <div style={{ fontSize: 22, fontWeight: 800, color: '#111827' }}>{row.title}</div>
                          <div style={{ fontSize: 16, color: '#6B7280', marginTop: 4 }}>{row.desc}</div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{row.logos}</div>
                          <span
                            style={{
                              padding: '6px 14px',
                              borderRadius: 8,
                              backgroundColor: `${row.c}1A`,
                              color: row.c,
                              fontFamily: theme.fontMono,
                              fontSize: 13,
                              fontWeight: 800,
                            }}
                          >
                            {row.tag}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT 610px: Full-Bleed Dark Obsidian Studio Stage Holding Claude Mobile */}
          <div
            style={{
              width: 610,
              backgroundColor: '#14151D',
              borderLeft: '1px solid rgba(255,255,255,0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '155px 40px 44px',
            }}
          >
            <div
              style={{
                width: 440,
                height: 830,
                borderRadius: 52,
                backgroundColor: '#0A0B0F',
                padding: 16,
                boxShadow: '0 32px 90px rgba(0,0,0,0.85)',
                border: '2px solid rgba(255,255,255,0.18)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  flex: 1,
                  borderRadius: 40,
                  backgroundColor: '#FAF7F2',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ padding: '28px 24px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <ClaudeMark size={26} color="#D97757" />
                    <span style={{ fontWeight: 900, fontSize: 21, color: '#141413' }}>Claude Mobile</span>
                  </div>
                  <span style={{ fontFamily: theme.fontMono, fontSize: 13, fontWeight: 800, color: '#6B7280' }}>
                    iOS · ANDROID
                  </span>
                </div>

                <div style={{ flex: 1, padding: '12px 22px', display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div style={{ backgroundColor: '#FFFFFF', borderRadius: 20, padding: 22, border: '1px solid #E5E7EB' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
                      <span style={{ fontSize: 18, fontWeight: 800, color: '#141413' }}>Reasoning Effort</span>
                      <span style={{ fontFamily: theme.fontMono, fontSize: 15, fontWeight: 800, color: '#D97757' }}>
                        {effortLabel}
                      </span>
                    </div>
                    <div style={{ height: 12, borderRadius: 99, backgroundColor: '#E5E7EB', position: 'relative' }}>
                      <div style={{ width: `${effortMove * 100}%`, height: '100%', borderRadius: 99, backgroundColor: '#D97757' }} />
                      <div
                        style={{
                          position: 'absolute',
                          left: `${effortMove * 100}%`,
                          top: -7,
                          transform: 'translateX(-50%)',
                          width: 26,
                          height: 26,
                          borderRadius: '50%',
                          backgroundColor: '#141413',
                        }}
                      />
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: 20,
                      padding: 22,
                      border: frame >= 140 ? '2px solid #3B82F6' : '1px solid #E5E7EB',
                      transform: `translateY(${interpolate(drawerPop, [0, 1], [16, 0])}px)`,
                      opacity: interpolate(drawerPop, [0, 1], [0.45, 1]),
                    }}
                  >
                    <div style={{ fontFamily: theme.fontMono, fontSize: 13, fontWeight: 800, color: '#3B82F6', marginBottom: 12 }}>
                      LONG-PRESS QUICK SWITCHER
                    </div>
                    {[
                      { name: 'Q4 Forecast.xlsx', Icon: ExcelLogo },
                      { name: 'Dashboard Repo · Code', Icon: GitHubLogo },
                      { name: 'Launch Notes · Notion', Icon: NotionLogo },
                    ].map(({ name, Icon }) => (
                      <div
                        key={name}
                        style={{
                          padding: '13px 14px',
                          borderRadius: 12,
                          backgroundColor: '#F3F4F6',
                          fontSize: 16,
                          fontWeight: 700,
                          color: '#1F2937',
                          marginTop: 10,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                        }}
                      >
                        <Icon size={20} color="#141413" />
                        <span>{name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderTop: '1px solid #E5E7EB',
                    padding: '14px 12px 22px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: 6,
                  }}
                >
                  {mobileTabs.map((t) => (
                    <div
                      key={t.name}
                      style={{
                        padding: '12px 4px',
                        borderRadius: 12,
                        backgroundColor: t.active ? '#141413' : 'transparent',
                        color: t.active ? '#FFFFFF' : '#4B5563',
                        textAlign: 'center',
                        fontSize: 14,
                        fontWeight: 800,
                      }}
                    >
                      {t.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // mode === 'connectors_hub': Full-Screen 1920x1080 Dark Rail + Live Embedded Notion App
  const cursorX = interpolate(frame, [20, 82, 165], [1420, 1420, 480], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const cursorY = interpolate(frame, [20, 82, 165], [320, 210, 960], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const activePageIdx = frame >= 88 ? 1 : 0;
  const cursorOpacity = interpolate(frame, [160, 185], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const notionPages = [
    {
      title: 'Claude Updates — Nov 2026',
      status: 'SYNCED LIVE',
      bullets: ['Claude Whiteboards (Beta)', 'Native Claude Sheets (.xlsx)', 'Interactive MCP Connectors', 'Claude Data Analytics'],
    },
    {
      title: 'Q4 Launch Rollout Spec',
      status: 'CONTEXT LOCKED',
      bullets: ['Design sign-off via Figma', '25% Canary metrics in Amplitude', 'Engineering sprint tickets in Asana', 'Auto-post summary in #product-team'],
    },
  ];
  const curPage = notionPages[activePageIdx];

  const partnerApps = [
    { name: 'Notion', active: true, Icon: NotionLogo },
    { name: 'Figma', active: false, Icon: FigmaLogo },
    { name: 'Asana', active: false, Icon: AsanaLogo },
    { name: 'Amplitude', active: false, Icon: AmplitudeLogo },
    { name: 'Slack', active: false, Icon: SlackLogo },
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#12131A', fontFamily: theme.fontSans }}>
      <Sequence from={88} durationInFrames={3}>
        <Audio src={staticFile('claude_os/assets/audio/sfx_ui_click.wav')} volume={0.3} />
      </Sequence>

      <AbsoluteFill
        style={{
          transform: `scale(${camScale})`,
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'row',
        }}
      >
        {/* Left Dark Obsidian Claude Context Panel (top 140px quiet for top-left blue badge) */}
        <div
          style={{
            width: 560,
            backgroundColor: '#12131A',
            borderRight: '1px solid rgba(255,255,255,0.09)',
            padding: '150px 34px 36px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 14, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <ClaudeMark size={28} color="#D97757" />
              <span style={{ color: '#FFFFFF', fontSize: 22, fontWeight: 800 }}>Interactive Connectors</span>
            </div>

            <div style={{ backgroundColor: '#1C1E28', borderRadius: 14, padding: 20, border: '1px solid rgba(255,255,255,0.1)', fontSize: 19, color: '#E5E7EB' }}>
              Create a Notion page tracking November Claude updates.
            </div>

            <div
              style={{
                backgroundColor: '#1E2436',
                borderRadius: 14,
                padding: 22,
                border: '2px solid #3B82F6',
                fontSize: 19,
                color: '#FFFFFF',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <NotionLogo size={22} />
                <span style={{ fontFamily: theme.fontMono, fontSize: 13, fontWeight: 800, color: '#60A5FA' }}>
                  ACTIVE SCREEN CONTEXT · NOTION
                </span>
              </div>
              Watching open page: <strong>{curPage.title}</strong> — rewrite or push updates live with zero copy-paste.
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#1C1E28',
              borderRadius: 14,
              padding: '16px 20px',
              border: '1px solid rgba(255,255,255,0.14)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: 17, color: '#CBD5E1', fontWeight: 600 }}>Update this Notion page directly...</span>
            <span style={{ padding: '7px 14px', borderRadius: 8, backgroundColor: '#D97757', color: '#FFFFFF', fontSize: 14, fontWeight: 800 }}>
              Sync
            </span>
          </div>
        </div>

        {/* Right Full-Height Live Embedded Notion Workspace */}
        <div style={{ flex: 1, backgroundColor: '#FFFFFF', display: 'flex', flexDirection: 'column' }}>
          {/* Top Partner Connector Ribbon with Real SVG Logos */}
          <div
            style={{
              height: 82,
              backgroundColor: '#FAF7F2',
              borderBottom: '1px solid #E5E7EB',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 220px 0 38px',
            }}
          >
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 99,
                backgroundColor: '#DBEAFE',
                color: '#1D4ED8',
                fontFamily: theme.fontMono,
                fontSize: 13,
                fontWeight: 800,
              }}
            >
              EMBEDDED LIVE APP
            </span>

            <div style={{ display: 'flex', gap: 8 }}>
              {partnerApps.map(({ name, active, Icon }) => (
                <div
                  key={name}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 10,
                    backgroundColor: active ? '#141413' : '#FFFFFF',
                    border: active ? '1px solid #141413' : '1px solid #E5E7EB',
                    color: active ? '#FFFFFF' : '#374151',
                    fontSize: 16,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <Icon size={18} />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ flex: 1, padding: '38px 48px', display: 'flex', flexDirection: 'column', gap: 26 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #F3F4F6', paddingBottom: 18, paddingRight: 185 }}>
              <div style={{ display: 'flex', gap: 12 }}>
                {notionPages.map((p, idx) => (
                  <div
                    key={p.title}
                    style={{
                      padding: '10px 18px',
                      borderRadius: 10,
                      backgroundColor: idx === activePageIdx ? '#141413' : '#F3F4F6',
                      color: idx === activePageIdx ? '#FFFFFF' : '#4B5563',
                      fontSize: 16,
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <NotionLogo size={18} />
                    <span>{p.title}</span>
                  </div>
                ))}
              </div>
              <span style={{ fontFamily: theme.fontMono, fontSize: 15, color: '#10B981', fontWeight: 800 }}>
                {curPage.status}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <NotionLogo size={42} />
              <span style={{ fontSize: 42, fontWeight: 900, color: '#111827' }}>{curPage.title}</span>
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 18 }}>
              {curPage.bullets.map((b, i) => (
                <div
                  key={b}
                  style={{
                    flex: 1,
                    padding: '0 26px',
                    borderRadius: 14,
                    backgroundColor: '#F9FAFB',
                    border: '1px solid #E5E7EB',
                    fontSize: 23,
                    color: '#1F2937',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 18,
                  }}
                >
                  <span style={{ fontFamily: theme.fontMono, fontSize: 16, color: '#3B82F6', fontWeight: 900 }}>
                    0{i + 1}
                  </span>
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AbsoluteFill>

      {cursorOpacity > 0.02 && (
        <div style={{ position: 'absolute', left: cursorX, top: cursorY, opacity: cursorOpacity, zIndex: 40, pointerEvents: 'none' }}>
          <CursorArrow size={38} />
        </div>
      )}
    </AbsoluteFill>
  );
};
