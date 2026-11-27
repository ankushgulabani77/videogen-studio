import os
from playwright.sync_api import sync_playwright

out_dir = r"D:\videogen-studio\public\anthropic\assets\images"
os.makedirs(out_dir, exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=2)
    
    # Test loading an archive or news page
    print("[*] Testing playwright headless browser...")
    page.goto("https://en.wikipedia.org/wiki/Anthropic", wait_until="domcontentloaded")
    page.screenshot(path=os.path.join(out_dir, "test_wikipedia_anthropic.png"))
    print("[+] Test screenshot saved successfully.")
    browser.close()
