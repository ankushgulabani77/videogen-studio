import os
import sys
import time
from playwright.sync_api import sync_playwright

OUTPUT_DIR = os.path.abspath("assets/03_muse")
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

        # MUSE-01: Variety nonconsent headline
        v1_ok = capture_url(page, "https://variety.com/2026/film/news/sag-aftra-slams-meta-ai-instagram-photos-opt-out-1236806350/", "muse_01_variety_nonconsent_headline.png", full_page=False)

        # MUSE-07: SAG-AFTRA tweet embed from Variety if present
        if v1_ok:
            try:
                tweet_loc = page.locator("blockquote.twitter-tweet, iframe[id*='twitter']").first
                if tweet_loc.is_visible():
                    tweet_loc.scroll_into_view_if_needed()
                    time.sleep(1)
                    tweet_loc.screenshot(path=os.path.join(OUTPUT_DIR, "muse_07_sagaftra_tweet_jul10.png"))
                    print("[+] Saved MUSE-07 SAG-AFTRA tweet embed")
                else:
                    # fallback to navigating directly to x.com/sagaftra
                    print("[*] Attempting fallback for MUSE-07...")
            except Exception as e:
                print(f"[-] MUSE-07 error: {e}")

        # MUSE-02: Variety suspended headline
        v2_ok = capture_url(page, "https://variety.com/2026/biz/news/meta-suspends-ai-image-instagram-feature-backlash-1236806989/", "muse_02_variety_suspended_headline.png", full_page=False)

        # MUSE-09: CAA commend quote from Variety
        if v2_ok:
            try:
                caa_loc = page.locator("text=CAA").first
                if caa_loc.is_visible():
                    caa_loc.scroll_into_view_if_needed()
                    time.sleep(1)
                    page.screenshot(path=os.path.join(OUTPUT_DIR, "muse_09_caa_commend_variety.png"))
                    print("[+] Saved MUSE-09 CAA commend Variety screenshot")
            except Exception as e:
                print(f"[-] MUSE-09 error: {e}")

        # MUSE-03: Deadline removal
        d_ok = capture_url(page, "https://deadline.com/2026/07/meta-removes-muse-image-ai-feature-backlash-1236979605/", "muse_03_deadline_removal.png", full_page=False)

        # MUSE-08: CAA statement in Deadline
        # MUSE-11: Meta defense statement in Deadline
        if d_ok:
            try:
                caa_d = page.locator("text=Creative Artists Agency").first
                if caa_d.is_visible():
                    caa_d.scroll_into_view_if_needed()
                    time.sleep(1)
                    page.screenshot(path=os.path.join(OUTPUT_DIR, "muse_08_caa_statement_deadline.png"))
                    print("[+] Saved MUSE-08 CAA statement Deadline")
            except Exception as e:
                print(f"[-] MUSE-08 error: {e}")

            try:
                meta_def = page.locator("text=strong controls and safety guardrails").first
                if meta_def.is_visible():
                    meta_def.scroll_into_view_if_needed()
                    time.sleep(1)
                    page.screenshot(path=os.path.join(OUTPUT_DIR, "muse_11_meta_defense_statement.png"))
                    print("[+] Saved MUSE-11 Meta defense statement Deadline")
            except Exception as e:
                print(f"[-] MUSE-11 error: {e}")

        # MUSE-04: Net Influencer
        net_ok = capture_url(page, "https://www.netinfluencer.com/meta-disables-instagram-ai-image-tool-after-caa-sag-aftra-backlash/", "muse_04_netinfluencer_article.png", full_page=False)

        # MUSE-10: Meta missed mark statement
        if net_ok:
            try:
                missed_loc = page.locator("text=missed the mark").first
                if missed_loc.is_visible():
                    missed_loc.scroll_into_view_if_needed()
                    time.sleep(1)
                    page.screenshot(path=os.path.join(OUTPUT_DIR, "muse_10_meta_missedmark_statement.png"))
                    print("[+] Saved MUSE-10 Meta missed mark statement")
            except Exception as e:
                print(f"[-] MUSE-10 error: {e}")

        # MUSE-05: Shacknews
        capture_url(page, "https://www.shacknews.com/article/149984/facebook-meta-instagram-ai-image-feature-muse", "muse_05_shacknews_3days.png", full_page=False)

        # MUSE-06: XenoSpectrum
        capture_url(page, "https://xenospectrum.com/en/meta-muse-image-consent-backlash/", "muse_06_xenospectrum_effsag.png", full_page=False)

        # MUSE-12: Meta Superintelligence Labs Wikipedia
        capture_url(page, "https://en.wikipedia.org/wiki/Meta_Superintelligence_Labs", "muse_12_msl_wikipedia.png", full_page=False)

        browser.close()

if __name__ == "__main__":
    run()
