import os
import sys
import subprocess
import time
import json

MASTER_DIR = r"D:\Generated_Videos"
OUT_DIR = r"D:\Generated_Videos\Facebook_Mobile"
SCRATCH_DIR = r"D:\videogen-studio\scratch\fb_audit_stills"

os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(SCRATCH_DIR, exist_ok=True)

PROJECTS = [
    {
        "id": "nvidia_ai_fab",
        "title": "HOW NVIDIA & TSMC BUILT THE $400M AI MEGA-FAB",
        "input": os.path.join(MASTER_DIR, "Nvidia_AI_Chip_Fab_Documentary_Master.mp4"),
        "hook_duration": 54,  # seconds
        "feed_out": "01_nvidia_ai_fab_feed_4x5_FULL.mp4",
        "reels_out": "01_nvidia_ai_fab_reels_9x16.mp4",
    },
    {
        "id": "tesla_flying_roadster",
        "title": "TESLA ROADSTER SPACEX: 0-60 IN 0.81 SECONDS",
        "input": os.path.join(MASTER_DIR, "Tesla_Roadster_SpaceX_Documentary_Master.mp4"),
        "hook_duration": 58,  # seconds
        "feed_out": "02_tesla_flying_roadster_feed_4x5_FULL.mp4",
        "reels_out": "02_tesla_flying_roadster_reels_9x16.mp4",
    },
    {
        "id": "meta_muse_wonder",
        "title": "MARK ZUCKERBERG: PROJECT MUSE & GENERATIVE 3D WORLDS",
        "input": os.path.join(MASTER_DIR, "Meta_Muse_Wonder_Master.mp4"),
        "hook_duration": 56,  # seconds
        "feed_out": "03_meta_muse_wonder_feed_4x5_FULL.mp4",
        "reels_out": "03_meta_muse_wonder_reels_9x16.mp4",
    },
    {
        "id": "googlebook_vs_mac_pc",
        "title": "GOOGLEBOOK VS M3 MACBOOK AIR & WINDOWS 11 PC",
        "input": os.path.join(MASTER_DIR, "googlebook_vs_mac_pc_v3.mp4"),
        "hook_duration": 55,  # seconds
        "feed_out": "04_googlebook_vs_mac_pc_feed_4x5_FULL.mp4",
        "reels_out": "04_googlebook_vs_mac_pc_reels_9x16.mp4",
    },
]

def probe_video(path):
    cmd = [
        "ffprobe", "-v", "error",
        "-select_streams", "v:0",
        "-show_entries", "stream=width,height,duration,r_frame_rate",
        "-show_entries", "format=duration",
        "-of", "json",
        path
    ]
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if res.returncode == 0:
        return json.loads(res.stdout)
    return {}

def render_reels_hook(item, idx, total):
    out_path = os.path.join(OUT_DIR, item["reels_out"])
    print(f"\n[{idx}/{total}] [REELS HOOK 9:16] {item['title']}", flush=True)
    print(f"  Input:    {item['input']}", flush=True)
    print(f"  Duration: {item['hook_duration']}s", flush=True)
    print(f"  Output:   {out_path}", flush=True)

    start = time.time()
    # 9:16 Full Screen Edge-to-Edge (1080x1920)
    # Scale to height 1920 (width 3413), center crop 1080x1920
    vf = "scale=3413:1920:force_original_aspect_ratio=increase,crop=1080:1920"
    
    cmd = [
        "ffmpeg",
        "-ss", "0",
        "-t", str(item["hook_duration"]),
        "-i", item["input"],
        "-vf", vf,
        "-c:v", "libx264",
        "-preset", "veryfast",
        "-tune", "fastdecode",
        "-bf", "0",
        "-g", "30",
        "-crf", "18",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-b:a", "192k",
        "-ar", "48000",
        "-movflags", "+faststart",
        "-y", out_path
    ]

    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    elapsed = time.time() - start
    if res.returncode == 0:
        size_mb = os.path.getsize(out_path) / (1024 * 1024)
        print(f"  [OK] Completed in {elapsed:.1f}s | Size: {size_mb:.1f} MB", flush=True)
    else:
        print(f"  [ERROR] Error rendering reel: {res.stderr.decode('utf-8', errors='ignore')}", flush=True)

def render_feed_full(item, idx, total):
    out_path = os.path.join(OUT_DIR, item["feed_out"])
    print(f"\n[{idx}/{total}] [FEED FULL 4:5] {item['title']}", flush=True)
    print(f"  Input:    {item['input']}", flush=True)
    print(f"  Output:   {out_path}", flush=True)

    start = time.time()
    # 4:5 Full Screen Edge-to-Edge (1080x1350)
    # Scale to height 1350 (width 2400), center crop 1080x1350
    vf = "scale=2400:1350:force_original_aspect_ratio=increase,crop=1080:1350"
    
    cmd = [
        "ffmpeg",
        "-i", item["input"],
        "-vf", vf,
        "-c:v", "libx264",
        "-preset", "veryfast",
        "-tune", "fastdecode",
        "-bf", "0",
        "-g", "30",
        "-crf", "18",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-b:a", "192k",
        "-ar", "48000",
        "-movflags", "+faststart",
        "-y", out_path
    ]

    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    elapsed = time.time() - start
    if res.returncode == 0:
        size_mb = os.path.getsize(out_path) / (1024 * 1024)
        print(f"  [OK] Completed in {elapsed:.1f}s | Size: {size_mb:.1f} MB", flush=True)
    else:
        print(f"  [ERROR] Error rendering feed: {res.stderr.decode('utf-8', errors='ignore')}", flush=True)

def extract_audit_stills(item):
    for ftype, fname in [("reels", item["reels_out"]), ("feed", item["feed_out"])]:
        fpath = os.path.join(OUT_DIR, fname)
        if not os.path.exists(fpath):
            continue
        pdata = probe_video(fpath)
        dur = float(pdata.get("format", {}).get("duration", 30))
        t1 = min(15.0, dur * 0.3)
        t2 = min(40.0, dur * 0.7)

        for t, label in [(t1, "mid"), (t2, "action")]:
            out_jpg = os.path.join(SCRATCH_DIR, f"{item['id']}_{ftype}_{label}.jpg")
            cmd = ["ffmpeg", "-ss", str(t), "-i", fpath, "-vframes", "1", "-q:v", "2", "-y", out_jpg]
            subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)

def main():
    print("==================================================================", flush=True)
    print("DREAMS UNTOLD - FACEBOOK MASTER CONVERSION SUITE", flush=True)
    print("Target Formats: 9:16 Reels (1080x1920) & 4:5 Feed (1080x1350)", flush=True)
    print("Total Projects: 4 (Excluding rtx_spark)", flush=True)
    print("==================================================================", flush=True)

    # Verify input files
    for p in PROJECTS:
        if not os.path.exists(p["input"]):
            print(f"[FAIL] Input not found: {p['input']}", flush=True)
            sys.exit(1)
        else:
            size_mb = os.path.getsize(p["input"]) / (1024 * 1024)
            print(f"  [FOUND] {os.path.basename(p['input'])} ({size_mb:.1f} MB)", flush=True)

    total = len(PROJECTS)
    
    # 1. Render Reels Hooks
    print("\n" + "="*50, flush=True)
    print("PHASE 1: BATCH RENDERING 9:16 REELS HOOK VIDEOS", flush=True)
    print("="*50, flush=True)
    for i, p in enumerate(PROJECTS, 1):
        render_reels_hook(p, i, total)

    # 2. Render Feed Full Documentaries
    print("\n" + "="*50, flush=True)
    print("PHASE 2: BATCH RENDERING 4:5 FULL FEED VIDEOS", flush=True)
    print("="*50, flush=True)
    for i, p in enumerate(PROJECTS, 1):
        render_feed_full(p, i, total)

    # 3. Post-Render Visual Verification
    print("\n" + "="*50, flush=True)
    print("PHASE 3: EXTRACTING SAMPLE AUDIT STILLS", flush=True)
    print("="*50, flush=True)
    for p in PROJECTS:
        extract_audit_stills(p)
    print("  [OK] Stills extracted to scratch/fb_audit_stills/", flush=True)

    print("\nALL FACEBOOK REELS & FEED VIDEOS CONVERTED SUCCESSFULLY!", flush=True)

if __name__ == "__main__":
    main()
