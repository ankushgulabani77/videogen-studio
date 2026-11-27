import whisper, subprocess, os
model = whisper.load_model('base')
wav_path = 'temp_trump.wav'
# Trump was at 155s to 175s or earlier in the video
subprocess.run(['ffmpeg', '-y', '-nostdin', '-ss', '145', '-t', '45', '-i', r'D:\videogen-studio\scratch\jensen_hit\downloads\bloomberg_jensen_45min.mp4', '-ar', '16000', '-ac', '1', wav_path], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
res = model.transcribe(wav_path, word_timestamps=True)
for seg in res['segments']:
    print(f"[{seg['start']+145:.2f}s -> {seg['end']+145:.2f}s] {seg['text']}")
    for w in seg.get('words', []):
        print(f"    {w['start']+145:.2f} - {w['end']+145:.2f}: {w['word']}")
if os.path.exists(wav_path):
    os.remove(wav_path)
