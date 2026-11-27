import whisper, subprocess, os

model = whisper.load_model('base')
bloomberg = r"D:\videogen-studio\scratch\jensen_hit\downloads\bloomberg_jensen_45min.mp4"
stanford = r"D:\videogen-studio\scratch\jensen_hit\downloads\stanford_gsb.mp4"
caltech = r"D:\videogen-studio\scratch\jensen_hit\downloads\caltech_2024.mp4"

def get_word_timings(video_path, start_s, dur_s, label):
    wav = f"temp_{label}.wav"
    subprocess.run(['ffmpeg', '-y', '-nostdin', '-ss', str(start_s), '-t', str(dur_s), '-i', video_path, '-ar', '16000', '-ac', '1', wav], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    res = model.transcribe(wav, word_timestamps=True)
    print(f"\n==========================================")
    print(f"=== {label} ({start_s}s - {start_s+dur_s}s) ===")
    print(f"==========================================")
    for seg in res['segments']:
        print(f"[{seg['start']+start_s:.2f}s -> {seg['end']+start_s:.2f}s] {seg['text']}")
        for w in seg.get('words', []):
            print(f"    {w['start']+start_s:.2f} - {w['end']+start_s:.2f}: {w['word']}")
    if os.path.exists(wav):
        os.remove(wav)

# 1. Bloomberg opening firestorm & spy
get_word_timings(bloomberg, 8.0, 20.0, "bloomberg_opening")

# 2. Stanford dishwasher
get_word_timings(stanford, 1828.0, 20.0, "stanford_dishwasher")

# 3. Bloomberg Emily Chang China
get_word_timings(bloomberg, 1058.0, 10.0, "bloomberg_emily_china")

# 4. Bloomberg Jensen China Prosperity
get_word_timings(bloomberg, 1161.0, 18.0, "bloomberg_jensen_prosperity")

# 5. Stanford 50 direct reports
get_word_timings(stanford, 1982.0, 25.0, "stanford_direct_reports")

# 6. Caltech superpower
get_word_timings(caltech, 1830.0, 28.0, "caltech_superpower")
