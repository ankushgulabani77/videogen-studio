import os
import subprocess
import sys

out_dir = r"D:\videogen-studio\scratch\anthropic\raw\broll"
os.makedirs(out_dir, exist_ok=True)

broll_clips = [
    # Category 1: Wall Street / Stock Market
    {
        "filename": "broll_nyse_trading_floor.mp4",
        "url": "https://www.youtube.com/watch?v=P7e1hExmFsY",
        "section": "*00:05-00:35",
        "desc": "NYSE trading floor tense floor brokers in jackets shouting and executing trades"
    },
    {
        "filename": "broll_wall_street_nyse_facade.mp4",
        "url": "https://www.youtube.com/watch?v=CsGxfogdDmg",
        "section": None,
        "desc": "New York Stock Exchange facade, Greek columns, American flag on Wall Street"
    },
    {
        "filename": "broll_stock_ticker_electronic_board.mp4",
        "url": "https://www.youtube.com/watch?v=EEX0EHTTePE",
        "section": None,
        "desc": "4K dynamic electronic stock market interface display screen"
    },

    # Category 2: San Francisco Tech Scene
    {
        "filename": "broll_sf_financial_district_skyline.mp4",
        "url": "https://www.youtube.com/watch?v=tlBMCZBeTHc",
        "section": "*00:05-00:35",
        "desc": "4K aerial drone shot of San Francisco Financial District and SoMa skyline"
    },
    {
        "filename": "broll_sf_precita_park_bernal.mp4",
        "url": "https://www.youtube.com/watch?v=0fRhaEGq0Ig",
        "section": "*00:10-00:40",
        "desc": "Precita Park and Bernal Heights park landscape where Anthropic co-founders walked"
    },
    {
        "filename": "broll_sf_soma_financial_district_street.mp4",
        "url": "https://www.youtube.com/watch?v=dTaBsNXi6T4",
        "section": "*01:00-01:30",
        "desc": "San Francisco Financial District / SoMa street level architecture and tech corridor"
    },

    # Category 3: Hyperscaler Datacenters
    {
        "filename": "broll_aws_datacenter_servers.mp4",
        "url": "https://www.youtube.com/watch?v=bFYDrHYDns4",
        "section": "*00:25-00:55",
        "desc": "Official Amazon AWS Data Center server racks, fiber lines, and technician maintenance"
    },
    {
        "filename": "broll_google_datacenter_cooling.mp4",
        "url": "https://www.youtube.com/watch?v=kd33UVZhnAA",
        "section": "*01:10-01:40",
        "desc": "Official Google Cloud Data Center server rack aisles and cooling infrastructure"
    },
    {
        "filename": "broll_aws_ai_supercomputer_chips.mp4",
        "url": "https://www.youtube.com/watch?v=0TnHSRNqDqM",
        "section": None,
        "desc": "Inside Amazon AWS new AI supercomputer, server racks, and custom AI accelerator hardware"
    }
]

print(f"[*] Starting download of {len(broll_clips)} b-roll assets into {out_dir}...")

for item in broll_clips:
    target = os.path.join(out_dir, item["filename"])
    if os.path.exists(target) and os.path.getsize(target) > 50000:
        print(f"[ALREADY EXISTS] {item['filename']} ({os.path.getsize(target)} bytes)")
        continue

    print(f"\n[*] Downloading {item['filename']} from {item['url']}...")
    cmd = [
        "yt-dlp",
        "--no-warnings",
        "-f", "bestvideo[height<=1080]+bestaudio/best[height<=1080]/best",
        "--merge-output-format", "mp4",
        "-o", target
    ]
    if item["section"]:
        cmd.extend(["--download-sections", item["section"]])
    cmd.append(item["url"])

    res = subprocess.run(cmd)
    if res.returncode == 0 and os.path.exists(target):
        sz = os.path.getsize(target)
        print(f"[SUCCESS] {item['filename']} downloaded successfully ({sz} bytes)")
    else:
        print(f"[FAILED] Error downloading {item['filename']} (code {res.returncode})")

print("\n[ALL FINISHED] B-roll download run completed.")
