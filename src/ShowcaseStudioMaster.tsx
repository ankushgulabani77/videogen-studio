import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  staticFile,
  OffthreadVideo,
  Audio,
  Img,
} from 'remotion';

// Design Tokens (Vox / BBC Documentary Palette)
const TOKENS = {
  colors: {
    bg: '#080C14',
    bgAlt: '#0E1726',
    card: 'rgba(15, 23, 42, 0.85)',
    border: 'rgba(255, 255, 255, 0.12)',
    neonTeal: '#00D4C8',
    voxYellow: '#F5C518',
    voxRed: '#FF3B30',
    gold: '#FBBF24',
    textWhite: '#F8FAFC',
    textMuted: '#94A3B8',
  },
  fonts: {
    heading: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    mono: '"JetBrains Mono", "SF Mono", Consolas, monospace',
    serif: '"Georgia", "Times New Roman", serif',
  },
};

// ─── SUB-COMPONENTS ──────────────────────────────────────────────────────────

/** Animated Highlighter Sweep */
const HighlightText: React.FC<{
  text: string;
  delay?: number;
  color?: string;
}> = ({ text, delay = 10, color = TOKENS.colors.voxYellow }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 15, stiffness: 120 },
  });

  return (
    <span style={{ position: 'relative', display: 'inline-block', padding: '0 6px' }}>
      <span
        style={{
          position: 'absolute',
          left: 0,
          bottom: 2,
          height: '42%',
          width: `${progress * 100}%`,
          backgroundColor: color,
          opacity: 0.85,
          zIndex: 0,
          borderRadius: 3,
        }}
      />
      <span style={{ position: 'relative', zIndex: 1, color: '#FFFFFF', fontWeight: 800 }}>
        {text}
      </span>
    </span>
  );
};

/** Dynamic Number Counter */
const CounterBadge: React.FC<{
  targetValue: number;
  prefix?: string;
  suffix?: string;
  startFrame?: number;
}> = ({ targetValue, prefix = '', suffix = '', startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const currentVal = Math.floor(
    interpolate(frame, [startFrame, startFrame + 45], [0, targetValue], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <span style={{ fontFamily: TOKENS.fonts.mono, fontWeight: 900, letterSpacing: '-0.02em' }}>
      {prefix}
      {currentVal.toLocaleString()}
      {suffix}
    </span>
  );
};

// ─── SCENE 1: THE $100B HOOK (0 - 120 frames / 0:00 - 4:00) ──────────────────
const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Spring animations for card entrance
  const cardScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  const cardOpacity = interpolate(frame, [0, 15], [0, 1]);
  const subtitleY = interpolate(frame, [15, 35], [20, 0], { extrapolateRight: 'clamp' });
  const subtitleOpacity = interpolate(frame, [15, 35], [0, 1], { extrapolateRight: 'clamp' });

  // Floating background drift
  const bgScale = interpolate(frame, [0, 120], [1.0, 1.08]);

  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.colors.bg, overflow: 'hidden' }}>
      {/* Layer 1: Background Footage with dark tint */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${bgScale})`,
          opacity: 0.35,
          filter: 'contrast(1.2) brightness(0.8)',
        }}
      >
        <OffthreadVideo
          src={staticFile('assets/video/datacenter_aerial_cinematic.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Subtle Grid Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Layer 2: Main Glassmorphic Hero Card */}
      <AbsoluteFill
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: 1100,
            padding: '48px 56px',
            backgroundColor: TOKENS.colors.card,
            backdropFilter: 'blur(24px)',
            borderRadius: 24,
            border: `1px solid ${TOKENS.colors.border}`,
            boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.7), 0 0 40px rgba(0, 212, 200, 0.15)',
            transform: `scale(${cardScale}) translateY(${(1 - cardScale) * 40}px)`,
            opacity: cardOpacity,
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          {/* Top Tag & Status */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                backgroundColor: 'rgba(0, 212, 200, 0.12)',
                border: `1px solid ${TOKENS.colors.neonTeal}`,
                padding: '6px 16px',
                borderRadius: 999,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: TOKENS.colors.neonTeal,
                  boxShadow: `0 0 10px ${TOKENS.colors.neonTeal}`,
                }}
              />
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  color: TOKENS.colors.neonTeal,
                  letterSpacing: '0.08em',
                }}
              >
                SPECIAL INVESTIGATION  ·  SEPTEMBER 2025
              </span>
            </div>

            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                color: TOKENS.colors.textMuted,
              }}
            >
              DOC REF: #NVDA-STG-09
            </span>
          </div>

          {/* Big Headline */}
          <div
            style={{
              fontFamily: TOKENS.fonts.heading,
              fontSize: 52,
              fontWeight: 900,
              color: TOKENS.colors.textWhite,
              lineHeight: 1.15,
            }}
          >
            The Secret <HighlightText text="$100 Billion" delay={18} /> Deal That Broke Silicon Valley
          </div>

          {/* Subtext and Metrics Row */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              borderTop: '1px solid rgba(255,255,255,0.08)',
              paddingTop: 24,
              marginTop: 8,
              transform: `translateY(${subtitleY}px)`,
              opacity: subtitleOpacity,
            }}
          >
            <div style={{ maxWidth: 580 }}>
              <p
                style={{
                  fontFamily: TOKENS.fonts.heading,
                  fontSize: 20,
                  color: TOKENS.colors.textMuted,
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                NVIDIA and OpenAI secretly engineered a 10-Gigawatt partnership. Here is the unsealed
                data the public never saw.
              </p>
            </div>

            {/* Live Ticker Counter Box */}
            <div
              style={{
                backgroundColor: 'rgba(0,0,0,0.5)',
                padding: '16px 28px',
                borderRadius: 16,
                border: '1px solid rgba(255, 191, 36, 0.3)',
                textAlign: 'right',
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 12,
                  color: TOKENS.colors.gold,
                  letterSpacing: '0.05em',
                  marginBottom: 4,
                }}
              >
                TOTAL ANNOUNCED VALUE
              </div>
              <div
                style={{
                  fontSize: 38,
                  color: TOKENS.colors.gold,
                  textShadow: '0 0 20px rgba(251, 191, 36, 0.4)',
                }}
              >
                <CounterBadge targetValue={100} prefix="$" suffix=" BILLION" startFrame={15} />
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── SCENE 2: 3D DOCUMENT / ARCHIVAL FLASHBACK (120 - 240 frames / 4:00 - 8:00) ───
const Scene2Document: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 3D Card tilt entrance
  const tiltProgress = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  const rotY = interpolate(tiltProgress, [0, 1], [-25, -6]);
  const rotX = interpolate(tiltProgress, [0, 1], [15, 4]);
  const scale = interpolate(tiltProgress, [0, 1], [0.85, 1.0]);

  // Stamp Slam Animation
  const stampFrame = Math.max(0, frame - 30);
  const stampProgress = spring({
    frame: stampFrame,
    fps,
    config: { damping: 9, stiffness: 260 },
  });

  const stampScale = interpolate(stampProgress, [0, 1], [3.5, 1]);
  const stampOpacity = interpolate(stampProgress, [0, 0.2, 1], [0, 1, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.colors.bg, overflow: 'hidden' }}>
      {/* Background B-roll (Chip cleanroom) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.25,
          filter: 'grayscale(0.8) contrast(1.3)',
        }}
      >
        <OffthreadVideo
          src={staticFile('assets/video/chip_fabrication_cleanroom.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 70,
          perspective: 1200,
        }}
      >
        {/* Left Side: 3D Rotated Windsor Archival Photo */}
        <div
          style={{
            position: 'relative',
            width: 480,
            height: 580,
            borderRadius: 20,
            overflow: 'hidden',
            boxShadow: '0 30px 70px rgba(0,0,0,0.8), 0 0 30px rgba(255,255,255,0.1)',
            transform: `rotateY(${rotY}deg) rotateX(${rotX}deg) scale(${scale})`,
            transformStyle: 'preserve-3d',
            border: '2px solid rgba(255,255,255,0.15)',
          }}
        >
          <Img
            src={staticFile('assets/master_assets/A16_Huang_Altman_Windsor_Castle_photo.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />

          {/* Photo caption footer */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '16px 20px',
              background: 'linear-gradient(180deg, transparent, rgba(0,0,0,0.95))',
            }}
          >
            <div style={{ color: '#F8FAFC', fontWeight: 700, fontSize: 16 }}>
              Windsor Castle Private Meeting
            </div>
            <div style={{ color: '#94A3B8', fontSize: 13, fontFamily: TOKENS.fonts.mono }}>
              October 2025 · UK AI Investment Summit
            </div>
          </div>

          {/* SLAMMED RED STAMP */}
          {frame >= 30 && (
            <div
              style={{
                position: 'absolute',
                top: '35%',
                left: '12%',
                transform: `scale(${stampScale}) rotate(-18deg)`,
                opacity: stampOpacity,
                border: `5px solid ${TOKENS.colors.voxRed}`,
                borderRadius: 12,
                padding: '10px 24px',
                backgroundColor: 'rgba(255, 59, 48, 0.15)',
                backdropFilter: 'blur(4px)',
                boxShadow: '0 0 30px rgba(255, 59, 48, 0.6)',
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 28,
                  fontWeight: 900,
                  color: TOKENS.colors.voxRed,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                }}
              >
                UNVERIFIED LEAK
              </span>
            </div>
          )}
        </div>

        {/* Right Side: Key Evidence Breakdown */}
        <div style={{ width: 560, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              color: TOKENS.colors.gold,
              fontSize: 14,
              letterSpacing: '0.1em',
            }}
          >
            EXHIBIT A · SEC & WHITE HOUSE BRIEFING
          </div>

          <h2
            style={{
              fontFamily: TOKENS.fonts.heading,
              fontSize: 42,
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.2,
              margin: 0,
            }}
          >
            Behind Closed Doors: <br />
            <span style={{ color: TOKENS.colors.neonTeal }}>10 Gigawatts</span> of Nuclear Power
          </h2>

          <p
            style={{
              fontFamily: TOKENS.fonts.heading,
              fontSize: 18,
              color: TOKENS.colors.textMuted,
              lineHeight: 1.6,
            }}
          >
            That single contract demanded more power than the entire city of Chicago uses during peak
            summer. Wall Street called it impossible.
          </p>

          <div
            style={{
              display: 'flex',
              gap: 16,
              marginTop: 10,
            }}
          >
            <div
              style={{
                flex: 1,
                padding: 16,
                borderRadius: 12,
                backgroundColor: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div style={{ color: TOKENS.colors.textMuted, fontSize: 13, fontFamily: TOKENS.fonts.mono }}>
                COMPUTE PODS
              </div>
              <div style={{ color: '#FFFFFF', fontSize: 26, fontWeight: 800, marginTop: 4 }}>
                100,000+
              </div>
            </div>
            <div
              style={{
                flex: 1,
                padding: 16,
                borderRadius: 12,
                backgroundColor: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div style={{ color: TOKENS.colors.textMuted, fontSize: 13, fontFamily: TOKENS.fonts.mono }}>
                HOMES POWERED
              </div>
              <div style={{ color: TOKENS.colors.voxYellow, fontSize: 26, fontWeight: 800, marginTop: 4 }}>
                8,000,000
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── SCENE 3: DYNAMIC FINANCIAL GRAPH (240 - 360 frames / 8:00 - 12:00) ───────
const Scene3Chart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Chart line drawing progress (0 to 1)
  const lineProgress = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 90 },
  });

  const points = [
    { x: 50, y: 320, label: '2023', val: '$26B' },
    { x: 220, y: 260, label: '2024', val: '$60B' },
    { x: 420, y: 190, label: '2025', val: '$130B' },
    { x: 620, y: 90, label: '2026', val: '$280B' },
    { x: 800, y: 40, label: 'EST 2027', val: '$450B+' },
  ];

  // Generate SVG path string
  const pathD = `M ${points.map((p) => `${p.x},${p.y}`).join(' L ')}`;

  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.colors.bg, overflow: 'hidden' }}>
      {/* Background City Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.3,
          filter: 'contrast(1.2)',
        }}
      >
        <OffthreadVideo
          src={staticFile('assets/video/city_grid_night_timelapse.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Title Header */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              color: TOKENS.colors.neonTeal,
              letterSpacing: '0.12em',
              marginBottom: 8,
            }}
          >
            MARKET TELEMETRY  ·  EXPONENTIAL CAPEX SPIKE
          </div>
          <h2
            style={{
              fontFamily: TOKENS.fonts.heading,
              fontSize: 48,
              fontWeight: 900,
              color: '#FFFFFF',
              margin: 0,
            }}
          >
            NVIDIA Data Center Revenue Velocity
          </h2>
        </div>

        {/* SVG Chart Card */}
        <div
          style={{
            width: 950,
            height: 420,
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            borderRadius: 20,
            border: '1px solid rgba(255,255,255,0.1)',
            backdropFilter: 'blur(20px)',
            padding: '36px 48px',
            position: 'relative',
            boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
          }}
        >
          <svg width="850" height="340" style={{ overflow: 'visible' }}>
            {/* Grid lines */}
            <line x1="0" y1="320" x2="850" y2="320" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <line x1="0" y1="200" x2="850" y2="200" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="0" y1="80" x2="850" y2="80" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />

            {/* Glowing Gradient Area */}
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={TOKENS.colors.neonTeal} stopOpacity="0.4" />
                <stop offset="100%" stopColor={TOKENS.colors.neonTeal} stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Main Animated Line */}
            <path
              d={pathD}
              fill="none"
              stroke={TOKENS.colors.neonTeal}
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={1200}
              strokeDashoffset={1200 * (1 - lineProgress)}
              style={{ filter: 'drop-shadow(0 0 12px rgba(0, 212, 200, 0.8))' }}
            />

            {/* Points & Labels */}
            {points.map((p, i) => {
              const pointDelay = 15 + i * 12;
              const pointAppear = spring({
                frame: Math.max(0, frame - pointDelay),
                fps,
                config: { damping: 10, stiffness: 200 },
              });

              return (
                <g key={i} style={{ opacity: pointAppear, transform: `scale(${pointAppear})`, transformOrigin: `${p.x}px ${p.y}px` }}>
                  <circle cx={p.x} cy={p.y} r="8" fill="#FFFFFF" stroke={TOKENS.colors.neonTeal} strokeWidth="4" />
                  {/* Tooltip Badge */}
                  <rect
                    x={p.x - 42}
                    y={p.y - 48}
                    width="84"
                    height="32"
                    rx="8"
                    fill="rgba(0,0,0,0.85)"
                    stroke={TOKENS.colors.gold}
                    strokeWidth="1"
                  />
                  <text
                    x={p.x}
                    y={p.y - 28}
                    textAnchor="middle"
                    fill={TOKENS.colors.gold}
                    fontSize="13"
                    fontFamily={TOKENS.fonts.mono}
                    fontWeight="700"
                  >
                    {p.val}
                  </text>
                  {/* X Axis Label */}
                  <text
                    x={p.x}
                    y="350"
                    textAnchor="middle"
                    fill={TOKENS.colors.textMuted}
                    fontSize="14"
                    fontFamily={TOKENS.fonts.mono}
                  >
                    {p.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── SCENE 4: RETENTION OUTRO (360 - 450 frames / 12:00 - 15:00) ──────────────
const Scene4Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 180 },
  });

  const btnPulse = Math.sin(frame / 6) * 0.05 + 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.colors.bg,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 28,
      }}
    >
      <div
        style={{
          width: 100,
          height: 100,
          borderRadius: 24,
          backgroundColor: TOKENS.colors.neonTeal,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${logoScale})`,
          boxShadow: '0 0 50px rgba(0, 212, 200, 0.6)',
        }}
      >
        <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#080C14" strokeWidth="2.5">
          <polygon points="5 3 19 12 5 21 5 3" />
        </svg>
      </div>

      <h1
        style={{
          fontFamily: TOKENS.fonts.heading,
          fontSize: 54,
          fontWeight: 900,
          color: '#FFFFFF',
          textAlign: 'center',
          margin: 0,
        }}
      >
        What Happens When The Power Runs Out?
      </h1>

      <p
        style={{
          fontFamily: TOKENS.fonts.heading,
          fontSize: 22,
          color: TOKENS.colors.textMuted,
          maxWidth: 700,
          textAlign: 'center',
        }}
      >
        Subscribe for next week’s deep dive: <i>"The Secret Geothermal Data Centers Under Texas"</i>.
      </p>

      {/* Pulsing Subscribe Button */}
      <div
        style={{
          backgroundColor: TOKENS.colors.voxRed,
          padding: '18px 48px',
          borderRadius: 999,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          transform: `scale(${btnPulse})`,
          boxShadow: '0 10px 35px rgba(255, 59, 48, 0.5)',
          cursor: 'pointer',
        }}
      >
        <span style={{ color: '#FFFFFF', fontSize: 22, fontWeight: 800, fontFamily: TOKENS.fonts.heading }}>
          SUBSCRIBE TO DREAMS UNTOLD
        </span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#FFFFFF">
          <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ─── MASTER COMPOSITION ───────────────────────────────────────────────────────
export const ShowcaseStudioMaster: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000000' }}>
      {/* Audio Track: Music Bed */}
      <Audio
        src={staticFile('assets/audio/music_bed_008.wav')}
        volume={0.65}
        startFrom={0}
      />

      {/* SFX: Swoosh on Scene 1 */}
      <Sequence from={0} durationInFrames={60}>
        <Audio src={staticFile('assets/audio/sfx_whoosh_007.wav')} volume={0.8} />
      </Sequence>

      {/* SFX: Cha-Ching on Billion Ticker */}
      <Sequence from={20} durationInFrames={60}>
        <Audio src={staticFile('assets/audio/sfx_cha_ching_005.wav')} volume={0.7} />
      </Sequence>

      {/* SFX: Shutter / Ding on Exhibit A */}
      <Sequence from={145} durationInFrames={60}>
        <Audio src={staticFile('assets/audio/sfx_ding_006.wav')} volume={0.8} />
      </Sequence>

      {/* SFX: Swoosh on Chart Scene */}
      <Sequence from={240} durationInFrames={60}>
        <Audio src={staticFile('assets/audio/sfx_whoosh_007.wav')} volume={0.8} />
      </Sequence>

      {/* SCENE 1: The $100B Hook (0:00 - 0:04 / Frames 0-120) */}
      <Sequence from={0} durationInFrames={120}>
        <Scene1Hook />
      </Sequence>

      {/* SCENE 2: The Archival Leak (0:04 - 0:08 / Frames 120-240) */}
      <Sequence from={120} durationInFrames={120}>
        <Scene2Document />
      </Sequence>

      {/* SCENE 3: Dynamic Growth Chart (0:08 - 0:12 / Frames 240-360) */}
      <Sequence from={240} durationInFrames={120}>
        <Scene3Chart />
      </Sequence>

      {/* SCENE 4: Retention Outro (0:12 - 0:15 / Frames 360-450) */}
      <Sequence from={360} durationInFrames={90}>
        <Scene4Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
