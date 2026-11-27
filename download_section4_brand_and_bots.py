import os
import sys
import time
import json
import urllib.request
from playwright.sync_api import sync_playwright

BRAND_DIR = os.path.abspath("assets/brand")
BOTS_DIR = os.path.abspath("assets/05_bots")
GRAPHICS_DIR = os.path.abspath("assets/graphics")
os.makedirs(BRAND_DIR, exist_ok=True)
os.makedirs(BOTS_DIR, exist_ok=True)
os.makedirs(GRAPHICS_DIR, exist_ok=True)

def download_file(url, target_path):
    print(f"[*] Downloading: {url}")
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (DreamsUntoldDoc/1.0)"})
        with urllib.request.urlopen(req) as resp, open(target_path, "wb") as f:
            f.write(resp.read())
        print(f"[+] Saved: {target_path} ({os.path.getsize(target_path)} bytes)")
        return True
    except Exception as e:
        print(f"[-] Error downloading {url}: {e}")
        return False

def dismiss_cookie_banners(page):
    selectors = [
        "button[id*='onetrust-accept']",
        "button[class*='onetrust-accept']",
        "#onetrust-accept-btn-handler",
        "button:has-text('Accept')",
        "button:has-text('I Agree')",
        "button:has-text('Accept All')",
        "button:has-text('Got it')",
        "button:has-text('Allow all')",
        ".cookie-banner button",
        "[aria-label='Accept Cookies']"
    ]
    for sel in selectors:
        try:
            if page.locator(sel).first.is_visible(timeout=1000):
                page.locator(sel).first.click()
                time.sleep(0.5)
        except Exception:
            pass

def capture_url(page, url, target_path, wait_sec=3):
    print(f"[*] Navigating to: {url}")
    try:
        page.goto(url, wait_until="domcontentloaded", timeout=45000)
        time.sleep(wait_sec)
        dismiss_cookie_banners(page)
        page.screenshot(path=target_path, full_page=False)
        print(f"[+] Saved: {target_path} ({os.path.getsize(target_path)} bytes)")
        return True
    except Exception as e:
        print(f"[-] Error capturing {url}: {e}")
        return False

def run():
    # BRAND-01: Meta Platforms Headquarters, Menlo Park, California
    download_file("https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Headquarters_Menlo_Park_California.jpg", os.path.join(BRAND_DIR, "brand_01_meta_hq_wikimedia.jpg"))

    # BRAND-02: Facebook Headquarters, Menlo Park (7254480922)
    download_file("https://upload.wikimedia.org/wikipedia/commons/a/ab/Facebook_Headquarters%2C_Menlo_Park_%287254480922%29.jpg", os.path.join(BRAND_DIR, "brand_02_facebook_hq_exterior.jpg"))

    # BRAND-04: Meta logo SVG
    download_file("https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg", os.path.join(BRAND_DIR, "brand_04_meta_logo.svg"))

    # BRAND-05: Instagram logo SVG
    download_file("https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg", os.path.join(BRAND_DIR, "brand_05_instagram_logo.svg"))

    # BRAND-06: Nasdaq MarketSite
    download_file("https://upload.wikimedia.org/wikipedia/commons/e/e4/Nasdaq_MarketSite_%2850982548482%29.jpg", os.path.join(BRAND_DIR, "brand_06_nasdaq_marketsite.jpg"))

    # BRAND-07: SAG-AFTRA Building
    download_file("https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/SAG-AFTRA_headquarters%2C_5757_Wilshire_Blvd%2C_Los_Angeles%2C_CA_90036.jpg/1920px-SAG-AFTRA_headquarters%2C_5757_Wilshire_Blvd%2C_Los_Angeles%2C_CA_90036.jpg", os.path.join(BRAND_DIR, "brand_07_sagaftra_building.jpg"))

    # BRAND-08: Zuckerberg collection
    download_file("https://upload.wikimedia.org/wikipedia/commons/1/18/Mark_Zuckerberg_F8_2019_Keynote_%2832830578717%29_%28cropped%29.jpg", os.path.join(BRAND_DIR, "brand_08a_zuckerberg_keynote.jpg"))
    download_file("https://upload.wikimedia.org/wikipedia/commons/d/d5/Mark_Zuckerberg_at_the_37th_G8_Summit_in_Deauville_018_v1.jpg", os.path.join(BRAND_DIR, "brand_08b_zuckerberg_summit.jpg"))
    download_file("https://upload.wikimedia.org/wikipedia/commons/c/c4/Mark_Zuckerberg_em_setembro_de_2014.jpg", os.path.join(BRAND_DIR, "brand_08c_zuckerberg_portrait.jpg"))

    # BOT-04: Chart data JSON file
    bot_chart_data = {
        "title": "Automated vs Human Web Traffic",
        "source": "Thales / Imperva Bad Bot Report",
        "years": [2024, 2025],
        "bot_pct": [51, 53],
        "human_pct": [49, 47],
        "colors": {
            "bot": "#DC2626",
            "human": "#16A34A"
        }
    }
    with open(os.path.join(BOTS_DIR, "bot_04_chart_data.json"), "w", encoding="utf-8") as f:
        json.dump(bot_chart_data, f, indent=2)
    with open(os.path.join(GRAPHICS_DIR, "bot_04_chart_data.json"), "w", encoding="utf-8") as f:
        json.dump(bot_chart_data, f, indent=2)
    print("[+] Saved BOT-04 chart data JSON")

    # BOT screenshots via Playwright
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            viewport={"width": 1920, "height": 1080},
            device_scale_factor=2,
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36"
        )
        page = context.new_page()

        # BOT-01
        capture_url(page, "https://www.imperva.com/blog/bad-bot-report-2026-bots-agentic-age/", os.path.join(BOTS_DIR, "bot_01_imperva_blog_2026.png"))
        # BOT-02
        capture_url(page, "https://www.imperva.com/resources/resource-library/reports/2026-bad-bot-report/", os.path.join(BOTS_DIR, "bot_02_imperva_report_landing.png"))
        # BOT-03
        capture_url(page, "https://www.imperva.com/resources/resource-library/reports/2025-bad-bot-report/", os.path.join(BOTS_DIR, "bot_03_imperva_2025_report.png"))

        browser.close()

if __name__ == "__main__":
    run()
