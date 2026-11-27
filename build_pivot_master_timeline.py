import os
import json

AUDIO_MANIFEST = r"D:\videogen-studio\public\claude_fable_hardware\assets\audio\audio_manifest.json"
OUT_SRC = r"src\claude_fable_hardware\timeline_assembly.json"
OUT_SCRATCH = r"D:\videogen-studio\scratch\claude_fable_hardware\timeline_assembly.json"

with open(AUDIO_MANIFEST, "r", encoding="utf-8") as f:
    audio_items = json.load(f)

audio_dict = {it["scene_id"]: it for it in audio_items}

# Master 12-Item Editorial Plan (10 VO Scenes + 2 Unmuted Keynote Soundbites)
editorial_items = [
    # Act 1: The Price Inversion & The 69-Cent Math
    {
        "id": "scene_01",
        "type": "video_broll",
        "source_type": "vo",
        "source_id": "scene_01",
        "audio": "scene_01.wav",
        "frames": audio_dict["scene_01"]["frames_30fps"],
        "badge": "PRICE INVERSION // $8 PER M TOKENS",
        "speaker": "ANDREW // DREAMS UNTOLD",
        "title": "Act 1.1 // The Price Inversion",
        "show_price_card": True,
        "subclips": [
            { "video": "hq_api_pricing_dashboard.mp4", "start_frame": 0, "frames": 450 },
            { "video": "hq_fable_csv_instant_app.mp4", "start_frame": 450, "frames": 480 },
            { "video": "hq_live_app_preview_coding.mp4", "start_frame": 930, "frames": audio_dict["scene_01"]["frames_30fps"] - 930 }
        ]
    },

    # Act 2: Superpower 1 — The Higgsfield Creative Studio
    {
        "id": "scene_02",
        "type": "video_broll",
        "source_type": "vo",
        "source_id": "scene_02",
        "audio": "scene_02.wav",
        "frames": audio_dict["scene_02"]["frames_30fps"],
        "badge": "CREATIVE DIRECTION // HIGGSFIELD MCP",
        "speaker": "ANDREW // DREAMS UNTOLD",
        "title": "Act 2.1 // Giving Claude Hands via MCP",
        "subclips": [
            { "video": "hq_higgsfield_mcp_connector_setup.mp4", "start_frame": 0, "frames": 380 },
            { "video": "hq_claude_code_parallel_agents.mp4", "start_frame": 380, "frames": audio_dict["scene_02"]["frames_30fps"] - 380 }
        ]
    },
    {
        "id": "scene_03",
        "type": "video_broll",
        "source_type": "vo",
        "source_id": "scene_03",
        "audio": "scene_03.wav",
        "frames": audio_dict["scene_03"]["frames_30fps"],
        "badge": "MULTI-MODEL STUDIO // 28-CENT CAMPAIGN",
        "speaker": "ANDREW // DREAMS UNTOLD",
        "title": "Act 2.2 // The One-Person Video Agency",
        "show_higgsfield_price": True,
        "subclips": [
            { "video": "hq_higgsfield_claude_video_generation.mp4", "start_frame": 0, "frames": 430 },
            { "video": "hq_higgsfield_batch_marketing_workflows.mp4", "start_frame": 430, "frames": audio_dict["scene_03"]["frames_30fps"] - 430 }
        ]
    },

    # Act 3: Superpower 2 — The Instant App Generator
    {
        "id": "scene_04",
        "type": "video_broll",
        "source_type": "vo",
        "source_id": "scene_04",
        "audio": "scene_04.wav",
        "frames": audio_dict["scene_04"]["frames_30fps"],
        "badge": "AUTONOMOUS DEV // RAW CSV TO CODE",
        "speaker": "ANDREW // DREAMS UNTOLD",
        "title": "Act 3.1 // Dragging Raw Data into Claude Code",
        "subclips": [
            { "video": "hq_fable_ai_os_desktop.mp4", "start_frame": 0, "frames": 440 },
            { "video": "hq_fable_csv_instant_app.mp4", "start_frame": 440, "frames": audio_dict["scene_04"]["frames_30fps"] - 440 }
        ]
    },
    {
        "id": "scene_05",
        "type": "video_broll",
        "source_type": "vo",
        "source_id": "scene_05",
        "audio": "scene_05.wav",
        "frames": audio_dict["scene_05"]["frames_30fps"],
        "badge": "HOT RELOAD // SELF-DEBUGGING TS ERRORS",
        "speaker": "ANDREW // DREAMS UNTOLD",
        "title": "Act 3.2 // Self-Debugging & Hot Reload",
        "show_app_price": True,
        "subclips": [
            { "video": "hq_fable_realtime_speed_terminal.mp4", "start_frame": 0, "frames": 290 },
            { "video": "hq_live_app_preview_coding.mp4", "start_frame": 290, "frames": audio_dict["scene_05"]["frames_30fps"] - 290 }
        ]
    },

    # Act 4: Superpower 3 — Stepping Into the Physical World
    {
        "id": "scene_06",
        "type": "video_broll",
        "source_type": "vo",
        "source_id": "scene_06",
        "audio": "scene_06.wav",
        "frames": audio_dict["scene_06"]["frames_30fps"],
        "badge": "PHYSICAL WORLD // AUTODESK FUSION 3D",
        "speaker": "ANDREW // DREAMS UNTOLD",
        "title": "Act 4.1 // The Diode Teardown & 3D CAD",
        "subclips": [
            { "video": "hq_autodesk_fusion_cad_3d.mp4", "start_frame": 0, "frames": 205 },
            { "video": "hq_pcb_macro_traces_microscope.mp4", "start_frame": 205, "frames": audio_dict["scene_06"]["frames_30fps"] - 205 }
        ]
    },
    {
        "id": "scene_07",
        "type": "video_broll",
        "source_type": "vo",
        "source_id": "scene_07",
        "audio": "scene_07.wav",
        "frames": audio_dict["scene_07"]["frames_30fps"],
        "badge": "SPATIAL REASONING // 25-DEGREE INSERTION",
        "speaker": "ANDREW // DREAMS UNTOLD",
        "title": "Act 4.2 // The 25-Degree Spatial Insertion Angle",
        "subclips": [
            { "video": "hq_cad_25deg_guide_rails.mp4", "start_frame": 0, "frames": 310 },
            { "video": "hq_official_voice_hub_turntable.mp4", "start_frame": 310, "frames": audio_dict["scene_07"]["frames_30fps"] - 310 }
        ]
    },
    {
        "id": "sb_01",
        "type": "video_soundbite",
        "source_type": "sb",
        "source_id": "sb_02_zero_rework_yield",
        "video": "sb_02_zero_rework_yield.mp4",
        "audio": "sb_02_zero_rework_yield.mp3",
        "frames": 303,
        "is_unmuted": True,
        "badge": "AUTHENTIC RECORDING // UNMUTED SPEECH",
        "speaker": "MATTHIAS // HARDWARE TEARDOWN LEAD",
        "title": "Revision 1 Yield Proof"
    },
    {
        "id": "scene_08",
        "type": "video_broll",
        "source_type": "vo",
        "source_id": "scene_08",
        "audio": "scene_08.wav",
        "frames": audio_dict["scene_08"]["frames_30fps"],
        "badge": "REVISION 1 YIELD // ZERO PATCH WIRES",
        "speaker": "ANDREW // DREAMS UNTOLD",
        "title": "Act 4.3 // Working on Revision 1",
        "show_hardware_price": True,
        "subclips": [
            { "video": "hq_cleanroom_silicon_fab.mp4", "start_frame": 0, "frames": 178 },
            { "video": "hq_official_voice_hub_turntable.mp4", "start_frame": 178, "frames": audio_dict["scene_08"]["frames_30fps"] - 178 }
        ]
    },

    # Act 5: The Math — Claude Pro vs Pay-As-You-Go API
    {
        "id": "scene_09",
        "type": "video_broll",
        "source_type": "vo",
        "source_id": "scene_09",
        "audio": "scene_09.wav",
        "frames": audio_dict["scene_09"]["frames_30fps"],
        "badge": "PRICING MATH // $20 SUB VS API",
        "speaker": "ANDREW // DREAMS UNTOLD",
        "title": "Act 5.1 // The $20 Subscription vs The API",
        "show_comparison_card": True,
        "subclips": [
            { "video": "hq_api_pricing_dashboard.mp4", "start_frame": 0, "frames": 400 },
            { "video": "hq_fable_realtime_speed_terminal.mp4", "start_frame": 400, "frames": audio_dict["scene_09"]["frames_30fps"] - 400 }
        ]
    },
    {
        "id": "sb_02",
        "type": "video_soundbite",
        "source_type": "sb",
        "source_id": "sb_06_rabbany_price_cut",
        "video": "sb_06_rabbany_price_cut.mp4",
        "audio": "sb_06_rabbany_price_cut.mp3",
        "frames": 450,
        "is_unmuted": True,
        "badge": "AUTHENTIC RECORDING // UNMUTED SPEECH",
        "speaker": "RABBANY // AI RESEARCH ENGINEER",
        "title": "The $8 Token Disruption"
    },
    {
        "id": "scene_10",
        "type": "video_broll",
        "source_type": "vo",
        "source_id": "scene_10",
        "audio": "scene_10.wav",
        "frames": audio_dict["scene_10"]["frames_30fps"],
        "badge": "FINAL VERDICT // RUNNING IN THE REAL WORLD",
        "speaker": "ANDREW // DREAMS UNTOLD",
        "title": "Act 5.2 // The Monthly Bill & Final Verdict",
        "show_final_ledger": True,
        "subclips": [
            { "video": "hq_fable_ai_os_desktop.mp4", "start_frame": 0, "frames": 315 },
            { "video": "hq_live_app_preview_coding.mp4", "start_frame": 315, "frames": audio_dict["scene_10"]["frames_30fps"] - 315 }
        ]
    }
]

# Compute continuous start_frame and end_frame
current_frame = 0
for it in editorial_items:
    it["start_frame"] = current_frame
    it["end_frame"] = current_frame + it["frames"]
    current_frame += it["frames"]

total_frames = current_frame
total_seconds = total_frames / 30.0
mins = int(total_seconds // 60)
secs = int(total_seconds % 60)

timeline_data = {
    "title": "Claude Fable: What It Can Actually Do & The Exact Cost Calculation",
    "total_frames": total_frames,
    "fps": 30,
    "duration_seconds": total_seconds,
    "duration_formatted": f"{mins}m {secs:02d}s",
    "items": editorial_items
}

with open(OUT_SRC, "w", encoding="utf-8") as f:
    json.dump(timeline_data, f, indent=2)

with open(OUT_SCRATCH, "w", encoding="utf-8") as f:
    json.dump(timeline_data, f, indent=2)

print(f"[SUCCESS] Timeline built: {len(editorial_items)} items, {total_frames} frames ({mins}m {secs:02d}s)")
