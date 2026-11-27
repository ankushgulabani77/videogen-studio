import whisper, subprocess, os
model = whisper.load_model('base')
wav = 'temp_fired_full.wav'
subprocess.run(['ffmpeg', '-y', '-nostdin', '-ss', '2638', '-t', '12', '-i', r"D:\videogen-studio\scratch\jensen_hit\downloads\bloomberg_jensen_45min.mp4", '-ar', '16000', '-ac', '1', wav], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
res = model.transcribe(wav, word_timestamps=True)
for seg in res['segments']:
    print(f"[{seg['start']+2638:.2f}s -> {seg['end']+2638:.2f}s] {seg['text']}")
    for w in seg.get('words', []):
        print(f"    {w['start']+2638:.2f} - {w['end']+2638:.2f}: {w['word']}")
if os.path.exists(wav):
    os.remove(wav)
