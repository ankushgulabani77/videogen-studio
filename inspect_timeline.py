import json

with open('src/claude_fable_hardware/timeline_assembly.json', 'r', encoding='utf-8') as f:
    d = json.load(f)

print(f"Total items: {len(d['items'])}, Total frames: {d['total_frames']}")
for it in d['items']:
    subs = it.get('subclips', [])
    print(f"{it['id']}: type={it['type']}, frames={it['frames']}, motion={it.get('motion_component')}, subclips={len(subs)}")
    for s in subs:
        print(f"   -> {s['video']}: start={s['start_frame']}, dur={s['frames']}")
