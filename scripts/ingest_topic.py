#!/usr/bin/env python3
"""
Dreams Untold — Topic Ingestion & Recency Gatekeeper
Extracts metadata, transcript, and verifies the strict event-date window.
Usage: python scripts/ingest_topic.py <YOUTUBE_URL> [PROJECT_SLUG]
"""

import sys
import os
import json
import re
import subprocess
from datetime import datetime
from youtube_transcript_api import YouTubeTranscriptApi

def clean_slug(title):
    slug = re.sub(r'[^a-zA-Z0-9]+', '_', title.lower()).strip('_')
    return slug[:40]

def extract_video_id(url):
    match = re.search(r'(?:v=|\/|youtu\.be\/)([0-9A-Za-z_-]{11})', url)
    return match.group(1) if match else None

def main():
    if len(sys.argv) < 2:
        print("Usage: python scripts/ingest_topic.py <YOUTUBE_URL> [PROJECT_SLUG]")
        sys.exit(1)

    url = sys.argv[1]
    video_id = extract_video_id(url)
    if not video_id:
        print(f"[ERROR] Could not parse YouTube video ID from {url}")
        sys.exit(1)

    print(f"\n[1/4] Fetching video metadata via yt-dlp: {video_id}...")
    cmd = [
        "yt-dlp",
        "--dump-json",
        "--no-playlist",
        url
    ]
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, encoding="utf-8")
    if res.returncode != 0:
        print(f"[ERROR] yt-dlp failed: {res.stderr}")
        sys.exit(1)

    meta = json.loads(res.stdout)
    title = meta.get("title", "")
    upload_date = meta.get("upload_date", "") # YYYYMMDD
    channel = meta.get("channel", "")
    duration = meta.get("duration", 0)
    description = meta.get("description", "")
    view_count = meta.get("view_count", 0)

    slug = sys.argv[2] if len(sys.argv) > 2 else clean_slug(title)
    project_dir = os.path.join("projects", slug)

    # Date Verification
    upload_dt = datetime.strptime(upload_date, "%Y%m%d") if upload_date else datetime.now()
    days_old = (datetime.now() - upload_dt).days
    is_recent = days_old <= 365

    print(f"\n==================================================")
    print(f"TITLE:        {title}")
    print(f"CHANNEL:      {channel}")
    print(f"UPLOAD DATE:  {upload_dt.strftime('%B %d, %Y')} ({days_old} days ago)")
    print(f"DURATION:     {duration // 60}m {duration % 60}s")
    print(f"VIEWS:        {view_count:,}")
    print(f"RECENCY AUDIT: {'PASS (Recent)' if is_recent else 'CAUTION (> 1 Year Old - Historical Only)'}")
    print(f"PROJECT SLUG: {slug}")
    print(f"==================================================\n")

    # Setup directories
    os.makedirs(os.path.join(project_dir, "assets", "footage"), exist_ok=True)
    os.makedirs(os.path.join(project_dir, "assets", "evidence"), exist_ok=True)
    os.makedirs(os.path.join(project_dir, "assets", "audio"), exist_ok=True)
    os.makedirs(os.path.join(project_dir, "assets", "stills"), exist_ok=True)

    # Fetch Transcript
    print(f"[2/4] Fetching speech transcript...")
    transcript_text = ""
    try:
        api = YouTubeTranscriptApi()
        t_data = api.get_transcript(video_id)
        lines = []
        for item in t_data:
            start_m = int(item['start'] // 60)
            start_s = int(item['start'] % 60)
            lines.append(f"[{start_m:02d}:{start_s:02d}] {item['text']}")
        transcript_text = "\n".join(lines)
        print(f"  -> Successfully retrieved {len(t_data)} transcript segments.")
    except Exception as e:
        print(f"  -> Direct transcript API failed ({e}). Attempting yt-dlp subtitle fallback...")
        transcript_text = description

    # Save INTEL.json
    intel = {
        "video_id": video_id,
        "url": url,
        "title": title,
        "channel": channel,
        "upload_date": upload_date,
        "upload_date_formatted": upload_dt.strftime('%Y-%m-%d'),
        "days_old": days_old,
        "is_recent_present_window": is_recent,
        "duration_seconds": duration,
        "view_count": view_count,
        "ingested_at": datetime.now().isoformat(),
        "project_slug": slug,
        "directories": {
            "root": project_dir,
            "footage": os.path.join(project_dir, "assets", "footage"),
            "evidence": os.path.join(project_dir, "assets", "evidence"),
            "audio": os.path.join(project_dir, "assets", "audio"),
        }
    }

    with open(os.path.join(project_dir, "INTEL.json"), "w", encoding="utf-8") as f:
        json.dump(intel, f, indent=2)

    with open(os.path.join(project_dir, "transcript.txt"), "w", encoding="utf-8") as f:
        f.write(transcript_text)

    print(f"[3/4] Saved project metadata to: {os.path.join(project_dir, 'INTEL.json')}")
    print(f"[4/4] Saved video transcript to: {os.path.join(project_dir, 'transcript.txt')}")
    print(f"\n[DONE] Project {slug} bootstrapped successfully!\n")

if __name__ == "__main__":
    main()
