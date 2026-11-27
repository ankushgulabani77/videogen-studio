import urllib.request
import json

def check_wayback(url):
    api = f"https://archive.org/wayback/available?url={url}"
    req = urllib.request.Request(api, headers={"User-Agent": "Mozilla/5.0"})
    try:
        with urllib.request.urlopen(req, timeout=10) as r:
            data = json.loads(r.read().decode('utf-8'))
            snaps = data.get("archived_snapshots", {}).get("closest", {})
            return snaps.get("url")
    except Exception as e:
        return None

urls = [
    "https://www.wsj.com/tech/ai/amazon-invests-up-to-4-billion-in-ai-startup-anthropic-41e97de6",
    "https://www.bloomberg.com/news/articles/2023-09-25/amazon-to-invest-up-to-4-billion-in-ai-startup-anthropic",
    "https://www.ft.com/content/70d740df-b1a7-4b77-a8a2-23c2859cf536",
    "https://www.theinformation.com/articles/anthropic-dario-amodei-openai-split"
]

for u in urls:
    wb = check_wayback(u)
    print(f"URL: {u}\n  -> Wayback: {wb}")
