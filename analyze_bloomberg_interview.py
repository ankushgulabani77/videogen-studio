import os
import re

VTT_PATH = r"D:\videogen-studio\scratch\jensen_bloomberg_sub.en.vtt"

def parse_vtt(vtt_file):
    with open(vtt_file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Simple regex to extract timestamp blocks and clean text
    blocks = re.findall(r'(\d{2}:\d{2}:\d{2}\.\d{3}) --> (\d{2}:\d{2}:\d{2}\.\d{3}).*?\n(.*?)(?=\n\n|\n\d|\Z)', content, re.DOTALL)
    
    parsed = []
    seen = set()
    for start, end, text in blocks:
        # clean HTML tags & formatting
        clean_text = re.sub(r'<.*?>', '', text)
        clean_text = re.sub(r'\s+', ' ', clean_text).strip()
        if clean_text and clean_text not in seen:
            seen.add(clean_text)
            parsed.append((start, end, clean_text))
    return parsed

cues = parse_vtt(VTT_PATH)
print(f"Total parsed dialogue cues: {len(cues)}")

# Print the opening 20 cues (The Hook)
print("\n=== OPENING 0:00 - 3:00 (THE HOOK & DRAMA) ===")
for start, end, text in cues[:35]:
    print(f"[{start} --> {end}] {text}")

# Search for key moments where Jensen speaks
keywords = ["china", "trump", "spy", "ouster", "investigation", "denny", "cuda", "blackwell", "fail", "pain", "suffering", "resign", "leave", "board"]
print("\n=== KEY DRAMATIC HIGHLIGHTS ===")
for start, end, text in cues:
    if any(k in text.lower() for k in keywords):
        print(f"[{start}] {text}")
