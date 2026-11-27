import os
import re

emoji_pattern = re.compile(
    "[\U00010000-\U0010ffff]|[\u2600-\u27bf]|[\u2300-\u23ff]",
    flags=re.UNICODE
)

has_emoji = False
for root, _, files in os.walk("src/meta_ai"):
    for f in files:
        if f.endswith((".ts", ".tsx")):
            path = os.path.join(root, f)
            with open(path, "r", encoding="utf-8") as file:
                content = file.read()
                matches = emoji_pattern.findall(content)
                if matches:
                    print(f"[-] Found emoji in {path}: {matches}")
                    has_emoji = True

if not has_emoji:
    print("[✓] Zero emojis in all meta_ai source files!")
