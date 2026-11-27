import urllib.request
import json

def search_wiki(query):
    api_url = f"https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch={urllib.parse.quote(query)}&gsrlimit=3&prop=imageinfo&iiprop=url|size&format=json"
    req = urllib.request.Request(api_url, headers={"User-Agent": "DreamsUntoldDoc/1.0 (antigravity@videogen.io)"})
    try:
        with urllib.request.urlopen(req) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            pages = data.get("query", {}).get("pages", {})
            for pid, pdata in pages.items():
                title = pdata.get("title")
                info = pdata.get("imageinfo", [{}])[0]
                url = info.get("url")
                print(f"Title: {title} -> URL: {url}")
    except Exception as e:
        print("Error:", e)

print("Nasdaq search:")
search_wiki("Nasdaq MarketSite Times Square")
print("\nSAG-AFTRA search:")
search_wiki("SAG-AFTRA building Los Angeles")
