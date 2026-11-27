import whisper, subprocess, os

model = whisper.load_model('base')
bloomberg = r"D:\videogen-studio\scratch\jensen_hit\downloads\bloomberg_jensen_45min.mp4"

# 40 min = 2400s, 45 min = 2700s. Let's transcribe 2400s to 2700s in 60s chunks
for chunk_start in range(2500, 2680, 60):
    wav = f"temp_fired_{chunk_start}.wav"
    subprocess.run(['ffmpeg', '-y', '-nostdin', '-ss', str(chunk_start), '-t', '60', '-i', bloomberg, '-ar', '16000', '-ac', '1', wav], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    res = model.transcribe(wav, word_timestamps=True)
    for seg in res['segments']:
        if any(k in seg['text'].lower() for k in ['fired', 'hire', 'successor', 'retire', 'keep', 'leave']):
            print(f"[{seg['start']+chunk_start:.2f}s -> {seg['end']+chunk_start:.2f}s] {seg['text']}")
            for w in seg.get('words', []):
                print(f"    {w['start']+chunk_start:.2f} - {w['end']+chunk_start:.2f}: {w['word']}")
    if os.path.exists(wav):
        os.remove(wav)
