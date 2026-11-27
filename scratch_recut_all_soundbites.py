import os, subprocess, json, whisper

bloomberg = r"D:\videogen-studio\scratch\jensen_hit\downloads\bloomberg_jensen_45min.mp4"
stanford = r"D:\videogen-studio\scratch\jensen_hit\downloads\stanford_gsb.mp4"
caltech = r"D:\videogen-studio\scratch\jensen_hit\downloads\caltech_2024.mp4"

footage_dir = r"D:\videogen-studio\public\jensen_hit\assets\footage"
audio_dir = r"D:\videogen-studio\public\jensen_hit\assets\audio"

clips = [
    {
        "id": "sb_01a_oust",
        "src": bloomberg,
        "start": "00:00:08.000",
        "dur": "13.150",
        "expected_start": "In the last few days",
        "expected_end": "Chinese spy."
    },
    {
        "id": "sb_01b_spy",
        "src": bloomberg,
        "start": "00:00:21.350",
        "dur": "6.250",
        "expected_start": "American officials suspect",
        "expected_end": "country."
    },
    {
        "id": "sb_02_paris_agents",
        "src": bloomberg,
        "start": "00:02:54.000", # 174.0s
        "dur": "9.350",
        "expected_start": "This is really the beginning",
        "expected_end": "industry."
    },
    {
        "id": "sb_07a_fired",
        "src": bloomberg,
        "start": "00:43:59.500", # 2639.5s
        "dur": "8.500",
        "expected_start": "And just as I can be fired",
        "expected_end": "I like that."
    },
    {
        "id": "sb_03_dishwasher",
        "src": stanford,
        "start": "00:30:29.100", # 1829.1s
        "dur": "17.400",
        "expected_start": "No task is",
        "expected_end": "can't unsee."
    },
    {
        "id": "sb_04_china",
        "src": bloomberg,
        "start": "00:17:40.250", # 1060.25s
        "dur": "4.100",
        "expected_start": "Although we compete against China",
        "expected_end": "enemies."
    },
    {
        "id": "sb_05_prosperity",
        "src": bloomberg,
        "start": "00:19:22.600", # 1162.6s
        "dur": "15.200",
        "expected_start": "We want America to be rich",
        "expected_end": "their people."
    },
    {
        "id": "sb_06_directreports",
        "src": stanford,
        "start": "00:33:04.100", # 1984.1s
        "dur": "18.400",
        "expected_start": "It makes no sense to me",
        "expected_end": "or three."
    },
    {
        "id": "sb_08_caltech",
        "src": caltech,
        "start": "00:30:31.400", # 1831.4s
        "dur": "25.400",
        "expected_start": "Of all of the things",
        "expected_end": "they're yours."
    }
]

print("=== CUTTING SOUNDBITES WITH FAST-DECODE CRF 18 & -14 LUFS AUDIO ===")
for c in clips:
    v_out = os.path.join(footage_dir, f"{c['id']}.mp4")
    a_out = os.path.join(audio_dir, f"{c['id']}.wav")
    
    # 1. Video cut with exact 1080p, crf 18, fastdecode
    v_cmd = [
        "ffmpeg", "-y", "-nostdin",
        "-ss", c["start"],
        "-t", c["dur"],
        "-i", c["src"],
        "-vf", "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2",
        "-c:v", "libx264", "-preset", "veryfast", "-tune", "fastdecode", "-bf", "0", "-g", "30", "-crf", "18", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k",
        v_out
    ]
    subprocess.run(v_cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    
    # 2. Audio cut normalized to -14 LUFS
    a_cmd = [
        "ffmpeg", "-y", "-nostdin",
        "-ss", c["start"],
        "-t", c["dur"],
        "-i", c["src"],
        "-af", "loudnorm=I=-14:TP=-1.5:LRA=7",
        "-ar", "48000", "-ac", "2",
        a_out
    ]
    subprocess.run(a_cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(f"Rendered: {c['id']}.mp4 & {c['id']}.wav (Start: {c['start']}, Dur: {c['dur']}s)")

# Also copy sb_02_paris_agents as sb_02_trump.mp4 for backwards compatibility if needed
import shutil
shutil.copyfile(os.path.join(footage_dir, "sb_02_paris_agents.mp4"), os.path.join(footage_dir, "sb_02_trump.mp4"))
shutil.copyfile(os.path.join(audio_dir, "sb_02_paris_agents.wav"), os.path.join(audio_dir, "sb_02_trump.wav"))

print("\n=== VERIFYING RE-CUT CLIPS WITH WHISPER ===")
model = whisper.load_model('base')
manifest = []
for c in clips:
    v_out = os.path.join(footage_dir, f"{c['id']}.mp4")
    res = model.transcribe(v_out)
    text = res['text'].strip()
    
    # Probe frames
    probe = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration:stream=nb_frames', '-of', 'json', v_out], capture_output=True, text=True)
    p_data = json.loads(probe.stdout)
    dur = float(p_data.get('format', {}).get('duration', 0))
    frames = int(round(dur * 30))
    
    manifest.append({
        "id": c["id"],
        "duration_seconds": dur,
        "frames": frames,
        "text": text
    })
    print(f"\n[{c['id']}] ({dur:.2f}s | {frames} frames):")
    print(f"  \"{text}\"")

with open("scratch_recut_manifest.json", "w") as f:
    json.dump(manifest, f, indent=2)
print("\nDone! Manifest saved to scratch_recut_manifest.json")
