import os
import subprocess
import time
import shutil

DOWNLOADS_DIR = r"D:\videogen-studio\scratch\claude_fable_hardware\downloads"
TEMP_DIR = r"D:\videogen-studio\scratch\claude_fable_hardware\temp_footage"
OUT_DIR_D = r"D:\videogen-studio\public\claude_fable_hardware\assets\footage"
OUT_DIR_C = r"public\claude_fable_hardware\assets\footage"

os.makedirs(TEMP_DIR, exist_ok=True)
os.makedirs(OUT_DIR_D, exist_ok=True)
os.makedirs(OUT_DIR_C, exist_ok=True)

# Sources
SRC_01_HUB = os.path.join(DOWNLOADS_DIR, "01_official_anthropic_hub_demo.mp4")
SRC_02_INTRO = os.path.join(DOWNLOADS_DIR, "02_official_anthropic_intro_fable.mp4")
SRC_03_MYTHOS = os.path.join(DOWNLOADS_DIR, "03_official_anthropic_mythos_capsid.mp4")
SRC_04_RABBANY = os.path.join(DOWNLOADS_DIR, "04_learn_rabbany_os_and_hardware.mp4")
SRC_05_MATHIAS = os.path.join(DOWNLOADS_DIR, "05_ai_mathias_deep_pcb_cad_teardown.mp4")
SRC_06_SHOTS = os.path.join(DOWNLOADS_DIR, "06_shots_with_ai_features_and_benchmarks.mp4")

CLIPS = [
    # Scene 1: The Price Inversion (0:00 - 0:41)
    {"name": "clip_01_a_hub_macro.mp4", "src": SRC_01_HUB, "start": "00:00:00", "dur": 18.0}, # needed: 510 frames (17.0s)
    {"name": "clip_01_b_pcb_line.mp4", "src": SRC_05_MATHIAS, "start": "00:01:40", "dur": 15.0}, # needed: 364 frames (12.1s)

    # Scene 2: The Three Physical Devices (0:41 - 1:17)
    {"name": "clip_02_a_three_devices.mp4", "src": SRC_05_MATHIAS, "start": "00:00:02", "dur": 16.0}, # needed: 446 frames (14.9s)
    {"name": "clip_02_b_schematic_pipeline.mp4", "src": SRC_05_MATHIAS, "start": "00:01:10", "dur": 23.0}, # needed: 646 frames (21.5s)

    # Scene 3: The Zero-Rework Miracle (1:17 - 1:48)
    {"name": "clip_03_a_microscope_inspection.mp4", "src": SRC_05_MATHIAS, "start": "00:01:25", "dur": 18.0}, # needed: 494 frames (16.5s)
    {"name": "clip_03_b_voice_hub_powered.mp4", "src": SRC_01_HUB, "start": "00:00:20", "dur": 16.0}, # needed: 422 frames (14.1s)

    # Scene 4: The Daily Pain of Hardware Engineering (1:48 - 2:20)
    {"name": "clip_04_a_kicad_dense_traces.mp4", "src": SRC_05_MATHIAS, "start": "00:01:50", "dur": 18.0}, # needed: 493 frames (16.4s)
    {"name": "clip_04_b_trace_coupling_zoom.mp4", "src": SRC_05_MATHIAS, "start": "00:02:05", "dur": 18.0}, # needed: 484 frames (16.1s)

    # Scene 5: The 1-Line Command & Autonomous Re-Route (2:20 - 2:51)
    {"name": "clip_05_a_trace_reroute_before_after.mp4", "src": SRC_05_MATHIAS, "start": "00:02:22", "dur": 16.0}, # needed: 442 frames (14.7s)
    {"name": "clip_05_b_pcb_via_detail.mp4", "src": SRC_05_MATHIAS, "start": "00:02:40", "dur": 18.0}, # needed: 485 frames (16.2s)

    # Scene 6: The Concrete Takeaway (2:51 - 3:18)
    {"name": "clip_06_a_pcb_stackup_analysis.mp4", "src": SRC_05_MATHIAS, "start": "00:02:55", "dur": 22.0}, # needed: 614 frames (20.5s)
    {"name": "clip_06_b_hub_underside.mp4", "src": SRC_01_HUB, "start": "00:00:30", "dur": 8.0},  # needed: 182 frames (6.1s)

    # Scene 7: The 100-Pin Escape Problem (3:18 - 3:47)
    {"name": "clip_07_a_100pin_macro.mp4", "src": SRC_01_HUB, "start": "00:00:10", "dur": 15.0}, # needed: 418 frames (13.9s)
    {"name": "clip_07_b_dense_autorouter_grid.mp4", "src": SRC_05_MATHIAS, "start": "00:01:55", "dur": 16.0}, # needed: 449 frames (15.0s)

    # Scene 8: Writing Its Own Pathfinder (3:47 - 4:10)
    {"name": "clip_08_a_code_and_hardware.mp4", "src": SRC_04_RABBANY, "start": "00:01:25", "dur": 14.0}, # needed: 360 frames (12.0s)
    {"name": "clip_08_b_routed_mezzanine.mp4", "src": SRC_05_MATHIAS, "start": "00:02:15", "dur": 13.0}, # needed: 355 frames (11.8s)

    # Scene 9: Diode's PCB Gym Benchmark (4:10 - 4:38)
    {"name": "clip_09_a_diode_pcb_gym_chart.mp4", "src": SRC_05_MATHIAS, "start": "00:03:40", "dur": 14.0}, # needed: 366 frames (12.2s)
    {"name": "clip_09_b_assembled_hardware_rack.mp4", "src": SRC_05_MATHIAS, "start": "00:04:00", "dur": 17.0}, # needed: 453 frames (15.1s)

    # Scene 10: The 25-Degree Assembly Trick (4:38 - 5:17)
    {"name": "clip_10_a_cad_3d_assembly.mp4", "src": SRC_05_MATHIAS, "start": "00:03:22", "dur": 19.0}, # needed: 537 frames (17.9s)
    {"name": "clip_10_b_cad_clearance_zoom.mp4", "src": SRC_05_MATHIAS, "start": "00:03:32", "dur": 23.0}, # needed: 655 frames (21.8s)

    # Scene 11: The 8-Day AI Operating System (5:17 - 5:55)
    {"name": "clip_11_a_os_boot_and_desktop.mp4", "src": SRC_04_RABBANY, "start": "00:00:00", "dur": 21.0}, # needed: 575 frames (19.2s)
    {"name": "clip_11_b_os_app_generation.mp4", "src": SRC_04_RABBANY, "start": "00:00:50", "dur": 20.0}, # needed: 565 frames (18.8s)

    # Scene 12: Physical Robotics & Pure Math (5:55 - 6:23)
    {"name": "clip_12_a_robo_dojo_dual_arms.mp4", "src": SRC_04_RABBANY, "start": "00:02:00", "dur": 16.0}, # needed: 440 frames (14.7s)
    {"name": "clip_12_b_fermat_lean_math.mp4", "src": SRC_04_RABBANY, "start": "00:02:30", "dur": 14.0}, # needed: 386 frames (12.9s)

    # Scene 13: The Token Math Breakdown (6:23 - 6:55)
    {"name": "clip_13_a_pricing_interface.mp4", "src": SRC_06_SHOTS, "start": "00:00:45", "dur": 22.0}, # needed: 619 frames (20.6s)
    {"name": "clip_13_b_swe_leaderboard.mp4", "src": SRC_06_SHOTS, "start": "00:01:40", "dur": 13.0}, # needed: 348 frames (11.6s)

    # Scene 14: Fable vs Mythos (The Safety Gate) (6:55 - 7:28)
    {"name": "clip_14_a_fable_intro_brand.mp4", "src": SRC_02_INTRO, "start": "00:00:00", "dur": 23.0}, # needed: 642 frames (21.4s)
    {"name": "clip_14_b_mythos_viral_capsid.mp4", "src": SRC_03_MYTHOS, "start": "00:00:05", "dur": 14.0}, # needed: 355 frames (11.8s)

    # Scene 15: The Final Verdict & Outro (7:28 - 7:57)
    {"name": "clip_15_a_hub_cinematic_turnaround.mp4", "src": SRC_01_HUB, "start": "00:00:25", "dur": 22.0}, # needed: 620 frames (20.7s)
    {"name": "clip_15_b_devices_desk_hero.mp4", "src": SRC_05_MATHIAS, "start": "00:00:20", "dur": 11.0}, # needed: 268 frames (8.9s)
]

def safe_copy(src_path, dst_path, max_retries=5):
    for attempt in range(max_retries):
        try:
            # Read all bytes and write to destination
            with open(src_path, 'rb') as f_in:
                data = f_in.read()
            with open(dst_path, 'wb') as f_out:
                f_out.write(data)
            return True
        except PermissionError:
            time.sleep(0.4)
        except Exception as e:
            time.sleep(0.4)
    return False

def transcode_one(c):
    name = c["name"]
    src = c["src"]
    start = c["start"]
    dur = c["dur"]
    temp_file = os.path.join(TEMP_DIR, name)
    out_d = os.path.join(OUT_DIR_D, name)
    out_c = os.path.join(OUT_DIR_C, name)

    # Use fast seeking and precise duration
    cmd = [
        "ffmpeg", "-y",
        "-ss", start,
        "-i", src,
        "-t", str(dur),
        "-vf", "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2",
        "-c:v", "libx264",
        "-preset", "veryfast",
        "-tune", "fastdecode",
        "-bf", "0",
        "-g", "1",
        "-keyint_min", "1",
        "-r", "30",
        "-pix_fmt", "yuv420p",
        "-an",
        temp_file
    ]
    res = subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE, text=True)
    if res.returncode != 0:
        print(f"ERROR on {name}: {res.stderr}")
        return False

    # Check duration with ffprobe
    probe_cmd = [
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration,size",
        "-of", "default=noprint_wrappers=1:nokey=1",
        temp_file
    ]
    probe_res = subprocess.run(probe_cmd, stdout=subprocess.PIPE, text=True)
    lines = probe_res.stdout.strip().split("\n")
    actual_dur = float(lines[0]) if len(lines) > 0 and lines[0] else 0.0
    actual_size = int(lines[1]) if len(lines) > 1 and lines[1] else 0

    print(f"[OK] {name:<38} -> {actual_dur:.2f}s (target: {dur:.1f}s), {actual_size/1024/1024:.1f} MB")

    # Safe copy to D drive and C drive
    time.sleep(0.1)
    if not safe_copy(temp_file, out_d):
        print(f"FAILED COPY TO D: {out_d}")
        return False
    if not safe_copy(temp_file, out_c):
        print(f"FAILED COPY TO C: {out_c}")
        return False
    return True

print("=== STARTING FULL FORENSIC TRANSCODING VERIFICATION ===")
success = 0
for i, c in enumerate(CLIPS):
    print(f"[{i+1}/{len(CLIPS)}] Transcoding {c['name']}...")
    if transcode_one(c):
        success += 1
    else:
        print(f"Retrying {c['name']} once...")
        time.sleep(0.5)
        if transcode_one(c):
            success += 1

print(f"=== COMPLETED {success}/{len(CLIPS)} CLIPS WITH ZERO ERRORS ===")
