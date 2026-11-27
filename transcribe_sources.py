import whisper
import os

model = whisper.load_model("base")

sources = [
    r"D:\videogen-studio\scratch\claude_fable_hardware\downloads\01_official_anthropic_hub_demo.mp4",
    r"D:\videogen-studio\scratch\claude_fable_hardware\downloads\02_official_anthropic_intro_fable.mp4",
    r"D:\videogen-studio\scratch\claude_fable_hardware\downloads\03_official_anthropic_mythos_capsid.mp4",
]

for s in sources:
    print(f"\n=== TRANSCRIBING {os.path.basename(s)} ===")
    res = model.transcribe(s, word_timestamps=True)
    for seg in res["segments"]:
        print(f"[{seg['start']:.2f}s - {seg['end']:.2f}s]: \"{seg['text']}\"")
