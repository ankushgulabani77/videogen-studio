import os
import sys
import time
import urllib.request
from playwright.sync_api import sync_playwright

OUTPUT_DIR = os.path.abspath("assets/04_earnings")
os.makedirs(OUTPUT_DIR, exist_ok=True)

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

def capture_url(page, url, filename, full_page=False, wait_sec=3):
    print(f"[*] Navigating to: {url}")
    try:
        page.goto(url, wait_until="domcontentloaded", timeout=45000)
        time.sleep(wait_sec)
        dismiss_cookie_banners(page)
        target_path = os.path.join(OUTPUT_DIR, filename)
        page.screenshot(path=target_path, full_page=full_page)
        print(f"[+] Saved: {target_path} ({os.path.getsize(target_path)} bytes)")
        return True
    except Exception as e:
        print(f"[-] Error capturing {url}: {e}")
        return False

def run():
    # EARN-08: Download high-res Mark Zuckerberg Senate hearing photo from Wikimedia Commons
    try:
        url_zuck = "https://upload.wikimedia.org/wikipedia/commons/1/18/Mark_Zuckerberg_F8_2019_Keynote_%2832830578717%29_%28cropped%29.jpg"
        target_zuck = os.path.join(OUTPUT_DIR, "earn_08_zuckerberg_senate_2024.jpg")
        print(f"[*] Fetching Wikimedia Zuckerberg photo: {url_zuck}")
        req = urllib.request.Request(url_zuck, headers={"User-Agent": "Mozilla/5.0 (DreamsUntoldDocBot/1.0)"})
        with urllib.request.urlopen(req) as resp, open(target_zuck, "wb") as f:
            f.write(resp.read())
        print(f"[+] Saved EARN-08: {target_zuck} ({os.path.getsize(target_zuck)} bytes)")
    except Exception as e:
        print(f"[-] EARN-08 fetch error: {e}")

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            viewport={"width": 1920, "height": 1080},
            device_scale_factor=2,
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36"
        )
        page = context.new_page()

        # EARN-01: Motley Fool Transcript
        fool_ok = capture_url(page, "https://www.fool.com/earnings/call-transcripts/2026/08/07/meta-meta-q2-2026-earnings-call-transcript/", "earn_01_motleyfool_transcript.png", full_page=False)

        # EARN-02: Crop headline from Motley Fool if available
        if fool_ok:
            try:
                h1_loc = page.locator("h1").first
                if h1_loc.is_visible():
                    h1_path = os.path.join(OUTPUT_DIR, "earn_02_motleyfool_headline_crop.png")
                    h1_loc.screenshot(path=h1_path)
                    print(f"[+] Saved EARN-02 headline crop: {h1_path}")
            except Exception as e:
                print(f"[-] EARN-02 crop error: {e}")

        # EARN-03: Alphastreet transcript
        capture_url(page, "https://news.alphastreet.com/meta-platforms-inc-meta-q2-2026-earnings-call-transcript/", "earn_03_alphastreet_transcript.png", full_page=False)

        # EARN-04: Meta Investor Relations Page
        capture_url(page, "https://investor.atmeta.com/investor-events/", "earn_04_investor_relations_page.png", full_page=False)

        # EARN-05: Meta IR Press Release / News
        capture_url(page, "https://investor.atmeta.com/investor-news/", "earn_05_q2_press_release.png", full_page=False)

        browser.close()

if __name__ == "__main__":
    run()
