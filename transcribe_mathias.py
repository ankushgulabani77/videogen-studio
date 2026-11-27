import whisper

model = whisper.load_model("base")

res = model.transcribe(r"D:\videogen-studio\scratch\claude_fable_hardware\downloads\05_ai_mathias_deep_pcb_cad_teardown.mp4")

with open(r"D:\videogen-studio\scratch\claude_fable_hardware\transcript_mathias.txt", "w", encoding="utf-8") as f:
    for seg in res["segments"]:
        f.write(f"[{seg['start']:.1f}s - {seg['end']:.1f}s] {seg['text']}\n")

print("Transcribed mathias! Wrote to transcript_mathias.txt")
