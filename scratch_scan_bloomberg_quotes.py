import whisper, subprocess, os, json

model = whisper.load_model('base')
bloomberg = r"D:\videogen-studio\scratch\jensen_hit\downloads\bloomberg_jensen_45min.mp4"

# Check every 3 minutes across 45 minutes to find key Jensen quotes
print("Scanning Bloomberg 45-minute video for key Jensen interview quotes...")
key_quotes = []

# Probe 10 strategic windows:
windows = [
    (140, 60, "Paris European Tour / Work Habits"),
    (170, 40, "Paris Keynote AI Agents"),
    (1040, 60, "Emily Chang China Interview Start"),
    (1150, 60, "Jensen China & Prosperity"),
    (1250, 60, "Jensen on Chinese Market & Tech Competition"),
    (1800, 60, "Jensen on Huawei & Global Chip Race"),
    (2400, 60, "Jensen on Work Ethic / Daily Routine"),
    (2520, 60, "Emily Chang Succession Question"),
    (2600, 60, "Jensen Next 20 Years"),
    (2635, 30, "Jensen Just As I Can Be Fired"),
]

for start_s, dur_s, label in windows:
    wav = f"temp_scan_{start_s}.wav"
    subprocess.run(['ffmpeg', '-y', '-nostdin', '-ss', str(start_s), '-t', str(dur_s), '-i', bloomberg, '-ar', '16000', '-ac', '1', wav], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    res = model.transcribe(wav)
    print(f"\n=== [{start_s//60}m{start_s%60}s] {label} ===")
    print(res['text'].strip())
    if os.path.exists(wav):
        os.remove(wav)
