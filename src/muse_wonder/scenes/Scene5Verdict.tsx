import React from "react";
import { AbsoluteFill, Sequence, OffthreadVideo, Audio, staticFile, useCurrentFrame } from "remotion";
import { ExecutiveKeynoteBadge } from "../components/ExecutiveKeynoteBadge";
import { FrontierAgentBenchmarkMatrix } from "../components/FrontierAgentBenchmarkMatrix";
import { MusePricingAndTierCard } from "../components/MusePricingAndTierCard";
import { AgenticTelemetryBadge } from "../components/AgenticTelemetryBadge";
import { MasterDocumentaryEndCard } from "../components/MasterDocumentaryEndCard";

export const Scene5Verdict: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617" }}>
      {/* 1. Narration VO Audio Part A: Limitations & Benchmarks (0..3017f / 100.56s) */}
      <Sequence from={0} durationInFrames={3017} name="VO Act 5 Part A">
        <Audio
          src={staticFile("muse_wonder/assets/audio/vo_act5_part_a.mp3")}
          volume={1.0}
        />
      </Sequence>

      {/* 2. B-Roll Cuts for Part A (0..3017f) */}
      {/* Cut 1: 0..200 (200f) - Limitations intro: text & tool output only */}
      <Sequence from={0} durationInFrames={200} name="Cut 1: Family Planning Task">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_09_agentic_family_knee_rehab_planning.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 2: 200..400 (200f) - Routing to Muse Image and Voice companion models */}
      <Sequence from={200} durationInFrames={200} name="Cut 2: Shopping Mugs Mobile Demo">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_63_devs_spark_shopping_mugs_mobile_demo.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 3: 400..600 (200f) - Multimodal companion models routing */}
      <Sequence from={400} durationInFrames={200} name="Cut 3: 3D Shirt Designer Colorways">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_94_blog_swag_3d_shirt_designer_colorways.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 4: 600..820 (220f) - Speed & latency: 36 tok/s and 5.4s latency */}
      <Sequence from={600} durationInFrames={220} name="Cut 4: Docs Pricing Table">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_93_meta_dev_api_pricing_and_rate_limits.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        <AgenticTelemetryBadge
          frame={frame - 600}
          iconType="terminal"
          primaryMetric="36 TOK / SEC"
          subTelemetry="5.4S MEDIAN LATENCY · HIGH EFFORT REASONING"
          statusTag="REALISTIC SPEED"
          totalDuration={110}
        />
      </Sequence>

      {/* Cut 5A: 820..930 (110f) - Meta Model API pricing tiers */}
      <Sequence from={820} durationInFrames={110} name="Cut 5A: API Pricing Tiers Docs">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_93_meta_dev_api_pricing_and_rate_limits.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 5B: 930..1040 (110f) - Muse Code subscription power tiers */}
      <Sequence from={930} durationInFrames={110} name="Cut 5B: Muse Code Subscription Docs">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_91_meta_dev_muse_code_product_and_subagents.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 6: 1040..1260 (220f) - Bulk pricing matrix */}
      <Sequence from={1040} durationInFrames={220} name="Cut 6: Bulk Pricing Matrix">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_95_blog_swag_bulk_pricing_matrix.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 7: 1260..1480 (220f) - SWE-Marathon task order receipt */}
      <Sequence from={1260} durationInFrames={220} name="Cut 7: Swag Order Complete">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_96_blog_swag_order_complete_receipt.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 8: 1480..1700 (220f) - Swag prompt setup */}
      <Sequence from={1480} durationInFrames={220} name="Cut 8: Swag Prompt Splitscreen">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_48_blog_swag_prompt_splitscreen_setup.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 9A: 1700..1815 (115f) - Interactive UMAP route and telemetry data */}
      <Sequence from={1700} durationInFrames={115} name="Cut 9A: UMAP Telemetry Data">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_114_umap_interactive_route_telemetry.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 9B: 1815..1930 (115f) - Knee rehab calendar scan and agent planning */}
      <Sequence from={1815} durationInFrames={115} name="Cut 9B: Calendar Telemetry Scan">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_118_marathon_knee_rehab_calendar_scan.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 10: 1930..2150 (220f) - Multimodal vision evals overview */}
      <Sequence from={1930} durationInFrames={220} name="Cut 10: Vision Evals Overview">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_79_devs_spark_multimodal_vision_evals.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 11: 2150..2370 (220f) - SWE-Marathon 57.5% & DeepSWE 79.0% */}
      <Sequence from={2150} durationInFrames={220} name="Cut 11: Frontier Market B-Roll">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_82_bloomberg_frontier_market_broll.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        {/* Frontier Agent Benchmark Matrix Part 1 (strictly 4.50s lifespan cap) */}
        <Sequence from={0} durationInFrames={135} name="Benchmark Matrix HUD Part 1">
          <FrontierAgentBenchmarkMatrix frame={frame - 2150} totalDuration={135} />
        </Sequence>
      </Sequence>

      {/* Cut 12: 2370..2590 (220f) - FocusBench 54.2% & Harvey Legal 13.1 */}
      <Sequence from={2370} durationInFrames={220} name="Cut 12: Thread Studio Design">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_43_blog_swag_thread_studio_shirt_design.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        {/* Frontier Agent Benchmark Matrix Part 2 (strictly 4.50s lifespan cap) */}
        <Sequence from={0} durationInFrames={135} name="Benchmark Matrix HUD Part 2">
          <FrontierAgentBenchmarkMatrix frame={frame - 2370} totalDuration={135} />
        </Sequence>
      </Sequence>

      {/* Cut 13: 2590..2800 (210f) - People using Muse kinetic card */}
      <Sequence from={2590} durationInFrames={210} name="Cut 13: Just Getting Started Card">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_59_how_people_use_just_getting_started_card.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 14: 2800..3017 (217f) - Multi vignette success lead in */}
      <Sequence from={2800} durationInFrames={217} name="Cut 14: Multi Vignette Success Lead In">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_11_agentic_multi_vignette_success.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* 3. Unmuted Keynote: Alexandr Wang API & Muse Code Closing (3017..3467f / 15.00s - 450 frames) */}
      <Sequence from={3017} durationInFrames={450} name="Unmuted Alexandr Wang Closing (Cut 15)">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/unmuted_09_alexandr_wang_api_muse_code.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        <Audio
          src={staticFile("muse_wonder/assets/audio/unmuted_09_alexandr_wang_api_muse_code.mp3")}
          volume={1.0}
        />
        <ExecutiveKeynoteBadge
          frame={frame - 3017}
          speakerName="ALEXANDR WANG"
          speakerTitle="CHIEF AI OFFICER, META"
          organization="META MODEL API & MUSE CODE"
          totalDuration={450}
        />
      </Sequence>

      {/* 4. Narration VO Audio Part B: Pricing & Closing Verdict (3467..4249f / 26.06s - 782 frames) */}
      <Sequence from={3467} durationInFrames={782} name="VO Act 5 Part B">
        <Audio
          src={staticFile("muse_wonder/assets/audio/vo_act5_part_b.mp3")}
          volume={1.0}
        />
      </Sequence>

      {/* 5. B-Roll Cuts for Part B (3467..4249f) */}
      {/* Cut 15: 3467..3727 (260f) - Pricing Rates Slide */}
      <Sequence from={3467} durationInFrames={260} name="Cut 15: Pricing Rates Slide">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_83_devs_spark_pricing_rates_slide.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        {/* Duel Card: Subscriptions vs API (strictly 3.67s lifespan cap) */}
        <MusePricingAndTierCard frame={frame - 3467} totalDuration={110} />
      </Sequence>

      {/* Cut 16: 3727..3987 (260f) - Studio pullback endcard */}
      <Sequence from={3727} durationInFrames={260} name="Cut 16: Studio Pullback Endcard">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_12_agentic_studio_pullback_endcard.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 17: 3987..4249 (262f) - Official Muse Logo Reveal Outro */}
      <Sequence from={3987} durationInFrames={262} name="Cut 17: Muse Brand Lockup Reveal">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_85_introducing_muse_opening_brand_lockup.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* 6. Dreams Untold Master Documentary Outro End Card (4099..4249f / 150 frames - final 5.0s) */}
      <Sequence from={4099} durationInFrames={150} name="Dreams Untold Master End Card">
        <MasterDocumentaryEndCard durationInFrames={150} />
      </Sequence>
    </AbsoluteFill>
  );
};
