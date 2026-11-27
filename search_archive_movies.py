import urllib.request
import json

api_url = "https://archive.org/advancedsearch.php?q=Mark+Zuckerberg+Senate+mediatype:movies&fl[]=identifier,title,downloads&sort[]=downloads+desc&rows=5&output=json"
req = urllib.request.Request(api_url, headers={"User-Agent": "DreamsUntoldDoc/1.0"})
with urllib.request.urlopen(req) as resp:
    data = json.loads(resp.read().decode("utf-8"))
    for doc in data.get("response", {}).get("docs", []):
        print(doc)
