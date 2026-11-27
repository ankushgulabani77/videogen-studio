import urllib.request
import json

queries = ["Mark Zuckerberg", "Facebook hearing", "Meta Platforms"]
for q in queries:
    api_url = f"https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch={urllib.parse.quote(q)}+filetype:video&srnamespace=6&srlimit=8&format=json"
    req = urllib.request.Request(api_url, headers={"User-Agent": "DreamsUntoldDoc/1.0 (antigravity@videogen.io)"})
    with urllib.request.urlopen(req) as resp:
        data = json.loads(resp.read().decode("utf-8"))
        print(f"\n=== Query: {q} ===")
        for r in data.get("query", {}).get("search", []):
            title = r.get("title")
            try:
                print("Title:", title)
            except Exception:
                pass
