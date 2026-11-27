import os
import subprocess

raw_dir = r"D:\videogen-studio\scratch\anthropic\raw\broll"
public_footage_dir = r"D:\videogen-studio\public\anthropic\assets\footage"
os.makedirs(public_footage_dir, exist_ok=True)

files = sorted([f for f in os.listdir(raw_dir) if f.endswith(".mp4") and not f.endswith(".part")])

print(f"[*] Starting fast-decode CRF 18 transcoding for {len(files)} clips...")

for fname in files:
    src = os.path.join(raw_dir, fname)
    dst = os.path.join(public_footage_dir, fname)
    
    print(f"\n[*] Transcoding {fname} -> {dst}...")
    cmd = [
        "ffmpeg", "-y",
        "-i", src,
        "-vf", "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:black,fps=30",
        "-c:v", "libx264",
        "-preset", "veryfast",
        "-tune", "fastdecode",
        "-bf", "0",
        "-g", "30",
        "-crf", "18",
        "-pix_fmt", "yuv420p",
        "-an",
        dst
    ]
    res = subprocess.run(cmd, capture_output=True)
    if res.returncode == 0 and os.path.exists(dst):
        sz_mb = round(os.path.getsize(dst) / (1024 * 1024), 2)
        print(f"[SUCCESS] Transcoded {fname} ({sz_mb} MB, 1080p 30fps fastdecode)")
    else:
        print(f"[ERROR] Failed to transcode {fname}")

print("\n[ALL FINISHED] All b-roll assets transcoded to public footage directory!")
