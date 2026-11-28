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
import { AmplitudeLogo, ClaudeMark, ExcelLogo } from './CompanyLogos';

interface ClaudeSheetsShowcaseProps {
  mode: 'cell_ask' | 'prompt_upgrade';
}

const SHEET_ROWS = [
  { row: 1, metric: 'Enterprise ARR', q1: '$112,000', q2: '$128,500', q3: '$142,000', formula: '=SUM(B2:D2)' },
  { row: 2, metric: 'Net Expansion %', q1: '118.4%', q2: '122.1%', q3: '126.8%', formula: '=AVERAGE(B3:D3)' },
  { row: 3, metric: 'Gross Churn Rate', q1: '3.40%', q2: '2.80%', q3: '2.10%', formula: '=B4-0.7%' },
  { row: 4, metric: 'Projected Q4 Net', q1: '$129,400', q2: '$151,200', q3: '$142,000', formula: '=B10*(1-C10)*1.18', targetD10: true },
];

export const ClaudeSheetsShowcase: React.FC<ClaudeSheetsShowcaseProps> = ({ mode }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = THEMES.anthropicObsidian;

  const camScale = interpolate(frame, [0, 470], [1.0, 1.028], { extrapolateRight: 'clamp' });

  if (mode === 'prompt_upgrade') {
    const morphSplit = spring({
      frame: Math.max(0, frame - 26),
      fps,
      config: { damping: 15, stiffness: 108 },
    });
    const sliderMove = interpolate(frame, [70, 210], [0.22, 0.84], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    });
    const forecastMrr = Math.round(148 + sliderMove * 195);
    const barHeights = [42, 56, 70, 88, Math.round(98 + sliderMove * 58)];

    return (
      <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#12131A', fontFamily: theme.fontSans }}>
        <AbsoluteFill
          style={{
            transform: `scale(${camScale})`,
            transformOrigin: 'center center',
            display: 'grid',
            gridTemplateColumns: '0.9fr 1.1fr',
          }}
        >
          {/* LEFT: Full-Height Obsidian Scenario Driver Controls (top 140px clean under green top-left badge) */}
          <div
            style={{
              backgroundColor: '#12131A',
              borderRight: '1px solid rgba(255,255,255,0.1)',
              padding: '150px 54px 54px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <ClaudeMark size={28} color="#D97757" />
                  <span style={{ fontFamily: theme.fontMono, fontSize: 16, color: '#D97757', fontWeight: 800 }}>
                    UPGRADED PROMPT SPEC
                  </span>
                </div>
                <ExcelLogo size={28} />
              </div>

              <div
                style={{
                  backgroundColor: '#1A1C26',
                  borderRadius: 14,
                  padding: '22px 24px',
                  color: '#E5E7EB',
                  fontSize: 22,
                  lineHeight: 1.5,
                  border: '1px solid rgba(255,255,255,0.1)',
                  marginBottom: 28,
                }}
              >
                &ldquo;Add <span style={{ color: '#34D399', fontWeight: 800 }}>color-coded drivers</span>, interactive{' '}
                <span style={{ color: '#60A5FA', fontWeight: 800 }}>growth calculators</span>, and live{' '}
                <span style={{ color: '#D97757', fontWeight: 800 }}>revenue charts</span>.&rdquo;
              </div>

              <div
                style={{
                  backgroundColor: '#1A1C26',
                  borderRadius: 16,
                  padding: 28,
                  border: '1px solid rgba(52,211,153,0.38)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 18 }}>
                  <span style={{ color: '#D1D5DB', fontSize: 21, fontWeight: 700 }}>Projected Upside Multiplier</span>
                  <span style={{ color: '#34D399', fontFamily: theme.fontMono, fontSize: 26, fontWeight: 900 }}>
                    {(1.0 + sliderMove * 0.9).toFixed(2)}x
                  </span>
                </div>
                <div style={{ height: 14, borderRadius: 99, backgroundColor: '#272936', position: 'relative' }}>
                  <div style={{ width: `${sliderMove * 100}%`, height: '100%', borderRadius: 99, backgroundColor: '#34D399' }} />
                  <div
                    style={{
                      position: 'absolute',
                      left: `${sliderMove * 100}%`,
                      top: -8,
                      transform: 'translateX(-50%)',
                      width: 30,
                      height: 30,
                      borderRadius: '50%',
                      backgroundColor: '#FFFFFF',
                      boxShadow: '0 3px 12px rgba(0,0,0,0.65)',
                    }}
                  />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 18 }}>
              {[
                { k: 'PROJECTED Q4', v: `$${forecastMrr}K`, c: '#34D399', Icon: AmplitudeLogo },
                { k: 'CELL LIMIT', v: '100K', c: '#60A5FA', Icon: ClaudeMark },
                { k: 'EXPORT', v: '.XLSX', c: '#10B981', Icon: ExcelLogo },
              ].map(({ k, v, c, Icon }) => (
                <div
                  key={k}
                  style={{
                    flex: 1,
                    backgroundColor: '#1A1C26',
                    borderRadius: 14,
                    padding: '18px 20px',
                    border: '1px solid rgba(255,255,255,0.09)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: theme.fontMono, fontSize: 13, color: '#9CA3AF', fontWeight: 700 }}>{k}</span>
                    <Icon size={20} />
                  </div>
                  <div style={{ fontSize: 32, fontWeight: 900, color: c, marginTop: 8 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Full-Height Warm Editorial Live Growth Model */}
          <div
            style={{
              backgroundColor: '#FAF7F2',
              padding: '54px 60px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              opacity: interpolate(morphSplit, [0, 1], [0.55, 1]),
              transform: `translateY(${interpolate(morphSplit, [0, 1], [16, 0])}px)`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingRight: 175 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
                  <ExcelLogo size={28} />
                  <span style={{ fontSize: 15, fontFamily: theme.fontMono, fontWeight: 800, color: '#107C41' }}>
                    MICROSOFT EXCEL COMPATIBLE · LIVE ARTIFACT
                  </span>
                </div>
                <div style={{ fontSize: 34, fontWeight: 900, color: '#141413' }}>2026 Growth Forecast Model</div>
                <div style={{ fontSize: 18, color: '#6B7280', marginTop: 4 }}>
                  Recalculates downstream formulas &amp; charts live as drivers move
                </div>
              </div>
              <div
                style={{
                  backgroundColor: '#141413',
                  color: '#FFFFFF',
                  fontFamily: theme.fontMono,
                  fontSize: 17,
                  fontWeight: 800,
                  padding: '12px 20px',
                  borderRadius: 10,
                }}
              >
                NetARR · ${forecastMrr}K
              </div>
            </div>

            <div
              style={{
                flex: 1,
                marginTop: 32,
                marginBottom: 28,
                backgroundColor: '#FFFFFF',
                borderRadius: 20,
                border: '1px solid #E5E7EB',
                padding: '34px 36px 24px',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: 28,
              }}
            >
              {barHeights.map((h, i) => {
                const quarter = ['Q1', 'Q2', 'Q3', 'Q4 EST', '2027'][i];
                const isLive = i === 4;
                const barGrow = interpolate(frame, [18 + i * 10, 52 + i * 10], [0.15, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                  easing: Easing.out(Easing.cubic),
                });
                return (
                  <div
                    key={quarter}
                    style={{
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      height: '100%',
                      justifyContent: 'flex-end',
                    }}
                  >
                    <div
                      style={{
                        width: '100%',
                        height: `${Math.min(86, h * 0.56 * barGrow)}%`,
                        borderRadius: '14px 14px 6px 6px',
                        backgroundColor: isLive ? '#D97757' : i === 3 ? '#10B981' : '#3B82F6',
                      }}
                    />
                    <div style={{ marginTop: 14, fontFamily: theme.fontMono, fontSize: 16, fontWeight: 800, color: '#374151' }}>
                      {quarter}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#4B5563', fontSize: 17, fontWeight: 700 }}>
              <span>Formula Audit &amp; Change Tracking: Active</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#107C41' }}>
                <ExcelLogo size={22} />
                Native .XLSX Workbook Ready
              </span>
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // mode === 'cell_ask' — Full-Screen 1920x1080 Claude Sheets + Cell D10 Pinning
  const cursorX = interpolate(frame, [16, 68, 128, 165], [580, 1520, 1560, 1560], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const cursorY = interpolate(frame, [16, 68, 128, 165], [320, 620, 675, 675], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const menuOpen = spring({
    frame: Math.max(0, frame - 72),
    fps,
    config: { damping: 14, stiffness: 150 },
  });
  const claudeUpdated = spring({
    frame: Math.max(0, frame - 155),
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const cursorOpacity = interpolate(frame, [145, 168], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#12131A', fontFamily: theme.fontSans }}>
      <Sequence from={72} durationInFrames={3}>
        <Audio src={staticFile('claude_os/assets/audio/sfx_ui_click.wav')} volume={0.32} />
      </Sequence>

      <AbsoluteFill
        style={{
          transform: `scale(${camScale})`,
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'row',
        }}
      >
        {/* Left Dark Obsidian Thread Panel (top 140px reserved cleanly under badge) */}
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
              <span style={{ color: '#FFFFFF', fontSize: 22, fontWeight: 800 }}>Claude Sheets · Thread</span>
            </div>

            <div style={{ backgroundColor: '#1C1E28', borderRadius: 14, padding: 20, border: '1px solid rgba(255,255,255,0.1)', fontSize: 19, color: '#E5E7EB' }}>
              Build Q4 revenue model with live formulas inside Claude.
            </div>

            {frame >= 96 && (
              <div
                style={{
                  backgroundColor: '#1E202C',
                  borderRadius: 14,
                  padding: 20,
                  border: '2px solid #D97757',
                  fontSize: 19,
                  color: '#FFFFFF',
                }}
              >
                <div style={{ fontFamily: theme.fontMono, fontSize: 14, fontWeight: 800, color: '#D97757', marginBottom: 8 }}>
                  CELL PINNED · D10
                </div>
                &ldquo;Recalculate D10 using 2.1% churn and Q4 enterprise expansion.&rdquo;
              </div>
            )}

            {frame >= 158 && (
              <div
                style={{
                  backgroundColor: 'rgba(16, 185, 129, 0.14)',
                  borderRadius: 14,
                  padding: 20,
                  border: '1px solid #10B981',
                  fontSize: 19,
                  color: '#D1FAE5',
                  opacity: claudeUpdated,
                }}
              >
                <strong style={{ color: '#34D399' }}>Updated Cell D10:</strong> $142,000 ➔ <strong>$189,400 (+33.4%)</strong>. Downstream totals synced.
              </div>
            )}
          </div>

          <div
            style={{
              backgroundColor: '#1C1E28',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: 14,
              padding: '16px 20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontFamily: theme.fontMono, fontSize: 16, color: frame >= 85 ? '#D97757' : '#9CA3AF', fontWeight: 700 }}>
              {frame >= 85 ? 'Ask Claude about cell D10...' : 'Click any cell to ask Claude...'}
            </span>
            <span style={{ padding: '7px 14px', borderRadius: 8, backgroundColor: '#D97757', color: '#FFFFFF', fontWeight: 800, fontSize: 15 }}>
              Ask
            </span>
          </div>
        </div>

        {/* Right Full-Height Spreadsheet Surface */}
        <div style={{ flex: 1, backgroundColor: '#FAF7F2', display: 'flex', flexDirection: 'column', position: 'relative' }}>
          {/* Top Chrome */}
          <div
            style={{
              height: 82,
              backgroundColor: '#FFFFFF',
              borderBottom: '1px solid #E5E7EB',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 220px 0 38px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <ExcelLogo size={28} />
              <span style={{ fontSize: 22, fontWeight: 800, color: '#141413' }}>Q4_Revenue_Model.xlsx</span>
              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: 99,
                  backgroundColor: '#FEF3C7',
                  color: '#B45309',
                  fontFamily: theme.fontMono,
                  fontSize: 14,
                  fontWeight: 800,
                }}
              >
                NATIVE ARTIFACT · BETA
              </span>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <div style={{ padding: '10px 18px', borderRadius: 10, backgroundColor: '#F3F4F6', fontSize: 16, fontWeight: 700, color: '#374151' }}>
                Compare History
              </div>
              <div
                style={{
                  padding: '10px 20px',
                  borderRadius: 10,
                  backgroundColor: '#107C41',
                  fontSize: 16,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <ExcelLogo size={20} />
                <span>Export .XLSX</span>
              </div>
            </div>
          </div>

          <div style={{ flex: 1, padding: 36, display: 'flex', flexDirection: 'column', gap: 22 }}>
            {/* Formula Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                backgroundColor: '#FFFFFF',
                border: '1px solid #D1D5DB',
                borderRadius: 12,
                padding: '14px 20px',
              }}
            >
              <span
                style={{
                  padding: '6px 16px',
                  borderRadius: 8,
                  backgroundColor: frame >= 56 ? '#D97757' : '#E5E7EB',
                  color: frame >= 56 ? '#FFFFFF' : '#141413',
                  fontFamily: theme.fontMono,
                  fontWeight: 800,
                  fontSize: 18,
                }}
              >
                {frame >= 56 ? 'D10' : 'A1'}
              </span>
              <span style={{ fontFamily: theme.fontMono, fontSize: 20, color: '#374151', fontWeight: 700 }}>
                fx = {frame >= 158 ? 'B10*(1-0.021)*1.38' : 'B10*(1-C10)*1.18'}
              </span>
            </div>

            {/* Full-Height Sheet Grid */}
            <div style={{ flex: 1, backgroundColor: '#FFFFFF', borderRadius: 16, border: '1px solid #D1D5DB', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '76px 2fr 1fr 1fr 1.2fr',
                  backgroundColor: '#F3F4F6',
                  borderBottom: '1px solid #D1D5DB',
                  fontFamily: theme.fontMono,
                  fontSize: 17,
                  fontWeight: 800,
                  color: '#4B5563',
                }}
              >
                <div style={{ padding: 18 }} />
                <div style={{ padding: 18, borderLeft: '1px solid #E5E7EB' }}>A · Metric</div>
                <div style={{ padding: 18, borderLeft: '1px solid #E5E7EB' }}>B · Q2</div>
                <div style={{ padding: 18, borderLeft: '1px solid #E5E7EB' }}>C · Q3</div>
                <div style={{ padding: 18, borderLeft: '1px solid #E5E7EB' }}>D · Target</div>
              </div>

              {SHEET_ROWS.map((r, idx) => {
                const rowNum = idx === 3 ? 10 : idx + 7;
                const isTarget = Boolean(r.targetD10);
                const selectedD10 = isTarget && frame >= 56;
                const valUpdated = isTarget && frame >= 158;
                return (
                  <div
                    key={r.metric}
                    style={{
                      flex: 1,
                      display: 'grid',
                      gridTemplateColumns: '76px 2fr 1fr 1fr 1.2fr',
                      borderBottom: '1px solid #E5E7EB',
                      fontSize: 24,
                      color: '#111827',
                      alignItems: 'stretch',
                    }}
                  >
                    <div
                      style={{
                        padding: '0 18px',
                        backgroundColor: '#F9FAFB',
                        fontFamily: theme.fontMono,
                        color: '#6B7280',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      {rowNum}
                    </div>
                    <div style={{ padding: '0 22px', borderLeft: '1px solid #E5E7EB', fontWeight: 800, display: 'flex', alignItems: 'center' }}>
                      {r.metric}
                    </div>
                    <div style={{ padding: '0 22px', borderLeft: '1px solid #E5E7EB', fontFamily: theme.fontMono, display: 'flex', alignItems: 'center' }}>
                      {r.q1}
                    </div>
                    <div style={{ padding: '0 22px', borderLeft: '1px solid #E5E7EB', fontFamily: theme.fontMono, display: 'flex', alignItems: 'center' }}>
                      {r.q2}
                    </div>
                    <div
                      style={{
                        padding: '0 22px',
                        borderLeft: '1px solid #E5E7EB',
                        fontFamily: theme.fontMono,
                        fontWeight: 900,
                        display: 'flex',
                        alignItems: 'center',
                        backgroundColor: valUpdated ? '#DCFCE7' : selectedD10 ? '#FFF7ED' : '#FFFFFF',
                        outline: selectedD10 ? `4px solid ${valUpdated ? '#10B981' : '#D97757'}` : 'none',
                        color: valUpdated ? '#047857' : '#111827',
                      }}
                    >
                      {valUpdated ? '$189,400' : r.q3}
                    </div>
                  </div>
                );
              })}
            </div>

            {frame >= 72 && frame < 154 && (
              <div
                style={{
                  position: 'absolute',
                  left: 780,
                  top: 560,
                  backgroundColor: '#141413',
                  color: '#FFFFFF',
                  borderRadius: 14,
                  padding: '12px 16px',
                  boxShadow: '0 24px 60px rgba(0,0,0,0.42)',
                  transform: `scale(${menuOpen})`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  zIndex: 20,
                  minWidth: 250,
                }}
              >
                <div style={{ padding: '10px 14px', borderRadius: 10, backgroundColor: '#D97757', fontWeight: 800, fontSize: 18, display: 'flex', alignItems: 'center', gap: 10 }}>
                  <ClaudeMark size={20} color="#FFFFFF" />
                  <span>Ask Claude · Cell D10</span>
                </div>
                <div style={{ padding: '8px 14px', color: '#D1D5DB', fontSize: 16 }}>Leave comment</div>
              </div>
            )}
          </div>
        </div>
      </AbsoluteFill>

      {cursorOpacity > 0.02 && (
        <div
          style={{
            position: 'absolute',
            left: cursorX,
            top: cursorY,
            opacity: cursorOpacity,
            zIndex: 40,
            pointerEvents: 'none',
          }}
        >
          <CursorArrow size={38} />
        </div>
      )}
    </AbsoluteFill>
  );
};
