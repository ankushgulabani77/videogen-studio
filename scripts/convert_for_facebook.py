import os
import sys
import subprocess
import argparse
from PIL import Image, ImageDraw, ImageFont

def create_facebook_overlay(width, height, format_type, pill_text, line1, line2, brand_text="DREAMS UNTOLD INVESTIGATIONS", cta_text="SHARE & FOLLOW FOR DAILY DEEP TECH BREAKTHROUGHS", output_path="temp_overlay.png"):
    img = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    font_anton_path = "assets/fonts/Anton-Regular.ttf"
    font_space_path = "assets/fonts/SpaceMono-Bold.ttf"

    if format_type == "4x5":
        # Height is 1350, Width is 1080
        # 16:9 video centered is 1080 x 608 (y: 371 to 979)
        vid_top = 371
        vid_bot = 979
        
        font_headline = ImageFont.truetype(font_anton_path, 64)
        font_sub = ImageFont.truetype(font_space_path, 24)
        font_brand = ImageFont.truetype(font_space_path, 26)

        # Top banner background
        top_bg = Image.new("RGBA", (width, vid_top), (8, 12, 22, 235))
        img.paste(top_bg, (0, 0))

        # Bottom banner background
        bot_bg = Image.new("RGBA", (width, height - vid_bot), (8, 12, 22, 235))
        img.paste(bot_bg, (0, vid_bot))

        # Separator glow lines
        draw.line([(0, vid_top), (width, vid_top)], fill=(0, 240, 255, 200), width=3)
        draw.line([(0, vid_bot), (width, vid_bot)], fill=(0, 240, 255, 200), width=3)

        # Top Pill
        draw.rounded_rectangle([(290, 45), (790, 95)], radius=25, fill=(0, 240, 255, 25), outline=(0, 240, 255, 220), width=2)
        draw.text((width // 2, 70), pill_text.upper(), font=font_sub, fill=(0, 240, 255), anchor="mm")

        # Headlines
        draw.text((width // 2, 170), line1.upper(), font=font_headline, fill=(255, 255, 255), anchor="mm")
        draw.text((width // 2, 250), line2.upper(), font=font_headline, fill=(255, 229, 0), anchor="mm")

        # Bottom CTA
        draw.text((width // 2, height - 240), brand_text.upper(), font=font_brand, fill=(255, 255, 255), anchor="mm")
        draw.text((width // 2, height - 170), cta_text.upper(), font=font_sub, fill=(148, 163, 184), anchor="mm")

    elif format_type == "9x16":
        # Height is 1920, Width is 1080
        # 16:9 video centered is 1080 x 608 (y: 656 to 1264)
        vid_top = 656
        vid_bot = 1264

        font_headline = ImageFont.truetype(font_anton_path, 72)
        font_sub = ImageFont.truetype(font_space_path, 26)
        font_brand = ImageFont.truetype(font_space_path, 28)

        # Top background
        top_bg = Image.new("RGBA", (width, vid_top), (8, 12, 22, 235))
        img.paste(top_bg, (0, 0))

        # Bottom background
        bot_bg = Image.new("RGBA", (width, height - vid_bot), (8, 12, 22, 235))
        img.paste(bot_bg, (0, vid_bot))

        # Separator glow lines
        draw.line([(0, vid_top), (width, vid_top)], fill=(0, 240, 255, 200), width=3)
        draw.line([(0, vid_bot), (width, vid_bot)], fill=(0, 240, 255, 200), width=3)

        # Top Pill
        draw.rounded_rectangle([(280, 150), (800, 210)], radius=30, fill=(0, 240, 255, 25), outline=(0, 240, 255, 220), width=2)
        draw.text((width // 2, 180), pill_text.upper(), font=font_sub, fill=(0, 240, 255), anchor="mm")

        # Headlines
        draw.text((width // 2, 330), line1.upper(), font=font_headline, fill=(255, 255, 255), anchor="mm")
        draw.text((width // 2, 420), line2.upper(), font=font_headline, fill=(255, 229, 0), anchor="mm")

        # Bottom CTA (keeping well clear of Reels bottom icons)
        draw.text((width // 2, 1420), brand_text.upper(), font=font_brand, fill=(255, 255, 255), anchor="mm")
        draw.text((width // 2, 1490), cta_text.upper(), font=font_sub, fill=(148, 163, 184), anchor="mm")

    img.save(output_path)
    return output_path

def convert_video_for_facebook(input_video_path, output_video_path, format_type="4x5", pill="DEEP TECH INVESTIGATION", line1="THIS CHANGES EVERYTHING", line2="WATCH WHAT HAPPENS NEXT", brand="DREAMS UNTOLD INVESTIGATIONS", cta="SHARE & FOLLOW FOR DAILY DEEP TECH BREAKTHROUGHS", start_time=None, duration=None):
    width, height = (1080, 1350) if format_type == "4x5" else (1080, 1920)
    temp_overlay = os.path.join(os.path.dirname(os.path.abspath(output_video_path)), f"temp_overlay_{format_type}.png")
    
    print(f"[*] Generating {format_type} overlay banner...")
    create_facebook_overlay(width, height, format_type, pill, line1, line2, brand_text=brand, cta_text=cta, output_path=temp_overlay)

    blur_rad = "25:5" if format_type == "4x5" else "30:5"
    brightness = "-0.15" if format_type == "4x5" else "-0.20"

    print(f"[*] Rendering Facebook video ({format_type}) to: {output_video_path}")
    
    filter_complex = (
        f"[0:v]scale={width}:{height}:force_original_aspect_ratio=increase,crop={width}:{height},boxblur={blur_rad},eq=brightness={brightness}[bg];"
        f"[0:v]scale={width}:-1[fg];"
        f"[bg][fg]overlay=(W-w)/2:(H-h)/2[base];"
        f"[base][1:v]overlay=0:0[outv]"
    )

    cmd = ["ffmpeg"]
    if start_time is not None:
        cmd += ["-ss", str(start_time)]
    if duration is not None:
        cmd += ["-t", str(duration)]
        
    cmd += [
        "-i", input_video_path,
        "-i", temp_overlay,
        "-filter_complex", filter_complex,
        "-map", "[outv]", "-map", "0:a",
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "19",
        "-c:a", "aac", "-b:a", "192k",
        "-movflags", "+faststart",
        "-y", output_video_path
    ]

    res = subprocess.run(cmd)
    if os.path.exists(temp_overlay):
        os.remove(temp_overlay)

    if res.returncode == 0:
        print(f"[+] Successfully converted: {output_video_path}")
    else:
        print(f"[-] FFmpeg error: {res.returncode}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Convert 16:9 documentary into viral Facebook mobile ratio")
    parser.add_argument("--input", required=True, help="Input video path")
    parser.add_argument("--output", required=True, help="Output video path")
    parser.add_argument("--format", default="4x5", choices=["4x5", "9x16"], help="Format: 4x5 (Feed) or 9x16 (Reels)")
    parser.add_argument("--pill", default="DEEP TECH INVESTIGATION", help="Top pill category text")
    parser.add_argument("--line1", default="THIS CHANGES EVERYTHING", help="Headline line 1")
    parser.add_argument("--line2", default="WATCH WHAT HAPPENS NEXT", help="Headline line 2 (Yellow accent)")
    parser.add_argument("--brand", default="DREAMS UNTOLD INVESTIGATIONS", help="Brand text")
    parser.add_argument("--cta", default="SHARE & FOLLOW FOR DAILY DEEP TECH BREAKTHROUGHS", help="Bottom CTA text")
    parser.add_argument("--ss", default=None, help="Start time in seconds or hh:mm:ss")
    parser.add_argument("--t", default=None, help="Duration in seconds")
    args = parser.parse_args()

    os.makedirs(os.path.dirname(os.path.abspath(args.output)), exist_ok=True)
    convert_video_for_facebook(
        args.input, args.output, args.format,
        pill=args.pill, line1=args.line1, line2=args.line2,
        brand=args.brand, cta=args.cta,
        start_time=args.ss, duration=args.t
    )
