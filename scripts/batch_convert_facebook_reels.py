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

REELS_CONFIG = [
    {
        "id": "nvidia_vs_amd",
        "name": "NVIDIA vs AMD: The $3.5T Cousin War",
        "input": os.path.join(SRC_VIDEO_DIR, "nvidia_vs_amd_agents_master.mp4"),
        "overlay": os.path.join(PROJECT_DIR, "scratch", "fb_overlays", "nvidia_vs_amd_reels_overlay.png"),
        "ss": 0,
        "t": 55,
        "output_name": "01_nvidia_vs_amd_the_chip_war_reels_9x16.mp4",
        "download_name": "FB_REELS_01_NVIDIA_VS_AMD_CHIP_WAR.mp4"
    },
    {
        "id": "gates_nuclear",
        "name": "Bill Gates: AI & Nuclear Energy Secret",
        "input": os.path.join(SRC_VIDEO_DIR, "gates_nuclear_ai_documentary.mp4"),
        "overlay": os.path.join(PROJECT_DIR, "scratch", "fb_overlays", "gates_nuclear_reels_overlay.png"),
        "ss": 22.3,
        "t": 52,
        "output_name": "02_gates_nuclear_ai_reels_9x16.mp4",
        "download_name": "FB_REELS_02_BILL_GATES_NUCLEAR_AI.mp4"
    },
    {
        "id": "meta_muse",
        "name": "Mark Zuckerberg: Project Muse & The Death of The Feed",
        "input": os.path.join(SRC_VIDEO_DIR, "meta_muse_investigation.mp4"),
        "overlay": os.path.join(PROJECT_DIR, "scratch", "fb_overlays", "meta_muse_reels_overlay.png"),
        "ss": 0,
        "t": 55,
        "output_name": "03_meta_muse_zuck_reels_9x16.mp4",
        "download_name": "FB_REELS_03_ZUCKERBERG_PROJECT_MUSE.mp4"
    },
    {
        "id": "robotics_war",
        "name": "The Humanoid Robot War: Figure 02 vs Tesla Optimus",
        "input": os.path.join(SRC_VIDEO_DIR, "The_Physical_AI_War_Dreams_Untold.mp4"),
        "overlay": os.path.join(PROJECT_DIR, "scratch", "fb_overlays", "robotics_war_reels_overlay.png"),
        "ss": 0,
        "t": 58,
        "output_name": "04_humanoid_robot_war_reels_9x16.mp4",
        "download_name": "FB_REELS_04_HUMANOID_ROBOT_WAR.mp4"
    },
    {
        "id": "ai_tax",
        "name": "The Hidden $100B Electricity Tax for AI",
        "input": os.path.join(SRC_VIDEO_DIR, "AiTax_v2.mp4"),
        "overlay": os.path.join(PROJECT_DIR, "scratch", "fb_overlays", "ai_tax_reels_overlay.png"),
        "ss": 0,
        "t": 56,
        "output_name": "05_ai_electricity_tax_reels_9x16.mp4",
        "download_name": "FB_REELS_05_HIDDEN_AI_ELECTRICITY_TAX.mp4"
    },
    {
        "id": "openai_dots",
        "name": "OpenAI Project Dots: The Death of Smartphone Apps",
        "input": os.path.join(SRC_VIDEO_DIR, "openai_dots_documentary_2026.mp4"),
        "overlay": os.path.join(PROJECT_DIR, "scratch", "fb_overlays", "openai_dots_reels_overlay.png"),
        "ss": 0,
        "t": 55,
        "output_name": "06_openai_dots_devday_reels_9x16.mp4",
        "download_name": "FB_REELS_06_OPENAI_DEATH_OF_APPS.mp4"
    },
    {
        "id": "living_computer",
        "name": "Cortical Labs: Computers Made of Living Human Brain Cells",
        "input": os.path.join(SRC_VIDEO_DIR, "living_computer_documentary_MASTER.mp4"),
        "overlay": os.path.join(PROJECT_DIR, "scratch", "fb_overlays", "living_computer_reels_overlay.png"),
        "ss": 0,
        "t": 55,
        "output_name": "07_living_computer_biocomputing_reels_9x16.mp4",
        "download_name": "FB_REELS_07_LIVING_BRAIN_CELL_COMPUTERS.mp4"
    },
    {
        "id": "apocalypse_lie",
        "name": "The $1 Trillion AI Doomsday Lie",
        "input": os.path.join(SRC_VIDEO_DIR, "the_ai_apocalypse_lie.mp4"),
        "overlay": os.path.join(PROJECT_DIR, "scratch", "fb_overlays", "apocalypse_lie_reels_overlay.png"),
        "ss": 0,
        "t": 52,
        "output_name": "08_ai_apocalypse_bubble_reels_9x16.mp4",
        "download_name": "FB_REELS_08_AI_DOOMSDAY_BUBBLE_LIE.mp4"
    }
]

def render_reel(cfg, idx, total):
    out_path = os.path.join(OUT_DIR, cfg["output_name"])
    dl_path = os.path.join(DOWNLOADS_DIR, cfg["download_name"])
    
    print(f"\n=======================================================")
    print(f"[{idx}/{total}] RENDERING REEL: {cfg['name']}")
    print(f"  Input:   {cfg['input']}")
    print(f"  Overlay: {cfg['overlay']}")
    print(f"  Window:  ss={cfg['ss']}s, dur={cfg['t']}s")
    print(f"  Output:  {out_path}")
    print(f"=======================================================")
    
    start_t = time.time()
    
    filter_complex = (
        "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=25:5,eq=brightness=-0.18[bg];"
        "[0:v]scale=1080:608[fg];"
        "[bg][fg]overlay=(W-w)/2:(H-h)/2[base];"
        "[base][1:v]overlay=0:0[outv]"
    )
    
    cmd = [
        "ffmpeg",
        "-ss", str(cfg["ss"]),
        "-t", str(cfg["t"]),
        "-i", cfg["input"],
        "-i", cfg["overlay"],
        "-filter_complex", filter_complex,
        "-map", "[outv]",
        "-map", "0:a",
        "-c:v", "libx264",
        "-preset", "veryfast",
        "-crf", "18",
        "-c:a", "aac",
        "-b:a", "192k",
        "-movflags", "+faststart",
        "-y", out_path
    ]
    
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    elapsed = time.time() - start_t
    
    if res.returncode == 0 and os.path.exists(out_path):
        size_mb = os.path.getsize(out_path) / (1024 * 1024)
        print(f"[+] COMPLETED in {elapsed:.1f}s | Size: {size_mb:.2f} MB")
        # Copy to Downloads
        shutil.copy2(out_path, dl_path)
        print(f"[+] COPIED TO DOWNLOADS: {dl_path}")
        return True
    else:
        print(f"[-] ERROR rendering {cfg['id']}: code {res.returncode}")
        print(res.stderr.decode("utf-8", errors="ignore")[-500:])
        return False

def main():
    total = len(REELS_CONFIG)
    success_count = 0
    start_total = time.time()
    
    for i, cfg in enumerate(REELS_CONFIG, 1):
        ok = render_reel(cfg, i, total)
        if ok:
            success_count += 1
            
    total_elapsed = time.time() - start_total
    print("\n" + "="*60)
    print(f"BATCH COMPLETE: {success_count}/{total} Reels Rendered in {total_elapsed/60:.1f} mins.")
    print("="*60)

if __name__ == "__main__":
    main()
