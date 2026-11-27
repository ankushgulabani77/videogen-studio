import urllib.request
import json
import os

title = "File:President Obama Participates in a Discussion with Mark Zuckerberg and Entrepreneurs.webm"
api_url = f"https://commons.wikimedia.org/w/api.php?action=query&titles={urllib.parse.quote(title)}&prop=imageinfo&iiprop=url|size&format=json"
req = urllib.request.Request(api_url, headers={"User-Agent": "DreamsUntoldDoc/1.0 (antigravity@videogen.io)"})
with urllib.request.urlopen(req) as resp:
    data = json.loads(resp.read().decode("utf-8"))
    for p in data.get("query", {}).get("pages", {}).values():
        info = p.get("imageinfo", [{}])[0]
        url = info.get("url")
        print("URL:", url, "Size:", info.get("size"))
