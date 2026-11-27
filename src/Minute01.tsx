import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  Img,
  useCurrentFrame,
  interpolate,
  Easing,
  Video,
} from 'remotion';

// ── TYPOGRAPHY ───────────────────────────────────────────────────────────────
const FONT_HEAD = 'Bebas Neue, Impact, sans-serif';
const FONT_BODY = 'Source Sans Pro, Arial, sans-serif';

// ── EDIT DECISION LIST (all timings in frames @30fps) ───────────────────────
// Total = 2139 frames = 71.3s. The first 90 frames are true silence + visual.
// VO begins at frame 90. All timings below are relative to the composition.

type OverlaySpec =
  | { type: 'badge'; text: string; start?: number }
  | { type: 'stamp'; landFrame: number }
  | { type: 'stage3' }
  | { type: 'proofCard'; imgPath: string; caption: string; start?: number }
  | { type: 'stat85' }
  | { type: 'stat15' }
  | { type: 'mayoTitle' }
  | { type: 'fullScreenPaper'; imgPath: string; highlightTop: number; highlightHeight?: number; source: string }
  | { type: 'aiRing'; inFrame: number }
  | { type: 'lowerThird'; text: string }
  | { type: 'breakthrough' }
  | { type: 'strikethroughStamp'; startFrame: number };

type Shot = {
  id: string;
  start: number;
  durationInFrames: number;
  video: string;
  direction?: 'zoom-in' | 'zoom-out' | 'pan-left' | 'pan-right' | 'pan-up' | 'pan-down';
  overlay?: OverlaySpec | null;
};

const EDL: Shot[] = [
  {
    id: 'cut01',
    start: 0,
    durationInFrames: 240,
    video: 'assets/broll/real_021_dna.mp4',
    direction: 'zoom-in',
    overlay: { type: 'badge', text: 'MOLECULAR PATHOLOGY — CELL BIOLOGY', start: 8 },
  },
  {
    id: 'cut02',
    start: 240,
    durationInFrames: 120,
    video: 'assets/broll/real_018_cancer_cells.mp4',
    direction: 'zoom-in',
    overlay: { type: 'badge', text: 'PANCREATIC TISSUE — PATHOLOGY SLIDE', start: 8 },
  },
  {
    id: 'cut03',
    start: 360,
    durationInFrames: 90,
    video: 'assets/broll/broll_002_ct_scanner.mp4',
    direction: 'zoom-out',
    overlay: { type: 'stamp', landFrame: 30 },
  },
  {
    id: 'cut04',
    start: 450,
    durationInFrames: 120,
    video: 'assets/broll/real_005_nci_chemo.mp4',
    direction: 'pan-left',
    overlay: { type: 'stage3' },
  },
  {
    id: 'cut05',
    start: 570,
    durationInFrames: 150,
    video: 'assets/broll/real_017_abdominal_ct.mp4',
    direction: 'zoom-in',
    overlay: { type: 'badge', text: 'ABDOMINAL CT — CROSS-SECTION', start: 8 },
  },
  {
    id: 'cut06',
    start: 720,
    durationInFrames: 120,
    video: 'assets/broll/real_020_mri_sequence.mp4',
    direction: 'zoom-out',
    overlay: { type: 'proofCard', imgPath: 'assets/papers/screenshot_001_mayo_gut.png', caption: 'Gut Journal • April 2026 • Mayo Clinic', start: 12 },
  },
  {
    id: 'cut07',
    start: 840,
    durationInFrames: 120,
    video: 'assets/broll/real_015_hospital_ward.mp4',
    direction: 'pan-right',
    overlay: { type: 'badge', text: 'ONCOLOGY WARD — CLINICAL CARE', start: 8 },
  },
  {
    id: 'cut08',
    start: 960,
    durationInFrames: 120,
    video: 'assets/broll/real_019_pancreatic.mp4',
    direction: 'zoom-in',
    overlay: { type: 'stat85' },
  },
  {
    id: 'cut09',
    start: 1080,
    durationInFrames: 150,
    video: 'assets/broll/real_004_nci_treatment.mp4',
    direction: 'zoom-out',
    overlay: { type: 'stat15' },
  },
  {
    id: 'cut10',
    start: 1230,
    durationInFrames: 120,
    video: 'assets/broll/real_009_nci_facility.mp4',
    direction: 'pan-left',
    overlay: { type: 'mayoTitle' },
  },
  {
    id: 'cut11',
    start: 1350,
    durationInFrames: 90,
    video: 'assets/broll/real_002_nci_mri.mp4',
    direction: 'pan-right',
    overlay: {
      type: 'fullScreenPaper',
      imgPath: 'assets/papers/screenshot_001_mayo_gut.png',
      highlightTop: 51,
      highlightHeight: 46,
      source: 'Gut Journal (BMJ) • April 15 2026 • doi:10.1136/gutjnl-2024-334211',
    },
  },
  {
    id: 'cut12',
    start: 1440,
    durationInFrames: 120,
    video: 'assets/broll/real_003_nci_detection.mp4',
    direction: 'zoom-in',
    overlay: null,
  },
  {
    id: 'cut13',
    start: 1560,
    durationInFrames: 90,
    video: 'assets/broll/real_008_nci_cancer_cells.mp4',
    direction: 'zoom-out',
    overlay: { type: 'aiRing', inFrame: 15 },
  },
  {
    id: 'cut14',
    start: 1650,
    durationInFrames: 120,
    video: 'assets/broll/real_028_pathology.mp4',
    direction: 'zoom-in',
    overlay: { type: 'lowerThird', text: 'WHAT IF AN AI READ THE SAME SCANS?' },
  },
  {
    id: 'cut15',
    start: 1770,
    durationInFrames: 90,
    video: 'assets/broll/real_007_nci_genome.mp4',
    direction: 'pan-left',
    overlay: { type: 'breakthrough' },
  },
  {
    id: 'cut16',
    start: 1860,
    durationInFrames: 90,
    video: 'assets/broll/real_022_neural_net.mp4',
    direction: 'zoom-in',
    overlay: { type: 'badge', text: 'AI NEURAL NETWORK — PATTERN RECOGNITION', start: 8 },
  },
  {
    id: 'cut17',
    start: 1950,
    durationInFrames: 90,
    video: 'assets/broll/real_011_nci_mammography.mp4',
    direction: 'pan-right',
    overlay: { type: 'strikethroughStamp', startFrame: 20 },
  },
  {
    id: 'cut18',
    start: 2040,
    durationInFrames: 99,
    video: 'assets/broll/real_006_nci_tomotherapy.mp4',
    direction: 'zoom-out',
    overlay: { type: 'badge', text: 'RADIATION ONCOLOGY — TREATMENT', start: 8 },
  },
];

// ── GLOBAL COLOR GRADE (documentary desaturation) ───────────────────────────
const Grade: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ filter: 'saturate(0.90) contrast(1.04) brightness(0.99)' }}>
    {children}
  </AbsoluteFill>
);

// ── VIDEO CUT WITH KEN BURNS ────────────────────────────────────────────────
const VideoCut: React.FC<{
  src: string;
  durationInFrames: number;
  direction?: 'zoom-in' | 'zoom-out' | 'pan-left' | 'pan-right' | 'pan-up' | 'pan-down';
}> = ({ src, durationInFrames, direction = 'zoom-in' }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  let scale = 1.04;
  let tx = 0;
  let ty = 0;

  if (direction === 'zoom-in') scale = 1.04 + 0.06 * p;
  else if (direction === 'zoom-out') scale = 1.10 - 0.06 * p;
  else if (direction === 'pan-left') { scale = 1.08; tx = -3 * p; }
  else if (direction === 'pan-right') { scale = 1.08; tx = 3 * p; }
  else if (direction === 'pan-up') { scale = 1.08; ty = -3 * p; }
  else if (direction === 'pan-down') { scale = 1.08; ty = 3 * p; }

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#000' }}>
      <Video
        src={staticFile(src)}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale}) translate(${tx}%, ${ty}%)`,
          transformOrigin: 'center center',
        }}
      />
    </AbsoluteFill>
  );
};

// ── FADE-IN WRAPPER ─────────────────────────────────────────────────────────
const FadeIn: React.FC<{ from?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  from = 10,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, from], [0, 1], { extrapolateRight: 'clamp' });
  return <div style={{ opacity, ...style }}>{children}</div>;
};

// ── ANIMATED COUNT-UP ───────────────────────────────────────────────────────
const CountUp: React.FC<{
  from?: number;
  to: number;
  prefix?: string;
  suffix?: string;
  startFrame?: number;
  durationFrames?: number;
  style?: React.CSSProperties;
}> = ({ from = 0, to, prefix = '', suffix = '', startFrame = 10, durationFrames = 30, style }) => {
  const frame = useCurrentFrame();
  const value = interpolate(frame, [startFrame, startFrame + durationFrames], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  return <span style={style}>{prefix}{Math.round(value)}{suffix}</span>;
};

// ── SOURCE BADGE (top left) ─────────────────────────────────────────────────
const SourceBadge: React.FC<{ text: string; start?: number }> = ({ text, start = 8 }) => (
  <AbsoluteFill style={{ pointerEvents: 'none' }}>
    <FadeIn from={start} style={{ position: 'absolute', top: 40, left: 60 }}>
      <div
        style={{
          backgroundColor: 'rgba(0,0,0,0.72)',
          padding: '6px 16px',
          borderRadius: 4,
          fontFamily: FONT_BODY,
          fontSize: 15,
          color: '#BBBBBB',
          letterSpacing: 2,
          textTransform: 'uppercase',
        }}
      >
        {text}
      </div>
    </FadeIn>
  </AbsoluteFill>
);

// ── "ALL CLEAR" RUBBER STAMP (no glow, authentic) ───────────────────────────
const GreenStamp: React.FC<{ landFrame: number }> = ({ landFrame }) => {
  const frame = useCurrentFrame();
  const local = frame - landFrame;
  if (local < -5) return null;
  const scale = interpolate(local, [-5, 0, 4], [2.2, 1.0, 1.02], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.exp),
  });
  const opacity = interpolate(local, [-5, -2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          top: '35%',
          left: '50%',
          transform: `translate(-50%, -50%) scale(${scale}) rotate(12deg)`,
          opacity,
          border: '6px solid #2E7D32',
          borderRadius: 6,
          color: '#2E7D32',
          fontFamily: FONT_HEAD,
          fontSize: 76,
          letterSpacing: 6,
          padding: '8px 32px',
        }}
      >
        ALL CLEAR
      </div>
    </AbsoluteFill>
  );
};

// ── GHOST "ALL CLEAR" WITH RED STRIKETHROUGH ────────────────────────────────
const StrikethroughStamp: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  if (local < 0) return null;
  const pct = interpolate(local, [0, 12], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(local, [0, 3], [0, 0.55], { extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          bottom: 100,
          left: 70,
          opacity,
          fontFamily: FONT_HEAD,
          fontSize: 34,
          color: '#2E7D32',
          transform: 'rotate(-5deg)',
        }}
      >
        <div style={{ position: 'relative', display: 'inline-block' }}>
          ALL CLEAR
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: 0,
              height: 3,
              width: `${pct}%`,
              backgroundColor: '#E63329',
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── BLACK FRAME — STAGE 3 GUT PUNCH ─────────────────────────────────────────
const BlackTextBeat: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' }}>
    <FadeIn from={12}>
      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            fontFamily: FONT_HEAD,
            fontSize: 100,
            color: '#FFFFFF',
            letterSpacing: 4,
            lineHeight: 1,
          }}
        >
          STAGE 3.
        </div>
        <div
          style={{
            fontFamily: FONT_HEAD,
            fontSize: 44,
            color: '#AAAAAA',
            marginTop: 18,
            letterSpacing: 2,
          }}
        >
          3 YEARS UNDETECTED.
        </div>
      </div>
    </FadeIn>
  </AbsoluteFill>
);

// ── MAYO CLINIC LOWER-THIRD TITLE ───────────────────────────────────────────
const MayoTitleCard: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: 'none' }}>
    <FadeIn from={10} style={{ position: 'absolute', bottom: 110, left: 0, right: 0, paddingLeft: 70 }}>
      <div
        style={{
          display: 'inline-block',
          backgroundColor: 'rgba(0,0,0,0.82)',
          padding: '14px 28px',
          borderLeft: '6px solid #00A3E0',
        }}
      >
        <div style={{ fontFamily: FONT_HEAD, fontSize: 28, color: '#FFFFFF', letterSpacing: 2 }}>
          MAYO CLINIC — APRIL 2026
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 18, color: '#AAAAAA', marginTop: 4 }}>
          Gut Journal • Landmark AI Study Published
        </div>
      </div>
    </FadeIn>
  </AbsoluteFill>
);

// ── PROOF CARD (bottom-right, editorial) ───────────────────────────────────
const ProofCard: React.FC<{ imgPath: string; caption: string; start?: number }> = ({
  imgPath,
  caption,
  start = 12,
}) => (
  <AbsoluteFill style={{ pointerEvents: 'none' }}>
    <FadeIn from={start} style={{ position: 'absolute', bottom: 110, right: 60, width: 440 }}>
      <div
        style={{
          backgroundColor: '#FFFFFF',
          padding: 12,
          borderRadius: 6,
          boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
          border: '2px solid #1A1A1A',
        }}
      >
        <Img src={staticFile(imgPath)} style={{ width: '100%', display: 'block', borderRadius: 3 }} />
        <div style={{ fontFamily: FONT_BODY, fontSize: 12, color: '#555555', marginTop: 6, textAlign: 'right' }}>
          {caption}
        </div>
      </div>
    </FadeIn>
  </AbsoluteFill>
);

// ── STAT 85% CARD ───────────────────────────────────────────────────────────
const Stat85Card: React.FC = () => (
  <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'flex-start', paddingLeft: 90, pointerEvents: 'none' }}>
    <FadeIn from={12}>
      <div
        style={{
          backgroundColor: 'rgba(0,0,0,0.78)',
          padding: '22px 42px',
          borderRadius: 10,
          borderLeft: '8px solid #E63329',
        }}
      >
        <div style={{ fontFamily: FONT_HEAD, fontSize: 110, color: '#FFFFFF', lineHeight: 1 }}>
          <CountUp from={0} to={85} suffix="%" startFrame={12} durationFrames={35} />
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, color: '#CCCCCC', marginTop: 6 }}>
          Diagnosed After It Spread
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 14, color: '#888888', marginTop: 4 }}>
          SOURCE: NCI SEER DATABASE
        </div>
      </div>
    </FadeIn>
  </AbsoluteFill>
);

// ── STAT <15% CARD ──────────────────────────────────────────────────────────
const Stat15Card: React.FC = () => (
  <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'flex-end', paddingRight: 90, pointerEvents: 'none' }}>
    <FadeIn from={12}>
      <div
        style={{
          backgroundColor: 'rgba(0,0,0,0.78)',
          padding: '22px 42px',
          borderRadius: 10,
          borderRight: '8px solid #E63329',
          textAlign: 'right',
        }}
      >
        <div style={{ fontFamily: FONT_HEAD, fontSize: 110, color: '#FFFFFF', lineHeight: 1 }}>
          {'<'}<CountUp from={0} to={15} suffix="%" startFrame={12} durationFrames={30} />
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, color: '#CCCCCC', marginTop: 6 }}>
          5-Year Survival Rate
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 14, color: '#888888', marginTop: 4 }}>
          PANCREATIC CANCER
        </div>
      </div>
    </FadeIn>
  </AbsoluteFill>
);

// ── FULL SCREEN RESEARCH PAPER WITH HIGHLIGHT ───────────────────────────────
const FullScreenPaper: React.FC<{
  imgPath: string;
  highlightTop: number;
  highlightHeight?: number;
  source: string;
}> = ({ imgPath, highlightTop, highlightHeight = 40, source }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 90], [1.0, 1.12], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ty = interpolate(frame, [0, 90], [0, -4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const highlightW = interpolate(frame, [18, 55], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const frameOp = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#111', pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', opacity: frameOp }}>
        <Img
          src={staticFile(imgPath)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'top center',
            transform: `scale(${scale}) translateY(${ty}%)`,
            transformOrigin: 'center top',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: `${highlightTop}%`,
            left: 0,
            width: `${highlightW}%`,
            height: highlightHeight,
            backgroundColor: 'rgba(255, 230, 0, 0.30)',
            mixBlendMode: 'multiply',
            borderRight: highlightW < 100 ? '3px solid rgba(255,200,0,0.8)' : 'none',
          }}
        />
      </div>
      <FadeIn from={20} style={{ position: 'absolute', bottom: 50, left: 60 }}>
        <div
          style={{
            backgroundColor: 'rgba(0,20,60,0.88)',
            padding: '8px 22px',
            borderRadius: 5,
            borderLeft: '5px solid #00A3E0',
            fontFamily: FONT_BODY,
            fontSize: 16,
            color: '#FFFFFF',
            letterSpacing: 1,
          }}
        >
          {source}
        </div>
      </FadeIn>
    </AbsoluteFill>
  );
};

// ── AI RING PULSE (the ONLY place glow is allowed) ─────────────────────────
const AIRingPulse: React.FC<{ inFrame: number }> = ({ inFrame }) => {
  const frame = useCurrentFrame();
  const local = frame - inFrame;
  if (local < 0) return null;

  const introScale = interpolate(local, [0, 18], [0.5, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });
  const introOp = interpolate(local, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const breathe = local > 40
    ? 0.80 + 0.20 * (0.5 + 0.5 * Math.sin((local - 40) / 18))
    : 1;

  const ring2Op = interpolate(local, [15, 25, 60, 80], [0, 0.35, 0.25, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ring2Scale = interpolate(local, [15, 80], [0.8, 1.6], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Expanding secondary ring */}
      <div
        style={{
          position: 'absolute',
          top: '44%',
          left: '52%',
          width: 260,
          height: 260,
          transform: `translate(-50%, -50%) scale(${ring2Scale})`,
          opacity: ring2Op * introOp,
          borderRadius: '50%',
          border: '2px solid #00D4C8',
          mixBlendMode: 'screen',
        }}
      />
      {/* Main ring */}
      <div
        style={{
          position: 'absolute',
          top: '44%',
          left: '52%',
          width: 220,
          height: 220,
          transform: `translate(-50%, -50%) scale(${introScale})`,
          opacity: introOp * breathe,
          borderRadius: '50%',
          border: '4px solid #00D4C8',
          boxShadow: '0 0 30px rgba(0,212,200,0.5)',
          mixBlendMode: 'screen',
        }}
      />
      {/* Center dot */}
      <div
        style={{
          position: 'absolute',
          top: '44%',
          left: '52%',
          width: 12,
          height: 12,
          transform: 'translate(-50%, -50%)',
          opacity: introOp * breathe,
          borderRadius: '50%',
          backgroundColor: '#00D4C8',
          boxShadow: '0 0 12px rgba(0,212,200,0.9)',
          mixBlendMode: 'screen',
        }}
      />
      {/* Label */}
      <div
        style={{
          position: 'absolute',
          top: '55%',
          left: '52%',
          transform: 'translateX(-50%)',
          opacity: interpolate(local, [20, 35], [0, 1], { extrapolateRight: 'clamp' }) * breathe,
          fontFamily: FONT_HEAD,
          fontSize: 18,
          color: '#00D4C8',
          letterSpacing: 4,
          mixBlendMode: 'screen',
        }}
      >
        AI DETECTION
      </div>
    </AbsoluteFill>
  );
};

// ── KINETIC LOWER THIRD (Vox style) ─────────────────────────────────────────
const KineticLowerThird: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const barWidth = interpolate(frame, [0, 8], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const textOpacity = interpolate(frame, [6, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const textX = interpolate(frame, [6, 14], [-12, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ justifyContent: 'flex-end', paddingBottom: 140, paddingLeft: 80 }}>
      <div style={{ position: 'relative', maxWidth: '70%' }}>
        <div style={{ height: 6, width: `${barWidth}%`, backgroundColor: '#00D4C8', marginBottom: 10 }} />
        <div
          style={{
            opacity: textOpacity,
            transform: `translateX(${textX}px)`,
            fontFamily: FONT_HEAD,
            fontSize: 50,
            letterSpacing: 1,
            color: '#FFFFFF',
            textShadow: '0 2px 10px rgba(0,0,0,0.7)',
          }}
        >
          {text}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── BREAKTHROUGH CARD ───────────────────────────────────────────────────────
const BreakthroughCard: React.FC = () => (
  <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' }}>
    <FadeIn from={15}>
      <div
        style={{
          textAlign: 'center',
          backgroundColor: 'rgba(0,0,0,0.82)',
          padding: '26px 60px',
          borderRadius: 10,
          border: '3px solid #00D4C8',
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 20, color: '#00D4C8', letterSpacing: 4, marginBottom: 8 }}>
          AI FOUND CANCER
        </div>
        <div style={{ fontFamily: FONT_HEAD, fontSize: 84, color: '#FFFFFF', lineHeight: 1 }}>
          3 YEARS
        </div>
        <div style={{ fontFamily: FONT_HEAD, fontSize: 32, color: '#CCCCCC', marginTop: 6 }}>
          BEFORE DIAGNOSIS
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 16, color: '#888888', marginTop: 10 }}>
          On scans labeled: ALL CLEAR
        </div>
      </div>
    </FadeIn>
  </AbsoluteFill>
);

// ── SUBTITLES (synced to VO — offset by 90-frame cold open) ─────────────────
const CAPTIONS: Array<{ text: string; start: number; end: number }> = [
  { text: 'She had no symptoms. No family history. No reason to worry.', start: 90, end: 270 },
  { text: 'In 2025, her doctor reviewed her scan.', start: 270, end: 400 },
  { text: 'Completely normal. She went home.', start: 400, end: 520 },
  { text: 'Six months later — she was diagnosed.', start: 520, end: 650 },
  { text: 'Stage 3 pancreatic cancer.', start: 650, end: 750 },
  { text: 'Three years. In the same scans her doctors called normal.', start: 750, end: 950 },
  { text: 'More than 85% of pancreatic cancer patients are diagnosed after it has spread.', start: 950, end: 1170 },
  { text: 'Five-year survival rate: less than fifteen percent.', start: 1170, end: 1350 },
  { text: 'In April 2026, researchers at Mayo Clinic published a study.', start: 1350, end: 1560 },
  { text: 'They built an AI to analyze scans that were cleared as normal.', start: 1560, end: 1770 },
  { text: 'The AI found cancer — three years before diagnosis.', start: 1770, end: 1960 },
  { text: 'On the exact same scan. The doctor called. Normal.', start: 1960, end: 2139 },
];

const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const active = CAPTIONS.find((c) => frame >= c.start && frame < c.end);
  if (!active) return null;
  return (
    <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 80, pointerEvents: 'none' }}>
      <div
        style={{
          backgroundColor: 'rgba(0,0,0,0.70)',
          padding: '14px 36px',
          borderRadius: 6,
          maxWidth: '82%',
          textAlign: 'center',
          fontFamily: FONT_BODY,
          fontSize: 36,
          fontWeight: 700,
          color: '#FFFFFF',
          textShadow: '0 2px 8px rgba(0,0,0,0.9)',
          lineHeight: 1.3,
        }}
      >
        {active.text}
      </div>
    </AbsoluteFill>
  );
};

// ── FILM GRAIN (fixed base frequency — no shimmer) ─────────────────────────
const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  const seed = frame % 8;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'overlay', opacity: 0.08 }}>
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <filter id="grain-filter">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain-filter)" />
      </svg>
    </AbsoluteFill>
  );
};

// ── VIGNETTE ────────────────────────────────────────────────────────────────
const Vignette: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: 'none', background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.65) 100%)' }} />
);

// ── OVERLAY RENDERER ────────────────────────────────────────────────────────
const OverlayRenderer: React.FC<{ overlay: OverlaySpec }> = ({ overlay }) => {
  switch (overlay.type) {
    case 'badge':
      return <SourceBadge text={overlay.text} start={overlay.start ?? 8} />;
    case 'stamp':
      return (
        <>
          <GreenStamp landFrame={overlay.landFrame} />
          <Sequence from={overlay.landFrame - 2} durationInFrames={1} layout="none">
            <Audio src={staticFile('assets/audio/sfx/sfx_stamp_green.wav')} volume={0.9} />
          </Sequence>
        </>
      );
    case 'stage3':
      return <BlackTextBeat />;
    case 'proofCard':
      return <ProofCard imgPath={overlay.imgPath} caption={overlay.caption} start={overlay.start ?? 12} />;
    case 'stat85':
      return <Stat85Card />;
    case 'stat15':
      return <Stat15Card />;
    case 'mayoTitle':
      return (
        <>
          <MayoTitleCard />
          <Sequence from={5} durationInFrames={1} layout="none">
            <Audio src={staticFile('assets/audio/sfx/sfx_data_scan.wav')} volume={0.35} />
          </Sequence>
        </>
      );
    case 'fullScreenPaper':
      return (
        <>
          <FullScreenPaper
            imgPath={overlay.imgPath}
            highlightTop={overlay.highlightTop}
            highlightHeight={overlay.highlightHeight}
            source={overlay.source}
          />
          <Sequence from={15} durationInFrames={1} layout="none">
            <Audio src={staticFile('assets/audio/sfx/sfx_data_scan.wav')} volume={0.4} />
          </Sequence>
        </>
      );
    case 'aiRing':
      return (
        <>
          <AIRingPulse inFrame={overlay.inFrame} />
          <Sequence from={overlay.inFrame - 1} durationInFrames={1} layout="none">
            <Audio src={staticFile('assets/audio/sfx/sfx_ai_ping.wav')} volume={0.8} />
          </Sequence>
        </>
      );
    case 'lowerThird':
      return <KineticLowerThird text={overlay.text} />;
    case 'breakthrough':
      return <BreakthroughCard />;
    case 'strikethroughStamp':
      return (
        <>
          <StrikethroughStamp startFrame={overlay.startFrame} />
          <Sequence from={overlay.startFrame} durationInFrames={1} layout="none">
            <Audio src={staticFile('assets/audio/sfx/sfx_whoosh_cut.wav')} volume={0.5} />
          </Sequence>
        </>
      );
    default:
      return null;
  }
};

// ── MAIN COMPOSITION — 2139 frames @ 30fps = 71.3 seconds ───────────────────
export const Minute01: React.FC = () => {
  return (
    <Grade>
      <AbsoluteFill style={{ backgroundColor: '#000' }}>
        {/* VOICEOVER — file starts at frame 0; 3s cold-open silence is in the WAV itself */}
        <Audio src={staticFile('assets/minute01/vo_minute01.wav')} volume={1} startFrom={0} />

        {/* MUSIC — enters at 0:06 (frame 180) with volume automation */}
        <Sequence from={180} durationInFrames={2139 - 180} layout="none">
          <Audio
            src={staticFile('assets/audio/music_scene01_tension.mp3')}
            volume={(f) => {
              const g = f + 180;
              if (g < 450) return 0.02;
              if (g < 750) return 0.04;
              if (g < 1050) return 0.07;
              if (g < 1350) return 0.10;
              if (g < 1770) return 0.14;
              if (g < 1950) return 0.18;
              return 0.08;
            }}
          />
        </Sequence>

        {/* ALL SHOTS from EDL */}
        {EDL.map((shot) => (
          <Sequence key={shot.id} from={shot.start} durationInFrames={shot.durationInFrames}>
            <VideoCut
              src={shot.video}
              durationInFrames={shot.durationInFrames}
              direction={shot.direction ?? 'zoom-in'}
            />
            {shot.overlay && <OverlayRenderer overlay={shot.overlay} />}
          </Sequence>
        ))}

        {/* PERSISTENT OVERLAYS */}
        <Subtitles />
        <Vignette />
        <Grain />
      </AbsoluteFill>
    </Grade>
  );
};
