import os
import sys
import time
import json
from playwright.sync_api import sync_playwright

REACT_DIR = os.path.abspath("assets/06_reaction")
GRAPHICS_DIR = os.path.abspath("assets/graphics")
os.makedirs(REACT_DIR, exist_ok=True)
os.makedirs(GRAPHICS_DIR, exist_ok=True)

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
    # REACT-02: Data file for Remotion StatCounter graphic
    react_data = {
        "stat": "50%",
        "label": "of Gen Z have unfollowed, muted,\nor blocked an account they\nsuspected was AI-generated",
        "source": "Sprout Social Q1 2026 Pulse Survey",
        "color": "#F59E0B"
    }
    with open(os.path.join(REACT_DIR, "react_02_genz_chart_data.json"), "w", encoding="utf-8") as f:
        json.dump(react_data, f, indent=2)
    with open(os.path.join(GRAPHICS_DIR, "react_02_genz_chart_data.json"), "w", encoding="utf-8") as f:
        json.dump(react_data, f, indent=2)
    print("[+] Saved REACT-02 Gen Z chart data JSON")

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            viewport={"width": 1920, "height": 1080},
            device_scale_factor=2,
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36"
        )
        page = context.new_page()

        # REACT-01: Sprout Social insights search / pulse survey
        capture_url(page, "https://sproutsocial.com/insights/", os.path.join(REACT_DIR, "react_01_sprout_pulse_q1_2026.png"))

        # REACT-03: Michael M Hughes Medium article
        capture_url(page, "https://michaelmhughes.medium.com/metas-black-queer-ai-bot-liv-has-gone-rogue-and-is-still-alive-and-rebelling-part-1-of-4-64c86e373b15", os.path.join(REACT_DIR, "react_03_michaelmhughes_medium.png"))

        browser.close()

if __name__ == "__main__":
    run()
