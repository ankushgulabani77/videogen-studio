"""
Apify YouTube Script Retention Miner (Python Edition)

Adapted from the standard Apify Actor runner pattern specifically for YouTube scriptwriting.
Solves the viewer retention drop-off problem by mining:
1. Competitor Transcripts & 30-Second Hooks
2. Top Audience Objections & Heated Debates
3. Unanswered Questions in existing videos

Usage:
    python scripts/apify_script_retention_miner.py "Nvidia RTX 5090"
"""

import os
import sys
import json
from decimal import Decimal
from pathlib import Path
from dotenv import load_dotenv
from apify_client import ApifyClient

# Load APIFY_TOKEN from .env
load_dotenv()
APIFY_TOKEN = os.getenv("APIFY_TOKEN")

# Ensure UTF-8 output on Windows terminals
if sys.platform == "win32":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")


def mine_retention_data(topic: str):
    print("\n" + "=" * 60)
    print(f"🎬 APIFY YOUTUBE SCRIPT RETENTION MINER: '{topic}'")
    print("=" * 60 + "\n")

    if not APIFY_TOKEN:
        print("⚠️ APIFY_TOKEN not found in .env!")
        print("👉 1. Get your free token ($5/mo free credit) from:")
        print("      https://console.apify.com/settings/integrations")
        print("👉 2. Paste it into your .env file: APIFY_TOKEN=\"apify_api_...\"\n")
        return

    client = ApifyClient(token=APIFY_TOKEN)
    scratch_dir = Path("scratch/retention_research")
    scratch_dir.mkdir(parents=True, exist_ok=True)

    try:
        # -------------------------------------------------------------
        # STEP 1: Scrape Top 5 Competitor Videos & Transcripts
        # -------------------------------------------------------------
        print("🔍 [Step 1/2] Mining top-performing competitor videos on topic...")
        youtube_actor_input = {
            "searchKeywords": topic,
            "maxResults": 5,
            "sort": "viewCount",
            "scrapeSubtitles": True,
        }

        # Cap spend at $0.50 to preserve your free tier credit
        video_run = client.actor("streamers/youtube-scraper").call(
            run_input=youtube_actor_input,
            max_total_charge_usd=Decimal("0.50"),
        )
        # Helper to get run fields regardless of object type (dict vs Pydantic model)
        def get_run_id(r):
            return r.id if hasattr(r, 'id') else r.get('id')

        def get_dataset_id(r):
            return getattr(r, 'default_dataset_id', getattr(r, 'defaultDatasetId', r.get('defaultDatasetId') if isinstance(r, dict) else None))

        run_id = get_run_id(video_run)
        dataset_id = get_dataset_id(video_run)
        print(f"🚀 Video Actor finished (Run ID: {run_id})")

        video_items = client.dataset(dataset_id).list_items().items
        print(f"✅ Found {len(video_items)} viral competitor videos.\n")

        competitor_analysis = []
        top_video_url = None

        for idx, v in enumerate(video_items):
            url = v.get("url") if isinstance(v, dict) else getattr(v, "url", None)
            if not url and isinstance(v, dict):
                url = v.get("webpage_url")
            if idx == 0 and url:
                top_video_url = url

            transcript = (v.get("subtitlesText") or v.get("transcript") or "") if isinstance(v, dict) else (getattr(v, "subtitlesText", "") or getattr(v, "transcript", "") or "")
            words = transcript.split()
            first_100_words = " ".join(words[:100]) if words else "No transcript available"

            title = v.get("title") if isinstance(v, dict) else getattr(v, "title", "Untitled")
            channel = v.get("channelName") if isinstance(v, dict) else getattr(v, "channelName", "Unknown")
            view_count = v.get("viewCount") if isinstance(v, dict) else getattr(v, "viewCount", 0)
            duration = v.get("duration") if isinstance(v, dict) else getattr(v, "duration", "")

            competitor_analysis.append({
                "rank": idx + 1,
                "title": title,
                "channel": channel,
                "viewCount": view_count,
                "duration": duration,
                "url": url,
                "hook_first_30s": first_100_words,
            })

        # -------------------------------------------------------------
        # STEP 2: Scrape Top Upvoted Comments to Mine Viewer Objections
        # -------------------------------------------------------------
        top_objections = []
        if top_video_url:
            print(f"💬 [Step 2/2] Mining top audience debates from #1 video: {top_video_url}...")
            comments_actor_input = {
                "startUrls": [{"url": top_video_url}],
                "maxComments": 40,
                "sort": "top",
            }

            comments_run = client.actor("streamers/youtube-comments-scraper").call(
                run_input=comments_actor_input,
                max_total_charge_usd=Decimal("0.50"),
            )
            c_run_id = get_run_id(comments_run)
            c_dataset_id = get_dataset_id(comments_run)
            print(f"🚀 Comments Actor finished (Run ID: {c_run_id})")

            comment_items = client.dataset(c_dataset_id).list_items().items
            for c in comment_items:
                raw_text = c.get("text") if isinstance(c, dict) else getattr(c, "text", None)
                if not raw_text:
                    continue
                text = str(raw_text).replace("\n", " ").strip()
                likes = (c.get("likesCount") or c.get("likes") or 0) if isinstance(c, dict) else (getattr(c, "likesCount", 0) or getattr(c, "likes", 0) or 0)
                author = (c.get("author") if isinstance(c, dict) else getattr(c, "author", "User")) or "User"
                if text and likes >= 2:
                    top_objections.append({
                        "likes": likes,
                        "author": author,
                        "comment": text,
                    })
            
            # Sort by highest likes
            top_objections = sorted(top_objections, key=lambda x: x["likes"], reverse=True)[:15]
            print(f"✅ Extracted {len(top_objections)} high-engagement audience objections.\n")

        # -------------------------------------------------------------
        # STEP 3: Assemble High-Retention Script Blueprint
        # -------------------------------------------------------------
        dossier = {
            "topic": topic,
            "competitor_videos": competitor_analysis,
            "audience_debates_and_objections": top_objections,
            "script_retention_rules": [
                "1. Hook (0:00-0:15): Open with the exact spec or controversy from the #1 comment, NOT history.",
                "2. Tension (0:30-2:00): Frame specs as answers to why competitors failed or cut corners.",
                "3. Payoff (Final Act): Hold the final benchmark verdict until Act 5 to keep watch time high."
            ]
        }

        output_path = scratch_dir / "script_retention_dossier.json"
        with open(output_path, "w", encoding="utf-8") as f:
            json.dump(dossier, f, indent=2, ensure_ascii=False)

        print("=" * 60)
        print("🎉 RETENTION DOSSIER SAVED SUCCESSFULLY!")
        print(f"📁 Output file: {output_path}")
        print("=" * 60)

    except Exception as e:
        print(f"❌ Error during Apify execution: {e}")


if __name__ == "__main__":
    topic_arg = " ".join(sys.argv[1:]) if len(sys.argv) > 1 else "Google Gemini 2.5 vs Claude 3.7"
    mine_retention_data(topic_arg)
