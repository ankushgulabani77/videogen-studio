import React from "react";
import { AbsoluteFill, Sequence, OffthreadVideo, Audio, staticFile, useCurrentFrame } from "remotion";
import { ExecutiveKeynoteBadge } from "../components/ExecutiveKeynoteBadge";
import { MuseCodeTerminalSwarmHUD } from "../components/MuseCodeTerminalSwarmHUD";
import { AgenticTelemetryBadge } from "../components/AgenticTelemetryBadge";

export const Scene4MuseCodeSecurity: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617" }}>
      {/* 1. Narration VO Audio Part A: Muse Code Swarm (0..2355f / 78.50s) */}
      <Sequence from={0} durationInFrames={2355} name="VO Act 4 Part A">
        <Audio
          src={staticFile("muse_wonder/assets/audio/vo_act4_part_a.mp3")}
          volume={1.0}
        />
      </Sequence>

      {/* 2. B-Roll Cuts for Part A (0..2355f) - Multi-Image Dynamic Coding Suite (100% Unique Clips) */}
      {/* Cut 1: 0..140 (140f) - Muse Code terminal harness docs & installer */}
      <Sequence from={0} durationInFrames={140} name="Cut 1: Muse Code Terminal CLI Docs">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_91_meta_dev_muse_code_product_and_subagents.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 2: 140..285 (145f) - Terminal workspace and node environment setup */}
      <Sequence from={140} durationInFrames={145} name="Cut 2: Terminal Skill Environment">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_112_terminal_skill_browser_playwright.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 3: 285..450 (165f) - Calendar scanning & habit detection */}
      <Sequence from={285} durationInFrames={165} name="Cut 3: Marathon Habit Detection">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_118_marathon_knee_rehab_calendar_scan.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 4A: 450..560 (110f) - Instagram photo selection & crop */}
      <Sequence from={450} durationInFrames={110} name="Cut 4A: Instagram Photo Picker">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_115_swag_cat_photo_selection_crop.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 4B: 560..666 (106f) - Terminal calculating OSRM distance loop */}
      <Sequence from={560} durationInFrames={106} name="Cut 4B: Terminal Distance Loop">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_119_marathon_terminal_math_distance.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 5A: 666..768 (102f) - Thread Studio gold typography placement */}
      <Sequence from={666} durationInFrames={102} name="Cut 5A: Thread Studio Gold Type">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_116_swag_vintage_tee_placement_gold.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        {/* Terminal Swarm HUD overlay (120f) */}
        <MuseCodeTerminalSwarmHUD frame={frame - 666} totalDuration={120} />
      </Sequence>

      {/* Cut 5B: 768..870 (102f) - Parallel Python code generation */}
      <Sequence from={768} durationInFrames={102} name="Cut 5B: Parallel Code Gen">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_111_terminal_python_code_generation.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 6A: 870..978 (108f) - 3D shirt rotation and size inspection */}
      <Sequence from={870} durationInFrames={108} name="Cut 6A: 3D Shirt Model Rotation">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_117_swag_3d_shirt_rotation_colors.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        <AgenticTelemetryBadge
          frame={frame - 870}
          iconType="git"
          primaryMetric="64 SUBAGENTS"
          subTelemetry="ISOLATED GIT WORKTREES · 0 FILE COLLISIONS"
          statusTag="ULTRA REASONING"
          totalDuration={108}
        />
      </Sequence>

      {/* Cut 6B: 978..1086 (108f) - uMap route export & secret link */}
      <Sequence from={978} durationInFrames={108} name="Cut 6B: uMap Secret Link Export">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_120_marathon_umap_secret_link_export.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 7: 1086..1250 (164f) - Interactive route telemetry calculation */}
      <Sequence from={1086} durationInFrames={164} name="Cut 7: Workflow Orchestration Telemetry">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_114_umap_interactive_route_telemetry.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 8: 1250..1422 (172f) - Thread Studio 3D interactive builder */}
      <Sequence from={1250} durationInFrames={172} name="Cut 8: Thread Studio 3D Builder">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_113_thread_studio_3d_shirt_builder.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 9A: 1422..1530 (108f) - Swag cat photo selection & UI drag */}
      <Sequence from={1422} durationInFrames={108} name="Cut 9A: Swag Photo Selection Drag">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_115_swag_cat_photo_selection_crop.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 9B: 1530..1638 (108f) - Muse Kitchen 3D cooking on stove */}
      <Sequence from={1530} durationInFrames={108} name="Cut 9B: Muse Kitchen 3D Stove Cooking">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_87_muse_kitchen_conveyor_cafe_soup_cooking.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 10A: 1638..1760 (122f) - 4 Background Observer Agents watching */}
      <Sequence from={1638} durationInFrames={122} name="Cut 10A: Muse Kitchen Rush Hour">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_88_muse_kitchen_rush_hour_burger_and_split.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        <AgenticTelemetryBadge
          frame={frame - 1638}
          iconType="terminal"
          primaryMetric="4 OBSERVERS"
          subTelemetry="MEMORY · SKILL RECALL · GOAL LOCK · TEST VERIFY"
          statusTag="BACKGROUND AGENTS"
          totalDuration={110}
        />
      </Sequence>

      {/* Cut 10B: 1760..1880 (120f) - 3D kitchen chopping and skill execution */}
      <Sequence from={1760} durationInFrames={120} name="Cut 10B: Kitchen Chopping Action">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_77_muse_kitchen_cozy_corner_chopping_salad.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 11A: 1880..2000 (120f) - Vintage tee placement & gold logo design */}
      <Sequence from={1880} durationInFrames={120} name="Cut 11A: Vintage Tee Placement Gold">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_116_swag_vintage_tee_placement_gold.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 11B: 2000..2118 (118f) - 3D shirt colorways verification */}
      <Sequence from={2000} durationInFrames={118} name="Cut 11B: 3D Shirt Colorways">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_94_blog_swag_3d_shirt_designer_colorways.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 12A: 2118..2235 (117f) - Slash-migrate command & model specs */}
      <Sequence from={2118} durationInFrames={117} name="Cut 12A: 1M Context Specs Dynamic">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_92_meta_dev_muse_wonder_model_specs_1m_context.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 12B: 2235..2355 (120f) - Developer console keys and migration complete */}
      <Sequence from={2235} durationInFrames={120} name="Cut 12B: Developer Console Keys">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_80_devs_spark_developer_console_keys.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* 3. Unmuted Keynote: Tarek Sheasha (2355..2835f / 16.00s - 480 frames) */}
      <Sequence from={2355} durationInFrames={480} name="Unmuted Tarek Sheasha">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/unmuted_12_tarek_sheasha_secure_vm.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        <Audio
          src={staticFile("muse_wonder/assets/audio/unmuted_12_tarek_sheasha_secure_vm.mp3")}
          volume={1.0}
        />
        <ExecutiveKeynoteBadge
          frame={frame - 2355}
          speakerName="TAREK SHEASHA"
          speakerTitle="HEAD OF SECURITY & INFRASTRUCTURE"
          organization="META SUPERINTELLIGENCE LABS"
          totalDuration={480}
        />
      </Sequence>

      {/* 4. Narration VO Audio Part B: Security Sentinel (2835..4305f / 48.98s - 1470 frames) */}
      <Sequence from={2835} durationInFrames={1470} name="VO Act 4 Part B">
        <Audio
          src={staticFile("muse_wonder/assets/audio/vo_act4_part_b.mp3")}
          volume={1.0}
        />
      </Sequence>

      {/* 5. B-Roll Cuts for Part B (2835..4305f) */}
      {/* Cut 13: 2835..3060 (225f) - Security question: data leakage & rogue prompts */}
      <Sequence from={2835} durationInFrames={225} name="Cut 13: Isolated VM Sandbox">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_91_meta_dev_muse_code_product_and_subagents.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 14: 3060..3260 (200f) - Stopping prompt injections - Active Sentinel & HITL Flow */}
      <Sequence from={3060} durationInFrames={200} name="Cut 14: Sentinel HITL Flow">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_28_security_sentinel_and_hitl_flow.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 15A: 3260..3370 (110f) - OS-level Sentinel agent in confidential VM */}
      <Sequence from={3260} durationInFrames={110} name="Cut 15A: Least Privilege Confidential VM">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_29_security_least_privilege_confidential_vm.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        <AgenticTelemetryBadge
          frame={frame - 3260}
          iconType="shield"
          primaryMetric="SENTINEL VM"
          subTelemetry="LEAST-PRIVILEGE ENFORCEMENT · STRICT ISOLATION"
          statusTag="OS-LEVEL AGENT"
          totalDuration={110}
        />
      </Sequence>

      {/* Cut 15B: 3370..3480 (110f) - Terminal skill execution in isolated container */}
      <Sequence from={3370} durationInFrames={110} name="Cut 15B: Terminal Container Execution">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_112_terminal_skill_browser_playwright.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 16: 3480..3700 (220f) - Mandatory Human-in-the-Loop confirmation */}
      <Sequence from={3480} durationInFrames={220} name="Cut 16: Checkout Approval Mobile">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_110_meet_muse_shopping_tap_confirm.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 17: 3700..3920 (220f) - One-time Stripe Link virtual card */}
      <Sequence from={3700} durationInFrames={220} name="Cut 17: Stripe Checkout Link">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_23_intro_stripe_checkout_confirmation.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        <AgenticTelemetryBadge
          frame={frame - 3700}
          iconType="stripe"
          primaryMetric="1-TIME CARD"
          subTelemetry="STRIPE LINK INTEGRATION · ZERO RAW CARD EXPOSURE"
          statusTag="PAYMENT GUARD"
          totalDuration={110}
        />
      </Sequence>

      {/* Cut 18: 3920..4120 (200f) - Connected service permissions */}
      <Sequence from={3920} durationInFrames={200} name="Cut 18: Connected Accounts Library">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_20_ui_library_tab_chess_artifact.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 19: 4120..4305 (185f) - 2.2% failure rate and 0.0% misalignment */}
      <Sequence from={4120} durationInFrames={185} name="Cut 19: Office Sunlight Work">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_56_meet_muse_office_silhouette_and_sunlight.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        <AgenticTelemetryBadge
          frame={frame - 4120}
          iconType="shield"
          primaryMetric="0.0%"
          subTelemetry="AGENTIC MISALIGNMENT · 2.2% MISHANDLING IN AUDIT"
          statusTag="SAFETY CERTIFIED"
          totalDuration={110}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
