// src/compositions/ReviewOverlays.tsx
// Mounts every review-driven overlay from the honest 100Cr film review.
// Code-only overlays: CountdownClock, StatCard, BarCompare, DeathCounter,
//   NuclearBlast, NobelCard, HeadlineGrid, SocialPoll, LockKey, ProteinAnnotations.
// PNG-backed overlays: ImageOverlay (auto-shows image if file exists; fails silently).
// To disable any overlay individually, comment out its entry in OVERLAYS below.

import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SECTIONS } from '../data/schedules';

import { CountdownClock }          from '../components/review/CountdownClock';
import { StatCard }                from '../components/review/StatCard';
import { NuclearBlastOverlay }     from '../components/review/NuclearBlastOverlay';
import { BarCompareApolloIphone }  from '../components/review/BarCompareApolloIphone';
import { DeathCounter }            from '../components/review/DeathCounter';
import { NobelCertificateCard }    from '../components/review/NobelCertificateCard';
import { HeadlineGrid }            from '../components/review/HeadlineGrid';
import { SocialPollCard }          from '../components/review/SocialPollCard';
import { LockKeyDiagram }          from '../components/review/LockKeyDiagram';
import { ProteinAnnotations }      from '../components/review/ProteinAnnotations';
import { ImageOverlay }            from '../components/review/ImageOverlay';

type Section = (typeof SECTIONS)[number];
const get = (id: number): Section | undefined => SECTIONS.find((s) => s.id === id);

// ─────────────────────────────────────────────────────────────────────────────
// All overlays in one flat array: { id, fromOffset, duration, render }
// ─────────────────────────────────────────────────────────────────────────────
const OVERLAYS: Array<{
  id: number;
  fromOffset: number;
  duration: number;
  render: (s: Section) => React.ReactNode;
}> = [

  // ── COLD OPEN ─────────────────────────────────────────────────────────────

  // S1 | 0:00 | Countdown preroll
  {
    id: 1, fromOffset: 0, duration: 62,
    render: () => <CountdownClock seconds={2} darken fadeInFrames={4} fadeOutFrames={6} />,
  },
  // S1 | 0:01.3 | Apollo stat card
  {
    id: 1, fromOffset: 40, duration: 90,
    render: () => (
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' }}>
        <StatCard title="July 20, 1969" lines={['238,855 miles · 8 days 3 hours · Mission impossible']} align="center" />
      </AbsoluteFill>
    ),
  },

  // S2 | 0:04.7 | Hiroshima stat + blast radius mini-map
  {
    id: 2, fromOffset: 10, duration: 115,
    render: () => (
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: 100, left: 110 }}>
          <StatCard
            title="August 6, 1945 · Hiroshima"
            lines={['TNT Equivalent: 15,000 tons', '80,000 dead in 0.3 seconds']}
            align="left"
            width={820}
          />
        </div>
        <div style={{ position: 'absolute', bottom: 150, right: 90 }}>
          <NuclearBlastOverlay center="Mumbai" ringsKm={[0.5, 1, 2]} width={640} height={380} />
        </div>
      </AbsoluteFill>
    ),
  },

  // S3 | 0:09 | Apollo vs iPhone bar compare (spring-animated)
  {
    id: 3, fromOffset: 18, duration: 220,
    render: () => (
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' }}>
        <BarCompareApolloIphone />
      </AbsoluteFill>
    ),
  },

  // S4 | 0:18 | Live cancer death counter
  {
    id: 4, fromOffset: 0, duration: 400,
    render: () => <DeathCounter ratePerMinute={19} startFromSeconds={0} />,
  },

  // S6 | 0:35 | Nobel broadcast card (pure-code, no missing image)
  {
    id: 6, fromOffset: 10, duration: 210,
    render: () => (
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' }}>
        <NobelCertificateCard />
      </AbsoluteFill>
    ),
  },


  // S7 | 0:44 | Social poll card — right side
  {
    id: 7, fromOffset: 12, duration: 150,
    render: () => (
      <div style={{ position: 'absolute', right: 100, bottom: 180, pointerEvents: 'none' }}>
        <SocialPollCard
          question="Have you heard of AlphaFold?"
          yesPercent={6}
          noPercent={94}
          handle="@netflixdoc"
        />
      </div>
    ),
  },

  // ── ACT I: THE PROTEIN WALL ──────────────────────────────────────────────

  // S8 | 0:50 | Lock and key diagram
  {
    id: 8, fromOffset: 40, duration: 220,
    render: () => (
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' }}>
        <LockKeyDiagram />
      </AbsoluteFill>
    ),
  },

  // S9 | 1:01 | Orbiting protein annotations
  {
    id: 9, fromOffset: 30, duration: 240,
    render: () => <ProteinAnnotations labels={['Active Site', 'Binding Domain', 'Drug Target']} />,
  },

  // S10 | 1:13 | Drug pipeline timeline PNG (Claude)
  {
    id: 10, fromOffset: 40, duration: 280,
    render: () => <ImageOverlay path="/assets/drug_pipeline/pipeline_timeline.png" width={1400} height={800} />,
  },

  // S11 | 1:26 | Cosmic scale comparison PNG (Claude)
  {
    id: 11, fromOffset: 40, duration: 200,
    render: () => <ImageOverlay path="/assets/scale/cosmic_scale.png" width={1400} height={800} />,
  },

  // S12 | 1:36 | Decade protein discovery PNG (Claude)
  {
    id: 12, fromOffset: 20, duration: 200,
    render: () => <ImageOverlay path="/assets/proteins/decade_growth.png" width={1300} height={750} />,
  },

  // S13 | 1:46 | Crystallography process flow PNG (Claude)
  {
    id: 13, fromOffset: 20, duration: 210,
    render: () => <ImageOverlay path="/assets/process/crystallography_flow.png" width={1400} height={800} />,
  },

  // S14 | 1:57 | Memorial death toll PNG (Claude)
  {
    id: 14, fromOffset: 10, duration: 125,
    render: () => <ImageOverlay path="/assets/memorial/death_toll.png" width={1600} height={900} />,
  },

  // ── ACT II: THE ALPHAFOLD MIRACLE ────────────────────────────────────────

  // S15 | 2:02 | DeepMind origin timeline PNG (Claude)
  {
    id: 15, fromOffset: 10, duration: 200,
    render: () => <ImageOverlay path="/assets/timelines/deepmind_origin.png" width={1400} height={800} />,
  },

  // S16 | 2:10 | 214M in 48hrs PNG (Claude)
  {
    id: 16, fromOffset: 10, duration: 320,
    render: () => <ImageOverlay path="/assets/alphafold/214M_48hr.png" width={1400} height={800} />,
  },

  // S17 | 2:24 | CASP leaderboard PNG (Claude)
  {
    id: 17, fromOffset: 20, duration: 160,
    render: () => <ImageOverlay path="/assets/casp/leaderboard.png" width={1280} height={720} />,
  },

  // S18 | 2:31 | Headline montage grid
  {
    id: 18, fromOffset: 40, duration: 200,
    render: () => (
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' }}>
        <HeadlineGrid />
      </AbsoluteFill>
    ),
  },

  // S19 | 2:41 | Molecular docking PNG (Claude)
  {
    id: 19, fromOffset: 10, duration: 160,
    render: () => <ImageOverlay path="/assets/docking/docking_diagram.png" width={1280} height={720} />,
  },

  // S20 | 2:48 | 21-day Gantt PNG (Claude)
  {
    id: 20, fromOffset: 10, duration: 260,
    render: () => <ImageOverlay path="/assets/gantt/isomorphic_21day.png" width={1400} height={800} />,
  },

  // ── ACT III: INDIA'S QUIET REVOLUTION ────────────────────────────────────

  // S22 | 3:08 | AI training data heatmap PNG (Claude)
  {
    id: 22, fromOffset: 10, duration: 220,
    render: () => <ImageOverlay path="/assets/training/ai_training_heatmap.png" width={1400} height={800} />,
  },

  // S23 | 3:18 | Silent misdiagnosis infographic PNG (Claude)
  {
    id: 23, fromOffset: 10, duration: 280,
    render: () => <ImageOverlay path="/assets/clinical/silent_misdiagnosis.png" width={1400} height={800} />,
  },

  // S24 | 3:31 | India-specific routes map PNG (Claude)
  {
    id: 24, fromOffset: 10, duration: 270,
    render: () => <ImageOverlay path="/assets/india/india_routes.png" width={1400} height={800} />,
  },

  // S25 | 3:42 | 100-people pictograph PNG (Claude)
  {
    id: 25, fromOffset: 10, duration: 260,
    render: () => <ImageOverlay path="/assets/pictograph/100_people.png" width={1300} height={750} />,
  },

  // S27 | 4:03 | India connectivity heatmap PNG (Claude)
  {
    id: 27, fromOffset: 30, duration: 200,
    render: () => <ImageOverlay path="/assets/connectivity/india_coverage.png" width={1300} height={750} />,
  },

  // ── ACT IV: LIQUID BIOPSY ─────────────────────────────────────────────────

  // S28 | 4:13 | Cancer staging survival slope PNG (Claude)
  {
    id: 28, fromOffset: 10, duration: 220,
    render: () => <ImageOverlay path="/assets/staging/survival_slope.png" width={1300} height={750} />,
  },

  // S29 | 4:22 | CT visibility threshold ruler PNG (Claude)
  {
    id: 29, fromOffset: 10, duration: 180,
    render: () => <ImageOverlay path="/assets/threshold/ct_visibility.png" width={1300} height={450} />,
  },

  // S30 | 4:29 | Country pancreatic survival comparison PNG (Claude)
  {
    id: 30, fromOffset: 10, duration: 200,
    render: () => <ImageOverlay path="/assets/pancreatic/country_compare.png" width={1300} height={750} />,
  },

  // S31 | 4:38 | Liquid biopsy process flow PNG (Claude)
  {
    id: 31, fromOffset: 10, duration: 240,
    render: () => <ImageOverlay path="/assets/liquid_biopsy/process_flow.png" width={1400} height={800} />,
  },

  // S32 | 4:49 | ctDNA detection concept PNG (Claude)
  {
    id: 32, fromOffset: 10, duration: 240,
    render: () => <ImageOverlay path="/assets/ctdna/concept_detection.png" width={1400} height={800} />,
  },

  // S33 | 4:59 | Survival annotation (code-only)
  {
    id: 33, fromOffset: 60, duration: 165,
    render: () => (
      <div
        style={{
          position: 'absolute',
          bottom: 148,
          left: 120,
          background: 'rgba(0,0,0,0.60)',
          padding: '12px 18px',
          border: '1px solid rgba(56,217,192,0.4)',
          borderRadius: 8,
          color: '#eaf1f7',
          fontFamily: '"Inter","Helvetica Neue","Segoe UI",Arial,sans-serif',
          pointerEvents: 'none',
        }}
      >
        <div style={{ fontSize: 20, color: '#38d9c0', fontWeight: 700 }}>36 months = life or death</div>
        <div style={{ fontSize: 16, color: '#cfe3f1', marginTop: 4 }}>Stage I ≈ 90% survival · Stage IV ≈ 10% survival</div>
      </div>
    ),
  },

  // S34 | 5:07 | Trial demographics card PNG (Claude)
  {
    id: 34, fromOffset: 20, duration: 200,
    render: () => <ImageOverlay path="/assets/trials/demographics_card.png" width={1100} height={650} />,
  },

  // S35 | 5:22 | 14 health systems world map PNG (Claude)
  {
    id: 35, fromOffset: 10, duration: 180,
    render: () => <ImageOverlay path="/assets/adoption/health_systems_map.png" width={1500} height={850} />,
  },

  // ── ACT V: THE $52 BILLION QUESTION ─────────────────────────────────────

  // S36 | 5:29 | Smart money corporate bubbles PNG (Claude)
  {
    id: 36, fromOffset: 10, duration: 170,
    render: () => <ImageOverlay path="/assets/investors/smart_money_bubbles.png" width={1500} height={850} />,
  },

  // S37 | 5:36 | NVIDIA healthcare revenue growth PNG (Claude)
  {
    id: 37, fromOffset: 10, duration: 260,
    render: () => <ImageOverlay path="/assets/nvidia/healthcare_revenue.png" width={1300} height={750} />,
  },

  // S38 | 5:46 | Year-by-year investment growth PNG (Claude)
  {
    id: 38, fromOffset: 40, duration: 350,
    render: () => <ImageOverlay path="/assets/investment/yearly_growth.png" width={1400} height={800} />,
  },

  // S39 | 6:03 | FDA approval categories donut PNG (Claude)
  {
    id: 39, fromOffset: 40, duration: 200,
    render: () => <ImageOverlay path="/assets/fda/categories_donut.png" width={1200} height={700} />,
  },
  // S39 continued | US vs India approval compare PNG (Claude)
  {
    id: 39, fromOffset: 240, duration: 170,
    render: () => <ImageOverlay path="/assets/fda/us_vs_india.png" width={1300} height={750} />,
  },

  // ── ACT VI: THE GENERATIVE AI WALL ───────────────────────────────────────

  // S42 | 6:29 | Pipeline bottleneck infographic PNG (Claude)
  {
    id: 42, fromOffset: 40, duration: 200,
    render: () => <ImageOverlay path="/assets/bottleneck/pipeline.png" width={1400} height={800} />,
  },

  // S43 | 6:39 | Synthesis rate comparison PNG (Claude)
  {
    id: 43, fromOffset: 10, duration: 300,
    render: () => <ImageOverlay path="/assets/bottleneck/rate_compare.png" width={1400} height={800} />,
  },

  // S44 | 6:52 | Da Vinci tremor comparison PNG (Claude)
  {
    id: 44, fromOffset: 10, duration: 260,
    render: () => <ImageOverlay path="/assets/robot/tremor_comparison.png" width={1300} height={750} />,
  },

  // S46 | 7:10 | Legal vacuum world map PNG (Claude)
  {
    id: 46, fromOffset: 10, duration: 290,
    render: () => <ImageOverlay path="/assets/legal/legal_vacuum.png" width={1400} height={800} />,
  },

  // S47 | 7:23 | Regulation timeline PNG (Claude)
  {
    id: 47, fromOffset: 10, duration: 190,
    render: () => <ImageOverlay path="/assets/regulation/timeline.png" width={1400} height={800} />,
  },

  // ── CLOSE ────────────────────────────────────────────────────────────────

  // S49 | 7:34 | Diptych callback (Apollo + AlphaFold) PNG (Claude)
  {
    id: 49, fromOffset: 10, duration: 125,
    render: () => <ImageOverlay path="/assets/callback/diptych.png" width={1600} height={900} />,
  },

  // S50 | 7:39 | Kaplan-Meier survival curve PNG (Claude)
  {
    id: 50, fromOffset: 10, duration: 220,
    render: () => <ImageOverlay path="/assets/clinical/kaplan_meier.png" width={1400} height={800} />,
  },

  // S51 | 7:48 | AI drug molecular structure PNG (Claude)
  {
    id: 51, fromOffset: 10, duration: 220,
    render: () => <ImageOverlay path="/assets/molecule/ai_drug_structure.png" width={1300} height={750} />,
  },

  // S52 | 7:57 | Verdict split card PNG (Claude)
  {
    id: 52, fromOffset: 10, duration: 148,
    render: () => <ImageOverlay path="/assets/verdict/split_card.png" width={1500} height={850} />,
  },

  // S54 | 8:08 | World cancer survival choropleth PNG (Claude)
  {
    id: 54, fromOffset: 10, duration: 148,
    render: () => <ImageOverlay path="/assets/global/survival_choropleth.png" width={1600} height={900} />,
  },

  // S55 | 8:14 | Subscribe CTA end card PNG (Claude)
  {
    id: 55, fromOffset: 0, duration: 185,
    render: () => <ImageOverlay path="/assets/cta/subscribe_next.png" width={1920} height={1080} />,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
export const ReviewOverlays: React.FC = () => (
  <>
    {OVERLAYS.map((ov, i) => {
      const sec = get(ov.id);
      if (!sec) return null;
      const from = sec.startFrame + ov.fromOffset;
      if (from < 0) return null;
      return (
        <Sequence
          key={i}
          from={from}
          durationInFrames={ov.duration}
          layout="none"
        >
          {ov.render(sec)}
        </Sequence>
      );
    })}
  </>
);
