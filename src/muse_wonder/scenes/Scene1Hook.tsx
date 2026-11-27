import React from "react";
import { AbsoluteFill, Sequence, OffthreadVideo, Audio, staticFile, useCurrentFrame } from "remotion";
import { ExecutiveKeynoteBadge } from "../components/ExecutiveKeynoteBadge";
import { MuseWonderLaunchHeroHUD } from "../components/MuseWonderLaunchHeroHUD";
import { AgenticTelemetryBadge } from "../components/AgenticTelemetryBadge";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617" }}>
      {/* 1. Unmuted Keynote Hook: Alexandr Wang (0..357f / 11.90s) */}
      <Sequence from={0} durationInFrames={357} name="Unmuted Alexandr Wang Intro">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/unmuted_01_alexandr_wang_intro.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        <Audio
          src={staticFile("muse_wonder/assets/audio/unmuted_01_alexandr_wang_intro.mp3")}
          volume={1.0}
        />
        <ExecutiveKeynoteBadge
          frame={frame}
          speakerName="ALEXANDR WANG"
          speakerTitle="CHIEF AI OFFICER, META"
          organization="META SUPERINTELLIGENCE LABS"
          totalDuration={357}
        />
      </Sequence>

      {/* 2. Narration VO Audio: vo_act1_main.mp3 (357..2117f / 58.66s) */}
      <Sequence from={357} durationInFrames={1760} name="VO Act 1 Main">
        <Audio
          src={staticFile("muse_wonder/assets/audio/vo_act1_main.mp3")}
          volume={1.0}
        />
      </Sequence>

      {/* 3. B-Roll Cuts synchronized to VO (357..2117f) */}
      {/* Cut 1: 357..510 (153f) - Hero announcement */}
      <Sequence from={357} durationInFrames={153} name="Cut 1: Studio Set Open">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_05_agentic_studio_set_robotics_open.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        {/* Animated Hero Launch HUD (110f) */}
        <MuseWonderLaunchHeroHUD frame={frame - 357} totalDuration={110} />
      </Sequence>

      {/* Cut 2: 510..645 (135f) - Not just a chatbot */}
      <Sequence from={510} durationInFrames={135} name="Cut 2: Muse Logo Avatar Grid">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_21_intro_muse_logo_avatar_grid.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 3A: 645..750 (105f) - Bill upload statement */}
      <Sequence from={645} durationInFrames={105} name="Cut 3A: Bill Upload Statement">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_35_blog_insurance_bill_upload.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 3B: 750..855 (105f) - Policy comparison review */}
      <Sequence from={750} durationInFrames={105} name="Cut 3B: Insurance Policy Review">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_104_blog_insurance_aetna_policy_comparison.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 4: 855..1060 (205f) - Native 1M token context */}
      <Sequence from={855} durationInFrames={205} name="Cut 4: Dispute Portal Scan">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_37_blog_insurance_browser_portal_dispute.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        {/* Telemetry: 1,048,576 Tokens */}
        <AgenticTelemetryBadge
          frame={frame - 855}
          iconType="meta"
          primaryMetric="1,048,576"
          subTelemetry="TOKENS NATIVE CONTEXT · ZERO EXTRA FEE"
          statusTag="MULTIMODAL FRONTIER"
          totalDuration={105}
        />
      </Sequence>

      {/* Cut 5: 1060..1240 (180f) - Dense PDF documents */}
      <Sequence from={1060} durationInFrames={180} name="Cut 5: PDF Chat">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_15_ui_move_in_pdf_and_chess_chat.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 6: 1240..1425 (185f) - Hand them messy real-world problems */}
      <Sequence from={1240} durationInFrames={185} name="Cut 6: Phone Interface">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_30_campus_walking_and_muse_phone_ui.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 7: 1425..1585 (160f) - Work across browser, files, terminal */}
      <Sequence from={1425} durationInFrames={160} name="Cut 7: Aerial Deck Phone">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_55_meet_muse_aerial_deck_and_sofa_phone.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 8: 1585..1675 (90f) - Forget marketing buzzwords */}
      <Sequence from={1585} durationInFrames={90} name="Cut 8: Kinetic Card">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_58_how_people_use_pebble_kinetic_card.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 9: 1675..1875 (200f) - The 3 Core Superpowers */}
      <Sequence from={1675} durationInFrames={200} name="Cut 9: Blog Introducing Wonder Scroll">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_81_fixed_meta_dev_blog_muse_wonder_scroll.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        {/* Telemetry: 3 Core Superpowers */}
        <AgenticTelemetryBadge
          frame={frame - 1675}
          iconType="meta"
          primaryMetric="3 SUPERPOWERS"
          subTelemetry="ACTIVE MEMORY · ACTIVE FOCUS · 64-AGENT MUSE CODE"
          statusTag="CORE ARCHITECTURE"
          totalDuration={110}
        />
      </Sequence>

      {/* Cut 10: 1875..2000 (125f) - Active tool execution */}
      <Sequence from={1875} durationInFrames={125} name="Cut 10: Shirt Mockup Verify">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_50_blog_swag_final_shirt_mockup_verify.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 11: 2000..2117 (117f) - Transition: Let's look at how each works */}
      <Sequence from={2000} durationInFrames={117} name="Cut 11: Connect Ribbon Intro">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_61_devs_spark_connect_ribbon_intro.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>
    </AbsoluteFill>
  );
};
