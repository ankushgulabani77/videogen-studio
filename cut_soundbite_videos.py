import os
import subprocess
import time

PUBLIC_FOOTAGE_D = r"D:\videogen-studio\public\claude_fable_hardware\assets\footage"
PUBLIC_FOOTAGE_C = r"public\claude_fable_hardware\assets\footage"

os.makedirs(PUBLIC_FOOTAGE_D, exist_ok=True)
os.makedirs(PUBLIC_FOOTAGE_C, exist_ok=True)

SRC_MATHIAS = r"D:\videogen-studio\scratch\claude_fable_hardware\downloads\05_ai_mathias_deep_pcb_cad_teardown.mp4"
SRC_RABBANY = r"D:\videogen-studio\scratch\claude_fable_hardware\downloads\04_learn_rabbany_os_and_hardware.mp4"

SOUNDBITES = [
    {
        "id": "sb_01_three_devices_proof",
        "src": SRC_MATHIAS,
        "start": "00:00:00.0",
        "dur": 13.5,
    },
    {
        "id": "sb_02_zero_rework_yield",
        "src": SRC_MATHIAS,
        "start": "00:01:34.6",
        "dur": 10.1,
    },
    {
        "id": "sb_03_mic_trace_coupling",
        "src": SRC_MATHIAS,
        "start": "00:01:44.7",
        "dur": 16.4,
    },
    {
        "id": "sb_04_25deg_assembly_cutaway",
        "src": SRC_MATHIAS,
        "start": "00:02:18.7",
        "dur": 14.5,
    },
    {
        "id": "sb_05_pcb_gym_69_benchmark",
        "src": SRC_MATHIAS,
        "start": "00:03:27.6",
        "dur": 8.9,
    },
    {
        "id": "sb_06_rabbany_price_cut",
        "src": SRC_RABBANY,
        "start": "00:03:15.0",
        "dur": 15.0,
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

print("=== RE-TRANSCODING SOUNDBITES AT EXACT 30.000 FPS WITH 2.5s HEADROOM ===")
for sb in SOUNDBITES:
    out_d = os.path.join(PUBLIC_FOOTAGE_D, f"{sb['id']}.mp4")
    out_c = os.path.join(PUBLIC_FOOTAGE_C, f"{sb['id']}.mp4")

    print(f"[*] Transcoding {sb['id']}.mp4 ({sb['dur']}s + 2.5s headroom at 30fps)...")
    cmd = [
        "ffmpeg", "-y",
        "-ss", sb["start"],
        "-i", sb["src"],
        "-t", str(sb["dur"] + 2.5),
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
    time.sleep(0.1)
    safe_copy(out_d, out_c)
    size_mb = os.path.getsize(out_d) / (1024 * 1024)
    print(f"[OK] {sb['id']}.mp4: {size_mb:.2f} MB")

print("=== ALL 6 SOUNDBITE VIDEOS RE-TRANSCODED AT 30 FPS ===")
