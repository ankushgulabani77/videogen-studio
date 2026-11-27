import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

// ============================================================================
// TOP YOUTUBER COLOR PALETTES (VOX, JOHNNY HARRIS, FT, CLEO ABRAM)
// ============================================================================
export const PALETTE = {
  // Palette B: Vox / Johnny Harris Dossier (Warm tactile archival)
  manilaBg: '#F5EFEB',
  paperCard: '#FCFBF9',
  charcoalText: '#181A1E',
  mutedText: '#64748B',
  highlighterYellow: '#FFE600',
  highlighterAmber: '#FACC15',
  stampRed: '#D32F2F',
  tapeCyan: '#0284C7',

  // Palette A: FT / Wall Street (Editorial Authority)
  ftSalmon: '#FFF1E5',
  ftNavy: '#0A131F',
  ftCrimson: '#C0392B',

  // Palette C: Bloomberg Industrial / Geopolitics
  techSlate: '#0D1522',
  hazardOrange: '#FF6600',
  emeraldGlow: '#10B981',
  blueprintGrid: 'rgba(2, 132, 199, 0.08)',
};

export const TOTAL_MASTERCLASS_FRAMES = 9000; // 5 Minutes @ 30 FPS

// ============================================================================
// MASTER 5-MINUTE COMPOSITION
// ============================================================================
export const YouTubeMasterclass5Min: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 5 Acts (1800 frames / 60 seconds each)
  const actIndex = Math.min(4, Math.floor(frame / 1800));
  const actFrame = frame % 1800;

  // Running Timecode
  const totalSeconds = Math.floor(frame / fps);
  const remainingFrames = frame % fps;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const timecode = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(remainingFrames).padStart(2, '0')}`;

  // Master Progress (0 to 1 over 9000 frames)
  const masterProgress = frame / TOTAL_MASTERCLASS_FRAMES;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: actIndex === 1 || actIndex === 2 ? PALETTE.ftNavy : PALETTE.manilaBg,
        color: actIndex === 1 || actIndex === 2 ? '#FFFFFF' : PALETTE.charcoalText,
        fontFamily: '"Georgia", "Newsreader", "Playfair Display", serif',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* ─────────────────────────────────────────────────────────────
          GLOBAL PAPER / FILM GRAIN TEXTURE (LAYER 3 AMBIENT)
          ───────────────────────────────────────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            actIndex === 1 || actIndex === 2
              ? `radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)`
              : `radial-gradient(rgba(0,0,0,0.04) 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
          pointerEvents: 'none',
          opacity: 0.75,
        }}
      />

      {/* ─────────────────────────────────────────────────────────────
          PERSISTENT TOP INVESTIGATIVE HEADER (VOX / HARRIS STYLE)
          ───────────────────────────────────────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          top: 36,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: 16,
          borderBottom:
            actIndex === 1 || actIndex === 2
              ? '1px solid rgba(255,255,255,0.12)'
              : '1px solid rgba(0,0,0,0.12)',
          zIndex: 50,
          fontFamily: '"Space Mono", monospace',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span
            style={{
              padding: '4px 10px',
              borderRadius: 4,
              backgroundColor: PALETTE.stampRed,
              color: '#FFFFFF',
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: '0.08em',
            }}
          >
            DREAMS UNTOLD INVESTIGATES
          </span>
          <span style={{ fontSize: 13, color: actIndex === 1 || actIndex === 2 ? '#94A3B8' : PALETTE.mutedText }}>
            SPECIAL REPORT // EPISODE 42
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: PALETTE.highlighterAmber }}>
            ACT 0{actIndex + 1}/05: {['THE SMOKING GUN', 'THE MONEY TRAIL', 'DATA CENTER ALLEY', 'THE MECHANISM', 'THE EVIDENCE BOARD'][actIndex]}
          </span>
          <span style={{ fontSize: 16, fontWeight: 800, letterSpacing: '0.06em' }}>
            {timecode}
          </span>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          MAIN CONTENT STAGE (ACTS 1 TO 5)
          ───────────────────────────────────────────────────────────── */}
      <AbsoluteFill style={{ top: 90, bottom: 90 }} from={-714}>
        {actIndex === 0 && <Act1SmokingGun actFrame={actFrame} fps={fps} />}
        {actIndex === 1 && <Act2MoneyTrail actFrame={actFrame} fps={fps} />}
        {actIndex === 2 && <Act3DataCenterAlley actFrame={actFrame} fps={fps} />}
        {actIndex === 3 && <Act4FlywheelAndSubscribe actFrame={actFrame} fps={fps} />}
        {actIndex === 4 && <Act5EvidenceBoardAndOutro actFrame={actFrame} fps={fps} />}
      </AbsoluteFill>

      {/* ─────────────────────────────────────────────────────────────
          PERSISTENT BOTTOM CHAPTER SCRUBBER & SAFE ZONE (160PX SAFE)
          ───────────────────────────────────────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          bottom: 40,
          left: 80,
          right: 80,
          zIndex: 50,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          fontFamily: '"Space Mono", monospace',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
          <span style={{ color: PALETTE.mutedText }}>
            DOCUMENTARY TIMELINE // 5 CHAPTERS
          </span>
          <span style={{ color: PALETTE.stampRed, fontWeight: 700 }}>
            {Math.floor(masterProgress * 100)}% COMPLETED
          </span>
        </div>

        {/* Scrubber Rail */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 6,
            backgroundColor: actIndex === 1 || actIndex === 2 ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)',
            borderRadius: 3,
          }}
        >
          {/* Active fill */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: `${masterProgress * 100}%`,
              backgroundColor: PALETTE.stampRed,
              borderRadius: 3,
            }}
          />

          {/* 5 Chapter Dividers */}
          {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((pos, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${pos * 100}%`,
                top: -3,
                width: 2,
                height: 12,
                backgroundColor: actIndex === 1 || actIndex === 2 ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.3)',
              }}
            />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 1: THE SMOKING GUN & LEAKED RECEIPT (JOHNNY HARRIS STYLE)
// Frames 0 - 1800 (0:00 - 1:00)
// ============================================================================
const Act1SmokingGun: React.FC<{ actFrame: number; fps: number }> = ({ actFrame, fps }) => {
  // Phase 1: Headline Question Slam (Frames 0 - 600)
  // Phase 2: Leaked Document with Highlighter Pen (Frames 600 - 1200)
  // Phase 3: The $588B Discrepancy Split (Frames 1200 - 1800)

  const isDocPhase = actFrame >= 600 && actFrame < 1200;
  const isSplitPhase = actFrame >= 1200;

  // Spring entry for the document
  const docSpring = spring({
    frame: Math.max(0, actFrame - 600),
    fps,
    config: { stiffness: 280, damping: 22, mass: 0.8 },
  });

  // Highlighter draw across text between frames 720 and 880
  const highlightProgress = Math.min(1, Math.max(0, (actFrame - 720) / 45));

  // Stamp slam at frame 900
  const stampSpring = spring({
    frame: Math.max(0, actFrame - 900),
    fps,
    config: { stiffness: 450, damping: 16, mass: 0.5 },
  });

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* PHASE 1: EDITORIAL HOOK QUESTION */}
      {actFrame < 600 && (
        <div style={{ maxWidth: 1200, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
          <div
            style={{
              padding: '6px 16px',
              borderRadius: 4,
              backgroundColor: 'rgba(0,0,0,0.06)',
              fontSize: 16,
              fontFamily: '"Space Mono", monospace',
              color: PALETTE.mutedText,
              letterSpacing: '0.12em',
            }}
          >
            A 12-MONTH INVESTIGATION BY DREAMS UNTOLD
          </div>

          <h1
            style={{
              fontSize: 82,
              fontWeight: 900,
              lineHeight: 1.05,
              color: PALETTE.charcoalText,
              letterSpacing: '-1.5px',
            }}
          >
            Who is actually paying for the{' '}
            <span
              style={{
                backgroundColor: PALETTE.highlighterYellow,
                padding: '4px 18px',
                borderRadius: 4,
                boxDecorationBreak: 'clone',
                WebkitBoxDecorationBreak: 'clone',
              }}
            >
              $600 Billion
            </span>{' '}
            AI buildout?
          </h1>

          <p style={{ fontSize: 24, color: PALETTE.mutedText, maxWidth: 840, lineHeight: 1.4 }}>
            Silicon Valley told Wall Street that enterprises would fund the revolution. But court filings tell a very different story.
          </p>
        </div>
      )}

      {/* PHASE 2: LEAKED DOCUMENT & HIGHLIGHTER SWEEP */}
      {isDocPhase && (
        <div
          style={{
            position: 'relative',
            width: 980,
            padding: '50px 60px',
            backgroundColor: '#FFFFFF',
            borderRadius: 6,
            boxShadow: '0 30px 80px rgba(0,0,0,0.18), 0 4px 12px rgba(0,0,0,0.08)',
            transform: `scale(${interpolate(docSpring, [0, 1], [0.85, 1])}) rotate(${interpolate(docSpring, [0, 1], [-4, -1])}deg)`,
            border: '1px solid rgba(0,0,0,0.08)',
          }}
        >
          {/* Document Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #000', paddingBottom: 16, marginBottom: 30 }}>
            <div>
              <div style={{ fontSize: 24, fontWeight: 900, fontFamily: '"Space Mono", monospace' }}>
                FEDERAL ENERGY REGULATORY COMMISSION
              </div>
              <div style={{ fontSize: 13, color: PALETTE.mutedText, fontFamily: '"Space Mono", monospace' }}>
                DOCKET NO. ER24-1928-000 · EXHIBIT B-14
              </div>
            </div>
            <div style={{ textAlign: 'right', fontFamily: '"Space Mono", monospace', fontSize: 13, color: PALETTE.stampRed, fontWeight: 800 }}>
              DEPOSITED UNDER SUBPOENA
            </div>
          </div>

          {/* Document Text Body */}
          <div style={{ fontSize: 22, lineHeight: 1.6, color: '#2B2D42', fontFamily: '"Georgia", serif' }}>
            Paragraph 14: "The capital expenditure for substation interconnection shall not be recovered from the commercial hyperscaler. Instead,{' '}
            <span
              style={{
                backgroundColor: `rgba(255, 230, 0, ${highlightProgress})`,
                padding: '2px 4px',
                borderRadius: 2,
                transition: 'background-color 0.1s linear',
                fontWeight: 700,
                color: '#000000',
              }}
            >
              100% of the transmission line upgrade costs are hereby re-allocated into the general municipal utility tariff, assessed across all residential ratepayer accounts.
            </span>
            "
          </div>

          {/* Highlighter Pen Visual Icon */}
          {highlightProgress > 0 && highlightProgress < 1 && (
            <div
              style={{
                position: 'absolute',
                left: `${350 + highlightProgress * 450}px`,
                top: 240,
                fontSize: 28,
                filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.4))',
              }}
            >
              🖊️
            </div>
          )}

          {/* Confidential Red Stamp Slam */}
          {actFrame >= 900 && (
            <div
              style={{
                position: 'absolute',
                top: 40,
                right: 80,
                padding: '12px 28px',
                border: `5px solid ${PALETTE.stampRed}`,
                color: PALETTE.stampRed,
                fontFamily: '"Space Mono", monospace',
                fontSize: 28,
                fontWeight: 900,
                letterSpacing: '0.15em',
                transform: `scale(${interpolate(stampSpring, [0, 1], [2.2, 1])}) rotate(-14deg)`,
                opacity: interpolate(stampSpring, [0, 0.3], [0, 1]),
                borderRadius: 4,
              }}
            >
              UNREDACTED EVIDENCE
            </div>
          )}
        </div>
      )}

      {/* PHASE 3: THE $588B DISCREPANCY SPLIT */}
      {isSplitPhase && (
        <div style={{ display: 'flex', gap: 60, alignItems: 'center' }}>
          {/* Card 1: What was Promised */}
          <div
            style={{
              width: 480,
              padding: '40px 44px',
              backgroundColor: '#FFFFFF',
              borderRadius: 16,
              boxShadow: '0 20px 50px rgba(0,0,0,0.08)',
              borderTop: `6px solid ${PALETTE.tapeCyan}`,
            }}
          >
            <div style={{ fontSize: 14, fontFamily: '"Space Mono", monospace', color: PALETTE.tapeCyan, fontWeight: 700 }}>
              WALL STREET PROJECTION
            </div>
            <div style={{ fontSize: 58, fontWeight: 900, color: PALETTE.charcoalText, margin: '14px 0' }}>
              $600B
            </div>
            <p style={{ fontSize: 16, color: PALETTE.mutedText, lineHeight: 1.5 }}>
              Projected 2026 enterprise software revenue from generative AI automation.
            </p>
          </div>

          <div style={{ fontSize: 44, fontWeight: 900, color: PALETTE.stampRed }}>
            VS
          </div>

          {/* Card 2: Actual Reality */}
          <div
            style={{
              width: 480,
              padding: '40px 44px',
              backgroundColor: '#FFFFFF',
              borderRadius: 16,
              boxShadow: '0 20px 50px rgba(0,0,0,0.08)',
              borderTop: `6px solid ${PALETTE.stampRed}`,
            }}
          >
            <div style={{ fontSize: 14, fontFamily: '"Space Mono", monospace', color: PALETTE.stampRed, fontWeight: 700 }}>
              ACTUAL RECORDED REVENUE
            </div>
            <div style={{ fontSize: 58, fontWeight: 900, color: PALETTE.stampRed, margin: '14px 0' }}>
              $12.4B
            </div>
            <p style={{ fontSize: 16, color: PALETTE.mutedText, lineHeight: 1.5 }}>
              Total audited annualized revenue across OpenAI, Anthropic, and Microsoft Copilot.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// ACT 2: THE VOX DATA REVEAL & FINANCIAL PIPELINE
// Frames 1800 - 3600 (1:00 - 2:00)
// ============================================================================
const Act2MoneyTrail: React.FC<{ actFrame: number; fps: number }> = ({ actFrame, fps }) => {
  // Line chart progress
  const chartSpring = spring({
    frame: actFrame,
    fps,
    config: { stiffness: 180, damping: 24 },
  });

  const chartLength = interpolate(chartSpring, [0, 1], [0, 800]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 1100, marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div style={{ fontSize: 14, fontFamily: '"Space Mono", monospace', color: PALETTE.highlighterAmber, letterSpacing: '0.1em' }}>
            FINANCIAL INTELLIGENCE REPORT // 2022 - 2026
          </div>
          <h2 style={{ fontSize: 44, fontWeight: 900, color: '#FFFFFF', marginTop: 6 }}>
            Big Tech AI Capital Expenditures vs Revenue
          </h2>
        </div>
        <div style={{ fontFamily: '"Space Mono", monospace', fontSize: 14, color: '#94A3B8' }}>
          SOURCE: GOLDMAN SACHS / BLOOMBERG DATA
        </div>
      </div>

      {/* VOX STYLE CLEAN SVG LINE & BAR CHART */}
      <div
        style={{
          width: 1100,
          height: 480,
          backgroundColor: 'rgba(255,255,255,0.03)',
          borderRadius: 20,
          border: '1px solid rgba(255,255,255,0.1)',
          position: 'relative',
          padding: 40,
        }}
      >
        {/* Y-Axis Grid Lines */}
        {[0, 150, 300, 450, 600].map((val, i) => {
          const y = 380 - (val / 600) * 320;
          return (
            <div key={i} style={{ position: 'absolute', left: 80, right: 40, top: y, borderBottom: '1px dashed rgba(255,255,255,0.1)' }}>
              <span style={{ position: 'absolute', left: -70, top: -8, fontSize: 12, fontFamily: '"Space Mono", monospace', color: '#94A3B8' }}>
                ${val}B
              </span>
            </div>
          );
        })}

        {/* Dynamic Exponential SVG Line */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={PALETTE.highlighterAmber} stopOpacity="0.3" />
              <stop offset="100%" stopColor={PALETTE.highlighterAmber} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Area Fill */}
          <path
            d="M 100 380 Q 500 340 980 80 L 980 380 Z"
            fill="url(#chartGradient)"
            opacity={chartSpring}
          />

          {/* Stroke Line */}
          <path
            d="M 100 380 Q 500 340 980 80"
            fill="none"
            stroke={PALETTE.highlighterAmber}
            strokeWidth="5"
            strokeDasharray="1000"
            strokeDashoffset={1000 - chartLength}
          />

          {/* Apex Milestone Callout */}
          {chartLength > 600 && (
            <>
              <circle cx="980" cy="80" r="8" fill={PALETTE.stampRed} stroke="#FFFFFF" strokeWidth="3" />
              <line x1="980" y1="80" x2="980" y2="30" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="4 4" />
            </>
          )}
        </svg>

        {/* Milestone Callout Box */}
        {chartLength > 600 && (
          <div
            style={{
              position: 'absolute',
              right: 60,
              top: 20,
              padding: '12px 20px',
              backgroundColor: PALETTE.stampRed,
              borderRadius: 8,
              color: '#FFFFFF',
              fontFamily: '"Space Mono", monospace',
              fontWeight: 800,
              fontSize: 16,
              boxShadow: '0 10px 25px rgba(211, 47, 47, 0.4)',
            }}
          >
            $650 BILLION PEAK CAPEX
          </div>
        )}

        {/* X-Axis Labels */}
        <div style={{ position: 'absolute', bottom: 16, left: 100, right: 60, display: 'flex', justifyContent: 'space-between', fontFamily: '"Space Mono", monospace', fontSize: 13, color: '#94A3B8' }}>
          <span>2022 (ChatGPT Launch)</span>
          <span>2023 (GPU Shortage)</span>
          <span>2024 (Data Center Rush)</span>
          <span>2025 (Nuclear Power Deals)</span>
          <span style={{ color: PALETTE.highlighterAmber, fontWeight: 700 }}>2026 (The Bubble Peak)</span>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// ACT 3: THE GEOPOLITICAL MAP & DATA CENTER ALLEY
// Frames 3600 - 5400 (2:00 - 3:00)
// ============================================================================
const Act3DataCenterAlley: React.FC<{ actFrame: number; fps: number }> = ({ actFrame, fps }) => {
  const flightSpring = spring({ frame: actFrame, fps, config: { stiffness: 120, damping: 20 } });
  const flightProgress = interpolate(flightSpring, [0, 1], [0, 1]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div
        style={{
          width: 1200,
          height: 600,
          borderRadius: 24,
          backgroundColor: '#0F172A',
          border: '1.5px solid rgba(255,255,255,0.15)',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
        }}
      >
        {/* Topographic Contour Lines Texture */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.15 }}>
          <ellipse cx="600" cy="300" rx="500" ry="240" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="5 5" />
          <ellipse cx="600" cy="300" rx="380" ry="180" fill="none" stroke="#FFFFFF" strokeWidth="1" />
          <ellipse cx="600" cy="300" rx="240" ry="110" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="3 3" />
        </svg>

        {/* Header HUD */}
        <div style={{ position: 'absolute', top: 30, left: 40, zIndex: 10 }}>
          <div style={{ fontSize: 13, fontFamily: '"Space Mono", monospace', color: PALETTE.highlighterAmber, letterSpacing: '0.12em' }}>
            GLOBAL SUPPLY CHAIN TELEMETRY // SILICON TO POWER
          </div>
          <div style={{ fontSize: 32, fontWeight: 900, color: '#FFFFFF', marginTop: 4 }}>
            The 8,000-Mile Hardware Route to Northern Virginia
          </div>
        </div>

        {/* Animated Flight Arc */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          <path
            d="M 220 400 Q 580 120 960 380"
            fill="none"
            stroke={PALETTE.tapeCyan}
            strokeWidth="4"
            strokeDasharray="10 6"
          />

          {/* Node 1: TSMC Taiwan */}
          <circle cx="220" cy="400" r="10" fill={PALETTE.tapeCyan} />
          <circle cx="220" cy="400" r="22" fill="none" stroke={PALETTE.tapeCyan} opacity="0.4" />

          {/* Node 2: Data Center Alley, Virginia */}
          <circle cx="960" cy="380" r="12" fill={PALETTE.stampRed} />
          <circle cx="960" cy="380" r="28" fill="none" stroke={PALETTE.stampRed} opacity="0.4" />
        </svg>

        {/* Node Labels */}
        <div style={{ position: 'absolute', left: 140, top: 430, fontFamily: '"Space Mono", monospace' }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#FFFFFF' }}>TSMC FAB 18 // TAIWAN</div>
          <div style={{ fontSize: 12, color: '#94A3B8' }}>3nm CoWoS Silicon Foundry</div>
        </div>

        <div style={{ position: 'absolute', right: 100, top: 410, fontFamily: '"Space Mono", monospace', textAlign: 'right' }}>
          <div style={{ fontSize: 18, fontWeight: 900, color: PALETTE.highlighterAmber }}>
            LOUDOUN COUNTY, VIRGINIA
          </div>
          <div style={{ fontSize: 13, color: '#FFFFFF', marginTop: 4 }}>
            "Data Center Alley" · 70% of World Internet Traffic
          </div>
          <div style={{ fontSize: 13, color: PALETTE.stampRed, fontWeight: 700, marginTop: 4 }}>
            GRID LOAD: 2,800 MEGAWATTS CONSUMPTION
          </div>
        </div>

        {/* Goldman Sachs Leaked Quote Lower Third */}
        <div
          style={{
            position: 'absolute',
            bottom: 30,
            left: 40,
            right: 40,
            padding: '20px 30px',
            borderRadius: 12,
            backgroundColor: 'rgba(255,255,255,0.06)',
            backdropFilter: 'blur(20px)',
            borderLeft: `5px solid ${PALETTE.highlighterAmber}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontSize: 18, fontStyle: 'italic', color: '#FFFFFF', maxWidth: 880 }}>
            "AI isn't designed to solve complex problems yet. At $1 trillion to build out, what is the $1 trillion problem it is solving?"
          </div>
          <div style={{ fontFamily: '"Space Mono", monospace', fontSize: 12, color: PALETTE.highlighterAmber, textAlign: 'right' }}>
            — JIM COVELLO, HEAD OF GLOBAL EQUITY RESEARCH
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// ACT 4: THE FLYWHEEL MECHANISM & MASTER SUBSCRIBE CARD
// Frames 5400 - 7200 (3:00 - 4:00)
// ============================================================================
const Act4FlywheelAndSubscribe: React.FC<{ actFrame: number; fps: number }> = ({ actFrame, fps }) => {
  // Show subscribe conversion card in second half of the minute (Frames 900 - 1800)
  const isSubscribePhase = actFrame >= 900;

  // Animated cursor flying in to click subscribe
  const cursorSpring = spring({
    frame: Math.max(0, actFrame - 1050),
    fps,
    config: { stiffness: 280, damping: 20 },
  });
  const cursorX = interpolate(cursorSpring, [0, 1], [300, 30]);
  const cursorY = interpolate(cursorSpring, [0, 1], [250, 15]);

  const isClicked = actFrame >= 1150;
  const subCount = isClicked ? '1,428,501' : '1,428,500';

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {!isSubscribePhase ? (
        // FLYWHEEL 3-STAGE MECHANISM
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 14, fontFamily: '"Space Mono", monospace', color: PALETTE.stampRed, letterSpacing: '0.12em' }}>
              HOW THE ILLUSION SUSTAINS ITSELF
            </div>
            <h2 style={{ fontSize: 48, fontWeight: 900, color: PALETTE.charcoalText, marginTop: 8 }}>
              The 3-Step Infinite Capex Flywheel
            </h2>
          </div>

          <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
            {[
              { num: '01', title: 'Debt-Financed Capex', desc: 'Hyperscalers issue $50B bonds to buy Nvidia accelerators.' },
              { num: '02', title: 'Accounting Depreciation', desc: 'Hardware depreciated over 6 years despite becoming obsolete in 18 months.' },
              { num: '03', title: 'Utility Cost Shift', desc: 'Substation & grid upgrades billed directly to municipal taxpayers.' },
            ].map((step, idx) => (
              <div
                key={idx}
                style={{
                  width: 340,
                  padding: '36px 30px',
                  backgroundColor: '#FFFFFF',
                  borderRadius: 16,
                  boxShadow: '0 20px 50px rgba(0,0,0,0.06)',
                  borderTop: `5px solid ${idx === 2 ? PALETTE.stampRed : PALETTE.charcoalText}`,
                }}
              >
                <div style={{ fontSize: 32, fontWeight: 900, fontFamily: '"Space Mono", monospace', color: PALETTE.stampRed }}>
                  {step.num}
                </div>
                <div style={{ fontSize: 22, fontWeight: 800, margin: '12px 0', color: PALETTE.charcoalText }}>
                  {step.title}
                </div>
                <div style={{ fontSize: 15, color: PALETTE.mutedText, lineHeight: 1.5 }}>
                  {step.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // MASTERPIECE YOUTUBE SUBSCRIBE CARD
        <div
          style={{
            position: 'relative',
            width: 720,
            padding: '36px 44px',
            backgroundColor: '#FFFFFF',
            borderRadius: 24,
            boxShadow: '0 30px 80px rgba(0,0,0,0.12)',
            border: '1.5px solid rgba(0,0,0,0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Channel Avatar & Stats */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                backgroundColor: PALETTE.charcoalText,
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 26,
                fontWeight: 900,
                fontFamily: '"Space Mono", monospace',
                boxShadow: '0 6px 16px rgba(0,0,0,0.2)',
              }}
            >
              DU
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 24, fontWeight: 900, color: PALETTE.charcoalText }}>
                  Dreams Untold
                </span>
                <span style={{ fontSize: 18, color: PALETTE.tapeCyan }}>✓</span>
              </div>
              <div style={{ fontSize: 14, color: PALETTE.mutedText, fontFamily: '"Space Mono", monospace', marginTop: 4 }}>
                {subCount} Subscribers · Original Investigations
              </div>
            </div>
          </div>

          {/* Interactive Subscribe & Bell Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                padding: '14px 28px',
                borderRadius: 30,
                backgroundColor: isClicked ? 'rgba(0,0,0,0.06)' : PALETTE.stampRed,
                color: isClicked ? PALETTE.charcoalText : '#FFFFFF',
                fontFamily: '"Space Mono", monospace',
                fontSize: 15,
                fontWeight: 800,
                boxShadow: isClicked ? 'none' : '0 8px 24px rgba(211, 47, 47, 0.35)',
                transform: `scale(${isClicked ? 0.96 : 1})`,
                transition: 'all 0.15s ease',
              }}
            >
              {isClicked ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}
            </div>

            {/* Bell icon */}
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                backgroundColor: 'rgba(0,0,0,0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
                transform: isClicked ? `rotate(${Math.sin(actFrame * 0.4) * 15}deg)` : 'none',
              }}
            >
              🔔
            </div>
          </div>

          {/* Animated SVG Cursor */}
          <svg
            style={{
              position: 'absolute',
              right: 60,
              bottom: 10,
              transform: `translate(${cursorX}px, ${cursorY}px)`,
              width: 42,
              height: 42,
              zIndex: 10,
              filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.4))',
              pointerEvents: 'none',
            }}
            viewBox="0 0 24 24"
          >
            <path d="M3 3l7 18 3-7 7-3L3 3z" fill="#000000" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// ACT 5: THE DETECTIVE EVIDENCE BOARD & VIRAL CLIMAX
// Frames 7200 - 9000 (4:00 - 5:00)
// ============================================================================
const Act5EvidenceBoardAndOutro: React.FC<{ actFrame: number; fps: number }> = ({ actFrame, fps }) => {
  const isFinalOutro = actFrame >= 1200;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {!isFinalOutro ? (
        // EVIDENCE CORKBOARD WITH RED STRING CONNECTIONS
        <div style={{ position: 'relative', width: 1100, height: 560 }}>
          {/* Red Connecting String SVG Lines */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1 }}>
            <line x1="220" y1="180" x2="550" y2="340" stroke={PALETTE.stampRed} strokeWidth="3" strokeDasharray="6 4" />
            <line x1="550" y1="340" x2="880" y2="180" stroke={PALETTE.stampRed} strokeWidth="3" strokeDasharray="6 4" />
          </svg>

          {/* Evidence Pin 1 */}
          <div
            style={{
              position: 'absolute',
              left: 80,
              top: 60,
              width: 320,
              padding: '24px 28px',
              backgroundColor: '#FFFFFF',
              borderRadius: 8,
              boxShadow: '0 15px 40px rgba(0,0,0,0.12)',
              transform: 'rotate(-4deg)',
              zIndex: 2,
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: PALETTE.stampRed, margin: '0 auto 12px' }} />
            <div style={{ fontSize: 13, fontFamily: '"Space Mono", monospace', color: PALETTE.stampRed, fontWeight: 800 }}>
              EXHIBIT A: CAPEX
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, marginTop: 4, color: PALETTE.charcoalText }}>
              $650B Committed Hardware Contracts
            </div>
          </div>

          {/* Evidence Pin 2: Center Synthesis */}
          <div
            style={{
              position: 'absolute',
              left: 400,
              top: 260,
              width: 340,
              padding: '28px 32px',
              backgroundColor: PALETTE.highlighterYellow,
              borderRadius: 8,
              boxShadow: '0 20px 50px rgba(0,0,0,0.15)',
              transform: 'rotate(2deg)',
              zIndex: 3,
            }}
          >
            <div style={{ width: 16, height: 16, borderRadius: '50%', backgroundColor: '#000000', margin: '0 auto 12px' }} />
            <div style={{ fontSize: 13, fontFamily: '"Space Mono", monospace', color: '#000000', fontWeight: 900 }}>
              THE CORE CONVERGENCE
            </div>
            <div style={{ fontSize: 20, fontWeight: 900, marginTop: 4, color: '#000000' }}>
              Utilities Are Legally Subsidizing Tech Debt
            </div>
          </div>

          {/* Evidence Pin 3 */}
          <div
            style={{
              position: 'absolute',
              right: 80,
              top: 60,
              width: 320,
              padding: '24px 28px',
              backgroundColor: '#FFFFFF',
              borderRadius: 8,
              boxShadow: '0 15px 40px rgba(0,0,0,0.12)',
              transform: 'rotate(5deg)',
              zIndex: 2,
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: PALETTE.stampRed, margin: '0 auto 12px' }} />
            <div style={{ fontSize: 13, fontFamily: '"Space Mono", monospace', color: PALETTE.stampRed, fontWeight: 800 }}>
              EXHIBIT C: THE BILL
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, marginTop: 4, color: PALETTE.charcoalText }}>
              +28% Average Rise in Residential Electric Bills
            </div>
          </div>
        </div>
      ) : (
        // MASTER YOUTUBE END SCREEN WITH DEDICATED VIDEO RECTANGLES
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36, width: 1100 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 14, fontFamily: '"Space Mono", monospace', color: PALETTE.stampRed, letterSpacing: '0.15em' }}>
              THANK YOU FOR WATCHING
            </div>
            <h2 style={{ fontSize: 44, fontWeight: 900, color: PALETTE.charcoalText, marginTop: 6 }}>
              The Story Doesn't End Here
            </h2>
          </div>

          <div style={{ display: 'flex', gap: 40, alignItems: 'center' }}>
            {/* Suggested Next Video Box */}
            <div
              style={{
                width: 480,
                height: 270,
                borderRadius: 16,
                backgroundColor: '#FFFFFF',
                border: '2px dashed rgba(0,0,0,0.2)',
                boxShadow: '0 15px 40px rgba(0,0,0,0.06)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <div style={{ fontSize: 32 }}>▶️</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: PALETTE.charcoalText }}>
                UP NEXT: THE SECRET DATA CENTER WAR
              </div>
              <div style={{ fontSize: 12, fontFamily: '"Space Mono", monospace', color: PALETTE.mutedText }}>
                RECOMMENDED DOCUMENTARY
              </div>
            </div>

            {/* Subscribe Circle Framing Zone */}
            <div
              style={{
                width: 220,
                height: 220,
                borderRadius: '50%',
                border: `3px solid ${PALETTE.stampRed}`,
                backgroundColor: '#FFFFFF',
                boxShadow: '0 15px 40px rgba(0,0,0,0.08)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <div style={{ fontSize: 36, fontWeight: 900, fontFamily: '"Space Mono", monospace', color: PALETTE.charcoalText }}>
                DU
              </div>
              <div style={{ fontSize: 12, fontFamily: '"Space Mono", monospace', color: PALETTE.stampRed, fontWeight: 800 }}>
                SUBSCRIBE
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
