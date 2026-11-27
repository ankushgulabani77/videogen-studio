import React from 'react';
import { AbsoluteFill, Sequence, staticFile, Video } from 'remotion';
import {
  BlockbusterHookPunch,
  Dave2DMinimalSpecTable,
  KineticPriceDuelBadge,
  ProfessionalSplitScreenDuel,
  RapidFeatureMicroPill,
  SplitRefreshRateDuel,
} from './components_v3';

/**
 * GooglebookMotionShowcase_v3 — Elite Consumer Tech Motion Showcase
 * Demonstrates all 6 next-gen components over live hardware B-roll:
 * 0 - 110: BlockbusterHookPunch ("APPLE HAS A $999 PROBLEM")
 * 110 - 260: Dave2DMinimalSpecTable (Dave2D Minimalist 3-Column Spec Comparison)
 * 260 - 370: KineticPriceDuelBadge (MacBook Air $999 vs Googlebook $899 Clash)
 * 370 - 470: RapidFeatureMicroPill ("120Hz TOUCH OLED · 500 NITS")
 * 470 - 590: SplitRefreshRateDuel (60Hz Standard LCD vs 120Hz Ultra-Fluid OLED)
 * 590 - 740: ProfessionalSplitScreenDuel (Dual Live Stream Broadcast Split Screen Shootout)
 */
export const GooglebookMotionShowcase_v3: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#060A14' }}>
      {/* Background B-Roll video loop (Dave2D hardware shoot b-roll) for lower-thirds/overlays */}
      <Sequence from={0} durationInFrames={590}>
        <Video
          src={staticFile('googlebook_vs_mac_pc/assets/footage/clip20_dave2d_hands_on_overview.mp4')}
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.70) contrast(1.05)',
          }}
          muted
          loop
        />
      </Sequence>

      {/* 1. Blockbuster Hook Punch (0 - 110 frames) */}
      <Sequence from={0} durationInFrames={110}>
        <BlockbusterHookPunch
          headline="GOOGLEBOOK 14: THE $899 DISRUPTION"
          highlightText="THE $899 DISRUPTION"
          subtitle="120Hz TOUCH OLED · 16GB RAM STANDARD · 22-HR BATTERY"
          eyebrow="GOOGLE'S $899 HARDWARE REVOLUTION"
          durationInFrames={110}
        />
      </Sequence>

      {/* 2. Dave2D Minimal Spec Table (110 - 260 frames) */}
      <Sequence from={110} durationInFrames={150}>
        <Dave2DMinimalSpecTable
          appleTitle="M3 MacBook Air"
          googleTitle="Googlebook 14"
          durationInFrames={150}
        />
      </Sequence>

      {/* 3. Kinetic Price Duel Badge (260 - 370 frames) */}
      <Sequence from={260} durationInFrames={110}>
        <KineticPriceDuelBadge
          applePrice="$999"
          appleSpec="8GB RAM · 256GB SSD"
          googlePrice="$899"
          googleSpec="16GB RAM · 512GB SSD"
          durationInFrames={110}
        />
      </Sequence>

      {/* 4. Rapid Feature Micro-Pill (370 - 470 frames) */}
      <Sequence from={370} durationInFrames={100}>
        <RapidFeatureMicroPill
          title="120Hz TOUCH OLED"
          subtitle="500 NITS HDR · 100% DCI-P3 COLOR"
          badgeText="VS 60Hz LCD"
          logo="google"
          accentColor="#38BDF8"
          durationInFrames={100}
        />
      </Sequence>

      {/* 5. Split Refresh Rate Duel (470 - 590 frames) */}
      <Sequence from={470} durationInFrames={120}>
        <SplitRefreshRateDuel
          durationInFrames={120}
          appleLabel="60Hz STANDARD LCD"
          appleSub="MACBOOK AIR · 16.6ms FRAME INTERVAL"
          googleLabel="120Hz TOUCH OLED"
          googleSub="GOOGLEBOOK 14 · 8.3ms ULTRA-FLUID"
        />
      </Sequence>

      {/* 6. Professional Split-Screen Duel (590 - 740 frames) */}
      <Sequence from={590} durationInFrames={150}>
        <ProfessionalSplitScreenDuel
          leftVideoSrc="googlebook_vs_mac_pc/assets/footage/clip25_apple_macbook_air_unibody_flyover.mp4"
          rightVideoSrc="googlebook_vs_mac_pc/assets/footage/clip04_touchscreen_2k_display.mp4"
          leftTitle="M3 MACBOOK AIR"
          leftMetric="60Hz LCD · 8GB RAM"
          leftLogo="apple"
          rightTitle="GOOGLEBOOK 14"
          rightMetric="120Hz TOUCH OLED · 16GB RAM"
          rightLogo="google"
          durationInFrames={150}
          accentColor="#38BDF8"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
