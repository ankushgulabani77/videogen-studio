import whisper
model = whisper.load_model('base')
res = model.transcribe(r"D:\videogen-studio\public\jensen_hit\assets\footage\sb_02_trump.mp4", word_timestamps=True)
print("=== SB_02_TRUMP CURRENT CONTENT ===")
for seg in res['segments']:
    print(f"[{seg['start']:.2f}s -> {seg['end']:.2f}s] {seg['text']}")
    for w in seg.get('words', []):
        print(f"    {w['start']:.2f} - {w['end']:.2f}: {w['word']}")
