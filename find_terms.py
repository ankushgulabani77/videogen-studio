import os

search_terms = ['NV-2024', 'ALLEGED VIOLATION', 'THE HIT ON JENSEN', 'UNAPPROVED EXPORT']
for root_dir in ['.', 'D:/videogen-studio']:
    for r, dirs, files in os.walk(root_dir):
        if 'node_modules' in r or '.git' in r:
            continue
        for f in files:
            path = os.path.join(r, f)
            try:
                content = open(path, 'r', encoding='utf-8', errors='ignore').read()
                for term in search_terms:
                    if term in content:
                        print(f"FOUND '{term}' in: {path}")
            except Exception:
                pass
