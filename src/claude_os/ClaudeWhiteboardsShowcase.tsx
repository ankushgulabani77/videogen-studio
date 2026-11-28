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
  ClaudeMark,
  FigmaLogo,
  NotionLogo,
  PowerPointLogo,
  SlackLogo,
} from './CompanyLogos';

interface ClaudeWhiteboardsShowcaseProps {
  mode: 'brainstorm' | 'protip';
}

const BOARD_NOTES = [
  { id: 'n1', col: 0, title: 'Q4 Launch Scope', tag: 'Strategy · Notion', logo: 'notion' as const, color: '#FEF3C7', border: '#F59E0B', fromX: -140, fromY: -45 },
  { id: 'n2', col: 0, title: 'Pricing Tiers', tag: 'Pro · Max · Ultra', logo: 'claude' as const, color: '#DBEAFE', border: '#3B82F6', fromX: -80, fromY: 140 },
  { id: 'n3', col: 1, title: 'Design System', tag: 'Figma Kit Sync', logo: 'figma' as const, color: '#FCE7F3', border: '#EC4899', fromX: 90, fromY: -95 },
  { id: 'n4', col: 1, title: 'Team Slack Routing', tag: 'Connector Trigger', logo: 'slack' as const, color: '#DCFCE7', border: '#22C55E', fromX: 170, fromY: 110 },
  { id: 'n5', col: 2, title: 'Exec Deck Export', tag: '1-Click Slides', logo: 'ppt' as const, color: '#FFEDD5', border: '#D97757', fromX: 220, fromY: -35 },
  { id: 'n6', col: 2, title: 'Owner Sign-Off', tag: 'Launch Gate', logo: 'claude' as const, color: '#E0E7FF', border: '#6366F1', fromX: 110, fromY: 165 },
];

export const ClaudeWhiteboardsShowcase: React.FC<ClaudeWhiteboardsShowcaseProps> = ({ mode }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = THEMES.anthropicObsidian;

  // Continuous slow push inside overflow:hidden full-bleed viewport (zero black borders)
  const camScale = interpolate(frame, [0, 360], [1.0, 1.028], { extrapolateRight: 'clamp' });

  if (mode === 'protip') {
    const compareSplit = spring({
      frame: Math.max(0, frame - 22),
      fps,
      config: { damping: 15, stiffness: 110 },
    });

    const cardsSnap = spring({
      frame: Math.max(0, frame - 48),
      fps,
      config: { damping: 14, stiffness: 115 },
    });

    const structuredItems = [
      { num: '01', label: 'Keep headers short', metric: '< 5 words', Logo: ClaudeMark },
      { num: '02', label: 'Prioritize brand icons', metric: 'Scannable', Logo: FigmaLogo },
      { num: '03', label: 'Cluster by workflow', metric: 'Auto-group', Logo: NotionLogo },
      { num: '04', label: 'Export ready slides', metric: '1-click', Logo: PowerPointLogo },
    ];

    return (
      <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#12131A', fontFamily: theme.fontSans }}>
        <AbsoluteFill
          style={{
            transform: `scale(${camScale})`,
            transformOrigin: 'center center',
            display: 'grid',
            gridTemplateColumns: '0.88fr 1.12fr',
          }}
        >
          {/* LEFT 44%: Dark Obsidian Prompt Anti-Pattern (clean top 140px reserved for top-left badge) */}
          <div
            style={{
              backgroundColor: '#12131A',
              borderRight: '1px solid rgba(255,255,255,0.1)',
              padding: '152px 54px 56px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ color: '#FCA5A5', fontSize: 17, fontWeight: 800, letterSpacing: '0.07em', fontFamily: theme.fontMono }}>
                  DEFAULT PROMPT · AVOID
                </span>
                <span
                  style={{
                    padding: '6px 14px',
                    borderRadius: 8,
                    backgroundColor: 'rgba(239,68,68,0.16)',
                    border: '1px solid rgba(239,68,68,0.45)',
                    color: '#EF4444',
                    fontWeight: 800,
                    fontSize: 15,
                  }}
                >
                  DENSE TEXT WALL
                </span>
              </div>

              <div
                style={{
                  backgroundColor: '#1A1C26',
                  borderRadius: 14,
                  padding: '20px 24px',
                  fontFamily: theme.fontMono,
                  fontSize: 20,
                  color: '#E2E8F0',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                &ldquo;Make a whiteboard of our Q4 launch plan&rdquo;
              </div>

              <div
                style={{
                  backgroundColor: '#181922',
                  borderRadius: 16,
                  padding: 30,
                  border: '1px solid rgba(239,68,68,0.28)',
                  color: '#94A3B8',
                  fontSize: 21,
                  lineHeight: 1.7,
                  opacity: interpolate(compareSplit, [0, 1], [1, 0.52]),
                }}
              >
                Furthermore, the cross-functional go-to-market alignment committee will sequentially review messaging guidelines across regional partner tiers while evaluating historical campaign telemetry benchmarks across every business unit before final executive approval...
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: '#64748B', fontFamily: theme.fontMono, fontSize: 15 }}>
              <ClaudeMark size={24} color="#64748B" />
              <span>PARAGRAPH BLOAT CAUSES VISUAL FATIGUE</span>
            </div>
          </div>

            {/* Right 56%: Crisp Full-Bleed Cream Visual System */}
          <div
            style={{
              backgroundColor: '#FAF7F2',
              padding: '54px 58px 56px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transform: `translateY(${(1 - compareSplit) * 14}px)`,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingRight: 185 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <ClaudeMark size={30} color="#D97757" />
                  <span style={{ color: '#9A3412', fontSize: 18, fontWeight: 900, letterSpacing: '0.07em', fontFamily: theme.fontMono }}>
                    VISUAL PROMPT · RECOMMENDED
                  </span>
                </div>
                <span
                  style={{
                    backgroundColor: '#D97757',
                    color: '#FFFFFF',
                    padding: '8px 18px',
                    borderRadius: 10,
                    fontWeight: 900,
                    fontSize: 15,
                    letterSpacing: '0.06em',
                  }}
                >
                  HIGH SIGNAL
                </span>
              </div>

              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '2px solid rgba(217,119,87,0.35)',
                  borderRadius: 14,
                  padding: '18px 24px',
                  marginRight: 185,
                  fontFamily: theme.fontMono,
                  fontSize: 20,
                  color: '#141413',
                  fontWeight: 700,
                }}
              >
                &ldquo;Use clean icons, short headers under 5 words, zero paragraphs.&rdquo;
              </div>
            </div>

            <div style={{ flex: 1, marginTop: 26, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
              {structuredItems.map(({ num, label, metric, Logo }, idx) => {
                const st = spring({
                  frame: Math.max(0, frame - (40 + idx * 9)),
                  fps,
                  config: { damping: 14, stiffness: 120 },
                });
                return (
                  <div
                    key={num}
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: 18,
                      padding: 28,
                      border: '1px solid rgba(0,0,0,0.08)',
                      boxShadow: '0 14px 36px rgba(0,0,0,0.06)',
                      transform: `scale(${0.92 + 0.08 * Math.max(0, Math.min(1, st))})`,
                      opacity: Math.max(0, Math.min(1, st * cardsSnap + 0.25)),
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span
                          style={{
                            width: 46,
                            height: 46,
                            borderRadius: 12,
                            backgroundColor: '#FFF7ED',
                            border: '1px solid rgba(217,119,87,0.25)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Logo size={26} />
                        </span>
                        <span style={{ fontFamily: theme.fontMono, fontSize: 15, fontWeight: 800, color: '#9A3412' }}>{num}</span>
                      </div>
                      <span
                        style={{
                          padding: '5px 12px',
                          borderRadius: 8,
                          backgroundColor: '#F1F5F9',
                          color: '#334155',
                          fontWeight: 800,
                          fontSize: 15,
                        }}
                      >
                        {metric}
                      </span>
                    </div>
                    <div style={{ color: '#141413', fontWeight: 900, fontSize: 28, lineHeight: 1.2 }}>{label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // Default: mode === 'brainstorm' — Full-Bleed 1920x1080 Claude Workspace + 1-Click Slides Export
  const clusterProgress = spring({
    frame: Math.max(0, frame - 48),
    fps,
    config: { damping: 16, stiffness: 82, mass: 0.9 },
  });

  const clickFrame = 155;
  const cursorT = interpolate(frame, [105, 148], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const cursorX = interpolate(cursorT, [0, 1], [780, 1525]);
  const cursorY = interpolate(cursorT, [0, 1], [680, 56]);
  const isExported = frame >= clickFrame;

  const cols = ['01 · RESEARCH', '02 · BUILD & INTEGRATE', '03 · OUTPUT'];

  const deckDrawer = spring({
    frame: Math.max(0, frame - (clickFrame + 16)),
    fps,
    config: { damping: 16, stiffness: 105, mass: 0.9 },
  });

  const exportedSlides = [
    { num: 'SLIDE 01', heading: 'Q4 Scope & Tiers', color: '#D97757', Logo: NotionLogo },
    { num: 'SLIDE 02', heading: 'Figma + Slack Sync', color: '#3B82F6', Logo: FigmaLogo },
    { num: 'SLIDE 03', heading: 'Launch Readiness', color: '#10B981', Logo: PowerPointLogo },
  ];

  const renderNoteLogo = (logo: 'notion' | 'claude' | 'figma' | 'slack' | 'ppt') => {
    switch (logo) {
      case 'notion':
        return <NotionLogo size={22} />;
      case 'figma':
        return <FigmaLogo size={22} />;
      case 'slack':
        return <SlackLogo size={22} />;
      case 'ppt':
        return <PowerPointLogo size={22} />;
      default:
        return <ClaudeMark size={22} color="#D97757" />;
    }
  };

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#12131A', fontFamily: theme.fontSans }}>
      <Sequence from={clickFrame - 2} durationInFrames={6}>
        <Audio src={staticFile('claude_os/assets/audio/sfx_ui_click.wav')} volume={0.28} />
      </Sequence>

      <AbsoluteFill
        style={{
          transform: `scale(${camScale})`,
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Full-Width Top Obsidian Bar: cleanly hosts top-left badge on left & CTA left of circular watermark on right */}
        <div
          style={{
            height: 118,
            backgroundColor: '#12131A',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            padding: '0 220px 0 60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: 18,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginRight: 20 }}>
            <ClaudeMark size={30} color="#D97757" />
            <span style={{ fontSize: 23, fontWeight: 900, color: '#FFFFFF' }}>Claude Whiteboards</span>
            <span
              style={{
                padding: '5px 12px',
                borderRadius: 8,
                backgroundColor: 'rgba(217,119,87,0.2)',
                color: '#FDBA74',
                fontSize: 13,
                fontWeight: 800,
                fontFamily: theme.fontMono,
              }}
            >
              BETA · LIVE CANVAS
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 14px', borderRadius: 10, backgroundColor: '#1E202B' }}>
            <FigmaLogo size={20} />
            <NotionLogo size={20} />
            <SlackLogo size={20} />
          </div>

          <div
            style={{
              padding: '12px 26px',
              borderRadius: 12,
              backgroundColor: isExported ? '#15803D' : '#D97757',
              color: '#FFFFFF',
              fontSize: 18,
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              transform: frame >= clickFrame - 2 && frame <= clickFrame + 6 ? 'scale(0.95)' : 'scale(1)',
            }}
          >
            <PowerPointLogo size={20} />
            <span>{isExported ? '✓ Converted to Slide Deck' : 'Export to Docs / Slides →'}</span>
          </div>
        </div>

        {/* Lower Split: Dark Obsidian Left Sidebar + Full-Height Whiteboard Canvas */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'row' }}>
          <div
            style={{
              width: 300,
              backgroundColor: '#171923',
              borderRight: '1px solid rgba(255,255,255,0.09)',
              padding: '28px 24px 36px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { name: 'Whiteboards', active: true },
                { name: 'Chats', active: false },
                { name: 'Projects', active: false },
                { name: 'Artifacts', active: false },
                { name: 'Plugins', active: false },
              ].map((nav) => (
                <div
                  key={nav.name}
                  style={{
                    padding: '14px 16px',
                    borderRadius: 12,
                    backgroundColor: nav.active ? 'rgba(217,119,87,0.16)' : 'transparent',
                    border: nav.active ? '1px solid rgba(217,119,87,0.45)' : '1px solid transparent',
                    color: nav.active ? '#FFFFFF' : '#94A3B8',
                    fontSize: 18,
                    fontWeight: nav.active ? 800 : 600,
                  }}
                >
                  {nav.name}
                </div>
              ))}
            </div>

            <div
              style={{
                backgroundColor: '#1E202C',
                borderRadius: 14,
                padding: 18,
                border: '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 800, color: '#94A3B8', fontFamily: theme.fontMono }}>
                CONNECTED APPS
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <NotionLogo size={24} />
                <FigmaLogo size={24} />
                <SlackLogo size={24} />
                <PowerPointLogo size={24} />
              </div>
            </div>
          </div>

          <div style={{ flex: 1, backgroundColor: '#F7F4ED', display: 'flex', flexDirection: 'column' }}>

          {/* 3-Column Clustering Grid + Auto-Exported Deck Sidebar */}
          <div
            style={{
              flex: 1,
              padding: '34px 40px',
              display: 'grid',
              gridTemplateColumns: deckDrawer > 0.05 ? 'repeat(3, 1fr) 0.92fr' : 'repeat(3, 1fr)',
              gap: 24,
            }}
          >
            {cols.map((colTitle, cIdx) => (
              <div
                key={colTitle}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.75)',
                  border: '1px solid rgba(0,0,0,0.07)',
                  borderRadius: 18,
                  padding: 26,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 22,
                }}
              >
                <div
                  style={{
                    fontSize: 16,
                    fontWeight: 800,
                    letterSpacing: '0.07em',
                    color: '#475569',
                    fontFamily: theme.fontMono,
                    opacity: interpolate(clusterProgress, [0.3, 1], [0.25, 1], { extrapolateLeft: 'clamp' }),
                  }}
                >
                  {colTitle}
                </div>

                {BOARD_NOTES.filter((n) => n.col === cIdx).map((note, rIdx) => {
                  const dx = interpolate(clusterProgress, [0, 1], [note.fromX, 0]);
                  const dy = interpolate(clusterProgress, [0, 1], [note.fromY, 0]);
                  const rot = interpolate(clusterProgress, [0, 1], [(cIdx - 1) * 5 + rIdx * 3, 0]);
                  return (
                    <div
                      key={note.id}
                      style={{
                        backgroundColor: note.color,
                        borderLeft: `7px solid ${note.border}`,
                        borderRadius: 14,
                        padding: '28px 26px',
                        boxShadow: '0 12px 30px rgba(0,0,0,0.08)',
                        transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg)`,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 14,
                        flex: 1,
                        justifyContent: 'center',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span
                          style={{
                            fontSize: 14,
                            fontWeight: 800,
                            textTransform: 'uppercase',
                            color: '#475569',
                            letterSpacing: '0.06em',
                          }}
                        >
                          {note.tag}
                        </span>
                        {renderNoteLogo(note.logo)}
                      </div>
                      <span style={{ fontSize: 28, fontWeight: 900, color: '#0F172A' }}>{note.title}</span>
                    </div>
                  );
                })}
              </div>
            ))}

            {deckDrawer > 0.02 && (
              <div
                style={{
                  backgroundColor: '#12131A',
                  borderRadius: 18,
                  padding: '84px 24px 24px',
                  border: '1px solid rgba(217, 119, 87, 0.45)',
                  opacity: Math.min(1, deckDrawer),
                  transform: `translateX(${(1 - deckDrawer) * 32}px)`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 18,
                }}
              >
                <div style={{ fontSize: 15, fontWeight: 800, color: '#D97757', letterSpacing: '0.08em', fontFamily: theme.fontMono }}>
                  AUTO-EXPORTED SLIDES
                </div>
                {exportedSlides.map((sl, si) => {
                  const sProg = spring({
                    frame: Math.max(0, frame - (clickFrame + 22 + si * 14)),
                    fps,
                    config: { damping: 14, stiffness: 115 },
                  });
                  const SlideLogo = sl.Logo;
                  return (
                    <div
                      key={sl.num}
                      style={{
                        backgroundColor: '#1E202B',
                        borderLeft: `5px solid ${sl.color}`,
                        borderRadius: 12,
                        padding: '18px 20px',
                        opacity: Math.min(1, sProg),
                        transform: `translateY(${(1 - sProg) * 14}px)`,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 700, color: '#94A3B8', fontFamily: theme.fontMono }}>{sl.num}</div>
                        <div style={{ fontSize: 21, fontWeight: 800, color: '#FBF7F0', marginTop: 4 }}>{sl.heading}</div>
                      </div>
                      <SlideLogo size={24} />
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Bottom Full-Width Prompt Bar */}
          <div
            style={{
              height: 80,
              margin: '0 40px 32px',
              backgroundColor: '#FFFFFF',
              borderRadius: 16,
              border: '1px solid rgba(0,0,0,0.1)',
              padding: '0 28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <ClaudeMark size={24} color="#D97757" />
              <span style={{ fontSize: 20, fontWeight: 600, color: '#334155', fontFamily: theme.fontMono }}>
                Prompt: Group sticky notes by theme and export a slide deck
              </span>
            </div>
            <span
              style={{
                backgroundColor: isExported ? '#15803D' : '#141413',
                color: '#FFFFFF',
                padding: '10px 20px',
                borderRadius: 10,
                fontSize: 16,
                fontWeight: 800,
              }}
            >
              {isExported ? '4 Slides Built' : 'Clustering...'}
            </span>
          </div>
          </div>
        </div>
      </AbsoluteFill>

      <div
        style={{
          position: 'absolute',
          left: cursorX,
          top: cursorY,
          zIndex: 40,
          opacity: interpolate(frame, [95, 108, 168, 184], [0, 1, 1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <CursorArrow size={38} color="#0F172A" />
      </div>
    </AbsoluteFill>
  );
};
