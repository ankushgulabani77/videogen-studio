/**
 * scene-asset-fetcher.ts — Auto Asset Pipeline
 *
 * Two sources for scene assets:
 *
 * 1. PEXELS API
 *    - Photos: api.pexels.com/v1/search
 *    - Videos: api.pexels.com/videos/search
 *    - Free, high-quality, royalty-free stock media
 *    - Searches using scene.visualCue or derived keyword
 *
 * 2. GEMINI IMAGE GENERATION (Imagen 3)
 *    - Model: imagen-3.0-generate-002
 *    - Generates a custom image from a detailed prompt
 *    - Falls back if Pexels has no good results
 *
 * Strategy per scene:
 *   stat     → Pexels VIDEO (B-roll of the topic area)
 *   hook     → Gemini GENERATED (dramatic AI-crafted visual)
 *   fact     → Pexels PHOTO (real-world evidence)
 *   revelation → Gemini GENERATED (cinematic, dramatic)
 *   cta      → Pexels PHOTO (simple, clean)
 *   default  → Pexels PHOTO
 */

import fs from 'fs';
import path from 'path';
import https from 'https';
import http from 'http';
import { SceneItem } from '../types';

// ─── Pexels API ────────────────────────────────────────────────────────────

interface PexelsPhoto {
  id: number;
  src: { original: string; large2x: string; large: string; medium: string };
  alt: string;
}

interface PexelsVideo {
  id: number;
  video_files: Array<{ quality: string; file_type: string; link: string; width: number; height: number }>;
  image: string; // thumbnail
}

async function fetchJson(url: string, headers: Record<string, string>): Promise<any> {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https') ? https : http;
    const req = client.get(url, { headers }, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); }
        catch (e) { reject(new Error('JSON parse error: ' + data.slice(0, 200))); }
      });
    });
    req.on('error', reject);
    req.setTimeout(12000, () => { req.destroy(); reject(new Error('Pexels request timeout')); });
  });
}

export async function searchPexelsPhoto(
  query: string,
  apiKey: string,
  orientation: 'landscape' | 'portrait' = 'landscape'
): Promise<{ url: string; thumbnailUrl: string } | null> {
  try {
    const encodedQuery = encodeURIComponent(query.slice(0, 80));
    const url = `https://api.pexels.com/v1/search?query=${encodedQuery}&per_page=5&orientation=${orientation}`;
    const data = await fetchJson(url, { Authorization: apiKey });
    const photos: PexelsPhoto[] = data.photos || [];
    if (!photos.length) return null;
    // Pick the best quality image
    const photo = photos[0];
    return {
      url: photo.src.large2x || photo.src.large || photo.src.original,
      thumbnailUrl: photo.src.medium,
    };
  } catch (err) {
    console.warn('[pexels-photo] Error:', err.message);
    return null;
  }
}

export async function searchPexelsVideo(
  query: string,
  apiKey: string,
  orientation: 'landscape' | 'portrait' = 'landscape'
): Promise<{ url: string; thumbnailUrl: string } | null> {
  try {
    const encodedQuery = encodeURIComponent(query.slice(0, 80));
    const url = `https://api.pexels.com/videos/search?query=${encodedQuery}&per_page=5&orientation=${orientation}`;
    const data = await fetchJson(url, { Authorization: apiKey });
    const videos: PexelsVideo[] = data.videos || [];
    if (!videos.length) return null;

    const video = videos[0];
    // Prefer HD quality
    const files = video.video_files
      .filter((f) => f.file_type === 'video/mp4' && f.width > 0)
      .sort((a, b) => b.width - a.width);
    const best = files.find((f) => f.quality === 'hd') || files[0];
    if (!best) return null;

    return {
      url: best.link,
      thumbnailUrl: video.image,
    };
  } catch (err) {
    console.warn('[pexels-video] Error:', err.message);
    return null;
  }
}

// ─── Download to public/assets/ ────────────────────────────────────────────

export async function downloadToPublicAssets(
  remoteUrl: string,
  filename: string,
  cwd: string
): Promise<string> {
  const assetsDir = path.join(cwd, 'public', 'assets');
  fs.mkdirSync(assetsDir, { recursive: true });
  const localPath = path.join(assetsDir, filename);

  if (fs.existsSync(localPath)) {
    console.log(`[asset-fetcher] Using cached: ${filename}`);
    return `/assets/${filename}`;
  }

  return new Promise((resolve, reject) => {
    const client = remoteUrl.startsWith('https') ? https : http;

    function doGet(url: string, redirects = 0) {
      if (redirects > 5) return reject(new Error('Too many redirects'));
      const file = fs.createWriteStream(localPath);
      const req = client.get(url, (res) => {
        if (res.statusCode === 301 || res.statusCode === 302) {
          file.close();
          fs.unlinkSync(localPath);
          return doGet(res.headers.location!, redirects + 1);
        }
        if (res.statusCode !== 200) {
          file.close();
          fs.unlinkSync(localPath);
          return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        }
        res.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`[asset-fetcher] Downloaded: ${filename} (${(fs.statSync(localPath).size / 1024).toFixed(0)}KB)`);
          resolve(`/assets/${filename}`);
        });
      });
      req.on('error', (e) => { file.close(); fs.unlink(localPath, () => {}); reject(e); });
      req.setTimeout(30000, () => { req.destroy(); reject(new Error('Download timeout')); });
    }
    doGet(remoteUrl);
  });
}

// ─── Gemini Image Generation ────────────────────────────────────────────────

export async function generateImageWithGemini(
  prompt: string,
  geminiApiKey: string,
  filename: string,
  cwd: string
): Promise<string | null> {
  // NOTE: Gemini Imagen requires a paid API key.
  // This function tries Imagen 4 Fast, then falls back to Unsplash Source API
  // (free, no auth needed) for a relevant stock photo as placeholder.

  try {
    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey: geminiApiKey });

    console.log(`[gemini-imagen] Generating: "${prompt.slice(0, 60)}..."`);

    try {
      const response = await ai.models.generateImages({
        model: 'imagen-4.0-fast-generate-001',
        prompt: `Cinematic, high quality, professional photograph. ${prompt}. Ultra-realistic, 4K, dramatic lighting, suitable for YouTube thumbnail or video background.`,
        config: {
          numberOfImages: 1,
          aspectRatio: '16:9',
          outputMimeType: 'image/png',
        },
      });
      const imageData = response?.generatedImages?.[0]?.image?.imageBytes;
      if (imageData) {
        const assetsDir = path.join(cwd, 'public', 'assets');
        fs.mkdirSync(assetsDir, { recursive: true });
        const localPath = path.join(assetsDir, filename);
        fs.writeFileSync(localPath, Buffer.from(imageData, 'base64'));
        console.log(`[gemini-imagen] ✅ Saved Imagen 4 image: ${filename}`);
        return `/assets/${filename}`;
      }
    } catch (imagenErr: any) {
      const msg = imagenErr.message || '';
      if (msg.includes('paid') || msg.includes('billing') || msg.includes('upgrade')) {
        console.warn('[gemini-imagen] Imagen requires paid plan — falling back to Unsplash Source');
      } else {
        console.warn('[gemini-imagen] Imagen error:', msg.slice(0, 120));
      }
    }

    // Imagen requires a paid plan — return null so the caller falls back to Pexels
    console.warn('[gemini-imagen] No AI image available — caller will use Pexels instead');
    return null;

  } catch (err: any) {
    console.warn('[gemini-imagen] Error:', err.message?.slice(0, 200));
    return null;
  }
}


// ─── Build search query from scene ─────────────────────────────────────────

export function buildSearchQuery(scene: SceneItem, topic: string): string {
  // Prefer visualCue over narrativeText (more specific to the visual)
  const base = scene.visualCue || scene.narrativeText || topic;
  // Strip quotes and extra punctuation, keep it clean for Pexels
  return base.replace(/["""'']/g, '').replace(/\s+/g, ' ').trim().slice(0, 80);
}

export function buildImagenPrompt(scene: SceneItem, topic: string): string {
  const base = scene.visualCue || scene.narrativeText || topic;
  const style = scene.sceneType === 'hook'
    ? 'dramatic, high contrast, attention-grabbing'
    : scene.sceneType === 'revelation'
    ? 'mysterious, cinematic, dramatic reveal'
    : scene.sceneType === 'stat'
    ? 'data visualization, technology, modern infographic style'
    : 'photojournalistic, documentary style';
  return `${base}. Style: ${style}. Topic context: ${topic}`;
}

// ─── Main: Auto-assign assets to scenes ────────────────────────────────────

export interface AssetFetchResult {
  sceneIndex: number;
  assetUrl: string | null;
  assetType: 'image' | 'video';
  source: 'pexels-photo' | 'pexels-video' | 'gemini-generated' | 'failed';
  error?: string;
}

/**
 * Fetches assets for scenes that don't already have one.
 * Uses Pexels for photos/videos, Gemini for AI-generated images.
 */
export async function autoFetchSceneAssets(
  scenes: SceneItem[],
  topic: string,
  options: {
    pexelsApiKey: string;
    geminiApiKey: string;
    cwd: string;
    videoFormat?: string;
    onProgress?: (sceneIndex: number, status: string) => void;
  }
): Promise<AssetFetchResult[]> {
  const { pexelsApiKey, geminiApiKey, cwd, videoFormat = 'landscape', onProgress } = options;
  const orientation = videoFormat.includes('9:16') ? 'portrait' : 'landscape';
  const results: AssetFetchResult[] = [];

  for (const scene of scenes) {
    const i = scene.index;

    // Skip scenes that already have an asset
    if (scene.assetUrl && scene.assetType !== 'none') {
      results.push({ sceneIndex: i, assetUrl: scene.assetUrl, assetType: scene.assetType as 'image', source: 'pexels-photo' });
      continue;
    }

    const query = buildSearchQuery(scene, topic);
    const timestamp = Date.now();
    const safeQuery = query.slice(0, 20).replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();
    onProgress?.(i, `Fetching asset for scene ${i + 1}...`);

    // Strategy: hook/revelation → Gemini generated; stat → Pexels video; rest → Pexels photo
    const strategy: 'generate' | 'pexels-video' | 'pexels-photo' =
      (scene.sceneType === 'hook' || scene.sceneType === 'revelation') ? 'generate'
      : scene.sceneType === 'stat' ? 'pexels-video'
      : 'pexels-photo';

    let assetUrl: string | null = null;
    let source: AssetFetchResult['source'] = 'failed';
    let assetType: 'image' | 'video' = 'image';

    try {
      if (strategy === 'generate') {
        // Try Gemini Imagen first
        const prompt = buildImagenPrompt(scene, topic);
        const filename = `ai_gen_scene${i}_${timestamp}.png`;
        assetUrl = await generateImageWithGemini(prompt, geminiApiKey, filename, cwd);
        if (assetUrl) { source = 'gemini-generated'; assetType = 'image'; }
      }

      if (!assetUrl && strategy === 'pexels-video') {
        // Try Pexels video
        const result = await searchPexelsVideo(query, pexelsApiKey, orientation);
        if (result) {
          const ext = result.url.includes('.mp4') ? 'mp4' : 'mp4';
          const filename = `pexels_vid_${safeQuery}_${timestamp}.${ext}`;
          assetUrl = await downloadToPublicAssets(result.url, filename, cwd);
          if (assetUrl) { source = 'pexels-video'; assetType = 'video'; }
        }
      }

      if (!assetUrl) {
        // Fall back to Pexels photo
        const result = await searchPexelsPhoto(query, pexelsApiKey, orientation);
        if (result) {
          const filename = `pexels_img_${safeQuery}_${timestamp}.jpg`;
          assetUrl = await downloadToPublicAssets(result.url, filename, cwd);
          if (assetUrl) { source = 'pexels-photo'; assetType = 'image'; }
        }
      }

      if (!assetUrl && strategy !== 'generate') {
        // Last resort: Gemini generate
        const prompt = buildImagenPrompt(scene, topic);
        const filename = `ai_gen_fb_scene${i}_${timestamp}.png`;
        assetUrl = await generateImageWithGemini(prompt, geminiApiKey, filename, cwd);
        if (assetUrl) { source = 'gemini-generated'; assetType = 'image'; }
      }

      results.push({ sceneIndex: i, assetUrl, assetType, source });
      onProgress?.(i, assetUrl ? `✅ Scene ${i + 1}: ${source}` : `⚠️ Scene ${i + 1}: no asset found`);
    } catch (err: any) {
      console.error(`[asset-fetcher] Scene ${i + 1} failed:`, err.message);
      results.push({ sceneIndex: i, assetUrl: null, assetType: 'image', source: 'failed', error: err.message });
      onProgress?.(i, `❌ Scene ${i + 1}: ${err.message}`);
    }
  }

  return results;
}
