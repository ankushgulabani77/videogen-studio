import os
import subprocess
import time

HQ_DIR = r"D:\videogen-studio\scratch\claude_fable_hardware\downloads_hq"
OUT_D = r"D:\videogen-studio\public\claude_fable_hardware\assets\footage"
OUT_C = r"public\claude_fable_hardware\assets\footage"

EXTRA_CLIPS = [
    {
        "name": "hq_fable_ai_os_desktop.mp4",
        "src": os.path.join(HQ_DIR, "handson_1000_fable_agents_os_test.mp4"),
        "ss": "00:02:15",
        "t": "45",
        "desc": "Hands-on 1,000 Fable Agent OS: Desktop UI & Claude Integration"
    },
    {
        "name": "hq_fable_csv_instant_app.mp4",
        "src": os.path.join(HQ_DIR, "handson_1000_fable_agents_os_test.mp4"),
        "ss": "00:03:50",
        "t": "45",
        "desc": "Hands-on 1,000 Fable Agent OS: Instant CSV Viewer with Live Charts"
    },
    {
        "name": "hq_claude_coding_live_benchmarks.mp4",
        "src": os.path.join(HQ_DIR, "handson_new_claude_fable_absurd_tests.mp4"),
        "ss": "00:01:30",
        "t": "45",
        "desc": "Hands-on Benchmark & Speed Comparison vs GPT & Opus"
    },
    {
        "name": "hq_fable_realtime_speed_terminal.mp4",
        "src": os.path.join(HQ_DIR, "handson_new_claude_fable_absurd_tests.mp4"),
        "ss": "00:04:10",
        "t": "45",
        "desc": "Hands-on Real-Time Fast Mode Token Generation in Terminal"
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

print("=== TRANSCODING REAL-TIME OS & BENCHMARK CLIPS (ALL-INTRA CRF 18) ===")
for c in EXTRA_CLIPS:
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

print("=== ALL OS & BENCHMARK CLIPS READY ===")
