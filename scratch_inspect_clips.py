import whisper
import subprocess
import os

model = whisper.load_model('base')

def inspect_segment(video_path, start_s, dur_s, label):
    wav_path = 'temp_check.wav'
    subprocess.run(['ffmpeg', '-y', '-nostdin', '-ss', str(start_s), '-t', str(dur_s), '-i', video_path, '-ar', '16000', '-ac', '1', wav_path], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    res = model.transcribe(wav_path, word_timestamps=True)
    print(f"\n==========================================")
    print(f"=== {label} ({start_s}s - {start_s+dur_s}s) ===")
    print(f"==========================================")
    for seg in res['segments']:
        seg_start = seg['start'] + start_s
        seg_end = seg['end'] + start_s
        print(f"[{seg_start:.2f}s -> {seg_end:.2f}s] {seg['text']}")
    if os.path.exists(wav_path):
        os.remove(wav_path)

bloomberg = r"D:\videogen-studio\scratch\jensen_hit\downloads\bloomberg_jensen_45min.mp4"
stanford = r"D:\videogen-studio\scratch\jensen_hit\downloads\stanford_gsb.mp4"
caltech = r"D:\videogen-studio\scratch\jensen_hit\downloads\caltech_2024.mp4"

# 1. Opening Bloomberg anchor
inspect_segment(bloomberg, 7.5, 23.0, "Bloomberg Opening Firestorm")

# 2. Trump tarmac Air Force One
inspect_segment(bloomberg, 158.0, 15.0, "Trump Air Force One")

# 3. Stanford GSB Dishwasher
inspect_segment(stanford, 1828.0, 30.0, "Stanford Dishwasher & Toilets")

# 4. Bloomberg Emily Chang China & Prosperity
inspect_segment(bloomberg, 1055.0, 15.0, "Emily Chang China")
inspect_segment(bloomberg, 1160.0, 20.0, "Jensen China Prosperity")

# 5. Stanford Direct Reports
inspect_segment(stanford, 1978.0, 40.0, "Stanford 50 Direct Reports")

# 6. Bloomberg Jensen Fired
inspect_segment(bloomberg, 2600.0, 18.0, "Jensen Fired / Succession")

# 7. Caltech Superpowers
inspect_segment(caltech, 1828.0, 35.0, "Caltech Superpower")
