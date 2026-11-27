import urllib.request
import json
import os

def search_files(query, out_filename):
    api_url = f"https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch={urllib.parse.quote(query)}&srnamespace=6&srlimit=5&format=json"
    req = urllib.request.Request(api_url, headers={"User-Agent": "DreamsUntoldDoc/1.0 (antigravity@videogen.io)"})
    try:
        with urllib.request.urlopen(req) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            results = data.get("query", {}).get("search", [])
            for r in results:
                title = r.get("title")
                print("Found file title:", title)
                # Get image url
                info_url = f"https://commons.wikimedia.org/w/api.php?action=query&titles={urllib.parse.quote(title)}&prop=imageinfo&iiprop=url&format=json"
                req2 = urllib.request.Request(info_url, headers={"User-Agent": "DreamsUntoldDoc/1.0 (antigravity@videogen.io)"})
                with urllib.request.urlopen(req2) as resp2:
                    data2 = json.loads(resp2.read().decode("utf-8"))
                    pages = data2.get("query", {}).get("pages", {})
                    for p in pages.values():
                        img_url = p.get("imageinfo", [{}])[0].get("url")
                        if img_url:
                            print(f"Downloading {img_url} -> {out_filename}")
                            req3 = urllib.request.Request(img_url, headers={"User-Agent": "DreamsUntoldDoc/1.0 (antigravity@videogen.io)"})
                            with urllib.request.urlopen(req3) as resp3, open(os.path.join("assets/brand", out_filename), "wb") as out_f:
                                out_f.write(resp3.read())
                            print(f"[+] Successfully saved {out_filename} ({os.path.getsize(os.path.join('assets/brand', out_filename))} bytes)")
                            return True
    except Exception as e:
        print("Error:", e)
    return False

search_files("Nasdaq MarketSite", "brand_06_nasdaq_marketsite.jpg")
search_files("SAG-AFTRA", "brand_07_sagaftra_building.jpg")
