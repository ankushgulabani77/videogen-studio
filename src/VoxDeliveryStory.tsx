import React, { useEffect } from 'react';
import { AbsoluteFill, Sequence, useVideoConfig, Audio, staticFile } from 'remotion';
import {
  VoxTitleCard, AnnotatedImage, VoxDataCard, VoxMap,
  VoxSplitLayout, VoxHighlightText, VoxChapterMarker, VoxSourceBar,
} from './vox/VoxComponents';
import { VOX } from './vox/VoxDesignSystem';
import { loadVoxFonts } from './vox/loadFonts';

export const VoxDeliveryStory: React.FC = () => {
  const { fps } = useVideoConfig();

  useEffect(() => {
    loadVoxFonts();
  }, []);

  return (
    <AbsoluteFill style={{ background: VOX.colors.cream }}>
      {/* 🎧 AUDIO TRACKS */}
      {/* 1. Main Voiceover */}
      <Audio src={staticFile('blinkit_real_business_vo.mp3')} volume={1.0} />

      {/* 2. Background Documentary Music Beat */}
      <Audio src={staticFile('audio/dark-corporate-beat.mp3')} volume={0.12} />

      {/* ══ SCENE 1: Editorial Title Card (0-4s) ══ */}
      <Sequence from={0} durationInFrames={fps * 4}>
        <VoxTitleCard
          category="EXPLAINED"
          title="The 10-Minute Illusion"
          subtitle="How India's quick commerce boom is burning billions to deliver you a bottle of Coke."
          videoSrc="footage/delivery/local_store.mp4"
        />
      </Sequence>

      {/* ══ SCENE 2: The Hook Stat (4-9s) ══ */}
      <Sequence from={fps * 4} durationInFrames={fps * 5}>
        <VoxDataCard
          label="Loss Per Order"
          bigNumber="₹47"
          unit=""
          context="That's what companies lose every time they deliver your groceries in under 10 minutes."
          source="Redseer Consulting, 2024"
          accent={VOX.colors.red}
          videoSrc="footage/delivery/customer_ordering.mp4"
        />
      </Sequence>

      {/* ══ SCENE 3: Chapter 1 (9-12s) ══ */}
      <Sequence from={fps * 9} durationInFrames={fps * 3}>
        <VoxChapterMarker
          number="01"
          title="The Dark Store"
          videoSrc="footage/delivery/dark_store_inside.mp4"
        />
      </Sequence>

      {/* ══ SCENE 4: Annotated Dark Store (12-18s) ══ */}
      <Sequence from={fps * 12} durationInFrames={fps * 6}>
        <AnnotatedImage
          videoSrc="footage/delivery/product_chips.mp4"
          annotations={[
            {
              x: 30, y: 40,
              radius: 110,
              note: "no customers\nallowed inside",
              color: VOX.colors.red,
              delay: 0.5,
            },
            {
              x: 70, y: 65,
              radius: 90,
              note: "1,500+ SKUs\nin 2,000 sq ft",
              color: VOX.colors.blue,
              delay: 2,
            },
          ]}
        />
        <VoxSourceBar source="Blinkit warehouse tour" detail="Gurugram, 2024" />
      </Sequence>

      {/* ══ SCENE 5: The Map (18-25s) ══ */}
      <Sequence from={fps * 18} durationInFrames={fps * 7}>
        <VoxMap
          title="Where the money burns"
          videoSrc="broll/broll_city_night.mp4"
          regions={[
            { name: 'Mumbai', x: 25, y: 50, highlighted: true },
            { name: 'Delhi', x: 45, y: 25, highlighted: true },
            { name: 'Bangalore', x: 50, y: 75, highlighted: true },
            { name: 'Hyderabad', x: 55, y: 60 },
            { name: 'Pune', x: 35, y: 55 },
            { name: 'Chennai', x: 55, y: 80 },
          ]}
          routes={[
            { from: 0, to: 1 },
            { from: 0, to: 2 },
          ]}
        />
      </Sequence>

      {/* ══ SCENE 6: Split Layout Story (25-32s) ══ */}
      <Sequence from={fps * 25} durationInFrames={fps * 7}>
        <VoxSplitLayout
          videoSrc="footage/delivery/rider_racing.mp4"
          imageSide="left"
          label="The People Behind"
          headline="Riders earn ₹15 per delivery"
          body="After fuel, phone bills, and vehicle maintenance, most quick commerce riders take home less than minimum wage — despite delivering 40+ orders daily."
        />
      </Sequence>

      {/* ══ SCENE 7: Highlight Quote (32-37s) ══ */}
      <Sequence from={fps * 32} durationInFrames={fps * 5}>
        <VoxHighlightText
          before="The entire business model depends on"
          highlighted="venture capital subsidies"
          after="— not sustainable unit economics."
          videoSrc="footage/delivery/app_shopping.mp4"
        />
      </Sequence>

      {/* ══ SCENE 8: Chapter 2 (37-40s) ══ */}
      <Sequence from={fps * 37} durationInFrames={fps * 3}>
        <VoxChapterMarker
          number="02"
          title="The Reckoning"
          videoSrc="footage/delivery/money_burning.mp4"
        />
      </Sequence>

      {/* ══ SCENE 9: Big Number Reveal (40-46s) ══ */}
      <Sequence from={fps * 40} durationInFrames={fps * 6}>
        <VoxDataCard
          label="Monthly Cash Burn"
          bigNumber="₹200"
          unit="CR"
          context="Combined losses across Blinkit, Zepto, and Swiggy Instamart — every single month."
          source="Company filings, FY 2024"
          accent={VOX.colors.orange}
          videoSrc="footage/delivery/money_burning_fast.mp4"
        />
      </Sequence>

      {/* ══ SCENE 10: Closing Question (46-52s) ══ */}
      <Sequence from={fps * 46} durationInFrames={fps * 6}>
        <VoxHighlightText
          before="When the VC money dries up,"
          highlighted="who pays the real price?"
          after=""
          videoSrc="footage/delivery/bubble_burst.mp4"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
