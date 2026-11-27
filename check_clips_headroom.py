import subprocess
import glob
import os

clips = sorted(glob.glob(r"D:\videogen-studio\public\claude_fable_hardware\assets\footage\*.mp4"))
print(f"Total clips found: {len(clips)}")

for c in clips:
    cmd = [
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-show_entries", "stream=nb_frames,duration,r_frame_rate",
        "-of", "csv=p=0", c
    ]
    res = subprocess.run(cmd, stdout=subprocess.PIPE, text=True)
    out = res.stdout.strip()
    fname = os.path.basename(c)
    print(f"{fname:<40} -> {out}")
