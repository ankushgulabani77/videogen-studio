import urllib.request
import json

ident = "CSPAN2_20201118_072800_Facebook__Twitter_CEOs_Testify_Before_Senate_Judiciary_Committee_-_Part_2"
api_url = f"https://archive.org/metadata/{ident}"
req = urllib.request.Request(api_url, headers={"User-Agent": "DreamsUntoldDoc/1.0"})
with urllib.request.urlopen(req) as resp:
    data = json.loads(resp.read().decode("utf-8"))
    files = data.get("files", [])
    for f in files:
        name = f.get("name")
        if name.endswith(".mp4"):
            print("Found MP4:", name, f.get("size"))
