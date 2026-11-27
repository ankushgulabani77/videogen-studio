import React from 'react';
import {
  AbsoluteFill,
  Video,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from 'remotion';
import { ChartOverlayWrapper } from './ChartOverlayWrapper';

// ── Design tokens ───────────────────────────────────────────────────────────
const TEAL   = '#38d9c0';
const RED    = '#e85d5d';
const GOLD   = '#f4c542';
const WHITE  = '#f0f4f8';
const DIM    = '#6a8096';
const DIMMER = '#2e3f50';
const FONT   = '"Inter", "Helvetica Neue", "Segoe UI", Arial, sans-serif';

// ── Shared micro-components ─────────────────────────────────────────────────
const Citation: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: 'absolute', bottom: 90, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 18, color: '#304455', letterSpacing: 0.3 }}>
    {text}
  </div>
);

const ChartLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ fontFamily: FONT, fontSize: 22, fontWeight: 500, color: TEAL, letterSpacing: 6, textTransform: 'uppercase' as const, marginBottom: 24, textAlign: 'center' as const }}>
    {children}
  </div>
);

// ── 1. DRUG COST CHART ──────────────────────────────────────────────────────
export const DrugCostChart: React.FC<{ durationFrames: number; backgroundVideo?: string }> = ({ durationFrames, backgroundVideo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 90, stiffness: 120, mass: 0.8 }, durationInFrames: Math.floor(durationFrames * 0.65) });
  const cost  = (p * 2.31).toFixed(2);
  const years = (p * 12.5).toFixed(1);

  return (
    <ChartOverlayWrapper backgroundVideo={backgroundVideo}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <ChartLabel>The Cost of Getting It Wrong</ChartLabel>
        <div style={{ display: 'flex', gap: 120, alignItems: 'flex-start' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: FONT, fontSize: 18, color: DIM, letterSpacing: 3, marginBottom: 12 }}>Avg. Development Cost</div>
            <div style={{ fontFamily: FONT, fontSize: 110, fontWeight: 800, color: RED, lineHeight: 1 }}>
              ${cost}<span style={{ fontSize: 52 }}>B</span>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 22, color: DIM, marginTop: 10 }}>per approved drug</div>
          </div>
          <div style={{ width: 2, height: 180, background: DIMMER, alignSelf: 'center' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: FONT, fontSize: 18, color: DIM, letterSpacing: 3, marginBottom: 12 }}>Avg. Timeline</div>
            <div style={{ fontFamily: FONT, fontSize: 110, fontWeight: 800, color: RED, lineHeight: 1 }}>
              {years}<span style={{ fontSize: 52 }}>yr</span>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 22, color: DIM, marginTop: 10 }}>lab → hospital</div>
          </div>
        </div>
        <Citation text="Sources: DiMasi et al., J Health Econ (2016); Lancet Oncology (2023)" />
      </div>
    </ChartOverlayWrapper>
  );
};

// ── 2. PROTEIN COUNT CHART ──────────────────────────────────────────────────
export const ProteinCountChart: React.FC<{ durationFrames: number; backgroundVideo?: string }> = ({ durationFrames, backgroundVideo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scaleIn = spring({ frame, fps, config: { damping: 100, stiffness: 140, mass: 0.9 } });
  const barP    = interpolate(frame, [20, Math.floor(durationFrames * 0.65)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <ChartOverlayWrapper backgroundVideo={backgroundVideo}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <ChartLabel>50 Years of Human Science</ChartLabel>
        <div style={{ transform: `scale(${0.7 + 0.3 * scaleIn})`, textAlign: 'center' }}>
          <div style={{ fontFamily: FONT, fontSize: 160, fontWeight: 900, color: WHITE, lineHeight: 1, letterSpacing: -4 }}>170,000</div>
          <div style={{ fontFamily: FONT, fontSize: 28, color: DIM, letterSpacing: 2, marginTop: 8 }}>Proteins mapped by hand in 50 years</div>
        </div>
        <div style={{ marginTop: 40, width: 900 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontFamily: FONT, fontSize: 18, color: DIM }}>X-ray crystallography + cryo-EM (human effort)</span>
            <span style={{ fontFamily: FONT, fontSize: 18, color: RED }}>170,000 / 200,000,000+</span>
          </div>
          <div style={{ width: '100%', height: 14, background: DIMMER, borderRadius: 7, overflow: 'hidden' }}>
            <div style={{ width: `${Math.max(barP * 0.085, 0.001)}%`, height: '100%', background: `linear-gradient(90deg, ${RED}, #c04040)`, borderRadius: 7 }} />
          </div>
          <div style={{ fontFamily: FONT, fontSize: 17, color: DIMMER, marginTop: 8, textAlign: 'right' }}>0.085% of known proteins — the wall</div>
        </div>
        <Citation text="Sources: wwPDB (2022); Jumper et al., Nature (2021)" />
      </div>
    </ChartOverlayWrapper>
  );
};

// ── 3. ALPHAFOLD IMPACT CARD ────────────────────────────────────────────────
export const AlphaFoldImpactCard: React.FC<{ durationFrames: number; backgroundVideo?: string }> = ({ durationFrames, backgroundVideo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const row1 = spring({ frame: frame - 8,  fps, config: { damping: 100, stiffness: 140 }, durationInFrames: 35, delay: 8 });
  const row2 = spring({ frame: frame - 35, fps, config: { damping: 100, stiffness: 120 }, durationInFrames: Math.floor(durationFrames * 0.7), delay: 35 });
  const BAR_MAX = 860;

  return (
    <ChartOverlayWrapper backgroundVideo={backgroundVideo}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', padding: '0 140px', width: '100%' }}>
        <ChartLabel>The AlphaFold Breakthrough</ChartLabel>
        <div style={{ opacity: Math.min(1, row1 + 0.02), marginBottom: 32, width: '100%' }}>
          <div style={{ fontFamily: FONT, fontSize: 20, color: DIM, letterSpacing: 3, marginBottom: 10 }}>50 Years (Human Science)</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <div style={{ width: Math.max(Math.floor(BAR_MAX * 0.0008 * row1), 6), height: 48, background: RED, borderRadius: 4 }} />
            <div style={{ fontFamily: FONT, fontSize: 38, fontWeight: 700, color: RED }}>170,000</div>
            <div style={{ fontFamily: FONT, fontSize: 22, color: DIM }}>structures</div>
          </div>
        </div>
        <div style={{ opacity: Math.min(1, row2 + 0.02), width: '100%' }}>
          <div style={{ fontFamily: FONT, fontSize: 20, color: TEAL, letterSpacing: 3, marginBottom: 10 }}>AlphaFold · ~48 Hours</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <div style={{ width: Math.floor(BAR_MAX * row2), height: 48, background: `linear-gradient(90deg, ${TEAL}, #20a896)`, borderRadius: 4 }} />
            <div style={{ fontFamily: FONT, fontSize: 38, fontWeight: 700, color: TEAL, whiteSpace: 'nowrap' as const }}>
              {Math.floor(row2 * 214_000_000).toLocaleString()}
            </div>
            <div style={{ fontFamily: FONT, fontSize: 22, color: DIM }}>structures</div>
          </div>
        </div>
        <Citation text="Sources: Jumper et al., Nature (2021); DeepMind AlphaFold Release (2022)" />
      </div>
    </ChartOverlayWrapper>
  );
};

// ── 4. NOBEL CARD (breather → card) ────────────────────────────────────────
export const NobelCard: React.FC<{ durationFrames: number; backgroundVideo?: string }> = ({ durationFrames, backgroundVideo }) => {
  const frame = useCurrentFrame();
  const op    = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const scale = interpolate(frame, [0, 25], [0.92, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <ChartOverlayWrapper backgroundVideo={backgroundVideo}>
      <div style={{ opacity: op, transform: `scale(${scale})`, textAlign: 'center' }}>
        <div style={{ fontFamily: FONT, fontSize: 22, color: GOLD, letterSpacing: 8, marginBottom: 20 }}>The Nobel Prize in Chemistry</div>
        <div style={{ width: 200, height: 3, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`, margin: '0 auto 28px' }} />
        <div style={{ fontFamily: FONT, fontSize: 200, fontWeight: 900, color: WHITE, lineHeight: 0.85, letterSpacing: -8 }}>2024</div>
        <div style={{ width: 300, height: 2, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`, margin: '28px auto 28px' }} />
        <div style={{ fontFamily: FONT, fontSize: 40, fontWeight: 600, color: WHITE, marginBottom: 12 }}>Demis Hassabis · John Jumper</div>
        <div style={{ fontFamily: FONT, fontSize: 24, color: DIM, marginBottom: 8 }}>Google DeepMind</div>
        <div style={{ fontFamily: FONT, fontSize: 22, color: DIM, fontStyle: 'italic' }}>"For the computational prediction of protein structures"</div>
      </div>
      <Citation text="Source: Royal Swedish Academy of Sciences (Oct 9, 2024)" />
    </ChartOverlayWrapper>
  );
};

// ── 5. TIMELINE COLLAPSE (3y → 21d) ────────────────────────────────────────
export const TimelineCollapse: React.FC<{ durationFrames: number; backgroundVideo?: string }> = ({ durationFrames, backgroundVideo }) => {
  const frame = useCurrentFrame();
  const traditional = interpolate(frame, [10, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const aiBar       = interpolate(frame, [50, Math.floor(durationFrames * 0.72)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const FULL_W = 820;

  return (
    <ChartOverlayWrapper backgroundVideo={backgroundVideo}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <ChartLabel>Drug Design Timeline Compressed</ChartLabel>
        <div style={{ width: FULL_W + 200 }}>
          <div style={{ opacity: traditional, marginBottom: 44 }}>
            <div style={{ fontFamily: FONT, fontSize: 20, color: DIM, letterSpacing: 3, marginBottom: 12 }}>Traditional Pharma</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{ width: FULL_W * traditional, height: 52, background: `linear-gradient(90deg, #8b2020, ${RED})`, borderRadius: 6 }} />
              <div style={{ fontFamily: FONT, fontSize: 44, fontWeight: 800, color: RED, whiteSpace: 'nowrap' as const }}>~3 YEARS</div>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONT, fontSize: 20, color: TEAL, letterSpacing: 3, marginBottom: 12 }}>Isomorphic AI (2026)</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{ width: Math.max(FULL_W * aiBar * (21 / 1095), 6), height: 52, background: `linear-gradient(90deg, #20a896, ${TEAL})`, borderRadius: 6 }} />
              <div style={{ fontFamily: FONT, fontSize: 44, fontWeight: 800, color: TEAL, whiteSpace: 'nowrap' as const }}>21 DAYS</div>
            </div>
          </div>
        </div>
        <Citation text="Source: Isomorphic Labs (2026) · Phase I submission" />
      </div>
    </ChartOverlayWrapper>
  );
};

// ── 6. BIAS PIE CHART ───────────────────────────────────────────────────────
export const BiasPieChart: React.FC<{ durationFrames: number; backgroundVideo?: string }> = ({ durationFrames, backgroundVideo }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [10, Math.floor(durationFrames * 0.6)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const SIZE = 340, r = SIZE / 2 - 20, cx = SIZE / 2, cy = SIZE / 2;
  const westernAngle = p * 0.70 * 2 * Math.PI;
  const x1 = cx + r * Math.sin(westernAngle);
  const y1 = cy - r * Math.cos(westernAngle);
  const largeArc = westernAngle > Math.PI ? 1 : 0;

  return (
    <ChartOverlayWrapper backgroundVideo={backgroundVideo}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <ChartLabel>Who Is AI Actually Trained On?</ChartLabel>
        <div style={{ display: 'flex', alignItems: 'center', gap: 80 }}>
          <svg width={SIZE} height={SIZE}>
            <circle cx={cx} cy={cy} r={r} fill={TEAL} opacity={0.9} />
            {p > 0 && <path d={`M ${cx} ${cy} L ${cx} ${cy - r} A ${r} ${r} 0 ${largeArc} 1 ${x1} ${y1} Z`} fill="#2a3a50" opacity={0.95} />}
            <text x={cx - 8}  y={cy + 80}  textAnchor="middle" fill={TEAL}     fontSize={22} fontFamily={FONT} fontWeight="700">30%</text>
            <text x={cx - 8}  y={cy + 100} textAnchor="middle" fill={TEAL}     fontSize={14} fontFamily={FONT}>Global South</text>
            <text x={cx - 30} y={cy - 30}  textAnchor="middle" fill="#6a8096"  fontSize={22} fontFamily={FONT} fontWeight="700">70%</text>
            <text x={cx - 30} y={cy - 10}  textAnchor="middle" fill="#6a8096"  fontSize={14} fontFamily={FONT}>Western</text>
          </svg>
          <div>
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontFamily: FONT, fontSize: 80, fontWeight: 900, color: RED, lineHeight: 1 }}>70%</div>
              <div style={{ fontFamily: FONT, fontSize: 22, color: WHITE, marginTop: 4 }}>of AI medical training data</div>
              <div style={{ fontFamily: FONT, fontSize: 22, color: DIM }}>represents Western patients</div>
            </div>
            <div>
              <div style={{ fontFamily: FONT, fontSize: 44, fontWeight: 700, color: TEAL }}>30%</div>
              <div style={{ fontFamily: FONT, fontSize: 22, color: WHITE }}>covers the rest of the world</div>
              <div style={{ fontFamily: FONT, fontSize: 22, color: DIM }}>incl. 5.5 billion people</div>
            </div>
          </div>
        </div>
        <Citation text="Sources: WHO Digital Health (2021); Obermeyer et al., Science (2019)" />
      </div>
    </ChartOverlayWrapper>
  );
};

// ── 7. SENSITIVITY CHART (India) ────────────────────────────────────────────
export const SensitivityChart: React.FC<{ durationFrames: number; backgroundVideo?: string }> = ({ durationFrames, backgroundVideo }) => {
  const frame = useCurrentFrame();
  const p1 = interpolate(frame, [8,  Math.floor(durationFrames * 0.45)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const p2 = interpolate(frame, [Math.floor(durationFrames * 0.35), Math.floor(durationFrames * 0.75)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <ChartOverlayWrapper backgroundVideo={backgroundVideo}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <ChartLabel>India's Sovereign AI Breakthrough</ChartLabel>
        <div style={{ display: 'flex', gap: 120, alignItems: 'flex-start' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: FONT, fontSize: 18, color: DIM, letterSpacing: 3, marginBottom: 12 }}>Patient Scans</div>
            <div style={{ fontFamily: FONT, fontSize: 100, fontWeight: 900, color: WHITE, lineHeight: 1 }}>{Math.floor(p1 * 60000).toLocaleString()}</div>
            <div style={{ fontFamily: FONT, fontSize: 24, color: DIM, marginTop: 8 }}>Indian cancer cases</div>
            <div style={{ fontFamily: FONT, fontSize: 20, color: DIMMER, marginTop: 4 }}>Tata Memorial + IIT Bombay</div>
          </div>
          <div style={{ width: 2, height: 220, background: DIMMER, alignSelf: 'center' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: FONT, fontSize: 18, color: TEAL, letterSpacing: 3, marginBottom: 12 }}>Diagnostic Sensitivity</div>
            <div style={{ fontFamily: FONT, fontSize: 100, fontWeight: 900, color: TEAL, lineHeight: 1 }}>{'>'}{(p2 * 91.0).toFixed(0)}%</div>
            <div style={{ fontFamily: FONT, fontSize: 24, color: WHITE, marginTop: 8 }}>for South Asian genetics</div>
            <div style={{ fontFamily: FONT, fontSize: 20, color: DIM, marginTop: 4 }}>indigenous model performance</div>
          </div>
        </div>
        <Citation text="Source: ICMR NCRP + Tata Memorial Centre (2025)" />
      </div>
    </ChartOverlayWrapper>
  );
};

// ── 8. SURVIVAL GAUGE (3.2%) ────────────────────────────────────────────────
export const SurvivalGaugeChart: React.FC<{ durationFrames: number; backgroundVideo?: string }> = ({ durationFrames, backgroundVideo }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [10, Math.floor(durationFrames * 0.6)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const target = 3.2;
  const gaugeRange = 260;
  const startDeg = -130;
  const angle = (p * target) / 100;
  const needleDeg = startDeg + angle * gaugeRange;
  const needleRad = (needleDeg * Math.PI) / 180;
  const R = 200, cx = 300, cy = 290;
  const arcEnd    = startDeg + p * (target / 100) * gaugeRange;
  const arcEndRad = (arcEnd * Math.PI) / 180;

  return (
    <ChartOverlayWrapper backgroundVideo={backgroundVideo}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <ChartLabel>Late-Stage Pancreatic Cancer</ChartLabel>
        <div style={{ display: 'flex', alignItems: 'center', gap: 80 }}>
          <svg width={600} height={380}>
            <path d={`M ${cx + R * Math.cos((-130 * Math.PI) / 180)} ${cy + R * Math.sin((-130 * Math.PI) / 180)} A ${R} ${R} 0 1 1 ${cx + R * Math.cos((130 * Math.PI) / 180)} ${cy + R * Math.sin((130 * Math.PI) / 180)}`} fill="none" stroke={DIMMER} strokeWidth={24} strokeLinecap="round" />
            {p > 0 && <path d={`M ${cx + R * Math.cos((-130 * Math.PI) / 180)} ${cy + R * Math.sin((-130 * Math.PI) / 180)} A ${R} ${R} 0 0 1 ${cx + R * Math.cos(arcEndRad)} ${cy + R * Math.sin(arcEndRad)}`} fill="none" stroke={RED} strokeWidth={24} strokeLinecap="round" />}
            <line x1={cx} y1={cy} x2={cx + (R - 30) * Math.cos(needleRad)} y2={cy + (R - 30) * Math.sin(needleRad)} stroke={RED} strokeWidth={6} strokeLinecap="round" />
            <circle cx={cx} cy={cy} r={16} fill={RED} />
            <text x={cx + R * Math.cos((-130 * Math.PI) / 180) - 20} y={cy + R * Math.sin((-130 * Math.PI) / 180) + 20} fill={DIM} fontSize={18} fontFamily={FONT}>0%</text>
            <text x={cx + R * Math.cos((130 * Math.PI) / 180) - 10} y={cy + R * Math.sin((130 * Math.PI) / 180) + 20} fill={DIM} fontSize={18} fontFamily={FONT}>100%</text>
            <text x={cx} y={cy + 60}  textAnchor="middle" fill={RED} fontSize={72}  fontWeight="900" fontFamily={FONT}>{(p * target).toFixed(1)}%</text>
            <text x={cx} y={cy + 95}  textAnchor="middle" fill={DIM} fontSize={20}  fontFamily={FONT}>5-year survival rate</text>
          </svg>
          <div>
            <div style={{ fontFamily: FONT, fontSize: 26, color: WHITE, lineHeight: 1.5, maxWidth: 380 }}>
              Found in <span style={{ color: RED, fontWeight: 700 }}>Stage IV</span><br />when visible on CT/MRI
            </div>
            <div style={{ fontFamily: FONT, fontSize: 22, color: DIM, marginTop: 24, lineHeight: 1.6, maxWidth: 380 }}>
              By the time a tumor is large enough to see — the war is already lost for most patients.
            </div>
          </div>
        </div>
        <Citation text="Source: American Cancer Society (2026)" />
      </div>
    </ChartOverlayWrapper>
  );
};

// ── 9. LIQUID BIOPSY REVEAL (24 months / 2 years) ────────────────────────────
export const LiquidBiopsyReveal: React.FC<{ durationFrames: number; backgroundVideo?: string }> = ({ durationFrames, backgroundVideo }) => {
  const frame = useCurrentFrame();
  const count    = interpolate(frame, [10, Math.floor(durationFrames * 0.65)], [0, 24], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const lineP    = interpolate(frame, [20, Math.floor(durationFrames * 0.75)], [0, 1],  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const ctOpacity = interpolate(frame, [Math.floor(durationFrames * 0.55), Math.floor(durationFrames * 0.8)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <ChartOverlayWrapper backgroundVideo={backgroundVideo}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <ChartLabel>The Lead Time Advantage</ChartLabel>
        <div style={{ fontFamily: FONT, fontSize: 200, fontWeight: 900, color: TEAL, lineHeight: 1, letterSpacing: -6 }}>{Math.floor(count)}</div>
        <div style={{ fontFamily: FONT, fontSize: 36, color: WHITE, letterSpacing: 4, marginTop: -8, marginBottom: 48 }}>MONTHS EARLY WARNING</div>
        <div style={{ width: 900, position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontFamily: FONT, fontSize: 20, color: TEAL }}>Liquid biopsy detects tumor DNA</span>
            <span style={{ fontFamily: FONT, fontSize: 20, color: RED, opacity: ctOpacity }}>CT scan finally sees tumor ▶</span>
          </div>
          <div style={{ height: 12, background: DIMMER, borderRadius: 6, overflow: 'hidden' }}>
            <div style={{ width: `${lineP * 100}%`, height: '100%', background: `linear-gradient(90deg, ${TEAL}, #20c0a0)`, borderRadius: 6 }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
            <span style={{ fontFamily: FONT, fontSize: 18, color: DIM }}>Month 0</span>
            <span style={{ fontFamily: FONT, fontSize: 18, color: DIM }}>Month 8</span>
            <span style={{ fontFamily: FONT, fontSize: 18, color: DIM }}>Month 16</span>
            <span style={{ fontFamily: FONT, fontSize: 18, color: RED }}>Month 24 ← avg CT detection</span>
          </div>
        </div>
        <Citation text="Sources: NEJM Evidence (2024); Annals of Oncology (2023)" />
      </div>
    </ChartOverlayWrapper>
  );
};

// ── 10. SURVIVAL BAR CHART (breather → bars) ────────────────────────────────
export const SurvivalBarChart: React.FC<{ durationFrames: number; backgroundVideo?: string }> = ({ durationFrames, backgroundVideo }) => {
  const frame = useCurrentFrame();
  const p1  = interpolate(frame, [10, 45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const p2  = interpolate(frame, [35, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const BAR_H = 56, SCALE = 8.5;

  return (
    <ChartOverlayWrapper backgroundVideo={backgroundVideo}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <ChartLabel>Early Detection Changes Everything</ChartLabel>
        <div style={{ width: 1100 }}>
          <div style={{ marginBottom: 44 }}>
            <div style={{ fontFamily: FONT, fontSize: 22, color: WHITE, letterSpacing: 2, marginBottom: 16 }}>LUNG — 5-Year Survival</div>
            <div style={{ display: 'flex', flexDirection: 'column' as const, gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ width: 220, fontFamily: FONT, fontSize: 18, color: DIM, textAlign: 'right' as const }}>Without early AI</div>
                <div style={{ width: 5 * SCALE, height: BAR_H, background: RED, borderRadius: 4 }} />
                <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 700, color: RED }}>5%</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ width: 220, fontFamily: FONT, fontSize: 18, color: TEAL, textAlign: 'right' as const }}>With AI liquid biopsy</div>
                <div style={{ width: p1 * 59.8 * SCALE, height: BAR_H, background: `linear-gradient(90deg, #20a896, ${TEAL})`, borderRadius: 4 }} />
                <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 700, color: TEAL }}>{(p1 * 59.8).toFixed(1)}%</div>
              </div>
            </div>
          </div>
          <div style={{ width: '100%', height: 1, background: DIMMER, marginBottom: 36 }} />
          <div>
            <div style={{ fontFamily: FONT, fontSize: 22, color: WHITE, letterSpacing: 2, marginBottom: 16 }}>COLORECTAL — 5-Year Survival</div>
            <div style={{ display: 'flex', flexDirection: 'column' as const, gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ width: 220, fontFamily: FONT, fontSize: 18, color: DIM, textAlign: 'right' as const }}>Without early AI</div>
                <div style={{ width: 14 * SCALE, height: BAR_H, background: RED, borderRadius: 4 }} />
                <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 700, color: RED }}>14%</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ width: 220, fontFamily: FONT, fontSize: 18, color: TEAL, textAlign: 'right' as const }}>With AI liquid biopsy</div>
                <div style={{ width: p2 * 91 * SCALE, height: BAR_H, background: `linear-gradient(90deg, #20a896, ${TEAL})`, borderRadius: 4 }} />
                <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 700, color: TEAL }}>{(p2 * 91).toFixed(0)}%</div>
              </div>
            </div>
          </div>
        </div>
        <Citation text="Sources: JAMA Oncology (2025); Annals of Oncology (2024); GRAIL STRIVE (2024)" />
      </div>
    </ChartOverlayWrapper>
  );
};

// ── 11. INVESTMENT CHART ($52.4B) ───────────────────────────────────────────
export const InvestmentChart: React.FC<{ durationFrames: number; backgroundVideo?: string }> = ({ durationFrames, backgroundVideo }) => {
  const frame = useCurrentFrame();
  const p1 = interpolate(frame, [10, Math.floor(durationFrames * 0.55)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const p2 = interpolate(frame, [Math.floor(durationFrames * 0.45), Math.floor(durationFrames * 0.85)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const value   = (p1 * 53.0).toFixed(1);
  const newCost = Math.round(2300 - p2 * (2300 - 450));

  return (
    <ChartOverlayWrapper backgroundVideo={backgroundVideo}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <ChartLabel>Follow the Money</ChartLabel>
        <div style={{ display: 'flex', gap: 100, alignItems: 'flex-start' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: FONT, fontSize: 20, color: TEAL, letterSpacing: 4, marginBottom: 8 }}>GLOBAL AI ONCOLOGY INVESTMENT</div>
            <div style={{ fontFamily: FONT, fontSize: 20, color: DIM, marginBottom: 16 }}>Projected by 2034</div>
            <div style={{ fontFamily: FONT, fontSize: 120, fontWeight: 900, color: TEAL, lineHeight: 1 }}>
              ${value}<span style={{ fontSize: 60 }}>B</span>
            </div>
            <div style={{ width: 480, height: 10, background: DIMMER, borderRadius: 5, marginTop: 24, overflow: 'hidden' }}>
              <div style={{ width: `${p1 * 100}%`, height: '100%', background: `linear-gradient(90deg, #20a896, ${TEAL})`, borderRadius: 5 }} />
            </div>
          </div>
          <div style={{ width: 2, height: 260, background: DIMMER, alignSelf: 'center' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: FONT, fontSize: 20, color: TEAL, letterSpacing: 4, marginBottom: 8 }}>DRUG DISCOVERY COST</div>
            <div style={{ fontFamily: FONT, fontSize: 20, color: DIM, marginBottom: 16 }}>Traditional → AI-Assisted</div>
            <div style={{ fontFamily: FONT, fontSize: 48, fontWeight: 700, color: RED, textDecoration: 'line-through', opacity: 0.5 }}>$2,300M</div>
            <div style={{ fontFamily: FONT, fontSize: 90, fontWeight: 900, color: TEAL, lineHeight: 1, marginTop: 4 }}>
              ${newCost}<span style={{ fontSize: 44 }}>M</span>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 22, color: DIM, marginTop: 8 }}>per candidate</div>
          </div>
        </div>
        <Citation text="Sources: Global VC Monitor (2026); Deloitte Centre for Health Solutions (2025)" />
      </div>
    </ChartOverlayWrapper>
  );
};

// ── 12. FDA APPROVAL CHART (breather → dot grid) ────────────────────────────
export const FDAApprovalChart: React.FC<{ durationFrames: number; backgroundVideo?: string }> = ({ durationFrames, backgroundVideo }) => {
  const frame = useCurrentFrame();
  const p   = interpolate(frame, [10, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const count = Math.round(45 + p * (910 - 45));
  const DOTS = 910, COLS = 46, DOT = 12, GAP = 4;
  const dotsToShow = Math.round(p * DOTS);

  return (
    <ChartOverlayWrapper backgroundVideo={backgroundVideo}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <ChartLabel>FDA-Authorized AI Medical Devices</ChartLabel>
        <div style={{ fontFamily: FONT, fontSize: 140, fontWeight: 900, color: TEAL, lineHeight: 1, letterSpacing: -4 }}>
          {count.toLocaleString()}
        </div>
        <div style={{ fontFamily: FONT, fontSize: 26, color: DIM, marginBottom: 32, letterSpacing: 2 }}>AI Clinical Tools Approved 2016–2026</div>
        <div style={{ display: 'flex', flexWrap: 'wrap' as const, width: COLS * (DOT + GAP), gap: GAP }}>
          {Array.from({ length: dotsToShow }).map((_, i) => (
            <div key={i} style={{ width: DOT, height: DOT, borderRadius: '50%', background: i < 45 ? '#2e3f50' : TEAL, opacity: i < 45 ? 1 : 0.85 }} />
          ))}
        </div>
        <div style={{ display: 'flex', gap: 32, marginTop: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#2e3f50' }} />
            <span style={{ fontFamily: FONT, fontSize: 18, color: DIM }}>2016 baseline: 45 tools</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 14, height: 14, borderRadius: '50%', background: TEAL }} />
            <span style={{ fontFamily: FONT, fontSize: 18, color: TEAL }}>+ 865 approvals by 2026</span>
          </div>
        </div>
        <Citation text="Source: FDA AI/ML SaMD Action Plan (2026)" />
      </div>
    </ChartOverlayWrapper>
  );
};

// ── CHART REGISTRY ──────────────────────────────────────────────────────────
export const CHART_MAP: Record<string, React.FC<{ durationFrames: number; backgroundVideo?: string }>> = {
  DrugCostChart,
  ProteinCountChart,
  AlphaFoldImpactCard,
  NobelCard,
  TimelineCollapse,
  BiasPieChart,
  SensitivityChart,
  SurvivalGaugeChart,
  LiquidBiopsyReveal,
  SurvivalBarChart,
  InvestmentChart,
  FDAApprovalChart,
};
