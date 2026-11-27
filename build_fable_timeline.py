import os
import json
import time

AUDIO_MANIFEST = r"D:\videogen-studio\public\claude_fable_hardware\assets\audio\audio_manifest.json"
SB_MANIFEST = r"D:\videogen-studio\scratch\claude_fable_hardware\soundbite_manifest.json"
OUT_TIMELINE_SRC = r"src\claude_fable_hardware\timeline_assembly.json"
OUT_TIMELINE_SCRATCH = r"D:\videogen-studio\scratch\claude_fable_hardware\timeline_assembly.json"

def main():
    if not os.path.exists(AUDIO_MANIFEST):
        print(f"Waiting for {AUDIO_MANIFEST}...")
        return False

    with open(AUDIO_MANIFEST, "r", encoding="utf-8") as f:
        audio_items = json.load(f)

    if len(audio_items) < 15:
        print(f"Only {len(audio_items)}/15 audio scenes present.")
        return False

    with open(SB_MANIFEST, "r", encoding="utf-8") as f:
        sb_items = json.load(f)

    audio_dict = {it["scene_id"]: it for it in audio_items}
    sb_dict = {it["id"]: it for it in sb_items}

    # Master 21-Scene Editorial Assembly
    editorial_plan = [
        # Act 1: The Price Inversion & Physical Proof
        {
            "id": "scene_01",
            "type": "motion_vo",
            "source_type": "vo",
            "source_id": "scene_01",
            "motion_component": "Dave2DPricingTable",
            "motion_frames": 115,
            "video": "clip_01_a_hub_macro.mp4",
            "badge": "PRICE INVERSION // $8 PER M TOKENS",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 1.1 // The Price Inversion"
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
            "video": "clip_02_a_three_devices.mp4",
            "badge": "PHYSICAL HARDWARE // 4-LAYER COPPER PCB",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 1.2 // The Three Physical Devices"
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
            "video": "clip_03_a_microscope_inspection.mp4",
            "badge": "REVISION 1 YIELD // ZERO PATCH WIRES",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 1.3 // The Zero-Rework Miracle"
        },

        # Act 2: High-Frequency Physics & CAD Rerouting
        {
            "id": "scene_04",
            "type": "video_broll",
            "source_type": "vo",
            "source_id": "scene_04",
            "video": "clip_04_a_kicad_dense_traces.mp4",
            "badge": "ELECTROMAGNETIC PHYSICS // CAPACITIVE COUPLING",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 2.1 // The Daily Pain"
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
            "video": "clip_05_a_trace_reroute_before_after.mp4",
            "badge": "CAD AUTONOMOUS REROUTE // GROUND RETURN VIAS",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 2.2 // Step 2 & 3 Live CAD Proof"
        },
        {
            "id": "scene_06",
            "type": "video_broll",
            "source_type": "vo",
            "source_id": "scene_06",
            "video": "clip_06_a_pcb_stackup_analysis.mp4",
            "badge": "HIGH-FREQUENCY CURRENT // 4-LAYER STACK-UP",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 2.3 // The Concrete Takeaway"
        },

        # Act 3: Tool Breakdown & Autonomous Pathfinding
        {
            "id": "scene_07",
            "type": "video_broll",
            "source_type": "vo",
            "source_id": "scene_07",
            "video": "clip_07_a_100pin_macro.mp4",
            "badge": "HIGH-DENSITY PIN ESCAPE // AUTO-ROUTER COLLAPSE",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 3.1 // The 100-Pin Escape Problem"
        },
        {
            "id": "scene_08",
            "type": "video_broll",
            "source_type": "vo",
            "source_id": "scene_08",
            "video": "clip_08_a_code_and_hardware.mp4",
            "badge": "AUTONOMOUS SCRIPTING // A-STAR PATHFINDER",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 3.2 // Writing Its Own Pathfinder"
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
            "video": "clip_09_a_diode_pcb_gym_chart.mp4",
            "badge": "DIODE HARDWARE BENCHMARK // 69% COMPLETION",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 3.3 // Diode's PCB Gym Benchmark"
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
            "video": "clip_10_a_cad_3d_assembly.mp4",
            "badge": "MECHANICAL CAD REASONING // 25° DIAGONAL RAILS",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 4.1 // The 25-Degree Assembly Trick"
        },
        {
            "id": "scene_11",
            "type": "video_broll",
            "source_type": "vo",
            "source_id": "scene_11",
            "video": "clip_11_a_os_boot_and_desktop.mp4",
            "badge": "1,000 FABLE AGENTS // 8-DAY OPERATING SYSTEM",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 4.2 // The 8-Day AI Operating System"
        },
        {
            "id": "scene_12",
            "type": "video_broll",
            "source_type": "vo",
            "source_id": "scene_12",
            "video": "clip_12_a_robo_dojo_dual_arms.mp4",
            "badge": "ROBO DOJO BENCHMARK // 65% DUAL-ARM CONTROL",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 4.3 // Physical Robotics & Pure Math"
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
            "video": "clip_13_a_pricing_interface.mp4",
            "badge": "TOKEN ECONOMICS // $8 IN / $40 OUT",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 5.1 // The Token Math Breakdown"
        },
        {
            "id": "scene_14",
            "type": "motion_vo",
            "source_type": "vo",
            "source_id": "scene_14",
            "motion_component": "FableVsMythosDossier",
            "motion_frames": 115,
            "video": "clip_14_a_fable_intro_brand.mp4",
            "badge": "CLASSIFIED DOSSIER // FABLE 5.2 VS MYTHOS 5.2",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 5.2 // Fable vs Mythos (The Safety Gate)"
        },
        {
            "id": "scene_15",
            "type": "video_broll",
            "source_type": "vo",
            "source_id": "scene_15",
            "video": "clip_15_a_hub_cinematic_turnaround.mp4",
            "badge": "VERDICT // PHYSICAL EMBODIMENT ACHIEVED",
            "speaker": "ANDREW // DREAMS UNTOLD",
            "title": "Act 5.3 // The Final Verdict & Outro"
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
                "video": plan["video"],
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

    os.makedirs(os.path.dirname(OUT_TIMELINE_SRC), exist_ok=True)
    with open(OUT_TIMELINE_SRC, "w", encoding="utf-8") as f:
        json.dump(timeline_doc, f, indent=2)

    os.makedirs(os.path.dirname(OUT_TIMELINE_SCRATCH), exist_ok=True)
    with open(OUT_TIMELINE_SCRATCH, "w", encoding="utf-8") as f:
        json.dump(timeline_doc, f, indent=2)

    print(f"[OK] Timeline generated: {len(items)} items, {total_frames} frames ({total_seconds:.2f}s / {timeline_doc['duration_formatted']})")
    print(f"     Unmuted speech: {unmuted_frames} frames ({unmuted_pct:.1f}% ratio)")
    return True

if __name__ == "__main__":
    main()
