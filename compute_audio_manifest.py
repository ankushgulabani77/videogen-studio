import os
import json
import subprocess

FPS = 30
AUDIO_DIR = "public/meta_ai/audio"
acts = [
    "00_cold_open.mp3",
    "01_act1_timeline.mp3",
    "02_act2_liv.mp3",
    "03_act3_muse_image.mp3",
    "04_act4_earnings_call.mp3",
    "05_act5_bot_internet.mp3",
    "06_act6_people_noticed.mp3",
    "07_act7_closing.mp3"
]

manifest = {
    "fps": FPS,
    "total_frames": 0,
    "total_seconds": 0.0,
    "acts": []
}

cumulative_frames = 0
for idx, fname in enumerate(acts):
    fpath = os.path.join(AUDIO_DIR, fname)
    cmd = [
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        fpath
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=True)
    duration_sec = float(res.stdout.strip())
    # Add 15 frames (0.5s) breather padding between acts for natural rhythm
    padding_frames = 15 if idx < len(acts) - 1 else 30
    duration_frames = int(round(duration_sec * FPS)) + padding_frames

    act_data = {
        "act_index": idx,
        "filename": fname,
        "duration_seconds": round(duration_sec, 2),
        "duration_frames": duration_frames,
        "start_frame": cumulative_frames,
        "end_frame": cumulative_frames + duration_frames
    }
    manifest["acts"].append(act_data)
    cumulative_frames += duration_frames

manifest["total_frames"] = cumulative_frames
manifest["total_seconds"] = round(cumulative_frames / FPS, 2)

print(json.dumps(manifest, indent=2))

with open("projects/zuckerberg-meta-ai/audio_manifest.json", "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2)

with open("public/meta_ai/audio/audio_manifest.json", "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2)

print("Audio manifest saved successfully!")
