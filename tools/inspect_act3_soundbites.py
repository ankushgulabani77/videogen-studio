import subprocess
import os

master = r"C:\Users\dell\.gemini\antigravity\brain\55d9e62b-7237-4c29-beb0-81e0b51d4f83\scratch\gta6_bloomberg_master.mp4.webm"

# Extract 3 audio slices
subprocess.run(['ffmpeg', '-ss', '508.5', '-t', '12.0', '-i', master, '-vn', '-ar', '16000', '-ac', '1', 'scratch/gta6/test_sb6.wav', '-y'], capture_output=True)
subprocess.run(['ffmpeg', '-ss', '562.0', '-t', '11.0', '-i', master, '-vn', '-ar', '16000', '-ac', '1', 'scratch/gta6/test_sb7.wav', '-y'], capture_output=True)
subprocess.run(['ffmpeg', '-ss', '650.5', '-t', '12.0', '-i', master, '-vn', '-ar', '16000', '-ac', '1', 'scratch/gta6/test_sb8.wav', '-y'], capture_output=True)

import whisper
model = whisper.load_model('base')

for name, wav in [('SB6_SCHREIER_LAPSED', 'scratch/gta6/test_sb6.wav'), 
                  ('SB7_CALENDAR_VACUUM', 'scratch/gta6/test_sb7.wav'), 
                  ('SB8_SCHREIER_GTA7_BET', 'scratch/gta6/test_sb8.wav')]:
    res = model.transcribe(wav, word_timestamps=True)
    print(f"\n=== {name} ===")
    print("Full text:", res['text'].strip())
    for seg in res['segments']:
        print(f"[{seg['start']:.2f} -> {seg['end']:.2f}] {seg['text']}")
