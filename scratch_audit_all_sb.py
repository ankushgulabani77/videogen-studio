import os, whisper
model = whisper.load_model('base')

footage_dir = r"D:\videogen-studio\public\jensen_hit\assets\footage"
files = [f for f in sorted(os.listdir(footage_dir)) if f.startswith('sb_') and f.endswith('.mp4')]

print(f"Inspecting {len(files)} soundbites in {footage_dir}...")
for fname in files:
    fpath = os.path.join(footage_dir, fname)
    print(f"\n==========================================")
    print(f"FILE: {fname}")
    res = model.transcribe(fpath, word_timestamps=True)
    full_text = " ".join([seg['text'].strip() for seg in res['segments']])
    print(f"FULL TEXT: {full_text}")
    for seg in res['segments']:
        print(f"  [{seg['start']:.2f}s -> {seg['end']:.2f}s] {seg['text']}")
