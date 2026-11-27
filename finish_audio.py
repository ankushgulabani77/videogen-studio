import os
import time
import json
import shutil
import asyncio
import subprocess
import edge_tts

SCRATCH_DIR = r"D:\videogen-studio\scratch\claude_fable_hardware\andrew_pivot_audio"
PUBLIC_AUDIO_D = r"D:\videogen-studio\public\claude_fable_hardware\assets\audio"
PUBLIC_AUDIO_C = r"public\claude_fable_hardware\assets\audio"

os.makedirs(SCRATCH_DIR, exist_ok=True)
os.makedirs(PUBLIC_AUDIO_D, exist_ok=True)
os.makedirs(PUBLIC_AUDIO_C, exist_ok=True)

# Copy test_fixed.mp3 to scene_05_raw.mp3
shutil.copy("test_fixed.mp3", os.path.join(SCRATCH_DIR, "scene_05_raw.mp3"))
print("[*] scene_05_raw.mp3 populated from test_fixed.mp3")

VOICE = "en-US-AndrewMultilingualNeural"
RATE = "+3%"

SCENES_REMAINING = [
    {
        "id": "scene_09",
        "title": "Act 5.1: The $20 Subscription vs The API",
        "text": "So here is the bottom-line question: How should you actually pay for this? You've got two choices: The twenty-dollar-a-month Claude Pro subscription, or the pay-as-you-go API. If you just want to ask questions and brainstorm in a browser, stick to the twenty-dollar plan. It's simple and predictable. But if you want to use Claude Code in your terminal, connect tools like Higgsfield, or automate real workflows, the API is actually cheaper for most people."
    },
    {
        "id": "scene_10",
        "title": "Act 5.2: The Monthly Bill & Final Verdict",
        "text": "Because remember: unless you're processing millions of lines of code every single day, building ten complete apps and running custom creative workflows will barely cost you eight to ten dollars a month. And you never hit an hourly message cap. That's the real shift. AI isn't just getting smarter. It finally became cheap enough to run in the real world."
    }
]

ALL_SCENES = [
    {"id": "scene_01", "title": "Act 1.1: The Price Inversion & The 69-Cent Math"},
    {"id": "scene_02", "title": "Act 2.1: Giving Claude Hands via MCP"},
    {"id": "scene_03", "title": "Act 2.2: The One-Person Video Production Agency"},
    {"id": "scene_04", "title": "Act 3.1: Dragging Raw Data into Claude Code"},
    {"id": "scene_05", "title": "Act 3.2: Self-Debugging and Instant Hot Reload"},
    {"id": "scene_06", "title": "Act 4.1: The Diode Teardown & Autodesk Fusion 3D"},
    {"id": "scene_07", "title": "Act 4.2: The 25-Degree Spatial Insertion Angle"},
    {"id": "scene_08", "title": "Act 4.3: Working on Revision 1 with Zero Patch Wires"},
    {"id": "scene_09", "title": "Act 5.1: The $20 Subscription vs The API"},
    {"id": "scene_10", "title": "Act 5.2: The Monthly Bill & Final Verdict"}
]

def normalize_to_minus_14_lufs(raw_mp3, out_wav):
    cmd = [
        "ffmpeg", "-y",
        "-i", raw_mp3,
        "-af", "loudnorm=I=-14.0:TP=-1.5:LRA=7.0",
        "-ar", "48000",
        "-ac", "2",
        "-c:a", "pcm_s16le",
        out_wav
    ]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)

def get_duration(audio_path):
    cmd = [
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        audio_path
    ]
    out = subprocess.check_output(cmd, text=True).strip()
    return float(out)

def safe_copy(src, dst):
    with open(src, 'rb') as f_in:
        data = f_in.read()
    with open(dst, 'wb') as f_out:
        f_out.write(data)

async def main():
    for sc in SCENES_REMAINING:
        sid = sc["id"]
        raw_file = os.path.join(SCRATCH_DIR, f"{sid}_raw.mp3")
        if not (os.path.exists(raw_file) and os.path.getsize(raw_file) > 10000):
            print(f"[*] Synthesizing {sid} ({VOICE})...", flush=True)
            for attempt in range(1, 5):
                try:
                    c = edge_tts.Communicate(sc["text"], VOICE, rate=RATE)
                    await c.save(raw_file)
                    print(f"[OK] Synthesized raw {sid}")
                    break
                except Exception as e:
                    print(f"    [Retry {attempt}] {e}. Waiting 3s...", flush=True)
                    await asyncio.sleep(3.0)
            await asyncio.sleep(2.0)

    print("\n=== NORMALIZING ALL 10 SCENES TO -14.0 LUFS ===", flush=True)
    manifest = []
    for sc in ALL_SCENES:
        sid = sc["id"]
        raw_file = os.path.join(SCRATCH_DIR, f"{sid}_raw.mp3")
        norm_d = os.path.join(PUBLIC_AUDIO_D, f"{sid}.wav")
        norm_c = os.path.join(PUBLIC_AUDIO_C, f"{sid}.wav")

        print(f"[*] Normalizing {sid}...", flush=True)
        normalize_to_minus_14_lufs(raw_file, norm_d)
        safe_copy(norm_d, norm_c)

        dur = get_duration(norm_d)
        frames = int(round(dur * 30.0))
        print(f"[READY] {sid}: {dur:.2f}s ({frames} frames @ 30fps)", flush=True)

        manifest.append({
            "scene_id": sid,
            "title": sc["title"],
            "audio_file": f"{sid}.wav",
            "duration_sec": dur,
            "frames_30fps": frames
        })

    manifest_path_d = os.path.join(PUBLIC_AUDIO_D, "audio_manifest.json")
    manifest_path_c = os.path.join(PUBLIC_AUDIO_C, "audio_manifest.json")
    with open(manifest_path_d, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2)
    safe_copy(manifest_path_d, manifest_path_c)

    total_dur = sum(it["duration_sec"] for it in manifest)
    print(f"\n[SUCCESS] ALL 10 SCENES MASTERED AT -14.0 LUFS! Total runtime: {total_dur:.2f}s ({total_dur/60:.2f} mins)", flush=True)

if __name__ == "__main__":
    asyncio.run(main())
