import os
import sys
import time
from playwright.sync_api import sync_playwright

BRAND_DIR = os.path.abspath("assets/brand")
os.makedirs(BRAND_DIR, exist_ok=True)

WIKI_PAGES = [
    {
        "page_url": "https://commons.wikimedia.org/wiki/File:Meta_Platforms_Headquarters_Menlo_Park_California.jpg",
        "filename": "brand_01_meta_hq_wikimedia.jpg"
    },
    {
        "page_url": "https://commons.wikimedia.org/wiki/File:Facebook_Headquarters,_Menlo_Park_(7254480922).jpg",
        "filename": "brand_02_facebook_hq_exterior.jpg"
    },
    {
        "page_url": "https://commons.wikimedia.org/wiki/File:Nasdaq_MarketSite_(50982548482).jpg",
        "filename": "brand_06_nasdaq_marketsite.jpg"
    },
    {
        "page_url": "https://commons.wikimedia.org/wiki/File:SAG-AFTRA_headquarters,_5757_Wilshire_Blvd,_Los_Angeles,_CA_90036.jpg",
        "filename": "brand_07_sagaftra_building.jpg"
    },
    {
        "page_url": "https://commons.wikimedia.org/wiki/File:Mark_Zuckerberg_at_the_37th_G8_Summit_in_Deauville_018_v1.jpg",
        "filename": "brand_08b_zuckerberg_summit.jpg"
    },
    {
        "page_url": "https://commons.wikimedia.org/wiki/File:Mark_Zuckerberg_em_setembro_de_2014.jpg",
        "filename": "brand_08c_zuckerberg_portrait.jpg"
    }
]

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36"
        )
        page = context.new_page()

        for item in WIKI_PAGES:
            url = item["page_url"]
            filename = item["filename"]
            target_path = os.path.join(BRAND_DIR, filename)
            print(f"[*] Navigating to Wikimedia page: {url}")
            try:
                page.goto(url, wait_until="domcontentloaded", timeout=30000)
                time.sleep(2)
                # Find original file link in Wikimedia: "Original file"
                orig_link = page.locator("a.internal[title*='Original file'], div.fullMedia a").first
                if orig_link.is_visible():
                    file_href = orig_link.get_attribute("href")
                    print(f"[+] Found original href: {file_href}")
                    if file_href:
                        if file_href.startswith("//"):
                            file_href = "https:" + file_href
                        # Download via playwright request
                        resp = page.request.get(file_href)
                        if resp.status == 200:
                            with open(target_path, "wb") as f:
                                f.write(resp.body())
                            print(f"[✓] Successfully saved {filename} ({os.path.getsize(target_path)} bytes)")
                        else:
                            print(f"[-] HTTP {resp.status} for {file_href}")
                else:
                    # Alternative: take direct high-res screenshot or image element
                    img_loc = page.locator(".fullImageLink img").first
                    if img_loc.is_visible():
                        img_src = img_loc.get_attribute("src")
                        if img_src and img_src.startswith("//"):
                            img_src = "https:" + img_src
                        resp = page.request.get(img_src)
                        if resp.status == 200:
                            with open(target_path, "wb") as f:
                                f.write(resp.body())
                            print(f"[✓] Saved via img src {filename} ({os.path.getsize(target_path)} bytes)")
            except Exception as e:
                print(f"[-] Error on {filename}: {e}")

        browser.close()

if __name__ == "__main__":
    run()
