import os
import sys
import time
from playwright.sync_api import sync_playwright

OUTPUT_DIR = os.path.abspath("assets/02_liv")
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
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            viewport={"width": 1920, "height": 1080},
            device_scale_factor=2,
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36"
        )
        page = context.new_page()

        # LIV-01: CNN Business full article
        cnn_ok = capture_url(page, "https://www.cnn.com/2025/01/03/business/meta-ai-accounts-instagram-facebook", "liv_01_cnn_full_article.png", full_page=False)

        # LIV-02: Crop headline from LIV-01
        if cnn_ok:
            try:
                h1_loc = page.locator("h1").first
                if h1_loc.is_visible():
                    h1_path = os.path.join(OUTPUT_DIR, "liv_02_cnn_headline_crop.png")
                    h1_loc.screenshot(path=h1_path)
                    print(f"[+] Saved LIV-02 headline: {h1_path}")
            except Exception as e:
                print(f"[-] LIV-02 crop error: {e}")

        # LIV-03: Rolling Stone
        capture_url(page, "https://www.rollingstone.com/culture/culture-news/instagram-facebook-delete-ai-accounts-1235224758/", "liv_03_rollingstone_article.png", full_page=False)

        # LIV-04: PetaPixel
        peta_ok = capture_url(page, "https://petapixel.com/2025/01/06/meta-purge-ai-generated-facebook-and-instagram-accounts-amid-backlash/", "liv_04_petapixel_purge.png", full_page=False)

        # LIV-14: Grandpa Brian crop from PetaPixel
        if peta_ok:
            try:
                brian_loc = page.locator("text=Brian").first
                if brian_loc.is_visible():
                    brian_loc.scroll_into_view_if_needed()
                    time.sleep(1)
                    page.screenshot(path=os.path.join(OUTPUT_DIR, "liv_14_grandpabrian_petapixel.png"))
                    print("[+] Saved LIV-14 Grandpa Brian screenshot")
            except Exception as e:
                print(f"[-] LIV-14 error: {e}")

        # LIV-05: NBC News
        nbc_ok = capture_url(page, "https://www.nbcnews.com/tech/social-media/meta-ai-insta-shuts-character-instagram-fb-accounts-user-outcry-rcna186177", "liv_05_nbcnews_article.png", full_page=False)

        # LIV-12: Connor Hayes quote card from NBC News
        if nbc_ok:
            try:
                hayes_loc = page.locator("text=Connor Hayes").first
                if hayes_loc.is_visible():
                    hayes_loc.scroll_into_view_if_needed()
                    time.sleep(1)
                    page.screenshot(path=os.path.join(OUTPUT_DIR, "liv_12_hayes_nbcquote_card.png"))
                    print("[+] Saved LIV-12 Hayes NBC quote card")
            except Exception as e:
                print(f"[-] LIV-12 error: {e}")

        # LIV-06: Morning Brew
        capture_url(page, "https://www.morningbrew.com/stories/meta-deleting-it-ai-profiles-but-they-ll-be-back", "liv_06_morningbrew_article.png", full_page=False)

        # LIV-07: 404 Media
        capture_url(page, "https://www.404media.co/metas-ai-profiles-are-indistinguishable-from-terrible-spam-that-took-over-facebook/", "liv_07_404media_article.png", full_page=False)

        # LIV-08: AI Incident Database #885
        capture_url(page, "https://incidentdatabase.ai/cite/885/", "liv_08_aiincidentdb.png", full_page=False)

        # LIV-09: Wayback Machine snapshot
        capture_url(page, "https://web.archive.org/web/20250103000000*/instagram.com/himamaliv", "liv_09_wayback_profile.png", full_page=False)

        # LIV-10: Karen Attiah Bluesky thread
        capture_url(page, "https://bsky.app/search?q=Liv+Meta+Attiah", "liv_10_attiah_bluesky_thread.png", full_page=False)

        # LIV-11: Fox Business Connor Hayes
        capture_url(page, "https://www.foxbusiness.com/media/meta-invest-ai-generated-characters-profiles-drive-up-engagement", "liv_11_hayes_foxbusiness.png", full_page=False)

        # LIV-13: Futurism
        capture_url(page, "https://futurism.com/the-byte/facebook-planning-ai-powered-users", "liv_13_futurism_headline.png", full_page=False)

        browser.close()

if __name__ == "__main__":
    run()
