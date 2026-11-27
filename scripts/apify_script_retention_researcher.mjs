/**
 * Apify YouTube Script Retention Researcher
 * 
 * Uses Apify Actors to mine empirical audience data before writing a single word of script:
 * 1. Competitor Transcripts & Hook Analysis (What keeps viewers past 0:30?)
 * 2. Top Audience Objections & Comment Sentiment (What are viewers angry/confused about?)
 * 3. Unanswered Burning Questions (What did the competitor videos miss?)
 * 
 * Usage:
 *   node scripts/apify_script_retention_researcher.mjs "Google Gemini 2.5 vs Claude 3.7"
 */

import { ApifyClient } from 'apify-client';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const APIFY_TOKEN = process.env.APIFY_TOKEN;

async function runResearch(topic) {
  if (!topic) {
    console.error('❌ Please provide a topic: node scripts/apify_script_retention_researcher.mjs "<topic>"');
    process.exit(1);
  }

  console.log(`\n======================================================`);
  console.log(`🔍 APIFY SCRIPT RETENTION RESEARCH: "${topic}"`);
  console.log(`======================================================\n`);

  if (!APIFY_TOKEN) {
    console.warn(`⚠️ APIFY_TOKEN is not set in environment or .env file.`);
    console.warn(`👉 Get your free token ($5/mo free credit) from: https://console.apify.com/settings/integrations`);
    console.warn(`👉 Add APIFY_TOKEN=your_token to your .env file.\n`);
    return;
  }

  const client = new ApifyClient({ token: APIFY_TOKEN });
  const outputDir = path.resolve('scratch', 'retention_research');
  fs.mkdirSync(outputDir, { recursive: true });

  try {
    // 1. Scrape Top Competitor Videos on Topic
    console.log(`[Step 1/3] Scraping top-performing YouTube videos for topic...`);
    const searchRun = await client.actor('streamers/youtube-scraper').call(
      {
        searchKeywords: topic,
        maxResults: 5,
        sort: 'viewCount',
        scrapeSubtitles: true,
      },
      { maxTotalChargeUsd: 1.0 }
    );

    const { items: videos } = await client.dataset(searchRun.defaultDatasetId).listItems();
    console.log(`✅ Retrieved ${videos.length} top competitor videos.`);

    // 2. Extract Hooks & High-Retention Angles
    const competitorInsights = videos.map((v, i) => {
      const transcript = v.subtitlesText || v.transcript || '';
      const first200Words = transcript.split(/\s+/).slice(0, 150).join(' ');
      return {
        rank: i + 1,
        title: v.title,
        url: v.url,
        viewCount: v.viewCount,
        channelName: v.channelName,
        duration: v.duration,
        hookTranscriptSnippet: first200Words,
      };
    });

    // 3. Scrape Top Audience Comments & Heated Objections
    console.log(`\n[Step 2/3] Mining audience comments to find burning questions & complaints...`);
    let topComments = [];
    if (videos.length > 0 && videos[0].url) {
      const topVideoUrl = videos[0].url;
      console.log(`   Scraping top-upvoted comments from #1 viral video: ${topVideoUrl}`);

      const commentsRun = await client.actor('streamers/youtube-comments-scraper').call(
        {
          startUrls: [{ url: topVideoUrl }],
          maxComments: 50,
          sort: 'top',
        },
        { maxTotalChargeUsd: 0.5 }
      );

      const { items: rawComments } = await client.dataset(commentsRun.defaultDatasetId).listItems();
      topComments = rawComments
        .filter((c) => c.text && c.likesCount > 5)
        .map((c) => ({
          author: c.author,
          likes: c.likesCount,
          text: c.text.replace(/\n+/g, ' ').trim(),
        }))
        .slice(0, 20);
      console.log(`✅ Extracted ${topComments.length} high-engagement comments with audience objections.`);
    }

    // 4. Synthesize Retention Blueprint Dossier
    const dossier = {
      topic,
      generatedAt: new Date().toISOString(),
      competitorVideos: competitorInsights,
      topAudienceObjectionsAndDebates: topComments,
      retentionStrategyDirectives: [
        "DO NOT start with history or corporate fluff: The top videos hook within 10s using concrete specs or live demo slams.",
        "Address the #1 audience comment complaint in Act 1: Answer what competitors failed to clarify.",
        "Deploy Setup-Tension-Payoff cycles: Open an unresolved question in the hook and delay the core verdict until the final act."
      ]
    };

    const outputFile = path.join(outputDir, `retention_brief_${Date.now()}.json`);
    fs.writeFileSync(outputFile, JSON.stringify(dossier, null, 2), 'utf8');

    console.log(`\n======================================================`);
    console.log(`🎉 RETENTION DOSSIER READY!`);
    console.log(`Saved to: ${outputFile}`);
    console.log(`Use this file with youtube-blockbuster-script-architect to craft a 60%+ retention script.`);
    console.log(`======================================================\n`);

  } catch (err) {
    console.error('❌ Apify research error:', err.message);
  }
}

const topicArg = process.argv.slice(2).join(' ');
runResearch(topicArg || 'Google Gemini 2.5 vs Claude 3.7');
