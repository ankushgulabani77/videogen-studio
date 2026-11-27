import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import {
  TechAmbientBackdrop,
  TechProductHeroCallout,
  HeadToHeadSpecMatrix,
  FeaturePillBanner,
  LimitationWarningHUD,
} from './components_v2';

/**
 * GooglebookMotionShowcase — Visual QA showcase composition for new v2 components.
 * 0 - 150: TechProductHeroCallout (Googlebook 14)
 * 150 - 300: HeadToHeadSpecMatrix (MacBook Air vs Googlebook 14)
 * 300 - 450: FeaturePillBanner (120Hz Touch OLED & 22-Hour Battery)
 * 450 - 600: LimitationWarningHUD (Desktop Runtime Bound)
 */
export const GooglebookMotionShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#060A14' }}>
      {/* 1. Tech Product Hero Callout (0 - 150 frames) */}
      <Sequence from={0} durationInFrames={150}>
        <AbsoluteFill>
          <TechAmbientBackdrop primaryAccent="#38BDF8" secondaryAccent="#6366F1" />
          <TechProductHeroCallout
            brand="google"
            headline="GOOGLEBOOK 14"
            eyebrow="CONSUMER SILICON BENCHMARK · 2026"
            priceTag="$899"
            accentColor="#38BDF8"
            secondaryLogo="snapdragon"
          />
        </AbsoluteFill>
      </Sequence>

      {/* 2. Head-to-Head Spec Matrix (150 - 300 frames) */}
      <Sequence from={150} durationInFrames={150}>
        <AbsoluteFill>
          <TechAmbientBackdrop primaryAccent="#10B981" secondaryAccent="#38BDF8" />
          <HeadToHeadSpecMatrix
            headline="HEAD-TO-HEAD: MACBOOK AIR VS GOOGLEBOOK 14"
            eyebrow="$999 HARDWARE AUDIT · DOLLAR-FOR-DOLLAR BENCHMARK"
          />
        </AbsoluteFill>
      </Sequence>

      {/* 3. Feature Pill Banner (300 - 450 frames) */}
      <Sequence from={300} durationInFrames={150}>
        <AbsoluteFill>
          <TechAmbientBackdrop primaryAccent="#38BDF8" secondaryAccent="#06B6D4" />
          <FeaturePillBanner
            title="120Hz TOUCH OLED · 500 NITS"
            highlightMetric="120Hz"
            subtitle="ULTRA-FLUID TOUCH SURFACE · 100% DCI-P3"
            logo="google"
            accentColor="#38BDF8"
            position="bottom-dock"
          />
        </AbsoluteFill>
      </Sequence>

      {/* 4. Limitation Warning HUD (450 - 600 frames) */}
      <Sequence from={450} durationInFrames={150}>
        <AbsoluteFill>
          <TechAmbientBackdrop primaryAccent="#F59E0B" secondaryAccent="#EF4444" />
          <LimitationWarningHUD
            headline="DA VINCI RESOLVE & PREMIERE · DESKTOP RUNTIME BOUND"
            eyebrow="PROFESSIONAL CREATIVE WALL · SOFTWARE AUDIT"
            accentColor="#F59E0B"
          />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
