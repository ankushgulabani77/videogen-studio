import whisper, subprocess, os

model = whisper.load_model('base')
bloomberg = r"D:\videogen-studio\scratch\jensen_hit\downloads\bloomberg_jensen_45min.mp4"

# Check in intervals of 120s from 0 to 600s
for chunk_start in range(60, 600, 120):
    wav = f"temp_trump_{chunk_start}.wav"
    subprocess.run(['ffmpeg', '-y', '-nostdin', '-ss', str(chunk_start), '-t', '120', '-i', bloomberg, '-ar', '16000', '-ac', '1', wav], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    res = model.transcribe(wav)
    text = res['text'].lower()
    if any(k in text for k in ['trump', 'president', 'investigation', 'fbi', 'good shape']):
        print(f"\nFOUND in chunk {chunk_start}s - {chunk_start+120}s:")
        for seg in res['segments']:
            if any(k in seg['text'].lower() for k in ['trump', 'president', 'fbi', 'shape']):
                print(f"  [{seg['start']+chunk_start:.2f}s -> {seg['end']+chunk_start:.2f}s] {seg['text']}")
    if os.path.exists(wav):
        os.remove(wav)
