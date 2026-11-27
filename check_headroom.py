import json
import subprocess

with open('src/claude_fable_hardware/timeline_assembly.json') as f:
    data = json.load(f)

print("=== VIDEO HEADROOM & FREEZE AUDIT ===")
for item in data['items']:
    vid = item.get('video')
    if vid:
        path = f"public/claude_fable_hardware/assets/footage/{vid}"
        cmd = ['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', path]
        try:
            dur = float(subprocess.check_output(cmd).strip())
            vid_frames = int(dur * 30)
            req_frames = item['frames']
            # If motion component, subtract motion_frames
            if item.get('motion_component'):
                req_frames -= item.get('motion_frames', 115)
            diff = req_frames - vid_frames
            status = f"CRITICAL FREEZE for {diff} frames ({diff/30:.1f}s)!" if diff > 0 else f"OK (headroom +{-diff/30:.1f}s)"
            print(f"{item['id']} ({vid}): need {req_frames}f, has {vid_frames}f -> {status}")
        except Exception as e:
            print(f"{item['id']}: ERROR {e}")
