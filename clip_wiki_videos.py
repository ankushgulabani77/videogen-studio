import urllib.request
import json
import os
import subprocess

videos = [
    {
        "title": "File:Facebook Town Hall with President Obama.webm",
        "ss": "00:03:00",
        "t": "20",
        "out": "assets/01_timeline/zuck_townhall_speech.mp4"
    },
    {
        "title": "File:Senator Amy Klobuchar- Mark Zuckerberg Hearing Only A Start, 'He’s Just One CEO' - MTP Daily - MSNBC.webm",
        "ss": "00:00:15",
        "t": "20",
        "out": "assets/01_timeline/zuck_hearing_msnbc_coverage.mp4"
    },
    {
        "title": "File:PM Trudeau delivers remarks at the launch of the Facebook AI research lab at McGill University.webm",
        "ss": "00:01:00",
        "t": "20",
        "out": "assets/03_muse/facebook_ai_research_lab_launch.mp4"
    }
]

for v in videos:
    api_url = f"https://commons.wikimedia.org/w/api.php?action=query&titles={urllib.parse.quote(v['title'])}&prop=imageinfo&iiprop=url&format=json"
    req = urllib.request.Request(api_url, headers={"User-Agent": "DreamsUntoldDoc/1.0 (antigravity@videogen.io)"})
    try:
        with urllib.request.urlopen(req) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            for p in data.get("query", {}).get("pages", {}).values():
                info = p.get("imageinfo", [{}])[0]
                url = info.get("url")
                if url:
                    print(f"Clipping {v['title']} -> {v['out']}")
                    cmd = [
                        "ffmpeg", "-v", "error",
                        "-user_agent", "DreamsUntoldDoc/1.0 (antigravity@videogen.io)",
                        "-ss", v["ss"],
                        "-i", url,
                        "-t", v["t"],
                        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-g", "30", "-keyint_min", "30",
                        "-movflags", "+faststart",
                        "-c:a", "aac",
                        "-y", v["out"]
                    ]
                    subprocess.run(cmd, check=True)
                    print(f"[+] Successfully saved {v['out']} ({os.path.getsize(v['out'])} bytes)")
    except Exception as e:
        print(f"[-] Error on {v['title']}: {e}")
