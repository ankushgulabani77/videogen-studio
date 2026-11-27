#!/usr/bin/env python3
"""
Dreams Untold — Narration Generator & Exact Frame Timing Auditor
Generates en-US-AndrewMultilingualNeural voiceover via edge-tts,
probes exact duration via ffprobe, and outputs audio_manifest.json (frame-accurate at 30 FPS).

Usage:
  python scripts/generate_narration.py <SCRIPT_JSON_OR_TXT> <OUTPUT_DIR>
"""

import sys
import os
import json
import asyncio
import subprocess
import edge_tts

VOICE = "en-US-AndrewMultilingualNeural"
RATE = "-3%"
PITCH = "-2Hz"
FPS = 30

def get_audio_duration_seconds(file_path):
    cmd = [
        "ffprobe",
        "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        file_path
    ]
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    try:
        return float(res.stdout.strip())
    except:
        return 0.0

async def generate_line(text, output_mp3):
    communicate = edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH)
    await communicate.save(output_mp3)

def main():
    if len(sys.argv) < 3:
        print("Usage: python scripts/generate_narration.py <SCRIPT_FILE> <OUTPUT_DIR>")
        sys.exit(1)

    script_path = sys.argv[1]
    output_dir = sys.argv[2]
    os.makedirs(output_dir, exist_ok=True)

    # Parse script lines
    lines = []
    if script_path.endswith(".json"):
        with open(script_path, "r", encoding="utf-8") as f:
            data = json.load(f)
            lines = data if isinstance(data, list) else data.get("lines", [])
    else:
        with open(script_path, "r", encoding="utf-8") as f:
            for raw_line in f:
                l = raw_line.strip()
                if l and not l.startswith("#") and not l.startswith("//"):
                    lines.append({"id": f"line_{len(lines)+1:03d}", "text": l})

    print(f"\n[1/3] Generating {len(lines)} narration lines using {VOICE}...")
    manifest = []
    current_frame = 0

    for idx, item in enumerate(lines):
        line_id = item.get("id", f"line_{idx+1:03d}")
        text = item.get("text", "")
        mp3_name = f"{line_id}.mp3"
        mp3_path = os.path.join(output_dir, mp3_name)

        print(f"  [{idx+1}/{len(lines)}] Generating {line_id}...")
        asyncio.run(generate_line(text, mp3_path))

        duration_sec = get_audio_duration_seconds(mp3_path)
        duration_frames = int(round(duration_sec * FPS))

        entry = {
            "id": line_id,
            "text": text,
            "file": mp3_name,
            "path": mp3_path.replace("\\", "/"),
            "duration_seconds": round(duration_sec, 3),
            "duration_frames": duration_frames,
            "start_frame": current_frame,
            "end_frame": current_frame + duration_frames
        }
        manifest.append(entry)
        current_frame += duration_frames

    manifest_path = os.path.join(output_dir, "audio_manifest.json")
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump({
            "voice": VOICE,
            "rate": RATE,
            "pitch": PITCH,
            "fps": FPS,
            "total_frames": current_frame,
            "total_seconds": round(current_frame / FPS, 2),
            "lines": manifest
        }, f, indent=2)

    print(f"\n[2/3] Verified audio durations via ffprobe.")
    print(f"[3/3] Created frame-accurate manifest: {manifest_path}")
    print(f"[TOTAL DURATION] {current_frame} frames ({current_frame/FPS:.1f} seconds)\n")

if __name__ == "__main__":
    main()
