import os
import json

AUDIO_MANIFEST = r"D:\videogen-studio\public\claude_fable_hardware\assets\audio\audio_manifest.json"
SB_MANIFEST = r"D:\videogen-studio\scratch\claude_fable_hardware\soundbite_manifest.json"
OUT_TIMELINE_SRC = r"src\claude_fable_hardware\timeline_assembly.json"
OUT_TIMELINE_SCRATCH = r"D:\videogen-studio\scratch\claude_fable_hardware\timeline_assembly.json"

def main():
    with open(AUDIO_MANIFEST, "r", encoding="utf-8") as f:
        audio_items = json.load(f)
    with open(SB_MANIFEST, "r", encoding="utf-8") as f:
        sb_items = json.load(f)

    audio_dict = {it["scene_id"]: it for it in audio_items}
    sb_dict = {it["id"]: it for it in sb_items}

    # 21-Scene Master Multi-Cut Editorial Plan
    editorial_plan = [
        # Act 1: The Price Inversion & Physical Proof
        {
            "id": "scene_01",
            "type": "motion_vo",
            "source_type": "vo",
            "source_id": "scene_01",
            "motion_component": "Dave2DPricingTable",
            "motion_frames": 115,
            "badge": "PRICE INVERSION // $8 PER M TOKENS",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 1.1 // The Price Inversion",
            "subclips": [
                { "video": "hq_api_pricing_dashboard.mp4", "start_frame": 115, "frames": 265 },
                { "video": "hq_cleanroom_silicon_fab.mp4", "start_frame": 380, "frames": 300 },
                { "video": "hq_official_voice_hub_turntable.mp4", "start_frame": 680, "frames": 300 },
                { "video": "hq_pcb_macro_traces_microscope.mp4", "start_frame": 980, "frames": 255 }
            ]
        },
        {
            "id": "sb_01",
            "type": "video_soundbite",
            "source_type": "sb",
            "source_id": "sb_01_three_devices_proof",
            "video": "sb_01_three_devices_proof.mp4",
            "badge": "AUTHENTIC RECORDING // UNMUTED SPEECH",
            "speaker": "MATTHIAS // HARDWARE TEARDOWN LEAD",
            "title": "Physical Prototype Acquisition"
        },
        {
            "id": "scene_02",
            "type": "video_broll",
            "source_type": "vo",
            "source_id": "scene_02",
            "badge": "PHYSICAL HARDWARE // 4-LAYER COPPER PCB",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 1.2 // The Three Physical Devices",
            "subclips": [
                { "video": "hq_official_voice_hub_turntable.mp4", "start_frame": 0, "frames": 240 },
                { "video": "hq_pcb_macro_traces_microscope.mp4", "start_frame": 240, "frames": 280 },
                { "video": "hq_autodesk_fusion_cad_3d.mp4", "start_frame": 520, "frames": 260 },
                { "video": "hq_fable_realtime_speed_terminal.mp4", "start_frame": 780, "frames": 263 }
            ]
        },
        {
            "id": "sb_02",
            "type": "video_soundbite",
            "source_type": "sb",
            "source_id": "sb_02_zero_rework_yield",
            "video": "sb_02_zero_rework_yield.mp4",
            "badge": "AUTHENTIC RECORDING // UNMUTED SPEECH",
            "speaker": "MATTHIAS // HARDWARE TEARDOWN LEAD",
            "title": "First-Pass Revision 1 Yield"
        },
        {
            "id": "scene_03",
            "type": "video_broll",
            "source_type": "vo",
            "source_id": "scene_03",
            "badge": "REVISION 1 YIELD // ZERO PATCH WIRES",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 1.3 // The Zero-Rework Miracle",
            "subclips": [
                { "video": "hq_pcb_macro_traces_microscope.mp4", "start_frame": 0, "frames": 280 },
                { "video": "hq_cleanroom_silicon_fab_part2.mp4", "start_frame": 280, "frames": 300 },
                { "video": "hq_official_voice_hub_turntable.mp4", "start_frame": 580, "frames": 288 }
            ]
        },

        # Act 2: High-Frequency Physics & CAD Rerouting
        {
            "id": "scene_04",
            "type": "video_broll",
            "source_type": "vo",
            "source_id": "scene_04",
            "badge": "ELECTROMAGNETIC PHYSICS // CAPACITIVE COUPLING",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 2.1 // The Daily Pain",
            "subclips": [
                { "video": "hq_claude_code_parallel_agents.mp4", "start_frame": 0, "frames": 300 },
                { "video": "hq_pcb_macro_traces_microscope.mp4", "start_frame": 300, "frames": 300 },
                { "video": "hq_autodesk_fusion_cad_3d.mp4", "start_frame": 600, "frames": 311 }
            ]
        },
        {
            "id": "sb_03",
            "type": "video_soundbite",
            "source_type": "sb",
            "source_id": "sb_03_mic_trace_coupling",
            "video": "sb_03_mic_trace_coupling.mp4",
            "badge": "AUTHENTIC RECORDING // UNMUTED SPEECH",
            "speaker": "MATTHIAS // HARDWARE TEARDOWN LEAD",
            "title": "Capacitive Coupling Before & After"
        },
        {
            "id": "scene_05",
            "type": "video_broll",
            "source_type": "vo",
            "source_id": "scene_05",
            "badge": "CAD AUTONOMOUS REROUTE // GROUND RETURN VIAS",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 2.2 // Step 2 & 3 Live CAD Proof",
            "subclips": [
                { "video": "hq_autodesk_fusion_cad_3d.mp4", "start_frame": 0, "frames": 300 },
                { "video": "hq_blender_3d_modeling.mp4", "start_frame": 300, "frames": 300 },
                { "video": "hq_pcb_macro_traces_microscope.mp4", "start_frame": 600, "frames": 312 }
            ]
        },
        {
            "id": "scene_06",
            "type": "video_broll",
            "source_type": "vo",
            "source_id": "scene_06",
            "badge": "HIGH-FREQUENCY CURRENT // 4-LAYER STACK-UP",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 2.3 // The Concrete Takeaway",
            "subclips": [
                { "video": "hq_cleanroom_silicon_fab.mp4", "start_frame": 0, "frames": 350 },
                { "video": "hq_artifacts_interactive_canvas.mp4", "start_frame": 350, "frames": 362 }
            ]
        },

        # Act 3: Tool Breakdown & Autonomous Pathfinding
        {
            "id": "scene_07",
            "type": "video_broll",
            "source_type": "vo",
            "source_id": "scene_07",
            "badge": "HIGH-DENSITY PIN ESCAPE // AUTO-ROUTER COLLAPSE",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 3.1 // The 100-Pin Escape Problem",
            "subclips": [
                { "video": "hq_pcb_macro_traces_microscope.mp4", "start_frame": 0, "frames": 280 },
                { "video": "hq_autodesk_fusion_cad_3d.mp4", "start_frame": 280, "frames": 280 },
                { "video": "hq_fable_realtime_speed_terminal.mp4", "start_frame": 560, "frames": 289 }
            ]
        },
        {
            "id": "scene_08",
            "type": "video_broll",
            "source_type": "vo",
            "source_id": "scene_08",
            "badge": "AUTONOMOUS SCRIPTING // A-STAR PATHFINDER",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 3.2 // Writing Its Own Pathfinder",
            "subclips": [
                { "video": "hq_claude_code_parallel_agents.mp4", "start_frame": 0, "frames": 340 },
                { "video": "hq_multi_agent_tree_orchestration.mp4", "start_frame": 340, "frames": 335 }
            ]
        },
        {
            "id": "sb_05",
            "type": "video_soundbite",
            "source_type": "sb",
            "source_id": "sb_05_pcb_gym_69_benchmark",
            "video": "sb_05_pcb_gym_69_benchmark.mp4",
            "badge": "AUTHENTIC RECORDING // UNMUTED SPEECH",
            "speaker": "MATTHIAS // HARDWARE TEARDOWN LEAD",
            "title": "Diode PCB Gym 69% Verification"
        },
        {
            "id": "scene_09",
            "type": "motion_vo",
            "source_type": "vo",
            "source_id": "scene_09",
            "motion_component": "PcbGymLeaderboard",
            "motion_frames": 115,
            "badge": "DIODE HARDWARE BENCHMARK // 69% COMPLETION",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 3.3 // Diode's PCB Gym Benchmark",
            "subclips": [
                { "video": "hq_claude_coding_live_benchmarks.mp4", "start_frame": 115, "frames": 315 },
                { "video": "hq_official_voice_hub_turntable.mp4", "start_frame": 430, "frames": 317 }
            ]
        },

        # Act 4: Mechanical Physical Spatial Reasoning & 8-Day AI OS
        {
            "id": "sb_04",
            "type": "video_soundbite",
            "source_type": "sb",
            "source_id": "sb_04_25deg_assembly_cutaway",
            "video": "sb_04_25deg_assembly_cutaway.mp4",
            "badge": "AUTHENTIC RECORDING // UNMUTED SPEECH",
            "speaker": "MATTHIAS // HARDWARE TEARDOWN LEAD",
            "title": "25-Degree Spatial Insertion Angle"
        },
        {
            "id": "scene_10",
            "type": "video_broll",
            "source_type": "vo",
            "source_id": "scene_10",
            "badge": "MECHANICAL CAD REASONING // 25° DIAGONAL RAILS",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 4.1 // The 25-Degree Assembly Trick",
            "subclips": [
                { "video": "hq_cad_25deg_guide_rails.mp4", "start_frame": 0, "frames": 380 },
                { "video": "hq_autodesk_fusion_cad_3d.mp4", "start_frame": 380, "frames": 380 },
                { "video": "hq_cleanroom_silicon_fab_part2.mp4", "start_frame": 760, "frames": 370 }
            ]
        },
        {
            "id": "scene_11",
            "type": "video_broll",
            "source_type": "vo",
            "source_id": "scene_11",
            "badge": "1,000 FABLE AGENTS // 8-DAY OPERATING SYSTEM",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 4.2 // The 8-Day AI Operating System",
            "subclips": [
                { "video": "hq_fable_ai_os_desktop.mp4", "start_frame": 0, "frames": 370 },
                { "video": "hq_fable_csv_instant_app.mp4", "start_frame": 370, "frames": 380 },
                { "video": "hq_live_app_preview_coding.mp4", "start_frame": 750, "frames": 377 }
            ]
        },
        {
            "id": "scene_12",
            "type": "video_broll",
            "source_type": "vo",
            "source_id": "scene_12",
            "badge": "ROBO DOJO BENCHMARK // 65% DUAL-ARM CONTROL",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 4.3 // Physical Robotics & Pure Math",
            "subclips": [
                { "video": "hq_cleanroom_silicon_fab_part2.mp4", "start_frame": 0, "frames": 420 },
                { "video": "hq_multi_agent_tree_orchestration.mp4", "start_frame": 420, "frames": 417 }
            ]
        },

        # Act 5: Price Economics, Safety Gates & Verdict
        {
            "id": "sb_06",
            "type": "video_soundbite",
            "source_type": "sb",
            "source_id": "sb_06_rabbany_price_cut",
            "video": "sb_06_rabbany_price_cut.mp4",
            "badge": "AUTHENTIC RECORDING // UNMUTED SPEECH",
            "speaker": "RABBANY // SYSTEMS ANALYST",
            "title": "Frontier API Cost Disruption"
        },
        {
            "id": "scene_13",
            "type": "motion_vo",
            "source_type": "vo",
            "source_id": "scene_13",
            "motion_component": "Dave2DPricingTable",
            "motion_frames": 115,
            "badge": "TOKEN ECONOMICS // $8 IN / $40 OUT",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 5.1 // The Token Math Breakdown",
            "subclips": [
                { "video": "hq_api_pricing_dashboard.mp4", "start_frame": 115, "frames": 405 },
                { "video": "hq_fable_realtime_speed_terminal.mp4", "start_frame": 520, "frames": 413 }
            ]
        },
        {
            "id": "scene_14",
            "type": "motion_vo",
            "source_type": "vo",
            "source_id": "scene_14",
            "motion_component": "FableVsMythosDossier",
            "motion_frames": 115,
            "badge": "CLASSIFIED DOSSIER // FABLE 5.2 VS MYTHOS 5.2",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 5.2 // Fable vs Mythos (The Safety Gate)",
            "subclips": [
                { "video": "hq_mythos_viral_capsid_3d.mp4", "start_frame": 115, "frames": 395 },
                { "video": "hq_artifacts_interactive_canvas.mp4", "start_frame": 510, "frames": 394 }
            ]
        },
        {
            "id": "scene_15",
            "type": "video_broll",
            "source_type": "vo",
            "source_id": "scene_15",
            "badge": "VERDICT // PHYSICAL EMBODIMENT ACHIEVED",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 5.3 // The Final Verdict & Outro",
            "subclips": [
                { "video": "hq_official_voice_hub_turntable.mp4", "start_frame": 0, "frames": 300 },
                { "video": "hq_cleanroom_silicon_fab.mp4", "start_frame": 300, "frames": 253 },
                { "video": "hq_artifacts_interactive_canvas.mp4", "start_frame": 553, "frames": 300 }
            ]
        }
    ]

    items = []
    current_frame = 0

    for plan in editorial_plan:
        if plan["source_type"] == "vo":
            src = audio_dict[plan["source_id"]]
            frames = src["frames_30fps"]
            item = {
                "id": plan["id"],
                "title": plan["title"],
                "type": plan["type"],
                "audio": src["audio_file"],
                "frames": frames,
                "start_frame": current_frame,
                "end_frame": current_frame + frames,
                "badge": plan["badge"],
                "speaker": plan["speaker"],
                "is_unmuted": False,
                "subtitle": src["text"]
            }
            if "motion_component" in plan:
                item["motion_component"] = plan["motion_component"]
                item["motion_frames"] = plan["motion_frames"]
            if "subclips" in plan:
                item["subclips"] = plan["subclips"]
        else:
            src = sb_dict[plan["source_id"]]
            frames = src["frames_30fps"]
            item = {
                "id": plan["id"],
                "title": plan["title"],
                "type": plan["type"],
                "video": plan["video"],
                "audio": src["audio_file"],
                "frames": frames,
                "start_frame": current_frame,
                "end_frame": current_frame + frames,
                "badge": plan["badge"],
                "speaker": plan["speaker"],
                "is_unmuted": True,
                "subtitle": src["text"]
            }
        items.append(item)
        current_frame += frames

    total_frames = current_frame
    total_seconds = total_frames / 30.0
    unmuted_frames = sum(it["frames"] for it in items if it.get("is_unmuted"))
    unmuted_pct = (unmuted_frames / total_frames) * 100.0

    timeline_doc = {
        "title": "Claude Fable 5.2 Hardware Disruption: The $8 Frontier Model That Routes Copper",
        "total_frames": total_frames,
        "fps": 30,
        "duration_seconds": total_seconds,
        "duration_formatted": f"{int(total_seconds // 60)}m {int(total_seconds % 60):02d}s",
        "unmuted_frames": unmuted_frames,
        "unmuted_ratio_pct": round(unmuted_pct, 2),
        "items": items
    }

    with open(OUT_TIMELINE_SRC, "w", encoding="utf-8") as f:
        json.dump(timeline_doc, f, indent=2)

    with open(OUT_TIMELINE_SCRATCH, "w", encoding="utf-8") as f:
        json.dump(timeline_doc, f, indent=2)

    print(f"[OK] Master Subclip Timeline: {len(items)} items, {total_frames} frames ({timeline_doc['duration_formatted']})")
    print(f"     Unmuted speech: {unmuted_frames} frames ({unmuted_pct:.1f}% ratio)")

if __name__ == "__main__":
    main()
