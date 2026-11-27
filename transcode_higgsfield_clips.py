import os
import subprocess
import time

SRC_SETUP = r"D:\videogen-studio\scratch\claude_fable_hardware\downloads_hq\higgsfield_mcp_setup_and_claude_video_generation.mp4"
SRC_WORKFLOWS = r"D:\videogen-studio\scratch\claude_fable_hardware\downloads_hq\claude_fable_higgsfield_mcp_workflows.mp4"

PUBLIC_FOOTAGE_D = r"D:\videogen-studio\public\claude_fable_hardware\assets\footage"
PUBLIC_FOOTAGE_C = r"public\claude_fable_hardware\assets\footage"

os.makedirs(PUBLIC_FOOTAGE_D, exist_ok=True)
os.makedirs(PUBLIC_FOOTAGE_C, exist_ok=True)

CLIPS = [
    {
        "name": "hq_higgsfield_mcp_connector_setup.mp4",
        "src": SRC_SETUP,
        "start": "00:00:30",
        "dur": 45
    },
    {
        "name": "hq_higgsfield_claude_video_generation.mp4",
        "src": SRC_SETUP,
        "start": "00:02:15",
        "dur": 45
    },
    {
        "name": "hq_higgsfield_batch_marketing_workflows.mp4",
        "src": SRC_WORKFLOWS,
        "start": "00:03:00",
        "dur": 45
    }
]

def safe_copy(src, dst):
    with open(src, 'rb') as f_in:
        data = f_in.read()
    with open(dst, 'wb') as f_out:
        f_out.write(data)

print("=== TRANSCODING HIGGSFIELD 1080P CRF 18 FAST-DECODE CLIPS ===")
for c in CLIPS:
    out_d = os.path.join(PUBLIC_FOOTAGE_D, c["name"])
    out_c = os.path.join(PUBLIC_FOOTAGE_C, c["name"])
    print(f"[*] Transcoding {c['name']} (from {c['start']}, {c['dur']}s @ 30fps)...")
    cmd = [
        "ffmpeg", "-y",
        "-ss", c["start"],
        "-i", c["src"],
        "-t", str(c["dur"]),
        "-vf", "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,fps=30",
        "-r", "30",
        "-c:v", "libx264",
        "-preset", "veryfast",
        "-tune", "fastdecode",
        "-bf", "0",
        "-g", "30",
        "-crf", "18",
        "-pix_fmt", "yuv420p",
        "-an",
        out_d
    ]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    safe_copy(out_d, out_c)
    size_mb = os.path.getsize(out_d) / (1024 * 1024)
    print(f"[OK] {c['name']}: {size_mb:.2f} MB")

print("=== HIGGSFIELD CLIPS TRANSCODING COMPLETE ===")
