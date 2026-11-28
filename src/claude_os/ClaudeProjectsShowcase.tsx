import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { GitHubLogo } from '../motion_master/patterns/workflows/Icons';
import { THEMES } from '../motion_master/themes';
import { ClaudeMark, DriveLogo, ExcelLogo, NotionLogo } from './CompanyLogos';

export const ClaudeProjectsShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = THEMES.anthropicObsidian;

  const camScale = interpolate(frame, [0, 380], [1.0, 1.028], { extrapolateRight: 'clamp' });

  const threads = [
    { name: 'Thread 01 · Claude Updates Video', status: 'RENDERING TIMELINE', c: '#34D399', at: 26, Icon: ClaudeMark },
    { name: 'Thread 02 · Q4 Financial Sheet', status: 'FORMULAS VERIFIED', c: '#60A5FA', at: 58, Icon: ExcelLogo },
    { name: 'Thread 03 · Notion Launch Spec', status: 'SYNCING CONNECTORS', c: '#D97757', at: 90, Icon: NotionLogo },
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#12131A', fontFamily: theme.fontSans }}>
      <Sequence from={26} durationInFrames={3}>
        <Audio src={staticFile('claude_os/assets/audio/sfx_ui_click.wav')} volume={0.25} />
      </Sequence>
      <Sequence from={58} durationInFrames={3}>
        <Audio src={staticFile('claude_os/assets/audio/sfx_ui_click.wav')} volume={0.25} />
      </Sequence>
      <Sequence from={90} durationInFrames={3}>
        <Audio src={staticFile('claude_os/assets/audio/sfx_ui_click.wav')} volume={0.25} />
      </Sequence>

      <AbsoluteFill
        style={{
          transform: `scale(${camScale})`,
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Full-Width Top Obsidian Verdict Bar */}
        <div
          style={{
            height: 86,
            backgroundColor: '#12131A',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 220px 0 38px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <ClaudeMark size={28} color="#D97757" />
            <span style={{ fontSize: 23, fontWeight: 900 }}>Rebuilt Claude Projects · Orchestrator Architecture</span>
          </div>
          <div style={{ display: 'flex', gap: 14, fontFamily: theme.fontMono, fontSize: 14, fontWeight: 800 }}>
            <span style={{ padding: '7px 14px', borderRadius: 8, backgroundColor: '#27272A', color: '#FCA5A5' }}>
              DUET VM: ISOLATED SANDBOX
            </span>
            <span style={{ padding: '7px 14px', borderRadius: 8, backgroundColor: '#065F46', color: '#6EE7B7' }}>
              PROJECTS: FULL FOLDERS + PARALLEL THREADS
            </span>
          </div>
        </div>

        {/* Full-Screen 3-Column Orchestrator Workspace (bottom 235px clean above lower-left title_punch) */}
        <div style={{ flex: 1, display: 'flex' }}>
          {/* Column 1: Pinned Color Projects + Persistent Context Apps */}
          <div
            style={{
              width: 340,
              backgroundColor: '#171923',
              borderRight: '1px solid rgba(255,255,255,0.09)',
              padding: '30px 26px 42px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div style={{ fontFamily: theme.fontMono, fontSize: 13, fontWeight: 800, color: '#9CA3AF', marginBottom: 6 }}>
              PINNED PROJECTS
            </div>

            {[
              { name: 'YouTube Video Pipeline', color: '#D97757', active: true },
              { name: 'Q1 Launch Planning', color: '#3B82F6', active: false },
              { name: 'Design Brand Assets', color: '#10B981', active: false },
              { name: 'Daily Agent Hub', color: '#8B5CF6', active: false },
            ].map((p) => (
              <div
                key={p.name}
                style={{
                  padding: '15px 16px',
                  borderRadius: 12,
                  backgroundColor: p.active ? '#242736' : 'transparent',
                  border: p.active ? '2px solid #D97757' : '1px solid transparent',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  fontSize: 18,
                  fontWeight: p.active ? 800 : 600,
                  color: p.active ? '#FFFFFF' : '#94A3B8',
                }}
              >
                <span style={{ width: 13, height: 13, borderRadius: 4, backgroundColor: p.color }} />
                <span>{p.name}</span>
              </div>
            ))}

            <div
              style={{
                marginTop: 'auto',
                padding: 18,
                borderRadius: 14,
                backgroundColor: '#1E222E',
                border: '1px solid rgba(255,255,255,0.1)',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ fontFamily: theme.fontMono, fontSize: 12, fontWeight: 800, color: '#34D399' }}>
                PERSISTENT WORKSPACE FILES
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <DriveLogo size={24} />
                <GitHubLogo size={24} color="#FFFFFF" />
                <NotionLogo size={24} />
                <ExcelLogo size={24} />
              </div>
              <div style={{ fontSize: 14, color: '#CBD5E1', lineHeight: 1.45 }}>
                Attached local folder, Drive, GitHub &amp; Docs stay synced across every sub-thread.
              </div>
            </div>
          </div>

          {/* Column 2: Main Orchestrator Chat */}
          <div
            style={{
              flex: 1.05,
              padding: '32px 36px 42px',
              backgroundColor: '#FAF7F2',
              borderRight: '1px solid #E5E7EB',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <ClaudeMark size={22} color="#D97757" />
                <span style={{ fontFamily: theme.fontMono, fontSize: 14, fontWeight: 800, color: '#D97757' }}>
                  MAIN ORCHESTRATOR CHAT
                </span>
              </div>

              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 16,
                  padding: 24,
                  border: '1px solid #E5E7EB',
                  fontSize: 22,
                  color: '#111827',
                  lineHeight: 1.45,
                  boxShadow: '0 8px 24px rgba(0,0,0,0.04)',
                }}
              >
                &ldquo;Edit the Claude Updates breakdown, verify Q4 revenue formulas, and sync our Notion launch spec in parallel.&rdquo;
              </div>

              <div
                style={{
                  backgroundColor: '#141413',
                  borderRadius: 16,
                  padding: 26,
                  color: '#FFFFFF',
                }}
              >
                <div style={{ fontFamily: theme.fontMono, fontSize: 13, fontWeight: 800, color: '#34D399', marginBottom: 10 }}>
                  ORCHESTRATOR DISPATCH ACTIVE
                </div>
                <div style={{ fontSize: 20, color: '#E5E7EB', lineHeight: 1.5 }}>
                  Spun up <strong>3 dedicated sub-threads</strong> on the right sharing Drive, GitHub &amp; folder context — stay inside this one chat.
                </div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 14,
                padding: '16px 20px',
                border: '1px solid #D1D5DB',
                fontSize: 17,
                color: '#6B7280',
                fontWeight: 600,
              }}
            >
              Ask the orchestrator to adjust any sub-thread...
            </div>
          </div>

          {/* Column 3: Parallel Auto-Spawned Sub-Threads (top 112px clear below circular watermark) */}
          <div
            style={{
              flex: 1,
              padding: '108px 36px 42px',
              backgroundColor: '#FFFFFF',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            <div style={{ fontFamily: theme.fontMono, fontSize: 14, fontWeight: 800, color: '#3B82F6' }}>
              LIVE PARALLEL SUB-THREADS (AUTO-SPAWNED)
            </div>

            {threads.map(({ name, status, c, at, Icon }) => {
              const s = spring({
                frame: Math.max(0, frame - at),
                fps,
                config: { damping: 14, stiffness: 135 },
              });
              const active = frame >= at;
              return (
                <div
                  key={name}
                  style={{
                    flex: 1,
                    borderRadius: 16,
                    padding: '22px 24px',
                    backgroundColor: '#F9FAFB',
                    border: `2px solid ${active ? c : '#E5E7EB'}`,
                    opacity: active ? s : 0.25,
                    transform: `translateX(${interpolate(s, [0, 1], [28, 0])}px)`,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: 14,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <Icon size={24} color="#D97757" />
                      <span style={{ fontSize: 20, fontWeight: 800, color: '#111827' }}>{name}</span>
                    </div>
                    <span
                      style={{
                        padding: '5px 12px',
                        borderRadius: 8,
                        backgroundColor: `${c}22`,
                        color: c === '#34D399' ? '#047857' : c === '#60A5FA' ? '#1D4ED8' : '#C2410C',
                        fontFamily: theme.fontMono,
                        fontSize: 12,
                        fontWeight: 800,
                      }}
                    >
                      {status}
                    </span>
                  </div>
                  <div style={{ height: 8, borderRadius: 99, backgroundColor: '#E5E7EB', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${interpolate(frame, [at, at + 80], [18, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}%`,
                        height: '100%',
                        backgroundColor: c,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
