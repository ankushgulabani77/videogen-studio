import os
import subprocess
import time

DEST_DIR = r"D:\videogen-studio\scratch\claude_fable_hardware\downloads_hq"
os.makedirs(DEST_DIR, exist_ok=True)

TARGETS = [
    {
        "id": "official_blender_3d_modeling",
        "url": "https://www.youtube.com/watch?v=LZMWsZbZU5w",
        "desc": "Official Anthropic: 3D Procedural CAD Modeling with Claude"
    },
    {
        "id": "official_claude_code_desktop_parallel_agents",
        "url": "https://www.youtube.com/watch?v=rWaQSQEm_aY",
        "desc": "Official Anthropic: Parallel Agents UI in Claude Code Desktop"
    },
    {
        "id": "official_preview_running_app_desktop",
        "url": "https://www.youtube.com/watch?v=UCD7Hnx_THQ",
        "desc": "Official Anthropic: Live App Preview & Code Execution"
    },
    {
        "id": "official_artifacts_claude_code",
        "url": "https://www.youtube.com/watch?v=m7TJqx8CYG8",
        "desc": "Official Anthropic: Artifacts in Claude Code"
    },
    {
        "id": "official_agent_view_claude_code",
        "url": "https://www.youtube.com/watch?v=-INveHwbRz4",
        "desc": "Official Anthropic: Multi-Agent Tree View in Claude Code"
    },
    {
        "id": "official_fable_working_at_frontier",
        "url": "https://www.youtube.com/watch?v=fQ3BuPPfovk",
        "desc": "Official Anthropic: Cleanroom, Hardware & Silicon Testing"
    },
    {
        "id": "official_mythos_capsid_3d_structure",
        "url": "https://www.youtube.com/watch?v=FMbXUxn_nBw",
        "desc": "Official Anthropic: Mythos 5.2 3D Therapy Capsid Structure"
    },
    {
        "id": "official_fable_stack_debugging",
        "url": "https://www.youtube.com/watch?v=jwztQLH76is",
        "desc": "Official Anthropic: Full-Stack Terminal Debugging"
    },
    {
        "id": "handson_1000_fable_agents_os_test",
        "url": "https://www.youtube.com/watch?v=gd2-D47ExhY",
        "desc": "Hands-On Real Time: 1,000 Fable Agents Building & Testing OS"
    },
    {
        "id": "handson_new_claude_fable_absurd_tests",
        "url": "https://www.youtube.com/watch?v=5mA9Hab09Do",
        "desc": "Hands-On Real Time: Live Coding, Benchmark & Hardware Tests"
    }
]

print("=== DOWNLOADING OFFICIAL 1080P & HANDS-ON VIDEO ASSETS ===")
for t in TARGETS:
    out_file = os.path.join(DEST_DIR, f"{t['id']}.mp4")
    if os.path.exists(out_file) and os.path.getsize(out_file) > 1000000:
        print(f"[REUSED] {t['id']}.mp4 ({os.path.getsize(out_file)/(1024*1024):.1f} MB)")
        continue

    print(f"[*] Downloading: {t['desc']}...")
    cmd = [
        "yt-dlp",
        "-f", "bestvideo[height<=1080][ext=mp4]+bestaudio[ext=m4a]/best[height<=1080]",
        "-o", out_file,
        "--no-playlist",
        t["url"]
    ]
    try:
        subprocess.run(cmd, check=True)
        print(f"[OK] Downloaded {t['id']}.mp4")
    except Exception as e:
        print(f"[FAIL] Error downloading {t['id']}: {e}")
    time.sleep(0.5)

print("=== ALL OFFICIAL & HANDS-ON DOWNLOADS COMPLETE ===")
