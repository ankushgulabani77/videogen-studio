import json
with open('src/jensen_hit/timeline_assembly.json') as f:
    d = json.load(f)
print(f"Total items: {len(d['items'])}")
for i, item in enumerate(d['items']):
    mc = item.get('motion_component', '-')
    aud = item.get('audio', '-')
    vid = item.get('video', '-')
    unm = 'UNMUTED' if item.get('is_unmuted') else 'MUTED'
    print(f"{i+1:2d}. [{item['start_frame']:5d} -> {item['end_frame']:5d}] ({item['frames']:4d}f) | {item['type']:15s} | vid: {vid:26s} | mc: {mc:24s} | {unm:7s} | aud: {aud}")
