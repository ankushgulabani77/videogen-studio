import subprocess
import os

video = r"D:\videogen-studio\scratch\claude_fable_hardware\downloads_hq\handson_1000_fable_agents_os_test.mp4"
times = ["00:01:00", "00:02:30", "00:04:00", "00:05:30", "00:07:00", "00:08:30"]
for t in times:
    tag = t.replace(":", "_")
    out = os.path.join(r"D:\videogen-studio\scratch\claude_fable_hardware\downloads_hq", f"os_test_{tag}.jpg")
    cmd = ["ffmpeg", "-y", "-ss", t, "-i", video, "-vframes", "1", "-q:v", "2", out]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(t, "->", out, os.path.getsize(out) if os.path.exists(out) else "MISSING")
