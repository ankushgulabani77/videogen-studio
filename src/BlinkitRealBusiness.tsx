import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Img,
  staticFile,
  Audio,
} from 'remotion';

// ═══════════════════════════════════════════════════
// VOX DESIGN SYSTEM - HIGH-CONTRAST EDITORIAL STYLES
// ═══════════════════════════════════════════════════
const VOX = {
  colors: {
    cream: '#F5F1E8',
    dark: '#0D0D0D',
    yellow: '#FFD814',
    red: '#FF2A2A',
    orange: '#FF6B00',
    charcoal: '#1E1E1E',
    white: '#FFFFFF',
    dimText: '#A0A0A0',
  },
  fonts: {
    impact: '"Impact", "Barlow", "Arial Black", sans-serif',
    body: '"Inter", "Helvetica Neue", sans-serif',
    serif: '"Lora", Georgia, serif',
    handwritten: '"Caveat", cursive',
  },
};

// ═══════════════════════════════════════════════════
// HIGH-PERFORMANCE IMAGE BACKGROUND (Zero Video Engine Stutter)
// ═══════════════════════════════════════════════════
const HighPerfBackground: React.FC<{
  src: string;
  overlay?: string;
  zoom?: boolean;
}> = ({ src, overlay = 'rgba(0,0,0,0.7)', zoom = true }) => {
  const frame = useCurrentFrame();
  const scale = zoom ? interpolate(frame, [0, 300], [1.05, 1], { extrapolateRight: 'clamp' }) : 1;

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale})`,
          filter: 'brightness(0.5) contrast(1.2)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: overlay,
        }}
      />
    </div>
  );
};

// ═══════════════════════════════════════════════════
// KINETIC VOX TYPOGRAPHY COMPONENT
// ═══════════════════════════════════════════════════
const VoxImpactText: React.FC<{
  text: string;
  size?: number;
  color?: string;
  delay?: number;
  align?: 'left' | 'center' | 'right';
  fontFamily?: string;
}> = ({
  text,
  size = 64,
  color = VOX.colors.white,
  delay = 0,
  align = 'center',
  fontFamily = VOX.fonts.impact,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  const opacity = spr;
  const translateY = (1 - spr) * 30;

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        textAlign: align,
      }}
    >
      <span
        style={{
          fontFamily,
          fontSize: size,
          fontWeight: 900,
          color,
          lineHeight: 1.15,
          textTransform: 'uppercase',
          letterSpacing: '-0.01em',
          textShadow: '0 4px 25px rgba(0,0,0,0.9)',
          display: 'inline-block',
        }}
      >
        {text}
      </span>
    </div>
  );
};

// Animated Number Stat Counter
const StatCounter: React.FC<{
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
  color?: string;
  delay?: number;
}> = ({ target, prefix = '', suffix = '', label, color = VOX.colors.yellow, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame: frame - delay,
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  const currentVal = Math.floor(
    interpolate(spr, [0, 1], [0, target], {
      extrapolateRight: 'clamp',
    })
  );

  return (
    <div
      style={{
        opacity: spr,
        transform: `scale(${interpolate(spr, [0, 1], [0.85, 1])})`,
        background: 'rgba(15, 15, 15, 0.85)',
        borderLeft: `8px solid ${color}`,
        borderRadius: 16,
        padding: '24px 32px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.8)',
      }}
    >
      <div
        style={{
          fontFamily: VOX.fonts.impact,
          fontSize: 110,
          fontWeight: 900,
          color,
          lineHeight: 1,
        }}
      >
        {prefix}
        {currentVal.toLocaleString('en-IN')}
        {suffix}
      </div>
      <div
        style={{
          fontFamily: VOX.fonts.body,
          fontSize: 26,
          fontWeight: 700,
          color: VOX.colors.cream,
          marginTop: 8,
          letterSpacing: 1,
        }}
      >
        {label}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════
// MASTER COMPOSITION — 100% VIRAJ VOICE SYNCED & 0% LAG
// Total Duration: 74.81 Seconds (2,244 Frames @ 30 FPS)
// ═══════════════════════════════════════════════════
export const BlinkitRealBusiness: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: VOX.colors.dark, overflow: 'hidden' }}>
      {/* 🎧 MASTER AUDIO TRACKS — Rendered at root container level for uninterrupted playback */}
      <Audio
        src={staticFile('viraj_voiceover.mp3')}
        volume={1.0}
        acceptableTimeShiftInSeconds={0.2}
      />

      {/* ══════════════════════════════════════════════
          SCENE 1: THE HOOK (0s - 4.59s | Frames 0 - 137)
          "Everyone thinks Blinkit is bleeding money. They're wrong."
      ══════════════════════════════════════════════ */}
      <Sequence from={0} durationInFrames={137}>
        <AbsoluteFill>
          <HighPerfBackground src="images/money_burning.jpg" overlay="rgba(0,0,0,0.65)" />

          <div
            style={{
              position: 'absolute',
              top: '42%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '90%',
              display: 'flex',
              flexDirection: 'column',
              gap: 15,
            }}
          >
            <VoxImpactText text="EVERYONE THINKS" size={62} color={VOX.colors.cream} delay={0} />
            <VoxImpactText text="BLINKIT IS BLEEDING MONEY." size={68} color={VOX.colors.white} delay={15} />
            <div style={{ marginTop: 25 }}>
              <VoxImpactText text="THEY'RE WRONG." size={96} color={VOX.colors.yellow} delay={70} />
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 2: THE SETUP (4.59s - 14.01s | Frames 137 - 420)
          "Yes, they lose ₹47 per delivery. Burned ₹2,000 crores... It's the plan."
      ══════════════════════════════════════════════ */}
      <Sequence from={137} durationInFrames={283}>
        <AbsoluteFill>
          <HighPerfBackground src="images/dark_warehouse.jpg" overlay="rgba(10,10,10,0.85)" />

          <div
            style={{
              position: 'absolute',
              top: '20%',
              left: '8%',
              right: '8%',
              display: 'flex',
              flexDirection: 'column',
              gap: 30,
            }}
          >
            {/* Stat 1: ₹47 Loss */}
            <StatCounter
              target={47}
              prefix="₹"
              label="LOSS PER DELIVERY"
              color={VOX.colors.red}
              delay={0}
            />

            {/* Stat 2: ₹2,000 CR Burned */}
            <Sequence from={90} durationInFrames={193}>
              <StatCounter
                target={2000}
                prefix="₹"
                suffix=" CR"
                label="BURNED THIS YEAR"
                color={VOX.colors.orange}
                delay={0}
              />
            </Sequence>

            {/* Twist: It's the plan */}
            <Sequence from={180} durationInFrames={103}>
              <div style={{ marginTop: 20, textAlign: 'center' }}>
                <VoxImpactText text="BUT THAT'S NOT A BUG." size={48} color={VOX.colors.cream} delay={0} />
                <VoxImpactText text="IT'S THE PLAN." size={82} color={VOX.colors.yellow} delay={15} />
              </div>
            </Sequence>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 3: THE REVEAL (14.01s - 22.20s | Frames 420 - 665)
          "Blinkit isn't a grocery company. They're building a consumer map..."
      ══════════════════════════════════════════════ */}
      <Sequence from={420} durationInFrames={245}>
        <AbsoluteFill style={{ background: VOX.colors.cream }}>
          <HighPerfBackground src="images/global_map_bg.png" overlay="rgba(245, 241, 232, 0.82)" />

          <div
            style={{
              position: 'absolute',
              top: '30%',
              left: '8%',
              right: '8%',
            }}
          >
            <div style={{ fontFamily: VOX.fonts.body, fontSize: 32, fontWeight: 900, color: VOX.colors.red, letterSpacing: 2, marginBottom: 15 }}>
              ━━ THE UNTOLD TRUTH
            </div>
            <VoxImpactText text="BLINKIT ISN'T A GROCERY COMPANY." size={76} color={VOX.colors.dark} delay={0} align="left" />
            
            <div style={{ marginTop: 35 }}>
              <VoxImpactText text="THEY'RE BUILDING THE MOST DETAILED CONSUMER MAP EVER CREATED." size={48} color={VOX.colors.charcoal} delay={70} align="left" />
            </div>
          </div>

          <Img
            src={staticFile('images/india_map_outline.png')}
            style={{
              position: 'absolute',
              bottom: '5%',
              right: '5%',
              width: '45%',
              opacity: 0.25,
            }}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 4: THE EVIDENCE (22.20s - 35.93s | Frames 665 - 1077)
          "Every dark store is a data collection node..."
      ══════════════════════════════════════════════ */}
      <Sequence from={665} durationInFrames={412}>
        <AbsoluteFill>
          <HighPerfBackground src="images/dark_store.jpg" overlay="rgba(0,0,0,0.8)" />

          <div style={{ position: 'absolute', top: '10%', left: '8%', right: '8%' }}>
            <VoxImpactText text="EVERY DARK STORE IS A DATA NODE" size={56} color={VOX.colors.yellow} delay={0} align="left" />
          </div>

          {/* List of Data Points (Timed precisely to Viraj's speech) */}
          <div
            style={{
              position: 'absolute',
              top: '25%',
              left: '8%',
              right: '8%',
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            {/* Point 1: 11 PM Alcohol */}
            <Sequence from={125} durationInFrames={287}>
              <div style={{ background: 'rgba(255,42,42,0.15)', borderLeft: `6px solid ${VOX.colors.red}`, padding: '18px 24px', borderRadius: 12 }}>
                <span style={{ fontFamily: VOX.fonts.body, fontSize: 32, fontWeight: 800, color: VOX.colors.white }}>
                  📍 11 PM Alcohol & Party Order Hubs
                </span>
              </div>
            </Sequence>

            {/* Point 2: Premium vs Budget */}
            <Sequence from={216} durationInFrames={196}>
              <div style={{ background: 'rgba(255,216,20,0.15)', borderLeft: `6px solid ${VOX.colors.yellow}`, padding: '18px 24px', borderRadius: 12 }}>
                <span style={{ fontFamily: VOX.fonts.body, fontSize: 32, fontWeight: 800, color: VOX.colors.white }}>
                  💳 Premium vs Budget Neighborhood Brands
                </span>
              </div>
            </Sequence>

            {/* Point 3: Money Velocity */}
            <Sequence from={315} durationInFrames={97}>
              <div style={{ background: 'rgba(255,107,0,0.15)', borderLeft: `6px solid ${VOX.colors.orange}`, padding: '18px 24px', borderRadius: 12 }}>
                <span style={{ fontFamily: VOX.fonts.body, fontSize: 32, fontWeight: 800, color: VOX.colors.white }}>
                  ⚡ Exact Pincode Money Velocity & 50,000 Society Maps
                </span>
              </div>
            </Sequence>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 5: BIG PICTURE (35.93s - 46.47s | Frames 1077 - 1394)
          "This isn't about selling you chips. Owning last-mile infrastructure..."
      ══════════════════════════════════════════════ */}
      <Sequence from={1077} durationInFrames={317}>
        <AbsoluteFill style={{ background: VOX.colors.dark }}>
          <HighPerfBackground src="images/server_rack.png" overlay="rgba(10,10,10,0.85)" />

          <div
            style={{
              position: 'absolute',
              top: '35%',
              left: '8%',
              right: '8%',
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            <VoxImpactText text="THIS ISN'T ABOUT SELLING CHIPS." size={60} color={VOX.colors.cream} delay={0} align="left" />
            <div style={{ marginTop: 20 }}>
              <VoxImpactText text="IT'S ABOUT OWNING LAST-MILE INFRASTRUCTURE BEFORE AMAZON DOES." size={54} color={VOX.colors.red} delay={98} align="left" />
            </div>
            <div style={{ marginTop: 20 }}>
              <VoxImpactText text="Groceries are just bait to map the territory." size={40} color={VOX.colors.white} delay={175} align="left" fontFamily={VOX.fonts.body} />
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 6: THE TURN (46.47s - 56.29s | Frames 1394 - 1688)
          "Zomato didn't buy Blinkit for ₹4,400 CR to deliver Maggi..."
      ══════════════════════════════════════════════ */}
      <Sequence from={1394} durationInFrames={294}>
        <AbsoluteFill>
          <HighPerfBackground src="images/urban_night.jpg" overlay="rgba(0,0,0,0.8)" />

          <div style={{ position: 'absolute', top: '25%', left: '8%', right: '8%' }}>
            <StatCounter target={4400} prefix="₹" suffix=" CR" label="ZOMATO ACQUISITION DEAL" color={VOX.colors.yellow} delay={0} />

            <div style={{ marginTop: 40 }}>
              <VoxImpactText text="NOT TO DELIVER MAGGI." size={68} color={VOX.colors.cream} delay={30} align="left" />
              <div style={{ marginTop: 15 }}>
                <VoxImpactText text="THE LOGISTICS LAYER FOR THE NEXT DECADE." size={56} color={VOX.colors.white} delay={84} align="left" />
              </div>
              <div style={{ marginTop: 25, display: 'flex', gap: 20 }}>
                <span style={{ fontFamily: VOX.fonts.impact, fontSize: 44, color: VOX.colors.orange }}>MEDICINE.</span>
                <span style={{ fontFamily: VOX.fonts.impact, fontSize: 44, color: VOX.colors.orange }}>ELECTRONICS.</span>
                <span style={{ fontFamily: VOX.fonts.impact, fontSize: 44, color: VOX.colors.yellow }}>EVERYTHING.</span>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 7: THE IMPLICATION (56.29s - 69.33s | Frames 1688 - 2079)
          "So when you order a ₹50 Coke... You're not the customer. You're the product."
      ══════════════════════════════════════════════ */}
      <Sequence from={1688} durationInFrames={391}>
        <AbsoluteFill style={{ background: VOX.colors.cream }}>
          <HighPerfBackground src="images/delivery_rider.jpg" overlay="rgba(245, 241, 232, 0.85)" />

          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '88%',
              textAlign: 'center',
            }}
          >
            <VoxImpactText text="WHEN YOU ORDER A ₹50 COKE IN 10 MINS..." size={44} color={VOX.colors.charcoal} delay={0} />
            
            <div style={{ margin: '40px 0' }}>
              <VoxImpactText text="YOU'RE NOT THE CUSTOMER." size={64} color={VOX.colors.dark} delay={90} />
              <div style={{ marginTop: 15 }}>
                <VoxImpactText text="YOU'RE THE PRODUCT." size={90} color={VOX.colors.red} delay={156} />
              </div>
            </div>

            <VoxImpactText text="Your Building. Your Habits. Your Neighborhood." size={36} color={VOX.colors.charcoal} delay={230} fontFamily={VOX.fonts.body} />
            <VoxImpactText text="THAT'S WHAT THEY'RE REALLY BUYING." size={46} color={VOX.colors.dark} delay={310} />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 8: THE LOOP (69.33s - 74.81s | Frames 2079 - 2244)
          "And that data? It's worth billions more than the losses."
      ══════════════════════════════════════════════ */}
      <Sequence from={2079} durationInFrames={165}>
        <AbsoluteFill style={{ background: VOX.colors.dark }}>
          <HighPerfBackground src="images/warehouse_dark.jpg" overlay="rgba(10,10,10,0.85)" />

          <div
            style={{
              position: 'absolute',
              top: '42%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '88%',
              textAlign: 'center',
            }}
          >
            <VoxImpactText text="AND THAT DATA?" size={56} color={VOX.colors.cream} delay={0} />
            <div style={{ marginTop: 20 }}>
              <VoxImpactText text="IT'S WORTH BILLIONS MORE THAN THE LOSSES." size={76} color={VOX.colors.yellow} delay={38} />
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

export default BlinkitRealBusiness;
