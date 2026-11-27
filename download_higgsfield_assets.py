import os
import subprocess

OUT_DIR = r"D:\videogen-studio\scratch\claude_fable_hardware\downloads_hq"
os.makedirs(OUT_DIR, exist_ok=True)

TARGETS = [
    {
        "id": "gZ2XFFvSq8k",
        "name": "higgsfield_mcp_setup_and_claude_video_generation.mp4"
    },
    {
        "id": "B6wbbz8UOvA",
        "name": "claude_fable_higgsfield_mcp_workflows.mp4"
    }
]

print("=== DOWNLOADING HIGGSFIELD MCP + CLAUDE ASSETS ===")
for t in TARGETS:
    out_path = os.path.join(OUT_DIR, t["name"])
    if os.path.exists(out_path) and os.path.getsize(out_path) > 1024 * 1024:
        print(f"[SKIP] Already downloaded: {t['name']}")
        continue
    print(f"[*] Downloading {t['id']} -> {t['name']}...")
    cmd = [
        "yt-dlp",
        "-f", "bestvideo[height<=1080][ext=mp4]+bestaudio[ext=m4a]/best[height<=1080][ext=mp4]/best",
        "--merge-output-format", "mp4",
        "-o", out_path,
        f"https://www.youtube.com/watch?v={t['id']}"
    ]
    subprocess.run(cmd, check=True)
    print(f"[OK] Downloaded: {t['name']}")

print("=== HIGGSFIELD ASSETS DOWNLOAD COMPLETE ===")
