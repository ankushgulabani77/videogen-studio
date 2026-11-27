import os
import json
import subprocess

FOOTAGE_DIR = r"D:\videogen-studio\public\claude_fable_hardware\assets\footage"

def get_video_frames(path):
    cmd = [
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-count_packets", "-show_entries", "stream=nb_read_packets",
        "-of", "csv=p=0", path
    ]
    try:
        out = subprocess.check_output(cmd, text=True).strip()
        return int(out)
    except Exception as e:
        # fallback to duration * 30
        cmd2 = [
            "ffprobe", "-v", "error", "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1", path
        ]
        out2 = subprocess.check_output(cmd2, text=True).strip()
        return int(float(out2) * 30)

with open('src/claude_fable_hardware/timeline_assembly.json', 'r', encoding='utf-8') as f:
    d = json.load(f)

print("=== CHECKING ALL SUBCLIPS & SOUNDBITES FOR HEADROOM ===")
violations = []
checked = 0

for it in d['items']:
    subs = it.get('subclips', [])
    if subs:
        for s in subs:
            vid = s['video']
            full_path = os.path.join(FOOTAGE_DIR, vid)
            if not os.path.exists(full_path):
                print(f"[ERROR] Missing file: {full_path}")
                violations.append((it['id'], vid, "FILE_NOT_FOUND", 0, s['frames']))
                continue
            v_frames = get_video_frames(full_path)
            req_frames = s['frames']
            checked += 1
            if v_frames < req_frames:
                print(f"[FAIL FREEZE] {it['id']} -> {vid}: Need {req_frames}f, Video has {v_frames}f (Deficit: {req_frames - v_frames}f)")
                violations.append((it['id'], vid, "FREEZE_VIOLATION", v_frames, req_frames))
            else:
                headroom_pct = ((v_frames - req_frames) / req_frames) * 100
                print(f"[PASS] {it['id']} -> {vid}: req {req_frames}f, avail {v_frames}f (+{headroom_pct:.0f}% headroom)")
    elif it.get('video'):
        vid = it['video']
        full_path = os.path.join(FOOTAGE_DIR, vid)
        if not os.path.exists(full_path):
            print(f"[ERROR] Missing soundbite: {full_path}")
            violations.append((it['id'], vid, "FILE_NOT_FOUND", 0, it['frames']))
            continue
        v_frames = get_video_frames(full_path)
        req_frames = it['frames']
        checked += 1
        if v_frames < req_frames:
            print(f"[FAIL FREEZE] {it['id']} (soundbite) -> {vid}: Need {req_frames}f, Video has {v_frames}f")
            violations.append((it['id'], vid, "FREEZE_VIOLATION", v_frames, req_frames))
        else:
            headroom_pct = ((v_frames - req_frames) / req_frames) * 100
            print(f"[PASS SOUNDBITE] {it['id']} -> {vid}: req {req_frames}f, avail {v_frames}f (+{headroom_pct:.0f}% headroom)")

print(f"\nChecked {checked} clips.")
if not violations:
    print("[SUCCESS] ZERO HEADROOM VIOLATIONS! 100% of clips have positive headroom. ZERO FROZEN FRAMES!")
else:
    print(f"[WARNING] {len(violations)} violations found!")
