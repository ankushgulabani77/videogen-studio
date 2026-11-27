import os
import requests
import json
import urllib.request
from pathlib import Path

PEXELS_KEY = "DHjWUED2XG0WKn2k70Lu2a9KJGVqbYblBdTdBLRVjZ2Re6vddQT5769i"
PIXABAY_KEY = "56848895-59d71f250db89f3fcc6039dff"

TARGET_DIR = Path(r"C:\Users\dell\Downloads\videogen-studio\dreams-untold-03-premium\assets\video")
TARGET_DIR.mkdir(parents=True, exist_ok=True)

VIDEO_SPECS = [
    {
        "filename": "organoid_timelapse_real.mp4",
        "search_pexels": "cell division timelapse",
        "search_pixabay": "microscope cells",
        "min_dur": 8
    },
    {
        "filename": "chip_fabrication_cleanroom.mp4",
        "search_pexels": "microchip silicon",
        "search_pixabay": "semiconductor wafer",
        "min_dur": 10
    },
    {
        "filename": "datacenter_aerial_cinematic.mp4",
        "search_pexels": "data center modern building",
        "search_pixabay": "server room aerial",
        "min_dur": 10
    },
    {
        "filename": "city_grid_night_timelapse.mp4",
        "search_pexels": "city night lights timelapse",
        "search_pixabay": "city traffic timelapse",
        "min_dur": 10
    },
    {
        "filename": "roots_growing_timelapse.mp4",
        "search_pexels": "plant growing timelapse",
        "search_pixabay": "roots growing timelapse",
        "min_dur": 8
    },
    {
        "filename": "water_cracks_timelapse.mp4",
        "search_pexels": "water flowing macro",
        "search_pixabay": "water drops macro",
        "min_dur": 8
    },
    {
        "filename": "soldering_macro.mp4",
        "search_pexels": "soldering circuit board",
        "search_pixabay": "soldering electronics",
        "min_dur": 8
    },
    {
        "filename": "organoid_under_microscope.mp4",
        "search_pexels": "cells under microscope",
        "search_pixabay": "microbiology organism",
        "min_dur": 8
    }
]

def download_pexels(query, dest_file):
    headers = {"Authorization": PEXELS_KEY}
    url = f"https://api.pexels.com/videos/search?query={requests.utils.quote(query)}&per_page=15&orientation=landscape"
    try:
        r = requests.get(url, headers=headers, timeout=15)
        if r.status_code == 200:
            data = r.json()
            videos = data.get("videos", [])
            for v in videos:
                # Find best 1080p or 4K file
                files = v.get("video_files", [])
                # Sort by width descending
                files.sort(key=lambda x: x.get("width", 0), reverse=True)
                for f in files:
                    if f.get("width", 0) >= 1920:
                        link = f.get("link")
                        print(f"Downloading from Pexels: {query} ({f.get('width')}x{f.get('height')}) -> {dest_file.name}")
                        dl = requests.get(link, stream=True, timeout=30)
                        if dl.status_code == 200:
                            with open(dest_file, "wb") as fp:
                                for chunk in dl.iter_content(chunk_size=65536):
                                    fp.write(chunk)
                            return True
    except Exception as e:
        print(f"Pexels error for {query}: {e}")
    return False

def download_pixabay(query, dest_file):
    url = f"https://pixabay.com/api/videos/?key={PIXABAY_KEY}&q={requests.utils.quote(query)}&per_page=10"
    try:
        r = requests.get(url, timeout=15)
        if r.status_code == 200:
            data = r.json()
            hits = data.get("hits", [])
            for h in hits:
                v_obj = h.get("videos", {})
                for size_key in ["large", "medium"]:
                    cand = v_obj.get(size_key, {})
                    if cand.get("url") and cand.get("width", 0) >= 1280:
                        link = cand.get("url")
                        print(f"Downloading from Pixabay: {query} -> {dest_file.name}")
                        dl = requests.get(link, stream=True, timeout=30)
                        if dl.status_code == 200:
                            with open(dest_file, "wb") as fp:
                                for chunk in dl.iter_content(chunk_size=65536):
                                    fp.write(chunk)
                            return True
    except Exception as e:
        print(f"Pixabay error for {query}: {e}")
    return False

print("Fetching all 8 video assets...")
results = {}
for spec in VIDEO_SPECS:
    fname = spec["filename"]
    target_path = TARGET_DIR / fname
    success = download_pexels(spec["search_pexels"], target_path)
    if not success:
        success = download_pixabay(spec["search_pixabay"], target_path)
    results[fname] = success
    print(f"[{'SUCCESS' if success else 'FAILED'}] {fname}")

print("\nSummary:")
print(json.dumps(results, indent=2))
