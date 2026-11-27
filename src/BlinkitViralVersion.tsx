import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  OffthreadVideo,
  Loop,
  Img,
  staticFile,
  Audio,
} from 'remotion';

// ═══════════════════════════════════════════════════
// VIRAL COLOR SYSTEM - HIGH CONTRAST DOPAMINE HITS
// ═══════════════════════════════════════════════════
const VIRAL = {
  colors: {
    neonRed: '#FF0844',
    electricBlue: '#00F0FF',
    acidYellow: '#FFE600',
    neonGreen: '#39FF14',
    deepBlack: '#000000',
    pureWhite: '#FFFFFF',
    urgentOrange: '#FF6B00',
    warningRed: '#FF0000',
    moneyGreen: '#00FF41',
  },
  fonts: {
    impact: '"Impact", "Barlow", "Arial Black", sans-serif',
    body: '"Inter", sans-serif',
    mono: '"JetBrains Mono", monospace',
  },
};

// ═══════════════════════════════════════════════════
// EXPLOSIVE WORD-BY-WORD TEXT (MrBeast Style Titles)
// ═══════════════════════════════════════════════════
const ExplosiveWord: React.FC<{
  word: string;
  delay: number;
  color?: string;
  size?: number;
  outline?: boolean;
}> = ({ word, delay, color = VIRAL.colors.pureWhite, size = 90, outline = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appear = spring({
    frame: frame - delay,
    fps,
    config: { damping: 8, stiffness: 200 },
  });

  const scale = interpolate(appear, [0, 1], [0.5, 1]);
  const rotation = interpolate(appear, [0, 1], [-12, 0]);

  return (
    <div
      style={{
        opacity: appear,
        transform: `scale(${scale}) rotate(${rotation}deg)`,
        display: 'inline-block',
        margin: '0 8px',
      }}
    >
      <span
        style={{
          fontFamily: VIRAL.fonts.impact,
          fontSize: size,
          fontWeight: 900,
          color,
          textTransform: 'uppercase',
          letterSpacing: '-0.02em',
          textShadow: outline
            ? `-4px -4px 0 #000, 4px -4px 0 #000, -4px 4px 0 #000, 4px 4px 0 #000, 0 0 30px ${color}`
            : `0 0 40px ${color}, 0 0 20px ${color}`,
          WebkitTextStroke: outline ? '3px black' : 'none',
        }}
      >
        {word}
      </span>
    </div>
  );
};

// ═══════════════════════════════════════════════════
// GLITCH EFFECT (Pattern Interrupt)
// ═══════════════════════════════════════════════════
const GlitchOverlay: React.FC<{ intensity?: number }> = ({ intensity = 0.3 }) => {
  const frame = useCurrentFrame();
  
  const glitchActive = frame % 5 === 0;
  const offset = glitchActive ? Math.random() * 20 - 10 : 0;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transform: `translate(${offset}px, ${offset / 2}px)`,
        opacity: glitchActive ? intensity : 0,
        background: `linear-gradient(90deg, 
          ${VIRAL.colors.neonRed}33 0%, 
          transparent 50%, 
          ${VIRAL.colors.electricBlue}33 100%)`,
        mixBlendMode: 'screen',
        pointerEvents: 'none',
      }}
    />
  );
};

// ═══════════════════════════════════════════════════
// ANIMATED STAT CARD (Money Counter with Particle Burst)
// ═══════════════════════════════════════════════════
const ViralStatCard: React.FC<{
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  color: string;
  accentColor: string;
}> = ({ value, prefix = '', suffix = '', label, color, accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  const currentValue = Math.floor(interpolate(spr, [0, 1], [0, value]));

  // Particle explosion effect
  const particles = Array.from({ length: 16 }, (_, i) => {
    const angle = (i / 16) * Math.PI * 2;
    const distance = interpolate(spr, [0, 1], [0, 140]);
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    const opacity = interpolate(spr, [0, 0.5, 1], [0, 1, 0]);

    return (
      <div
        key={i}
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 12,
          height: 12,
          borderRadius: '50%',
          background: accentColor,
          transform: `translate(${x}px, ${y}px)`,
          opacity,
          boxShadow: `0 0 20px ${accentColor}`,
        }}
      />
    );
  });

  return (
    <div
      style={{
        position: 'relative',
        background: 'rgba(0,0,0,0.95)',
        border: `6px solid ${color}`,
        borderRadius: 24,
        padding: '36px 45px',
        boxShadow: `0 0 60px ${color}80, inset 0 0 60px ${color}20`,
        transform: `scale(${spr}) rotate(${interpolate(spr, [0, 1], [-4, 0])}deg)`,
      }}
    >
      {particles}
      
      <div
        style={{
          fontFamily: VIRAL.fonts.impact,
          fontSize: 130,
          fontWeight: 900,
          color,
          textAlign: 'center',
          lineHeight: 1,
          textShadow: `0 0 50px ${color}, 0 0 25px ${color}`,
          letterSpacing: '-0.03em',
        }}
      >
        {prefix}{currentValue.toLocaleString('en-IN')}{suffix}
      </div>
      
      <div
        style={{
          fontFamily: VIRAL.fonts.impact,
          fontSize: 36,
          fontWeight: 800,
          color: VIRAL.colors.pureWhite,
          textAlign: 'center',
          marginTop: 18,
          letterSpacing: '0.1em',
        }}
      >
        {label}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════
// ANIMATED CIRCLE CALLOUT (Kinetic Annotations)
// ═══════════════════════════════════════════════════
const AnimatedCircle: React.FC<{
  x: number;
  y: number;
  label: string;
  delay: number;
  color: string;
}> = ({ x, y, label, delay, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame: frame - delay,
    fps,
    config: { damping: 10, stiffness: 180 },
  });

  const pulse = Math.sin(frame / 10) * 0.15 + 1;

  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(-50%, -50%) scale(${spr})`,
      }}
    >
      {/* Outer pulsing ring */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: 120 * pulse,
          height: 120 * pulse,
          borderRadius: '50%',
          border: `5px solid ${color}`,
          opacity: 0.6,
        }}
      />
      
      {/* Inner dot */}
      <div
        style={{
          width: 50,
          height: 50,
          borderRadius: '50%',
          background: color,
          boxShadow: `0 0 40px ${color}`,
        }}
      />
      
      {/* Label with arrow */}
      <div
        style={{
          position: 'absolute',
          top: 70,
          left: '50%',
          transform: 'translateX(-50%)',
          whiteSpace: 'nowrap',
          background: 'rgba(0,0,0,0.95)',
          padding: '12px 24px',
          borderRadius: 12,
          border: `3px solid ${color}`,
        }}
      >
        <div
          style={{
            fontFamily: VIRAL.fonts.impact,
            fontSize: 28,
            color: VIRAL.colors.pureWhite,
            textShadow: `0 0 15px ${color}`,
          }}
        >
          {label}
        </div>
      </div>
      
      {/* Arrow */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          left: '50%',
          width: 0,
          height: 0,
          borderLeft: '10px solid transparent',
          borderRight: '10px solid transparent',
          borderBottom: `15px solid ${color}`,
        }}
      />
    </div>
  );
};

// ═══════════════════════════════════════════════════
// TOP PROGRESS BAR (Retention Hack)
// ═══════════════════════════════════════════════════
const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = (frame / durationInFrames) * 100;

  return (
    <div
      style={{
        position: 'absolute',
        top: 20,
        left: '5%',
        width: '90%',
        height: 8,
        background: 'rgba(255,255,255,0.2)',
        borderRadius: 10,
        overflow: 'hidden',
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${progress}%`,
          height: '100%',
          background: `linear-gradient(90deg, ${VIRAL.colors.neonRed}, ${VIRAL.colors.acidYellow})`,
          boxShadow: '0 0 20px rgba(255,230,0,0.8)',
        }}
      />
    </div>
  );
};

// Smooth Video Background Container with Loop to prevent seeking stalls
const VideoBG: React.FC<{ src: string; overlayOpacity?: number }> = ({ src, overlayOpacity = 0.65 }) => (
  <>
    <Loop durationInFrames={120}>
      <OffthreadVideo
        src={staticFile(src)}
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
        muted
      />
    </Loop>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: `rgba(0,0,0,${overlayOpacity})`,
      }}
    />
  </>
);

// ═══════════════════════════════════════════════════
// MAIN VIRAL COMPOSITION - 100% VIRAJ VOICE SYNCED
// Total Duration: 74.81s (2,244 Frames @ 30 FPS)
// ═══════════════════════════════════════════════════
export const BlinkitViralVersion: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: VIRAL.colors.deepBlack }}>
      {/* 🎧 MASTER AUDIO TRACKS */}
      <Audio src={staticFile('viraj_voiceover.mp3')} volume={1.0} acceptableTimeShiftInSeconds={0.2} />

      {/* TOP RETENTION PROGRESS BAR */}
      <ProgressBar />

      {/* ══════════════════════════════════════════════
          SCENE 1: THE HOOK (0s - 4.59s | Frames 0 - 137)
          "Everyone thinks Blinkit is bleeding money. They're wrong."
      ══════════════════════════════════════════════ */}
      <Sequence from={0} durationInFrames={137}>
        <AbsoluteFill>
          <VideoBG src="footage/delivery/money_burning.mp4" overlayOpacity={0.65} />
          <GlitchOverlay intensity={0.4} />

          <div
            style={{
              position: 'absolute',
              top: '42%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '95%',
              textAlign: 'center',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '10px 0',
            }}
          >
            <ExplosiveWord word="EVERYONE" delay={0} color={VIRAL.colors.pureWhite} size={70} />
            <ExplosiveWord word="THINKS" delay={5} color={VIRAL.colors.pureWhite} size={70} />
            <ExplosiveWord word="BLINKIT" delay={10} color={VIRAL.colors.acidYellow} size={85} />
            <ExplosiveWord word="IS" delay={15} color={VIRAL.colors.pureWhite} size={70} />
            <ExplosiveWord word="BLEEDING" delay={20} color={VIRAL.colors.neonRed} size={85} />
            <ExplosiveWord word="MONEY" delay={25} color={VIRAL.colors.neonRed} size={85} />
          </div>

          <Sequence from={70} durationInFrames={67}>
            <div
              style={{
                position: 'absolute',
                top: '65%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '95%',
                textAlign: 'center',
              }}
            >
              <ExplosiveWord word="THEY'RE" delay={0} color={VIRAL.colors.pureWhite} size={65} />
              <ExplosiveWord word="WRONG" delay={8} color={VIRAL.colors.acidYellow} size={110} />
            </div>
          </Sequence>
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 2A: STAT 1 - ₹47 LOSS (4.59s - 9.70s | Frames 137 - 290)
          "Yes, they lose 47 rupees per delivery..."
      ══════════════════════════════════════════════ */}
      <Sequence from={137} durationInFrames={153}>
        <AbsoluteFill>
          <VideoBG src="footage/delivery/dark_store_inside.mp4" overlayOpacity={0.75} />

          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '90%',
            }}
          >
            <ViralStatCard
              value={47}
              prefix="₹"
              label="LOSS PER DELIVERY"
              color={VIRAL.colors.neonRed}
              accentColor={VIRAL.colors.neonRed}
            />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 2B: STAT 2 - ₹2000 CR BURN (9.70s - 14.01s | Frames 290 - 420)
          "Yes, they've burned two thousand crores this year. But that's not a bug. It's the plan."
      ══════════════════════════════════════════════ */}
      <Sequence from={290} durationInFrames={130}>
        <AbsoluteFill>
          <VideoBG src="footage/counting-money.mp4" overlayOpacity={0.75} />

          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '90%',
            }}
          >
            <ViralStatCard
              value={2000}
              prefix="₹"
              suffix=" CR"
              label="BURNED THIS YEAR"
              color={VIRAL.colors.urgentOrange}
              accentColor={VIRAL.colors.urgentOrange}
            />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 3: THE REVEAL (14.01s - 22.20s | Frames 420 - 665)
          "Blinkit isn't a grocery company. They're building a consumer map..."
      ══════════════════════════════════════════════ */}
      <Sequence from={420} durationInFrames={245}>
        <AbsoluteFill>
          <VideoBG src="broll/broll_city_aerial.mp4" overlayOpacity={0.7} />

          <div
            style={{
              position: 'absolute',
              top: '20%',
              left: '8%',
              right: '8%',
            }}
          >
            <div
              style={{
                fontFamily: VIRAL.fonts.impact,
                fontSize: 34,
                color: VIRAL.colors.electricBlue,
                letterSpacing: '0.2em',
                marginBottom: 20,
              }}
            >
              ━━━ THE UNTOLD TRUTH
            </div>

            <div style={{ marginBottom: 35 }}>
              <ExplosiveWord word="BLINKIT" delay={0} color={VIRAL.colors.acidYellow} size={85} />
              <ExplosiveWord word="ISN'T" delay={8} color={VIRAL.colors.pureWhite} size={75} />
              <ExplosiveWord word="A" delay={14} color={VIRAL.colors.pureWhite} size={75} />
              <ExplosiveWord word="GROCERY" delay={20} color={VIRAL.colors.neonRed} size={85} />
              <ExplosiveWord word="COMPANY" delay={26} color={VIRAL.colors.neonRed} size={85} />
            </div>

            <div style={{ marginTop: 40 }}>
              <div
                style={{
                  fontFamily: VIRAL.fonts.impact,
                  fontSize: 52,
                  color: VIRAL.colors.pureWhite,
                  lineHeight: 1.2,
                  textShadow: `0 0 30px ${VIRAL.colors.electricBlue}`,
                }}
              >
                THEY'RE BUILDING THE MOST DETAILED CONSUMER MAP EVER CREATED
              </div>
            </div>
          </div>

          <Img
            src={staticFile('images/india_map_outline.png')}
            style={{
              position: 'absolute',
              bottom: '5%',
              right: '5%',
              width: '40%',
              opacity: 0.35,
              filter: `drop-shadow(0 0 30px ${VIRAL.colors.electricBlue})`,
            }}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 4: DATA NODES (22.20s - 35.93s | Frames 665 - 1077)
          "Every dark store is a data collection node..."
      ══════════════════════════════════════════════ */}
      <Sequence from={665} durationInFrames={412}>
        <AbsoluteFill>
          <VideoBG src="footage/delivery/dark_store_inside.mp4" overlayOpacity={0.8} />

          <div
            style={{
              position: 'absolute',
              top: '10%',
              left: '50%',
              transform: 'translateX(-50%)',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: VIRAL.fonts.impact,
                fontSize: 60,
                color: VIRAL.colors.acidYellow,
                textShadow: `0 0 40px ${VIRAL.colors.acidYellow}`,
              }}
            >
              EVERY DARK STORE = DATA NODE
            </div>
          </div>

          <AnimatedCircle x={25} y={38} label="11PM ALCOHOL ORDERS" delay={125} color={VIRAL.colors.neonRed} />
          <AnimatedCircle x={70} y={55} label="PREMIUM VS BUDGET" delay={216} color={VIRAL.colors.electricBlue} />
          <AnimatedCircle x={45} y={75} label="50,000+ BUILDINGS MAPPED" delay={315} color={VIRAL.colors.neonGreen} />
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 5: BIG PICTURE (35.93s - 46.47s | Frames 1077 - 1394)
          "This isn't about selling you chips. Owning last-mile infrastructure..."
      ══════════════════════════════════════════════ */}
      <Sequence from={1077} durationInFrames={317}>
        <AbsoluteFill>
          <VideoBG src="broll/broll_servers.mp4" overlayOpacity={0.75} />
          <GlitchOverlay intensity={0.25} />

          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '90%',
              textAlign: 'center',
            }}
          >
            <div style={{ marginBottom: 30 }}>
              <ExplosiveWord word="THIS" delay={0} color={VIRAL.colors.pureWhite} size={70} />
              <ExplosiveWord word="ISN'T" delay={5} color={VIRAL.colors.pureWhite} size={70} />
              <ExplosiveWord word="ABOUT" delay={10} color={VIRAL.colors.pureWhite} size={70} />
              <ExplosiveWord word="CHIPS" delay={15} color={VIRAL.colors.urgentOrange} size={90} />
            </div>

            <div style={{ marginTop: 40 }}>
              <div
                style={{
                  fontFamily: VIRAL.fonts.impact,
                  fontSize: 56,
                  color: VIRAL.colors.pureWhite,
                  lineHeight: 1.2,
                  textShadow: `0 0 35px ${VIRAL.colors.neonRed}`,
                }}
              >
                IT'S ABOUT OWNING LAST-MILE INFRASTRUCTURE
              </div>
              <div
                style={{
                  fontFamily: VIRAL.fonts.impact,
                  fontSize: 68,
                  color: VIRAL.colors.neonRed,
                  marginTop: 20,
                  textShadow: `0 0 50px ${VIRAL.colors.neonRed}`,
                }}
              >
                BEFORE AMAZON DOES
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 6: ZOMATO DEAL (46.47s - 56.29s | Frames 1394 - 1688)
          "Zomato didn't buy Blinkit for ₹4,400 CR to deliver Maggi..."
      ══════════════════════════════════════════════ */}
      <Sequence from={1394} durationInFrames={294}>
        <AbsoluteFill>
          <VideoBG src="broll/broll_city_night.mp4" overlayOpacity={0.7} />

          <div
            style={{
              position: 'absolute',
              top: '25%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '88%',
            }}
          >
            <ViralStatCard
              value={4400}
              prefix="₹"
              suffix=" CR"
              label="ZOMATO ACQUISITION DEAL"
              color={VIRAL.colors.acidYellow}
              accentColor={VIRAL.colors.acidYellow}
            />

            <div style={{ marginTop: 40, textAlign: 'center' }}>
              <div
                style={{
                  fontFamily: VIRAL.fonts.impact,
                  fontSize: 48,
                  color: VIRAL.colors.pureWhite,
                  marginBottom: 15,
                }}
              >
                NOT TO DELIVER MAGGI
              </div>
              <div
                style={{
                  fontFamily: VIRAL.fonts.impact,
                  fontSize: 54,
                  color: VIRAL.colors.acidYellow,
                  textShadow: `0 0 40px ${VIRAL.colors.acidYellow}`,
                }}
              >
                THE LOGISTICS LAYER FOR THE NEXT DECADE
              </div>
              <div style={{ marginTop: 25, display: 'flex', justifyContent: 'center', gap: 20 }}>
                <span style={{ fontFamily: VIRAL.fonts.impact, fontSize: 44, color: VIRAL.colors.neonGreen }}>
                  MEDICINE
                </span>
                <span style={{ fontFamily: VIRAL.fonts.impact, fontSize: 44, color: VIRAL.colors.electricBlue }}>
                  ELECTRONICS
                </span>
                <span style={{ fontFamily: VIRAL.fonts.impact, fontSize: 44, color: VIRAL.colors.urgentOrange }}>
                  EVERYTHING
                </span>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 7: YOU'RE THE PRODUCT (56.29s - 69.33s | Frames 1688 - 2079)
          "So when you order a ₹50 Coke in 10 mins... You're the product."
      ══════════════════════════════════════════════ */}
      <Sequence from={1688} durationInFrames={391}>
        <AbsoluteFill>
          <VideoBG src="footage/delivery/app_shopping.mp4" overlayOpacity={0.8} />

          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '90%',
              textAlign: 'center',
            }}
          >
            <div style={{ marginBottom: 35 }}>
              <div
                style={{
                  fontFamily: VIRAL.fonts.impact,
                  fontSize: 48,
                  color: VIRAL.colors.pureWhite,
                }}
              >
                WHEN YOU ORDER A ₹50 COKE IN 10 MINS...
              </div>
            </div>

            <div style={{ marginBottom: 30 }}>
              <ExplosiveWord word="YOU'RE" delay={90} color={VIRAL.colors.pureWhite} size={70} />
              <ExplosiveWord word="NOT" delay={98} color={VIRAL.colors.pureWhite} size={70} />
              <ExplosiveWord word="THE" delay={104} color={VIRAL.colors.pureWhite} size={70} />
              <ExplosiveWord word="CUSTOMER" delay={112} color={VIRAL.colors.urgentOrange} size={90} />
            </div>

            <div style={{ marginTop: 30 }}>
              <ExplosiveWord word="YOU'RE" delay={156} color={VIRAL.colors.pureWhite} size={80} />
              <ExplosiveWord word="THE" delay={164} color={VIRAL.colors.neonRed} size={100} />
              <ExplosiveWord word="PRODUCT" delay={172} color={VIRAL.colors.neonRed} size={120} />
            </div>

            <div
              style={{
                marginTop: 45,
                fontFamily: VIRAL.fonts.impact,
                fontSize: 38,
                color: VIRAL.colors.pureWhite,
                opacity: 0.95,
              }}
            >
              YOUR BUILDING · YOUR HABITS · YOUR NEIGHBORHOOD
            </div>
            <div
              style={{
                marginTop: 15,
                fontFamily: VIRAL.fonts.impact,
                fontSize: 48,
                color: VIRAL.colors.acidYellow,
                textShadow: `0 0 35px ${VIRAL.colors.acidYellow}`,
              }}
            >
              THAT'S WHAT THEY'RE BUYING
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 8: THE FINALE & PART 2 TEASE (69.33s - 74.81s | Frames 2079 - 2244)
          "And that data? It's worth billions more than the losses."
      ══════════════════════════════════════════════ */}
      <Sequence from={2079} durationInFrames={165}>
        <AbsoluteFill>
          <VideoBG src="pexels_vid_complex_data_visuali_1783246597611.mp4" overlayOpacity={0.8} />
          <GlitchOverlay intensity={0.5} />

          <div
            style={{
              position: 'absolute',
              top: '42%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '90%',
              textAlign: 'center',
            }}
          >
            <div style={{ marginBottom: 30 }}>
              <ExplosiveWord word="AND" delay={0} color={VIRAL.colors.pureWhite} size={65} />
              <ExplosiveWord word="THAT" delay={5} color={VIRAL.colors.pureWhite} size={65} />
              <ExplosiveWord word="DATA?" delay={10} color={VIRAL.colors.electricBlue} size={85} />
            </div>

            <div
              style={{
                fontFamily: VIRAL.fonts.impact,
                fontSize: 72,
                color: VIRAL.colors.moneyGreen,
                textShadow: `0 0 50px ${VIRAL.colors.moneyGreen}`,
                marginTop: 25,
              }}
            >
              IT'S WORTH BILLIONS MORE THAN THE LOSSES
            </div>
          </div>

          <Sequence from={fps * 2.5} durationInFrames={fps * 3.0}>
            <div
              style={{
                position: 'absolute',
                bottom: '10%',
                left: '50%',
                transform: 'translateX(-50%)',
              }}
            >
              <div
                style={{
                  background: `linear-gradient(135deg, ${VIRAL.colors.neonRed}, ${VIRAL.colors.acidYellow})`,
                  padding: '24px 50px',
                  borderRadius: 30,
                  border: `4px solid ${VIRAL.colors.pureWhite}`,
                  boxShadow: `0 0 50px ${VIRAL.colors.acidYellow}80`,
                }}
              >
                <div
                  style={{
                    fontFamily: VIRAL.fonts.impact,
                    fontSize: 48,
                    color: VIRAL.colors.deepBlack,
                    letterSpacing: '0.05em',
                  }}
                >
                  PART 2 → WHAT THEY DO WITH YOUR DATA
                </div>
              </div>
            </div>
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

export default BlinkitViralVersion;
