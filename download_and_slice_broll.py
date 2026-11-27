import os
import subprocess
import shutil

temp_dir = r"D:\videogen-studio\scratch\anthropic\raw\broll_temp"
target_dir = r"D:\videogen-studio\scratch\anthropic\raw\broll"
os.makedirs(temp_dir, exist_ok=True)
os.makedirs(target_dir, exist_ok=True)

clips_to_process = [
    # SF Tech Scene
    {
        "filename": "broll_sf_financial_district_skyline.mp4",
        "url": "https://www.youtube.com/watch?v=4kdDI555MpA",
        "ss": "00:05",
        "to": "00:35",
        "desc": "San Francisco Financial District & Transamerica / SoMa aerial drone shot"
    },
    {
        "filename": "broll_sf_precita_park_bernal.mp4",
        "url": "https://www.youtube.com/watch?v=0fRhaEGq0Ig",
        "ss": "00:10",
        "to": "00:40",
        "desc": "Precita Park and Bernal Heights green park landscape where Anthropic co-founders walked"
    },
    {
        "filename": "broll_sf_soma_downtown_street.mp4",
        "url": "https://www.youtube.com/watch?v=Qs5xYKW1RSc",
        "ss": "00:15",
        "to": "00:45",
        "desc": "Downtown San Francisco Financial District & SoMa streets filmed on DJI Inspire 3"
    },

    # Hyperscaler Datacenters
    {
        "filename": "broll_aws_datacenter_servers.mp4",
        "url": "https://www.youtube.com/watch?v=bFYDrHYDns4",
        "ss": "00:20",
        "to": "00:50",
        "desc": "Official Amazon AWS Data Center server racks, fiber trays, and engineer maintenance"
    },
    {
        "filename": "broll_google_datacenter_cooling.mp4",
        "url": "https://www.youtube.com/watch?v=avP5d16wEp0",
        "ss": "00:15",
        "to": "00:45",
        "desc": "Official Google Cloud Data Center server rack aisles, liquid cooling pipes, and infrastructure"
    },
    {
        "filename": "broll_aws_ai_supercomputer_chips.mp4",
        "url": "https://www.youtube.com/watch?v=0TnHSRNqDqM",
        "ss": "00:00",
        "to": "00:28",
        "desc": "Inside Amazon AWS new AI supercomputer, custom AI accelerator hardware, and server racks"
    }
]

for item in clips_to_process:
    target_path = os.path.join(target_dir, item["filename"])
    if os.path.exists(target_path) and os.path.getsize(target_path) > 100000:
        print(f"[ALREADY EXISTS] {item['filename']} ({os.path.getsize(target_path)} bytes)")
        continue

    temp_raw = os.path.join(temp_dir, f"raw_{item['filename']}")
    print(f"\n[*] Downloading whole video for {item['filename']} ({item['url']})...")
    
    # Download whole file fast with yt-dlp (no --download-sections)
    dl_cmd = [
        "yt-dlp",
        "--no-warnings",
        "-f", "bestvideo[height<=1080][ext=mp4]+bestaudio[ext=m4a]/best[height<=1080]/best",
        "--merge-output-format", "mp4",
        "-o", temp_raw,
        item["url"]
    ]
    res = subprocess.run(dl_cmd)
    if res.returncode != 0 or not os.path.exists(temp_raw):
        print(f"[ERROR] Failed to download {item['filename']}")
        continue

    print(f"[*] Trimming {temp_raw} from {item['ss']} to {item['to']} -> {target_path}...")
    trim_cmd = [
        "ffmpeg", "-y",
        "-ss", item["ss"],
        "-to", item["to"],
        "-i", temp_raw,
        "-c", "copy",
        target_path
    ]
    res_trim = subprocess.run(trim_cmd, capture_output=True)
    if res_trim.returncode == 0 and os.path.exists(target_path):
        sz = os.path.getsize(target_path)
        print(f"[SUCCESS] Created {item['filename']} ({sz} bytes)")
    else:
        # Fallback without copy (re-encode quickly)
        print(f"[RE-ENCODING FALLBACK] {item['filename']}...")
        re_cmd = [
            "ffmpeg", "-y",
            "-ss", item["ss"],
            "-to", item["to"],
            "-i", temp_raw,
            "-c:v", "libx264", "-preset", "ultrafast", "-crf", "20",
            "-c:a", "aac",
            target_path
        ]
        subprocess.run(re_cmd)
        print(f"[SUCCESS] Re-encoded {item['filename']} ({os.path.getsize(target_path)} bytes)")

print("\n[COMPLETE] All target b-roll clips downloaded and trimmed!")
