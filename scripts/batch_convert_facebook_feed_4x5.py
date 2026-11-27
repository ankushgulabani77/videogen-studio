import os
import sys
import subprocess
import shutil
import time

PROJECT_DIR = r"c:\Users\dell\Downloads\videogen-studio"
SRC_VIDEO_DIR = r"D:\Generated_Videos"
OUT_DIR = r"D:\Generated_Videos\Facebook_Mobile"
DOWNLOADS_DIR = r"C:\Users\dell\Downloads"

os.makedirs(OUT_DIR, exist_ok=True)

FEED_CONFIG = [
    {
        "id": "nvidia_vs_amd",
        "name": "NVIDIA vs AMD: The $3.5T Cousin War (FULL DOCUMENTARY)",
        "input": os.path.join(SRC_VIDEO_DIR, "nvidia_vs_amd_agents_master.mp4"),
        "overlay": os.path.join(PROJECT_DIR, "scratch", "fb_overlays", "nvidia_vs_amd_feed_overlay.png"),
        "output_name": "01_nvidia_vs_amd_the_chip_war_feed_4x5_FULL.mp4",
        "download_name": "FB_FULL_01_NVIDIA_VS_AMD_CHIP_WAR_4x5.mp4"
    },
    {
        "id": "gates_nuclear",
        "name": "Bill Gates: AI & Nuclear Energy Secret (FULL DOCUMENTARY)",
        "input": os.path.join(SRC_VIDEO_DIR, "gates_nuclear_ai_documentary.mp4"),
        "overlay": os.path.join(PROJECT_DIR, "scratch", "fb_overlays", "gates_nuclear_feed_overlay.png"),
        "output_name": "02_gates_nuclear_ai_feed_4x5_FULL.mp4",
        "download_name": "FB_FULL_02_BILL_GATES_NUCLEAR_AI_4x5.mp4"
    },
    {
        "id": "meta_muse",
        "name": "Mark Zuckerberg: Project Muse & The Death of The Feed (FULL DOCUMENTARY)",
        "input": os.path.join(SRC_VIDEO_DIR, "meta_muse_investigation.mp4"),
        "overlay": os.path.join(PROJECT_DIR, "scratch", "fb_overlays", "meta_muse_feed_overlay.png"),
        "output_name": "03_meta_muse_zuck_feed_4x5_FULL.mp4",
        "download_name": "FB_FULL_03_ZUCKERBERG_PROJECT_MUSE_4x5.mp4"
    },
    {
        "id": "robotics_war",
        "name": "The Humanoid Robot War (FULL DOCUMENTARY)",
        "input": os.path.join(SRC_VIDEO_DIR, "The_Physical_AI_War_Dreams_Untold.mp4"),
        "overlay": os.path.join(PROJECT_DIR, "scratch", "fb_overlays", "robotics_war_feed_overlay.png"),
        "output_name": "04_humanoid_robot_war_feed_4x5_FULL.mp4",
        "download_name": "FB_FULL_04_HUMANOID_ROBOT_WAR_4x5.mp4"
    },
    {
        "id": "ai_tax",
        "name": "The Hidden $100B Electricity Tax for AI (FULL DOCUMENTARY)",
        "input": os.path.join(SRC_VIDEO_DIR, "AiTax_v2.mp4"),
        "overlay": os.path.join(PROJECT_DIR, "scratch", "fb_overlays", "ai_tax_feed_overlay.png"),
        "output_name": "05_ai_electricity_tax_feed_4x5_FULL.mp4",
        "download_name": "FB_FULL_05_HIDDEN_AI_ELECTRICITY_TAX_4x5.mp4"
    },
    {
        "id": "openai_dots",
        "name": "OpenAI Project Dots: The Death of Smartphone Apps (FULL DOCUMENTARY)",
        "input": os.path.join(SRC_VIDEO_DIR, "openai_dots_documentary_2026.mp4"),
        "overlay": os.path.join(PROJECT_DIR, "scratch", "fb_overlays", "openai_dots_feed_overlay.png"),
        "output_name": "06_openai_dots_devday_feed_4x5_FULL.mp4",
        "download_name": "FB_FULL_06_OPENAI_DEATH_OF_APPS_4x5.mp4"
    },
    {
        "id": "living_computer",
        "name": "Cortical Labs: Computers Made of Living Brain Cells (FULL DOCUMENTARY)",
        "input": os.path.join(SRC_VIDEO_DIR, "living_computer_documentary_MASTER.mp4"),
        "overlay": os.path.join(PROJECT_DIR, "scratch", "fb_overlays", "living_computer_feed_overlay.png"),
        "output_name": "07_living_computer_biocomputing_feed_4x5_FULL.mp4",
        "download_name": "FB_FULL_07_LIVING_BRAIN_CELL_COMPUTERS_4x5.mp4"
    },
    {
        "id": "apocalypse_lie",
        "name": "The $1 Trillion AI Doomsday Lie (FULL DOCUMENTARY)",
        "input": os.path.join(SRC_VIDEO_DIR, "the_ai_apocalypse_lie.mp4"),
        "overlay": os.path.join(PROJECT_DIR, "scratch", "fb_overlays", "apocalypse_lie_feed_overlay.png"),
        "output_name": "08_ai_apocalypse_bubble_feed_4x5_FULL.mp4",
        "download_name": "FB_FULL_08_AI_DOOMSDAY_BUBBLE_LIE_4x5.mp4"
    }
]

def render_feed_video(cfg, idx, total):
    out_path = os.path.join(OUT_DIR, cfg["output_name"])
    dl_path = os.path.join(DOWNLOADS_DIR, cfg["download_name"])
    
    print(f"\n=======================================================", flush=True)
    print(f"[{idx}/{total}] RENDERING FULL 4:5 FEED VIDEO: {cfg['name']}", flush=True)
    print(f"  Input:   {cfg['input']}", flush=True)
    print(f"  Overlay: {cfg['overlay']}", flush=True)
    print(f"  Output:  {out_path}", flush=True)
    print(f"=======================================================", flush=True)
    
    start_t = time.time()
    
    # 4:5 is 1080x1350. Video centered is 1080x608 (y: 371 to 979)
    filter_complex = (
        "[0:v]scale=1080:1350:force_original_aspect_ratio=increase,crop=1080:1350,boxblur=25:5,eq=brightness=-0.16[bg];"
        "[0:v]scale=1080:608[fg];"
        "[bg][fg]overlay=(W-w)/2:(H-h)/2[base];"
        "[base][1:v]overlay=0:0[outv]"
    )
    
    cmd = [
        "ffmpeg",
        "-i", cfg["input"],
        "-i", cfg["overlay"],
        "-filter_complex", filter_complex,
        "-map", "[outv]",
        "-map", "0:a",
        "-c:v", "libx264",
        "-preset", "veryfast",
        "-crf", "19",
        "-c:a", "aac",
        "-b:a", "192k",
        "-movflags", "+faststart",
        "-y", out_path
    ]
    
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    elapsed = time.time() - start_t
    
    if res.returncode == 0 and os.path.exists(out_path):
        size_mb = os.path.getsize(out_path) / (1024 * 1024)
        print(f"[+] COMPLETED in {elapsed:.1f}s ({elapsed/60:.1f}m) | Size: {size_mb:.2f} MB", flush=True)
        shutil.copy2(out_path, dl_path)
        print(f"[+] COPIED TO DOWNLOADS: {dl_path}", flush=True)
        return True
    else:
        print(f"[-] ERROR rendering {cfg['id']}: code {res.returncode}", flush=True)
        print(res.stderr.decode("utf-8", errors="ignore")[-500:], flush=True)
        return False

def main():
    target = sys.argv[1] if len(sys.argv) > 1 else "all"
    configs = [c for c in FEED_CONFIG if target in ("all", c["id"])]
    total = len(configs)
    success_count = 0
    start_total = time.time()
    
    for i, cfg in enumerate(configs, 1):
        ok = render_feed_video(cfg, i, total)
        if ok:
            success_count += 1
            
    total_elapsed = time.time() - start_total
    print("\n" + "="*60, flush=True)
    print(f"BATCH COMPLETE: {success_count}/{total} Full 4:5 Videos Rendered in {total_elapsed/60:.1f} mins.", flush=True)
    print("="*60, flush=True)

if __name__ == "__main__":
    main()
