import React from "react";
import { AbsoluteFill, Sequence, OffthreadVideo, Audio, staticFile, useCurrentFrame } from "remotion";
import { ExecutiveKeynoteBadge } from "../components/ExecutiveKeynoteBadge";
import { AgenticTelemetryBadge } from "../components/AgenticTelemetryBadge";
import { SubscribeCalloutPill } from "../components/SubscribeCalloutPill";

export const Scene2ActiveMemory: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617" }}>
      {/* 1. Unmuted Keynote: Kavya Kopparapu (0..234f / 7.80s) */}
      <Sequence from={0} durationInFrames={234} name="Unmuted Kavya Kopparapu">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/unmuted_04_kavya_kopparapu_active_memory.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        <Audio
          src={staticFile("muse_wonder/assets/audio/unmuted_04_kavya_kopparapu_active_memory.mp3")}
          volume={1.0}
        />
        <ExecutiveKeynoteBadge
          frame={frame}
          speakerName="KAVYA KOPPARAPU"
          speakerTitle="RESEARCH SCIENTIST, META"
          organization="ACTIVE MEMORY RESEARCH"
          totalDuration={234}
        />
      </Sequence>

      {/* 2. Narration VO Audio Part A (234..3702f / 115.61s) */}
      <Sequence from={234} durationInFrames={3468} name="VO Act 2 Part A">
        <Audio
          src={staticFile("muse_wonder/assets/audio/vo_act2_part_a.mp3")}
          volume={1.0}
        />
      </Sequence>

      {/* 3. B-Roll Cuts for Part A (234..3702f) */}
      {/* Cut 1: 234..365 (131f) - The amnesia problem */}
      <Sequence from={234} durationInFrames={131} name="Cut 1: Memory Node Graph">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_02_active_memory_node_graph.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 2: 365..520 (155f) - Context decay */}
      <Sequence from={365} durationInFrames={155} name="Cut 2: Jam Business Context">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_07_agentic_active_memory_jam_business.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 3: 520..630 (110f) - Forgetting rules */}
      <Sequence from={520} durationInFrames={110} name="Cut 3: Pergola Collab">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_51_meet_muse_pergola_collab_splitscreen.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 4: 630..820 (190f) - MemoryBench 85.6% */}
      <Sequence from={630} durationInFrames={190} name="Cut 4: Connected Apps Orbit">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_26_intro_connected_apps_ecosystem_orbit.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        <AgenticTelemetryBadge
          frame={frame - 630}
          iconType="memory"
          primaryMetric="85.6%"
          subTelemetry="MEMORYBENCH EVALUATION · 100K TOKEN HISTORIES"
          statusTag="WEIGHT-LEVEL MEMORY"
          totalDuration={105}
        />
      </Sequence>

      {/* Cut 5: 820..980 (160f) - Multimodal memory weights */}
      <Sequence from={820} durationInFrames={160} name="Cut 5: Meet Muse Phone Sunlight">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_107_meet_muse_phone_scrolling_daylight.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 6: 980..1160 (180f) - Marathon planning prompt */}
      <Sequence from={980} durationInFrames={180} name="Cut 6: Marathon Route Elevation">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_97_blog_marathon_umap_elevation_profile.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 7: 1160..1320 (160f) - Marathon knee rehab calendar scan */}
      <Sequence from={1160} durationInFrames={160} name="Cut 7: Marathon Knee Rehab Calendar">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_118_marathon_knee_rehab_calendar_scan.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 8A: 1320..1410 (90f) - 3 Unspoken habits discovered with telemetry */}
      <Sequence from={1320} durationInFrames={90} name="Cut 8A: Marathon Waterfront Trail">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_98_blog_marathon_waterfront_trail_lock.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        <AgenticTelemetryBadge
          frame={frame - 1320}
          iconType="memory"
          primaryMetric="15.1 KM"
          subTelemetry="FLAT WATERFRONT ROUTE · +1KM PROGRESSION · VOLUNTEER LOCK"
          statusTag="HABIT DISCOVERY"
          totalDuration={90}
        />
      </Sequence>

      {/* Cut 8B: 1410..1500 (90f) - Interactive UMAP and calendar progression */}
      <Sequence from={1410} durationInFrames={90} name="Cut 8B: Marathon UMAP Progression">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_86_blog_marathon_umap_and_calendar.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 9: 1500..1660 (160f) - Presidio 5K map view */}
      <Sequence from={1500} durationInFrames={160} name="Cut 9: Presidio 5K Map">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_53_meet_muse_presidio_5k_map_and_stairs.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 10: 1660..1830 (170f) - Runner shadow and live pacing */}
      <Sequence from={1660} durationInFrames={170} name="Cut 10: Runner Shadow">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_109_meet_muse_runner_pacing_shadow_path.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 11: 1830..2000 (170f) - Personal assistant in daily life */}
      <Sequence from={1830} durationInFrames={170} name="Cut 11: Phone Chat Closeup">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_52_meet_muse_phone_chat_scrolling_closeup.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 12: 2000..2180 (180f) - Morning agenda synthesis */}
      <Sequence from={2000} durationInFrames={180} name="Cut 12: Daily Feed Setup">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_17_ui_custom_daily_feed_setup.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 13: 2180..2360 (180f) - Multi app conflicting data */}
      <Sequence from={2180} durationInFrames={180} name="Cut 13: Ideas Swipe Cards">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_18_ui_proactive_ideas_swipe_cards.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 14A: 2360..2460 (100f) - Health triage in Peru prompt */}
      <Sequence from={2360} durationInFrames={100} name="Cut 14A: Cusco Health Prompt">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_72_health_triage_prompt_and_source_scan.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 14B: 2460..2560 (100f) - Phone scrolling in natural daylight */}
      <Sequence from={2460} durationInFrames={100} name="Cut 14B: Daylight Phone Scrolling">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_107_meet_muse_phone_scrolling_daylight.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 15A: 2560..2680 (120f) - Altitude check Lima to Cusco with telemetry */}
      <Sequence from={2560} durationInFrames={120} name="Cut 15A: Cusco SpO2 Reply">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_73_health_triage_cusco_spo2_initial_reply.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        <AgenticTelemetryBadge
          frame={frame - 2560}
          iconType="memory"
          primaryMetric="3,400 M"
          subTelemetry="CUSCO ALTITUDE SHIFT · 88% SPO2 READING DETECTED"
          statusTag="APP SYNTHESIS"
          totalDuration={105}
        />
      </Sequence>

      {/* Cut 15B: 2680..2800 (120f) - Runner pacing on outdoor trail */}
      <Sequence from={2680} durationInFrames={120} name="Cut 15B: Outdoor Runner Pacing">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_109_meet_muse_runner_pacing_shadow_path.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 16A: 2800..2925 (125f) - Withings permission & stale sensor check */}
      <Sequence from={2800} durationInFrames={125} name="Cut 16A: Withings Permission">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_74_health_triage_withings_healthex_permission_sheet.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 16B: 2925..3050 (125f) - Active mobile user on deck sofa */}
      <Sequence from={2925} durationInFrames={125} name="Cut 16B: Deck Sofa Active Check">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_55_meet_muse_aerial_deck_and_sofa_phone.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 17A: 3050..3175 (125f) - Vitals cross check & hike cancellation */}
      <Sequence from={3050} durationInFrames={125} name="Cut 17A: Vitals Cross Check">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_75_health_triage_vitals_cross_check_final_plan.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        <AgenticTelemetryBadge
          frame={frame - 3050}
          iconType="focus"
          primaryMetric="+9 BPM"
          subTelemetry="RESTING HEART RATE SPIKE · STALE SENSOR CAUGHT"
          statusTag="7:00 AM HIKE CANCELLED"
          totalDuration={110}
        />
      </Sequence>

      {/* Cut 17B: 3175..3300 (125f) - Tap confirm interactive handoff */}
      <Sequence from={3175} durationInFrames={125} name="Cut 17B: Tap Confirm Handoff">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_110_meet_muse_shopping_tap_confirm.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 18: 3300..3480 (180f) - Status bar approval */}
      <Sequence from={3300} durationInFrames={180} name="Cut 18: Status Bar Approval">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_16_ui_live_status_bar_gmail_approval.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 19: 3480..3620 (140f) - Connected tools */}
      <Sequence from={3480} durationInFrames={140} name="Cut 19: Flight Tracking">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_13_ui_chat_tab_flight_tracking.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 20: 3620..3702 (82f) - Transition into Background Tasks */}
      <Sequence from={3620} durationInFrames={82} name="Cut 20: Golf Booking Transition">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_14_ui_golf_and_amc_imax_booking.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* 4. Unmuted Keynote: Alex Cornell (3702..4050f / 11.60s - 348 frames) */}
      <Sequence from={3702} durationInFrames={348} name="Unmuted Alex Cornell">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/unmuted_11_alex_cornell_background_tasks.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        <Audio
          src={staticFile("muse_wonder/assets/audio/unmuted_11_alex_cornell_background_tasks.mp3")}
          volume={1.0}
        />
        <ExecutiveKeynoteBadge
          frame={frame - 3702}
          speakerName="ALEX CORNELL"
          speakerTitle="DESIGN DIRECTOR, META"
          organization="MUSE PRODUCT INTERFACE"
          totalDuration={348}
        />
      </Sequence>

      {/* 5. Narration VO Audio Part B (4050..4434f / 12.79s - 384 frames) */}
      <Sequence from={4050} durationInFrames={384} name="VO Act 2 Part B">
        <Audio
          src={staticFile("muse_wonder/assets/audio/vo_act2_part_b.mp3")}
          volume={1.0}
        />
      </Sequence>

      {/* 6. B-Roll Cuts for Part B (4050..4434f) */}
      {/* Cut 21: 4050..4242 (192f) - Goals tab college move in */}
      <Sequence from={4050} durationInFrames={192} name="Cut 21: Goals Tab Move In">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_19_ui_goals_tab_college_move_in.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 22: 4242..4434 (192f) - Rental map synthesis */}
      <Sequence from={4242} durationInFrames={192} name="Cut 22: Rental Map Synthesis">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_04_multi_source_rental_map_synthesis.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Mid-Video Retention Channel Subscribe Callout (4150..4310f / 160f) */}
      <Sequence from={4150} durationInFrames={160} name="Dreams Untold Subscribe Callout">
        <SubscribeCalloutPill durationInFrames={160} promptText="Subscribe for frontier AI investigations" />
      </Sequence>
    </AbsoluteFill>
  );
};
