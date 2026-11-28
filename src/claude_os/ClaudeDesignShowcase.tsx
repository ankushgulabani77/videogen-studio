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
import { CanvaLogo, ClaudeMark, FigmaLogo, PowerPointLogo } from './CompanyLogos';

export const ClaudeDesignShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = THEMES.anthropicObsidian;

  const camScale = interpolate(frame, [0, 320], [1.0, 1.028], { extrapolateRight: 'clamp' });

  const cursorX = interpolate(frame, [14, 58, 108], [620, 620, 1280], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const cursorY = interpolate(frame, [14, 58, 108], [420, 920, 280], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const migrated = frame >= 66;
  const cursorOpacity = interpolate(frame, [105, 128], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const sysPop = spring({
    frame: Math.max(0, frame - 74),
    fps,
    config: { damping: 14, stiffness: 130 },
  });

  const exportTargets = [
    { label: 'Canva', active: true, Logo: CanvaLogo },
    { label: '.PPTX', active: false, Logo: PowerPointLogo },
    { label: 'Figma Kit', active: false, Logo: FigmaLogo },
    { label: 'Claude Code', active: false, Logo: ClaudeMark },
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#12131A', fontFamily: theme.fontSans }}>
      <Sequence from={66} durationInFrames={3}>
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
        {/* Left Dark Obsidian Navigation Rail */}
        <div
          style={{
            width: 280,
            backgroundColor: '#12131A',
            borderRight: '1px solid rgba(255,255,255,0.09)',
            padding: '44px 22px 44px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 18, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <ClaudeMark size={28} color="#D97757" />
            <span style={{ color: '#FFFFFF', fontSize: 22, fontWeight: 800 }}>Claude.ai</span>
          </div>

          {['Chats', 'Projects', 'Artifacts', 'Code', 'Plugins'].map((item) => (
            <div key={item} style={{ padding: '12px 14px', borderRadius: 10, fontSize: 18, fontWeight: 600, color: '#94A3B8' }}>
              {item}
            </div>
          ))}

          <div
            style={{
              marginTop: 8,
              padding: '14px 16px',
              borderRadius: 12,
              backgroundColor: '#D97757',
              color: '#FFFFFF',
              fontSize: 20,
              fontWeight: 900,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span>Design</span>
            <span style={{ fontSize: 12, fontFamily: theme.fontMono, backgroundColor: 'rgba(0,0,0,0.28)', padding: '3px 8px', borderRadius: 6 }}>
              MOVED HERE
            </span>
          </div>

          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10, padding: 16, borderRadius: 14, backgroundColor: '#1A1C26', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ fontFamily: theme.fontMono, fontSize: 12, color: '#FCA5A5', fontWeight: 800 }}>
              SUNSET DEADLINE
            </div>
            <div style={{ fontSize: 20, fontWeight: 900, color: '#FFFFFF' }}>Dec 14, 2026</div>
            <div style={{ fontSize: 14, color: '#94A3B8' }}>Move standalone site files here</div>
          </div>
        </div>

        {/* Right 1640px Main Studio */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {/* Top Chrome Bar with Real Partner Export Logos */}
          <div
            style={{
              height: 84,
              backgroundColor: '#FFFFFF',
              borderBottom: '1px solid #E5E7EB',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 220px 0 38px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <ClaudeMark size={28} color="#D97757" />
              <span style={{ fontSize: 24, fontWeight: 900, color: '#141413' }}>Claude Design · Built-In Studio</span>
              <span
                style={{
                  padding: '5px 14px',
                  borderRadius: 99,
                  backgroundColor: '#FEF2F2',
                  color: '#DC2626',
                  fontFamily: theme.fontMono,
                  fontSize: 14,
                  fontWeight: 800,
                  border: '1px solid #FECACA',
                }}
              >
                MIGRATE BEFORE DEC 14
              </span>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              {exportTargets.map(({ label, active, Logo }) => (
                <div
                  key={label}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 10,
                    backgroundColor: active ? '#141413' : '#F3F4F6',
                    color: active ? '#FFFFFF' : '#374151',
                    fontSize: 15,
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <Logo size={18} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 50/50 Split Body: Migration Queue (Left Warm) + Active Design System Dark Panel (Right Obsidian w/ bottom-right space clear for badge!) */}
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1.08fr' }}>
            {/* LEFT: Standalone Migration Card */}
            <div
              style={{
                backgroundColor: '#FAF7F2',
                padding: '38px 42px 54px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontFamily: theme.fontMono, fontSize: 14, fontWeight: 800, color: '#DC2626', marginBottom: 8 }}>
                  STANDALONE SITE SHUTTING DOWN
                </div>
                <div style={{ fontSize: 32, fontWeight: 900, color: '#141413', marginBottom: 24 }}>
                  Import From claude.ai/design
                </div>

                {[
                  { name: 'Launch Reveal Deck (Slides)', Icon: PowerPointLogo },
                  { name: 'Talvik Brand Design System', Icon: FigmaLogo },
                  { name: 'Series A Landing Prototype', Icon: ClaudeMark },
                  { name: 'Q4 Social Campaign Pack', Icon: CanvaLogo },
                ].map(({ name, Icon }, i) => (
                  <div
                    key={name}
                    style={{
                      padding: '18px 20px',
                      borderRadius: 14,
                      backgroundColor: migrated ? '#ECFDF5' : '#FFFFFF',
                      border: migrated ? '2px solid #10B981' : '1px solid #E5E7EB',
                      marginBottom: 14,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: 20,
                      fontWeight: 700,
                      color: '#1F2937',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <Icon size={24} />
                      <span>{name}</span>
                    </div>
                    <span style={{ fontFamily: theme.fontMono, fontSize: 14, color: migrated ? '#059669' : '#D97757', fontWeight: 800 }}>
                      {migrated ? 'SYNCED' : `ITEM 0${i + 1}`}
                    </span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  padding: '18px 24px',
                  borderRadius: 14,
                  backgroundColor: migrated ? '#10B981' : '#D97757',
                  color: '#FFFFFF',
                  textAlign: 'center',
                  fontSize: 21,
                  fontWeight: 900,
                }}
              >
                {migrated ? '✓ 7 Projects & Brand Kits Migrated' : 'Move 7 Selected Projects'}
              </div>
            </div>

            {/* RIGHT: Dark Obsidian Brand Kit (bottom 110px reserved clear for bottom-right DirectFootageBadge, top 120px clear under watermark) */}
            <div
              style={{
                backgroundColor: '#14151D',
                padding: '115px 46px 115px',
                color: '#FFFFFF',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transform: `scale(${interpolate(sysPop, [0, 1], [0.985, 1.0])})`,
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <span style={{ fontFamily: theme.fontMono, fontSize: 14, color: '#60A5FA', fontWeight: 800 }}>
                    ACTIVE DESIGN SYSTEM · BRAND KIT
                  </span>
                  <span style={{ fontFamily: theme.fontMono, fontSize: 14, color: '#34D399', fontWeight: 800 }}>
                    HTML / CSS / CODE BACKED
                  </span>
                </div>
                <div style={{ fontSize: 34, fontWeight: 900, marginBottom: 24 }}>
                  Consistent Slides, Sites &amp; Prototypes
                </div>

                <div style={{ display: 'flex', gap: 14, marginBottom: 26 }}>
                  {['#D97757', '#141413', '#60A5FA', '#34D399', '#FAF7F2'].map((hex) => (
                    <div
                      key={hex}
                      style={{
                        flex: 1,
                        height: 82,
                        borderRadius: 12,
                        backgroundColor: hex,
                        border: '1px solid rgba(255,255,255,0.22)',
                        display: 'flex',
                        alignItems: 'flex-end',
                        padding: 10,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: theme.fontMono,
                          fontSize: 13,
                          fontWeight: 800,
                          color: hex === '#FAF7F2' ? '#141413' : '#FFFFFF',
                        }}
                      >
                        {hex}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  {[
                    { k: 'PRESENTATIONS', v: 'Slides ➔ .PPTX', Icon: PowerPointLogo },
                    { k: 'SOCIAL MEDIA', v: 'Canva Direct Sync', Icon: CanvaLogo },
                    { k: 'UI PROTOTYPES', v: 'Figma Brand Tokens', Icon: FigmaLogo },
                    { k: 'ENGINEERING', v: 'Claude Code Export', Icon: ClaudeMark },
                  ].map(({ k, v, Icon }) => (
                    <div
                      key={k}
                      style={{
                        backgroundColor: '#1E202B',
                        borderRadius: 14,
                        padding: '18px 20px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div>
                        <div style={{ fontFamily: theme.fontMono, fontSize: 12, color: '#9CA3AF' }}>{k}</div>
                        <div style={{ fontSize: 19, fontWeight: 800, color: '#F3F4F6', marginTop: 5 }}>{v}</div>
                      </div>
                      <Icon size={26} />
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ fontFamily: theme.fontMono, fontSize: 15, color: '#9CA3AF' }}>
                INVOKE DESIGN FROM ANY THREAD · AUTO-MATCHES BRAND SYSTEM
              </div>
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
