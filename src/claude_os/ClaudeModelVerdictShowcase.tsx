import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from 'remotion';
import { GitHubLogo } from '../motion_master/patterns/workflows/Icons';
import { THEMES } from '../motion_master/themes';
import { CanvaLogo, ClaudeMark, ExcelLogo, FigmaLogo, NotionLogo, SlackLogo } from './CompanyLogos';

interface ClaudeModelVerdictShowcaseProps {
  mode: 'teaser' | 'matrix';
}

export const ClaudeModelVerdictShowcase: React.FC<ClaudeModelVerdictShowcaseProps> = ({ mode }) => {
  const frame = useCurrentFrame();
  const theme = THEMES.anthropicObsidian;

  const camScale = interpolate(frame, [0, 380], [1.0, 1.028], { extrapolateRight: 'clamp' });
  const barRatio = interpolate(frame, [24, 95], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const isTeaser = mode === 'teaser';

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
        {/* Full-Width Top Obsidian Header (Left top kept clean for MODEL VERDICT top-left white badge, right padded clear of watermark) */}
        <div
          style={{
            height: 112,
            backgroundColor: '#12131A',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 220px 0 44px',
          }}
        >
          <div style={{ width: 520 }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <ClaudeMark size={30} color="#D97757" />
              <span style={{ color: '#F9FAFB', fontSize: 22, fontWeight: 900 }}>
                {isTeaser ? 'Model Selector · Cost & Quota Trap' : 'Opus 5.5 vs Fable 5.2 · Real Workload Split'}
              </span>
            </div>

            <span
              style={{
                padding: '8px 16px',
                borderRadius: 10,
                backgroundColor: 'rgba(239,68,68,0.16)',
                border: '1px solid rgba(239,68,68,0.45)',
                color: '#FCA5A5',
                fontFamily: theme.fontMono,
                fontSize: 15,
                fontWeight: 800,
              }}
            >
              {isTeaser ? '2X TOKEN BURN ALERT' : 'PRO $20 · MAX $100 · ULTRA $200'}
            </span>
          </div>
        </div>

        {/* Full-Bleed 50/50 Editorial Comparison Canvas */}
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
          {isTeaser ? (
            <>
              {/* TEASER LEFT: Model Selector Trap Breakdown */}
              <div
                style={{
                  backgroundColor: '#FAF7F2',
                  borderRight: '4px solid #D97757',
                  padding: '64px 56px 52px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontFamily: theme.fontMono, fontSize: 15, fontWeight: 900, color: '#D97757', letterSpacing: '0.08em' }}>
                    INSIDE CLAUDE.AI MODEL SELECTOR
                  </div>
                  <div style={{ fontSize: 48, fontWeight: 900, color: '#141413', lineHeight: 1.1, marginTop: 12 }}>
                    Why Leaving Fable On Drains Your Limits
                  </div>
                  <div style={{ fontSize: 21, color: '#4B5563', marginTop: 14, lineHeight: 1.45 }}>
                    Fable 5.2 opens deep reasoning chains on routine messages — burning tokens twice as fast on Pro ($20) and Max ($100).
                  </div>

                  <div
                    style={{
                      marginTop: 32,
                      backgroundColor: '#FFFFFF',
                      borderRadius: 20,
                      border: '1px solid #E5E7EB',
                      boxShadow: '0 24px 60px rgba(0,0,0,0.08)',
                      padding: 20,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 14,
                    }}
                  >
                    <div
                      style={{
                        borderRadius: 14,
                        padding: '20px 24px',
                        backgroundColor: '#ECFDF5',
                        border: '2px solid #10B981',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: 24, fontWeight: 900, color: '#065F46' }}>Claude Opus 5.5 · Daily Driver</div>
                        <div style={{ fontSize: 16, color: '#047857', marginTop: 4 }}>Instant speed · 1x standard quota rate</div>
                      </div>
                      <span style={{ fontFamily: theme.fontMono, fontSize: 20, fontWeight: 900, color: '#059669' }}>$4 / $20</span>
                    </div>

                    <div
                      style={{
                        borderRadius: 14,
                        padding: '20px 24px',
                        backgroundColor: '#FEF2F2',
                        border: '2px solid #EF4444',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: 24, fontWeight: 900, color: '#991B1B' }}>Claude Fable 5.2 · Deep Mode</div>
                        <div style={{ fontSize: 16, color: '#B91C1C', marginTop: 4 }}>2x weekly limit drain on routine edits</div>
                      </div>
                      <span style={{ fontFamily: theme.fontMono, fontSize: 20, fontWeight: 900, color: '#DC2626' }}>$8 / $40</span>
                    </div>
                  </div>
                </div>

                <div style={{ fontSize: 18, fontWeight: 800, color: '#1F2937' }}>
                  Switch models intentionally per task instead of leaving Deep Mode pinned.
                </div>
              </div>

              {/* TEASER RIGHT: Live Weekly Session Burn Meter */}
              <div
                style={{
                  backgroundColor: '#171923',
                  padding: '92px 56px 52px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontFamily: theme.fontMono, fontSize: 15, fontWeight: 900, color: '#FCA5A5', letterSpacing: '0.08em' }}>
                    WEEKLY SESSION QUOTA TELEMETRY
                  </div>
                  <div style={{ fontSize: 44, fontWeight: 900, color: '#FFFFFF', marginTop: 12, lineHeight: 1.1 }}>
                    Same Prompt.<br />Double Weekly Burn.
                  </div>

                  <div style={{ marginTop: 38, display: 'flex', flexDirection: 'column', gap: 28 }}>
                    <div style={{ backgroundColor: '#12131A', borderRadius: 18, padding: 26, border: '1px solid rgba(16,185,129,0.35)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                        <span style={{ fontSize: 22, fontWeight: 800, color: '#FFFFFF' }}>Opus 5.5 Weekly Cap Usage</span>
                        <span style={{ fontFamily: theme.fontMono, fontSize: 22, fontWeight: 900, color: '#34D399' }}>
                          {Math.round(36 * barRatio)}%
                        </span>
                      </div>
                      <div style={{ height: 22, borderRadius: 99, backgroundColor: '#272936', overflow: 'hidden' }}>
                        <div style={{ width: `${Math.max(4, 36 * barRatio)}%`, height: '100%', backgroundColor: '#10B981' }} />
                      </div>
                      <div style={{ fontSize: 16, color: '#94A3B8', marginTop: 12 }}>
                        Runs spreadsheets, docs &amp; connectors all week without lockout warnings.
                      </div>
                    </div>

                    <div style={{ backgroundColor: '#12131A', borderRadius: 18, padding: 26, border: '1px solid rgba(239,68,68,0.45)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                        <span style={{ fontSize: 22, fontWeight: 800, color: '#FFFFFF' }}>Fable 5.2 Weekly Cap Usage</span>
                        <span style={{ fontFamily: theme.fontMono, fontSize: 22, fontWeight: 900, color: '#F87171' }}>
                          {Math.round(92 * barRatio)}%
                        </span>
                      </div>
                      <div style={{ height: 22, borderRadius: 99, backgroundColor: '#272936', overflow: 'hidden' }}>
                        <div style={{ width: `${Math.max(4, 92 * barRatio)}%`, height: '100%', backgroundColor: '#EF4444' }} />
                      </div>
                      <div style={{ fontSize: 16, color: '#FCA5A5', marginTop: 12 }}>
                        Hits cooldown twice as early when left active on everyday chats.
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                  <span style={{ fontSize: 18, fontWeight: 700, color: '#CBD5E1' }}>Pro ($20/mo) &amp; Max ($100-$200/mo) plans affected</span>
                  <ClaudeMark size={26} color="#D97757" />
                </div>
              </div>
            </>
          ) : (
            <>
          {/* LEFT HALF: Opus 5.5 on Full-Bleed Warm Cream */}
          <div
            style={{
              backgroundColor: '#FAF7F2',
              borderRight: '4px solid #10B981',
              padding: '72px 56px 56px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <ClaudeMark size={30} color="#10B981" />
                  <span style={{ fontFamily: theme.fontMono, fontSize: 16, fontWeight: 900, color: '#059669' }}>
                    DEFAULT DAILY DRIVER · 95%
                  </span>
                </div>
                <span style={{ padding: '6px 14px', borderRadius: 99, backgroundColor: '#D1FAE5', color: '#065F46', fontSize: 15, fontWeight: 900 }}>
                  RECOMMENDED
                </span>
              </div>

              <div style={{ fontSize: 52, fontWeight: 900, color: '#141413', letterSpacing: '-0.02em' }}>Claude Opus 5.5</div>
              <div style={{ fontSize: 21, color: '#4B5563', marginTop: 8 }}>
                Fastest speed-to-intelligence ratio without draining weekly quota limits.
              </div>

              <div style={{ marginTop: 30, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                <div style={{ backgroundColor: '#FFFFFF', borderRadius: 16, padding: 24, border: '1px solid #E5E7EB' }}>
                  <div style={{ fontFamily: theme.fontMono, fontSize: 14, color: '#6B7280', fontWeight: 700 }}>INPUT / 1M</div>
                  <div style={{ fontSize: 46, fontWeight: 900, color: '#10B981', marginTop: 4 }}>$4</div>
                </div>
                <div style={{ backgroundColor: '#FFFFFF', borderRadius: 16, padding: 24, border: '1px solid #E5E7EB' }}>
                  <div style={{ fontFamily: theme.fontMono, fontSize: 14, color: '#6B7280', fontWeight: 700 }}>OUTPUT / 1M</div>
                  <div style={{ fontSize: 46, fontWeight: 900, color: '#10B981', marginTop: 4 }}>$20</div>
                </div>
              </div>

              <div style={{ marginTop: 30 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 18, fontWeight: 800, color: '#1F2937' }}>
                  <span>Recommended Everyday Usage</span>
                  <span>{Math.round(95 * barRatio)}%</span>
                </div>
                <div style={{ height: 16, borderRadius: 99, backgroundColor: '#E5E7EB', overflow: 'hidden' }}>
                  <div style={{ width: `${95 * barRatio}%`, height: '100%', backgroundColor: '#10B981' }} />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 14, borderTop: '1px solid #E5E7EB' }}>
              <span style={{ fontSize: 18, fontWeight: 800, color: '#065F46' }}>
                ✓ Daily Code, Sheets, Connectors &amp; Edits
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <ExcelLogo size={24} />
                <NotionLogo size={24} />
                <SlackLogo size={24} />
                <GitHubLogo size={24} color="#141413" />
              </div>
            </div>
          </div>

          {/* RIGHT HALF: Fable 5.2 on Full-Bleed Obsidian Dark */}
          <div
            style={{
              backgroundColor: '#171923',
              padding: '72px 56px 56px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <ClaudeMark size={30} color="#D97757" />
                  <span style={{ fontFamily: theme.fontMono, fontSize: 16, fontWeight: 900, color: '#D97757' }}>
                    AMBITIOUS SPECIALIST · 5%
                  </span>
                </div>
                <span style={{ padding: '6px 14px', borderRadius: 99, backgroundColor: 'rgba(239,68,68,0.2)', color: '#FCA5A5', fontSize: 15, fontWeight: 900 }}>
                  2X COST
                </span>
              </div>

              <div style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.02em' }}>Claude Fable 5.2</div>
              <div style={{ fontSize: 21, color: '#9CA3AF', marginTop: 8 }}>
                Maximum frontier reasoning depth — burns weekly limits twice as fast.
              </div>

              <div style={{ marginTop: 30, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                <div style={{ backgroundColor: '#12131A', borderRadius: 16, padding: 24, border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ fontFamily: theme.fontMono, fontSize: 14, color: '#9CA3AF', fontWeight: 700 }}>INPUT / 1M</div>
                  <div style={{ fontSize: 46, fontWeight: 900, color: '#D97757', marginTop: 4 }}>$8</div>
                </div>
                <div style={{ backgroundColor: '#12131A', borderRadius: 16, padding: 24, border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ fontFamily: theme.fontMono, fontSize: 14, color: '#9CA3AF', fontWeight: 700 }}>OUTPUT / 1M</div>
                  <div style={{ fontSize: 46, fontWeight: 900, color: '#D97757', marginTop: 4 }}>$40</div>
                </div>
              </div>

              <div style={{ marginTop: 30 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 18, fontWeight: 800, color: '#D1D5DB' }}>
                  <span>Hard Architecture &amp; Design Systems Only</span>
                  <span>{Math.round(5 * barRatio) || 1}%</span>
                </div>
                <div style={{ height: 16, borderRadius: 99, backgroundColor: '#272936', overflow: 'hidden' }}>
                  <div style={{ width: `${Math.max(8, 28 * barRatio)}%`, height: '100%', backgroundColor: '#D97757' }} />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <span style={{ fontSize: 18, fontWeight: 700, color: '#FCA5A5' }}>
                Switch intentionally for high-stakes passes
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <FigmaLogo size={24} />
                <CanvaLogo size={24} />
                <ClaudeMark size={24} color="#D97757" />
              </div>
            </div>
          </div>
            </>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
