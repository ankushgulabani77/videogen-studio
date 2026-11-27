import os
from PIL import Image

base_dir = r"D:\videogen-studio\scratch\reference_shorts\aX7QAfld7hs\frames"
out_dir = r"D:\videogen-studio\public\claude_mcp_short\assets"
os.makedirs(out_dir, exist_ok=True)

# Let's inspect frame dimensions
f10 = Image.open(os.path.join(base_dir, "frame_010s.jpg"))
print("Frame size:", f10.size) # 1080, 1920

# In frame_010s.jpg, the tablet is roughly centered horizontally and between y=400 and y=870
# Let's crop and inspect
crops = {
    "perplexity_screen.jpg": ("frame_010s.jpg", (120, 395, 960, 875)),
    "playwright_screen.jpg": ("frame_020s.jpg", (120, 400, 960, 880)),
    "firecrawl_screen.jpg": ("frame_030s.jpg", (120, 395, 960, 875)),
    "higgsfield_screen.jpg": ("frame_040s.jpg", (120, 550, 960, 1200)),
    "devtools_screen.jpg": ("frame_052s.jpg", (120, 590, 960, 1180)),
}

for name, (src, box) in crops.items():
    src_img = Image.open(os.path.join(base_dir, src))
    crop_img = src_img.crop(box)
    out_path = os.path.join(out_dir, name)
    crop_img.save(out_path, quality=95)
    print(f"Saved {name}: {crop_img.size}")
