import React from "react";
import { AbsoluteFill, Sequence, OffthreadVideo, Audio, staticFile, useCurrentFrame } from "remotion";
import { ExecutiveKeynoteBadge } from "../components/ExecutiveKeynoteBadge";
import { AgenticTelemetryBadge } from "../components/AgenticTelemetryBadge";

export const Scene3ActiveFocus: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617" }}>
      {/* 1. Unmuted Keynote: Quentin Wellens (0..312f / 10.40s) */}
      <Sequence from={0} durationInFrames={312} name="Unmuted Quentin Wellens">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/unmuted_06_quentin_wellens_active_focus.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        <Audio
          src={staticFile("muse_wonder/assets/audio/unmuted_06_quentin_wellens_active_focus.mp3")}
          volume={1.0}
        />
        <ExecutiveKeynoteBadge
          frame={frame}
          speakerName="QUENTIN WELLENS"
          speakerTitle="RESEARCH LEAD, META"
          organization="ACTIVE FOCUS REINFORCEMENT LEARNING"
          totalDuration={312}
        />
      </Sequence>

      {/* 2. Narration VO Audio: vo_act3_main.mp3 (312..3335f / 100.75s) */}
      <Sequence from={312} durationInFrames={3023} name="VO Act 3 Main">
        <Audio
          src={staticFile("muse_wonder/assets/audio/vo_act3_main.mp3")}
          volume={1.0}
        />
      </Sequence>

      {/* 3. B-Roll Cuts (312..3335f) */}
      {/* Cut 1: 312..440 (128f) - Active Focus intro */}
      <Sequence from={312} durationInFrames={128} name="Cut 1: Focus Obstacle Course">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_03_active_focus_obstacle_course.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 2: 440..595 (155f) - Standard agents giving up */}
      <Sequence from={440} durationInFrames={155} name="Cut 2: Robotics Build">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_10_agentic_active_focus_robotics_build.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 3: 595..745 (150f) - Hallucinating job is done */}
      <Sequence from={595} durationInFrames={150} name="Cut 3: Browser Registration">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_24_intro_browser_agent_10k_registration.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 4: 745..935 (190f) - RL training in failure environments */}
      <Sequence from={745} durationInFrames={190} name="Cut 4: Laundromat Filing">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_08_agentic_laundromat_insurance_filing.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        <AgenticTelemetryBadge
          frame={frame - 745}
          iconType="focus"
          primaryMetric="54.2%"
          subTelemetry="FOCUSBENCH PERSEVERANCE · REINFORCEMENT LEARNING"
          statusTag="ERROR RECOVERY"
          totalDuration={110}
        />
      </Sequence>

      {/* Cut 5: 935..1110 (175f) - Autonomous alternatives */}
      <Sequence from={935} durationInFrames={175} name="Cut 5: Rebooking Calendar">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_25_intro_flight_delay_rebooking_calendar.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 6A: 1110..1215 (105f) - Tedious $750 urgent care bill */}
      <Sequence from={1110} durationInFrames={105} name="Cut 6A: Insurance Call Script">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_36_blog_insurance_call_script_plan.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 6B: 1215..1320 (105f) - Dynamic dispute portal navigation */}
      <Sequence from={1215} durationInFrames={105} name="Cut 6B: Browser Dispute Portal Nav">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_37_blog_insurance_browser_portal_dispute.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 7: 1320..1545 (225f) - Comparing statement against Aetna card */}
      <Sequence from={1320} durationInFrames={225} name="Cut 7: HSA Tracker Complete">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_38_blog_insurance_hsa_tracker_complete.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        <AgenticTelemetryBadge
          frame={frame - 1320}
          iconType="focus"
          primaryMetric="$750 BILL"
          subTelemetry="AETNA CARD CROSS-CHECK · CLAIM NEVER ADJUDICATED"
          statusTag="$50 COPAY IDENTIFIED"
          totalDuration={110}
        />
      </Sequence>

      {/* Cut 8A: 1545..1655 (110f) - Policy extraction statement */}
      <Sequence from={1545} durationInFrames={110} name="Cut 8A: Insurance PDF Statement">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_103_blog_insurance_pdf_statement_upload.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 8B: 1655..1770 (115f) - Portal form autofill action */}
      <Sequence from={1655} durationInFrames={115} name="Cut 8B: Portal Form Autofill">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_105_blog_insurance_portal_form_autofill.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 9: 1770..1950 (180f) - User has no time to call */}
      <Sequence from={1770} durationInFrames={180} name="Cut 9: Garden Walk Phone">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_54_meet_muse_amex_checkout_and_garden_walk.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 10: 1950..2145 (195f) - Online clinic dispute form filled */}
      <Sequence from={1950} durationInFrames={195} name="Cut 10: Phone Browser Control">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_31_live_phone_browser_control_handoff.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 11: 2145..2300 (155f) - Sets follow-up reminder */}
      <Sequence from={2145} durationInFrames={155} name="Cut 11: Audit Trail Resolved">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_106_blog_insurance_audit_trail_resolved.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 12: 2300..2350 (50f) - Transition into wedding planner */}
      <Sequence from={2300} durationInFrames={50} name="Cut 12: Wedding Guest Intake Transition">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_100_blog_wedding_guest_spreadsheet_intake.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 13: 2350..2470 (120f) - 47-guest wedding seating test */}
      <Sequence from={2350} durationInFrames={120} name="Cut 13: Wedding Spreadsheet">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_44_blog_wedding_47_guest_spreadsheet.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 14A: 2470..2575 (105f) - Conflicting notes to strict rules with telemetry */}
      <Sequence from={2470} durationInFrames={105} name="Cut 14A: Floorplan Solver">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_45_blog_wedding_floorplan_constraint_solver.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
        <AgenticTelemetryBadge
          frame={frame - 2470}
          iconType="focus"
          primaryMetric="47 GUESTS"
          subTelemetry="6 MARQUEE TABLES · WHEELCHAIR ACCESS · ALLERGY LOCK"
          statusTag="ZERO CONFLICTS"
          totalDuration={105}
        />
      </Sequence>

      {/* Cut 14B: 2575..2680 (105f) - Hands typing on laptop in pergola */}
      <Sequence from={2575} durationInFrames={105} name="Cut 14B: Pergola Hands Typing">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_108_meet_muse_pergola_laptop_hands_typing.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 15A: 2680..2775 (95f) - Seating visual layout solver drag & drop */}
      <Sequence from={2680} durationInFrames={95} name="Cut 15A: Floorplan Solver DragDrop">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_101_blog_wedding_floorplan_solver_dragdrop.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 15B: 2775..2875 (100f) - Pergola collaboration split screen */}
      <Sequence from={2775} durationInFrames={100} name="Cut 15B: Pergola Collaboration Screen">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_51_meet_muse_pergola_collab_splitscreen.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 16A: 2875..3000 (125f) - All 47 seats assigned in web planner */}
      <Sequence from={2875} durationInFrames={125} name="Cut 16A: Seats Auto Assigned">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_46_blog_wedding_47_seats_auto_assigned.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 16B: 3000..3120 (120f) - Garden walk mobile check */}
      <Sequence from={3000} durationInFrames={120} name="Cut 16B: Garden Walk Mobile">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_54_meet_muse_amex_checkout_and_garden_walk.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>

      {/* Cut 17: 3120..3335 (215f) - Office silhouette transition to engineering act */}
      <Sequence from={3120} durationInFrames={215} name="Cut 17: Office Silhouette Transition">
        <OffthreadVideo
          src={staticFile("muse_wonder/assets/footage/broll_56_meet_muse_office_silhouette_and_sunlight.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </Sequence>
    </AbsoluteFill>
  );
};
