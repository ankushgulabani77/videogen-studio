import os
import sys
import time
from playwright.sync_api import sync_playwright

BRAND_DIR = os.path.abspath("assets/brand")

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64)")
        page = context.new_page()

        # Nasdaq
        page.goto("https://commons.wikimedia.org/wiki/File:Nasdaq_MarketSite_(50982548482).jpg", wait_until="domcontentloaded")
        time.sleep(2)
        link = page.locator("a.internal, .fullMedia a").first
        if link.is_visible():
            href = link.get_attribute("href")
            if href.startswith("//"): href = "https:" + href
            resp = page.request.get(href)
            with open(os.path.join(BRAND_DIR, "brand_06_nasdaq_marketsite.jpg"), "wb") as f:
                f.write(resp.body())
            print("Saved brand_06_nasdaq_marketsite.jpg")

        # SAG AFTRA
        page.goto("https://commons.wikimedia.org/wiki/File:SAG-AFTRA_headquarters,_5757_Wilshire_Blvd,_Los_Angeles,_CA_90036.jpg", wait_until="domcontentloaded")
        time.sleep(2)
        link2 = page.locator("a.internal, .fullMedia a").first
        if link2.is_visible():
            href2 = link2.get_attribute("href")
            if href2.startswith("//"): href2 = "https:" + href2
            resp2 = page.request.get(href2)
            with open(os.path.join(BRAND_DIR, "brand_07_sagaftra_building.jpg"), "wb") as f:
                f.write(resp2.body())
            print("Saved brand_07_sagaftra_building.jpg")

        browser.close()

if __name__ == "__main__":
    run()
