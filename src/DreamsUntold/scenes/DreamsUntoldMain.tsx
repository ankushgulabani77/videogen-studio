// src/DreamsUntold/scenes/DreamsUntoldMain.tsx
// MASTER COMPOSITION — "The Doctor Who Doesn't Exist Yet" - VERSION 3.0 (9 Minutes)
// 9 minutes 10 seconds = 16,500 frames at 30fps

import React from 'react';
import { AbsoluteFill, Sequence, staticFile } from 'remotion';
import { COLORS, ASSETS } from '../design';

// Package A — Typography
import { SectionTitle, QuotePunch, LowerThird, SourceCitation, ThreePointList, StoryCard, ScreenshotFlash } from '../components/typography';
// Package B — Data
import { CounterAnimation, BarChart, TimelineBar, IndiaMapDots, ProcessDiagram, StatCard } from '../components/data';
// Package C — Overlays
import { VideoLayer, ColorGrade, Vignette, CompanyCard, TitleCard } from '../components/overlays';

export const DreamsUntoldMain: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: COLORS.bgPrimary }}>

      {/* ════════════════════════════════════════════════════════
          THE HOOK [0:00 — 0:45]  [Frame 0 — 1350]
      ════════════════════════════════════════════════════════ */}

      {/* 0:00 - Real X-ray (Raw Stock) */}
      <Sequence from={0} durationInFrames={60}>
        <VideoLayer src={staticFile(ASSETS.stockV2.doctorXray1)} zoomDirection="in" zoomAmount={3} />
        <Vignette intensity={0.7} />
      </Sequence>

      {/* 0:02 - Crowded Hospital (Raw Stock) */}
      <Sequence from={60} durationInFrames={120}>
        <VideoLayer src={staticFile(ASSETS.stockV2.hospitalCrowd3)} zoomDirection="none" />
        <ColorGrade grade="desaturated" opacity={0.2} />
        <Vignette intensity={0.8} />
      </Sequence>

      {/* 0:06 - Empty Village Road (Raw Stock) */}
      <Sequence from={180} durationInFrames={60}>
        <VideoLayer src={staticFile(ASSETS.stockV2.ruralRoad1)} zoomDirection="in" zoomAmount={3} />
        <ColorGrade grade="dark" opacity={0.4} />
      </Sequence>

      {/* 0:08 - Black Screen Text 1 */}
      <Sequence from={240} durationInFrames={120}>
        <AbsoluteFill style={{ background: '#000' }}>
          <QuotePunch text="Not because they were bad doctors." color="white" startFrame={0} fontSize={64} />
        </AbsoluteFill>
      </Sequence>

      {/* 0:12 - Black Screen Text 2 */}
      <Sequence from={360} durationInFrames={90}>
        <AbsoluteFill style={{ background: '#000' }}>
          <QuotePunch text="Because they had 6 minutes." color="amber" startFrame={0} fontSize={80} />
        </AbsoluteFill>
      </Sequence>

      {/* 0:15 - AI Detection Realtime (Real Footage Qure) */}
      <Sequence from={450} durationInFrames={150}>
        <VideoLayer src={staticFile(ASSETS.realFootage.qure)} zoomDirection="in" zoomAmount={4} />
        <ColorGrade grade="teal" opacity={0.15} />
        <QuotePunch text="4.1 seconds." color="teal" startFrame={30} fontSize={90} />
      </Sequence>

      {/* 0:20 - India Map Zoom (Real Drone Aerial as backdrop) */}
      <Sequence from={600} durationInFrames={180}>
        <VideoLayer src={staticFile(ASSETS.stockV2.cityAerial3)} zoomDirection="out" zoomAmount={3} />
        <ColorGrade grade="dark" opacity={0.7} />
        <IndiaMapDots startFrame={0} highlightType="rural" label="600,000 Villages" sublabel="Waiting for an answer" />
      </Sequence>

      {/* 0:26 - TITLE CARD (Real Rural Night) */}
      <Sequence from={780} durationInFrames={570}>
        <VideoLayer src={staticFile(ASSETS.stockV2.villageNight1)} zoomDirection="in" zoomAmount={4} />
        <Vignette intensity={0.9} />
        <ColorGrade grade="dark" opacity={0.3} />
        <TitleCard
          titleLine1="The Doctor Who"
          titleLine2="Doesn't Exist Yet"
          subtitle="A Dreams Untold Investigation"
          channelName="DREAMS UNTOLD"
          startFrame={0}
        />
      </Sequence>

      {/* ════════════════════════════════════════════════════════
          SECTION 1 — THE REAL SCALE [0:45 — 2:30]  [1350 — 4500]
      ════════════════════════════════════════════════════════ */}

      {/* 1350 - 1530 (6s): City aerial */}
      <Sequence from={1350} durationInFrames={180}>
        <VideoLayer src={staticFile(ASSETS.stockV2.cityAerial1)} zoomDirection="in" zoomAmount={4} />
        <ColorGrade grade="desaturated" opacity={0.2} />
      </Sequence>

      {/* 1530 - 1710 (6s): Govt Hospital Exterior */}
      <Sequence from={1530} durationInFrames={180}>
        <VideoLayer src={staticFile(ASSETS.stockV2.govtHospital1)} zoomDirection="none" />
        <Vignette intensity={0.7} />
      </Sequence>

      {/* 1710 - 1890 (6s): Counter 1:834 */}
      <Sequence from={1710} durationInFrames={180}>
        <AbsoluteFill style={{ background: COLORS.bgPrimary }}>
          <CounterAnimation from={0} to={834} label="People per doctor" sublabel="National average — India" startFrame={30} duration={60} color="white" prefix="1 : " />
        </AbsoluteFill>
      </Sequence>

      {/* 1890 - 2070 (6s): Woman Walking Rural */}
      <Sequence from={1890} durationInFrames={180}>
        <VideoLayer src={staticFile(ASSETS.stockV2.womanWalking1)} zoomDirection="out" zoomAmount={3} />
        <ColorGrade grade="warm" opacity={0.3} />
      </Sequence>

      {/* 2070 - 2250 (6s): Rural Lamp Glow */}
      <Sequence from={2070} durationInFrames={180}>
        <VideoLayer src={staticFile(ASSETS.stockV2.lampGlow1)} zoomDirection="in" zoomAmount={5} />
      </Sequence>

      {/* 2250 - 2400 (5s): FAIR USE NEWS CLIP (NDTV) */}
      <Sequence from={2250} durationInFrames={150}>
        <VideoLayer src={staticFile(ASSETS.realFootage.ndtv)} zoomDirection="none" />
        <Vignette intensity={0.8} />
        <ColorGrade grade="desaturated" opacity={0.6} />
      </Sequence>

      {/* 2400 - 2580 (6s): 70/30 Quote */}
      <Sequence from={2400} durationInFrames={180}>
        <AbsoluteFill style={{ background: '#000' }}>
          <QuotePunch text="70% of doctors | 30% of India" color="amber" startFrame={0} fontSize={56} />
        </AbsoluteFill>
      </Sequence>

      {/* 2580 - 2760 (6s): Hospital Crowd 1 */}
      <Sequence from={2580} durationInFrames={180}>
        <VideoLayer src={staticFile(ASSETS.stockV2.hospitalCrowd1)} zoomDirection="in" zoomAmount={2} />
        <Vignette intensity={0.8} />
      </Sequence>

      {/* 2760 - 2940 (6s): Hospital Crowd 2 */}
      <Sequence from={2760} durationInFrames={180}>
        <VideoLayer src={staticFile(ASSETS.stockV2.hospitalCrowd2)} zoomDirection="out" zoomAmount={3} />
        <ColorGrade grade="desaturated" opacity={0.4} />
      </Sequence>

      {/* 2940 - 3120 (6s): Counter 1:11,000 */}
      <Sequence from={2940} durationInFrames={180}>
        <AbsoluteFill style={{ background: COLORS.bgPrimary }}>
          <CounterAnimation from={0} to={11000} label="People per doctor" sublabel="Rural Districts" startFrame={30} duration={60} color="red" prefix="1 : " />
        </AbsoluteFill>
      </Sequence>

      {/* 3120 - 3300 (6s): FAIR USE NEWS CLIP (WION) */}
      <Sequence from={3120} durationInFrames={180}>
        <VideoLayer src={staticFile(ASSETS.realFootage.wion)} zoomDirection="none" />
        <Vignette intensity={0.8} />
        <ColorGrade grade="desaturated" opacity={0.6} />
      </Sequence>

      {/* 3300 - 3480 (6s): Govt Hospital Inside */}
      <Sequence from={3300} durationInFrames={180}>
        <VideoLayer src={staticFile(ASSETS.stockV2.govtHospital2)} zoomDirection="in" zoomAmount={2} />
      </Sequence>

      {/* 3480 - 3660 (6s): 79.9% VACANT */}
      <Sequence from={3480} durationInFrames={180}>
        <AbsoluteFill style={{ background: '#000' }}>
          <SectionTitle title="79.9% VACANT" subtitle="Specialist positions in Community Health Centres" accentColor="red" startFrame={0} />
        </AbsoluteFill>
      </Sequence>

      {/* 3660 - 3840 (6s): Source Flash */}
      <Sequence from={3660} durationInFrames={180}>
        <AbsoluteFill style={{ background: COLORS.bgPrimary }}>
          <ScreenshotFlash src={staticFile(ASSETS.screenshots.mohStats)} startFrame={0} holdFrames={150} />
        </AbsoluteFill>
      </Sequence>

      {/* 3840 - 4020 (6s): Doctor Patient */}
      <Sequence from={3840} durationInFrames={180}>
        <VideoLayer src={staticFile(ASSETS.stockV2.doctorPatient1)} zoomDirection="in" zoomAmount={4} />
      </Sequence>

      {/* 4020 - 4200 (6s): Doctor Patient 2 */}
      <Sequence from={4020} durationInFrames={180}>
        <VideoLayer src={staticFile(ASSETS.stockV2.doctorPatient2)} zoomDirection="out" zoomAmount={2} />
        <ColorGrade grade="warm" opacity={0.2} />
      </Sequence>

      {/* 4200 - 4500 (10s): Bus Journey (Transition to Section 2) */}
      <Sequence from={4200} durationInFrames={300}>
        <VideoLayer src={staticFile(ASSETS.stockV2.busJourney1)} zoomDirection="in" zoomAmount={6} />
        <Vignette intensity={0.9} />
        <QuotePunch text="Then there are the people on the bus." color="white" startFrame={120} fontSize={60} />
      </Sequence>

      {/* The rest of the video goes here once built. */}
    </AbsoluteFill>
  );
};
