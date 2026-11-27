import urllib.request
import json

api_url = "https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=Mark+Zuckerberg+filetype:video&srnamespace=6&srlimit=10&format=json"
req = urllib.request.Request(api_url, headers={"User-Agent": "DreamsUntoldDoc/1.0 (antigravity@videogen.io)"})
with urllib.request.urlopen(req) as resp:
    data = json.loads(resp.read().decode("utf-8"))
    for r in data.get("query", {}).get("search", []):
        print("Found video:", r.get("title"))
