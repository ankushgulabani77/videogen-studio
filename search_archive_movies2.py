import urllib.request
import json

api_url = "https://archive.org/advancedsearch.php?q=Zuckerberg+Senate&fl[]=identifier,title,mediatype&rows=6&output=json"
req = urllib.request.Request(api_url, headers={"User-Agent": "DreamsUntoldDoc/1.0"})
with urllib.request.urlopen(req) as resp:
    data = json.loads(resp.read().decode("utf-8"))
    for doc in data.get("response", {}).get("docs", []):
        print(doc)
