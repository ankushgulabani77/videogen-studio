import os
import subprocess
import json
from PIL import Image, ImageDraw, ImageFont

broll_dir = r"D:\videogen-studio\scratch\anthropic\raw\broll"
contact_dir = r"D:\videogen-studio\public\anthropic\assets\images\broll_contact_sheets"
os.makedirs(contact_dir, exist_ok=True)

# Metadata descriptions for our sourced clips
METADATA = {
    "broll_nyse_trading_floor.mp4": {
        "category": "Wall Street / Stock Market",
        "description": "Authentic NYSE trading floor with floor brokers shouting and executing sell orders under pressure"
    },
    "broll_wall_street_nyse_facade.mp4": {
        "category": "Wall Street / Stock Market",
        "description": "New York Stock Exchange facade with massive American flag, columns, and pedestrians on Wall Street"
    },
    "broll_stock_ticker_electronic_board.mp4": {
        "category": "Wall Street / Stock Market",
        "description": "4K dynamic electronic stock market ticker display interface with moving market rates"
    },
    "broll_sf_financial_district_skyline.mp4": {
        "category": "San Francisco Tech Scene",
        "description": "4K aerial drone shot of San Francisco Financial District, Transamerica, and SoMa skyline"
    },
    "broll_sf_precita_park_bernal.mp4": {
        "category": "San Francisco Tech Scene",
        "description": "Precita Park and Bernal Heights park where Dario and Daniela Amodei walked and met co-founders"
    },
    "broll_sf_soma_downtown_street.mp4": {
        "category": "San Francisco Tech Scene",
        "description": "Downtown San Francisco Financial District and SoMa tech corridor street architecture"
    },
    "broll_aws_datacenter_servers.mp4": {
        "category": "Hyperscaler Datacenters",
        "description": "Official Amazon AWS Data Center server racks, fiber lines, and technician maintenance"
    },
    "broll_google_datacenter_cooling.mp4": {
        "category": "Hyperscaler Datacenters",
        "description": "Official Google Cloud Data Center server rack aisles, liquid cooling pipes, and networking infrastructure"
    },
    "broll_aws_ai_supercomputer_chips.mp4": {
        "category": "Hyperscaler Datacenters",
        "description": "Inside Amazon AWS new AI supercomputer, custom AI accelerator hardware, and server racks"
    }
}

manifest = []

# List all mp4 files
mp4_files = sorted([f for f in os.listdir(broll_dir) if f.endswith(".mp4") and not f.endswith(".part")])

print(f"[*] Found {len(mp4_files)} b-roll files to audit and generate contact sheets for...")

temp_frames_dir = os.path.join(contact_dir, "_temp_frames")
os.makedirs(temp_frames_dir, exist_ok=True)

for fname in mp4_files:
    fpath = os.path.join(broll_dir, fname)
    fsize = os.path.getsize(fpath)
    
    # Probe with ffprobe
    probe_cmd = [
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration,size:stream=width,height,r_frame_rate,codec_name",
        "-of", "json",
        fpath
    ]
    res = subprocess.run(probe_cmd, capture_output=True, text=True)
    probe_data = json.loads(res.stdout) if res.stdout else {}
    
    streams = probe_data.get("streams", [])
    video_stream = next((s for s in streams if "width" in s and s.get("width")), {})
    
    width = video_stream.get("width", 1920)
    height = video_stream.get("height", 1080)
    codec = video_stream.get("codec_name", "h264")
    
    # Duration
    dur_str = probe_data.get("format", {}).get("duration") or video_stream.get("duration") or "30.0"
    duration = float(dur_str)
    
    fps_eval = video_stream.get("r_frame_rate", "30/1")
    try:
        num, den = map(int, fps_eval.split("/"))
        fps = round(num / den, 2)
    except:
        fps = 30.0

    meta = METADATA.get(fname, {"category": "B-roll Footage", "description": "Authentic documentary clip"})
    
    manifest_entry = {
        "filename": fname,
        "path": f"scratch/anthropic/raw/broll/{fname}",
        "category": meta["category"],
        "description": meta["description"],
        "resolution": f"{width}x{height}",
        "duration_seconds": round(duration, 2),
        "fps": fps,
        "codec": codec,
        "file_size_bytes": fsize,
        "file_size_mb": round(fsize / (1024 * 1024), 2),
        "contact_sheet": f"public/anthropic/assets/images/broll_contact_sheets/contact_sheet_{fname.replace('.mp4', '.jpg')}"
    }
    manifest.append(manifest_entry)
    
    # Generate 12 frame timestamps (4x3 grid)
    # Avoid extreme ends (e.g. 5% to 95%)
    timestamps = [duration * (0.05 + 0.90 * (i / 11.0)) for i in range(12)]
    
    frame_images = []
    for idx, ts in enumerate(timestamps):
        out_frame = os.path.join(temp_frames_dir, f"frame_{idx:02d}.jpg")
        cmd_extract = [
            "ffmpeg", "-y",
            "-ss", f"{ts:.2f}",
            "-i", fpath,
            "-vframes", "1",
            "-q:v", "2",
            "-vf", "scale=480:270:force_original_aspect_ratio=decrease,pad=480:270:(ow-iw)/2:(oh-ih)/2:black",
            out_frame
        ]
        subprocess.run(cmd_extract, capture_output=True)
        if os.path.exists(out_frame):
            try:
                im = Image.open(out_frame).convert("RGB")
                # Burn timestamp into bottom right corner of frame
                draw_f = ImageDraw.Draw(im)
                mins = int(ts // 60)
                secs = int(ts % 60)
                ts_label = f"{mins:02d}:{secs:02d}"
                draw_f.rectangle([390, 240, 470, 262], fill=(0, 0, 0, 180))
                draw_f.text((400, 243), ts_label, fill=(255, 255, 255))
                frame_images.append(im)
            except Exception as e:
                pass
                
    # Create 4x3 composite contact sheet
    # Grid: 4 cols x 3 rows = 4 * 480 = 1920 wide, 3 * 270 = 810 high + 150 header = 960 total
    sheet_w = 1920
    header_h = 130
    sheet_h = header_h + 3 * 270 # 940 px
    
    contact_img = Image.new("RGB", (sheet_w, sheet_h), (14, 17, 23)) # Obsidian background
    draw = ImageDraw.Draw(contact_img)
    
    # Draw header banner
    draw.rectangle([0, 0, sheet_w, header_h], fill=(20, 25, 34))
    draw.line([(0, header_h), (sheet_w, header_h)], fill=(45, 55, 72), width=2)
    
    # Category tag
    draw.rectangle([40, 22, 280, 52], fill=(217, 119, 87)) # Terracotta brand badge
    draw.text((55, 28), meta["category"].upper(), fill=(255, 255, 255))
    
    # Title & Metadata
    draw.text((310, 24), fname, fill=(255, 255, 255))
    draw.text((310, 60), meta["description"], fill=(180, 190, 205))
    
    # Stats on right
    stats_text = f"RES: {width}x{height}  |  DUR: {duration:.1f}s  |  FPS: {fps}  |  SIZE: {round(fsize / (1024*1024), 2)} MB  |  CODEC: {codec.upper()}"
    draw.text((1100, 30), stats_text, fill=(225, 230, 240))
    draw.text((1100, 60), "DREAMS UNTOLD · VISUAL AUDIT CONTACT SHEET (12 SAMPLES)", fill=(120, 135, 155))
    
    # Paste 12 frames
    for idx, f_im in enumerate(frame_images[:12]):
        col = idx % 4
        row = idx // 4
        x = col * 480
        y = header_h + row * 270
        contact_img.paste(f_im, (x, y))
        # Draw 1px hairline grid border
        draw.rectangle([x, y, x + 480, y + 270], outline=(35, 45, 60), width=1)
        
    out_contact_path = os.path.join(contact_dir, f"contact_sheet_{fname.replace('.mp4', '.jpg')}")
    contact_img.save(out_contact_path, quality=92)
    print(f"[+] Generated contact sheet: {out_contact_path}")

# Clean up temp frames
import shutil
shutil.rmtree(temp_frames_dir, ignore_errors=True)

# Save Manifest JSON
manifest_json_path = r"D:\videogen-studio\scratch\anthropic\broll_manifest.json"
with open(manifest_json_path, "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2)

print(f"\n[COMPLETE] All contact sheets generated. Manifest saved to {manifest_json_path}")
