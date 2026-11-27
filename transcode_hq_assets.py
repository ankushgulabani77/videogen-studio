import os
import subprocess
import time

HQ_DIR = r"D:\videogen-studio\scratch\claude_fable_hardware\downloads_hq"
RAW_DIR = r"D:\videogen-studio\scratch\claude_fable_hardware\downloads"
OUT_D = r"D:\videogen-studio\public\claude_fable_hardware\assets\footage"
OUT_C = r"public\claude_fable_hardware\assets\footage"

os.makedirs(OUT_D, exist_ok=True)
os.makedirs(OUT_C, exist_ok=True)

HQ_CLIPS = [
    {
        "name": "hq_autodesk_fusion_cad_3d.mp4",
        "src": os.path.join(HQ_DIR, "official_autodesk_fusion_cad.mp4"),
        "ss": "00:00:10",
        "t": "35",
        "desc": "Official Autodesk Fusion 3D Hardware CAD Design"
    },
    {
        "name": "hq_blender_3d_modeling.mp4",
        "src": os.path.join(HQ_DIR, "official_blender_3d_modeling.mp4"),
        "ss": "00:00:05",
        "t": "30",
        "desc": "Official Blender 3D Procedural Hardware Geometry"
    },
    {
        "name": "hq_claude_code_parallel_agents.mp4",
        "src": os.path.join(HQ_DIR, "official_claude_code_desktop_parallel_agents.mp4"),
        "ss": "00:00:00",
        "t": "35",
        "desc": "Official Claude Code Desktop: Multi-Agent Parallel Architecture"
    },
    {
        "name": "hq_live_app_preview_coding.mp4",
        "src": os.path.join(HQ_DIR, "official_preview_running_app_desktop.mp4"),
        "ss": "00:00:08",
        "t": "40",
        "desc": "Official Live App Preview & Hot Reloading in Claude Code"
    },
    {
        "name": "hq_artifacts_interactive_canvas.mp4",
        "src": os.path.join(HQ_DIR, "official_artifacts_claude_code.mp4"),
        "ss": "00:00:05",
        "t": "35",
        "desc": "Official Claude Artifacts Interactive Code & UI Workspace"
    },
    {
        "name": "hq_multi_agent_tree_orchestration.mp4",
        "src": os.path.join(HQ_DIR, "official_agent_view_claude_code.mp4"),
        "ss": "00:00:00",
        "t": "35",
        "desc": "Official Claude Multi-Agent Execution & Dependency Graph"
    },
    {
        "name": "hq_cleanroom_silicon_fab.mp4",
        "src": os.path.join(HQ_DIR, "official_fable_working_at_frontier.mp4"),
        "ss": "00:00:15",
        "t": "45",
        "desc": "Official Anthropic Hardware Lab: Cleanroom, Testing & Silicon"
    },
    {
        "name": "hq_cleanroom_silicon_fab_part2.mp4",
        "src": os.path.join(HQ_DIR, "official_fable_working_at_frontier.mp4"),
        "ss": "00:01:10",
        "t": "45",
        "desc": "Official Anthropic Hardware Lab: Robotic Inspection & Hardware Testing"
    },
    {
        "name": "hq_mythos_viral_capsid_3d.mp4",
        "src": os.path.join(HQ_DIR, "official_mythos_capsid_3d_structure.mp4"),
        "ss": "00:00:00",
        "t": "45",
        "desc": "Official Mythos 5.2 3D Viral Capsid Structural Geometry"
    },
    {
        "name": "hq_official_voice_hub_turntable.mp4",
        "src": os.path.join(RAW_DIR, "01_official_anthropic_hub_demo.mp4"),
        "ss": "00:00:00",
        "t": "45",
        "desc": "Official Voice Assistant Hub Turnaround & Enclosure"
    },
    {
        "name": "hq_pcb_macro_traces_microscope.mp4",
        "src": os.path.join(RAW_DIR, "05_ai_mathias_deep_pcb_cad_teardown.mp4"),
        "ss": "00:01:45",
        "t": "45",
        "desc": "High Resolution Macro PCB Copper Traces & Vias"
    },
    {
        "name": "hq_cad_25deg_guide_rails.mp4",
        "src": os.path.join(RAW_DIR, "05_ai_mathias_deep_pcb_cad_teardown.mp4"),
        "ss": "00:02:18",
        "t": "40",
        "desc": "Mechanical 3D CAD Enclosure Cutaway & 25-Degree Rails"
    },
    {
        "name": "hq_api_pricing_dashboard.mp4",
        "src": os.path.join(RAW_DIR, "04_learn_rabbany_os_and_hardware.mp4"),
        "ss": "00:03:10",
        "t": "45",
        "desc": "Anthropic Official API Pricing Breakdown & Fast Mode"
    }
]

def safe_copy(src, dst, max_retries=5):
    for i in range(max_retries):
        try:
            with open(src, 'rb') as f_in:
                data = f_in.read()
            with open(dst, 'wb') as f_out:
                f_out.write(data)
            return True
        except Exception:
            time.sleep(0.3)
    return False

print("=== TRANSCODING OFFICIAL & HIGH-RES ALL-INTRA CRF 18 CLIPS ===")
for c in HQ_CLIPS:
    if not os.path.exists(c["src"]):
        print(f"[SKIP] Source not ready: {c['src']}")
        continue

    dest_d = os.path.join(OUT_D, c["name"])
    dest_c = os.path.join(OUT_C, c["name"])

    print(f"[*] Transcoding {c['name']} ({c['desc']})...")
    cmd = [
        "ffmpeg", "-y",
        "-ss", c["ss"],
        "-i", c["src"],
        "-t", c["t"],
        "-vf", "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2",
        "-c:v", "libx264",
        "-preset", "veryfast",
        "-tune", "fastdecode",
        "-bf", "0",
        "-g", "1",
        "-keyint_min", "1",
        "-r", "30",
        "-crf", "18",
        "-pix_fmt", "yuv420p",
        "-color_range", "tv",
        "-colorspace", "bt709",
        "-color_primaries", "bt709",
        "-color_trc", "bt709",
        "-an",
        "-movflags", "+faststart",
        dest_d
    ]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    time.sleep(0.1)
    safe_copy(dest_d, dest_c)
    size_mb = os.path.getsize(dest_d) / (1024 * 1024)
    print(f"[OK] {c['name']}: {size_mb:.2f} MB (All-Intra GOP-1)")

print("=== TRANSCODING COMPLETE ===")
