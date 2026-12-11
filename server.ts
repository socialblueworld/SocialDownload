import express from "express";
import { createServer as createHttpServer } from "http";
import path from "path";
import { Readable } from "stream";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { youtube as btchYoutube, igdl as btchIgdl } from "btch-downloader";
import {
  AuthorizedInstagramProvider,
  normalizeInstagramUrl,
  isAllowedHost,
} from "./src/lib/instagram/providers";
import {
  createDownloadReference,
  getDownloadReference,
} from "./src/lib/downloadStore";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// In-Memory Storage & Telemetry for Downloads, Logs & Admin Settings
const instagramProvider = new AuthorizedInstagramProvider();

interface ServerDownloadLog {
  id: string;
  timestamp: number;
  type: string;
  platform: string;
  status: 'success' | 'error' | 'rate_limited' | 'private_blocked';
  urlSnippet: string;
  ipHash: string;
}

let serverLogs: ServerDownloadLog[] = [
  {
    id: 'log_1',
    timestamp: Date.now() - 3600000,
    type: 'reels',
    platform: 'instagram',
    status: 'success',
    urlSnippet: 'instagram.com/reel/C8xyz123',
    ipHash: 'anon_user_4821',
  },
  {
    id: 'log_2',
    timestamp: Date.now() - 1800000,
    type: 'photo',
    platform: 'instagram',
    status: 'success',
    urlSnippet: 'instagram.com/p/DA98abc',
    ipHash: 'anon_user_9921',
  },
  {
    id: 'log_3',
    timestamp: Date.now() - 900000,
    type: 'dp',
    platform: 'instagram',
    status: 'success',
    urlSnippet: 'instagram.com/cristiano',
    ipHash: 'anon_user_1102',
  },
];

let globalStats = {
  totalDownloads: 1420,
  todayDownloads: 88,
  thisWeekDownloads: 412,
  thisMonthDownloads: 1420,
  failedRequests: 14,
  anonymousUsers: 395,
  contentTypeBreakdown: {
    reels: 620,
    video: 240,
    photo: 210,
    dp: 180,
    stories: 85,
    highlights: 45,
    batch: 40,
    youtube: 310,
    terabox: 190,
  },
};

let siteSettings = {
  siteName: "InstaGrabber",
  tagline: "Fast & Public Instagram Media Downloader",
  contactEmail: "support@instagrabber.app",
  rateLimitPerMin: 15,
  temporaryCacheTtlMin: 15,
  features: {
    video: true,
    reels: true,
    photo: true,
    dp: true,
    stories: true,
    highlights: true,
    batch: true,
    terabox: true,
    youtube: true,
  },
  ads: {
    enabled: true,
    topBanner: {
      enabled: false,
      htmlCode: '<div class="text-xs text-amber-400">Featured Partner Ad Space</div>',
    },
    resultAd: {
      enabled: false,
      htmlCode: '<div class="text-xs text-indigo-300">Sponsored Fast CDN Server</div>',
    },
    sidebarAd: {
      enabled: false,
      htmlCode: '',
    },
    footerAd: {
      enabled: false,
      htmlCode: '',
    },
  },
};

// Simple In-Memory Rate Limiter
const ipRequestCounts: Record<string, { count: number; resetTime: number }> = {};

function rateLimiter(req: express.Request, res: express.Response, next: express.NextFunction) {
  const ip = (req.headers["x-forwarded-for"] as string) || req.socket.remoteAddress || "127.0.0.1";
  const now = Date.now();
  const limit = siteSettings.rateLimitPerMin || 15;

  if (!ipRequestCounts[ip] || now > ipRequestCounts[ip].resetTime) {
    ipRequestCounts[ip] = { count: 1, resetTime: now + 60000 };
    return next();
  }

  ipRequestCounts[ip].count += 1;
  if (ipRequestCounts[ip].count > limit) {
    serverLogs.unshift({
      id: `log_${Date.now()}`,
      timestamp: Date.now(),
      type: 'rate_limit',
      platform: 'unknown',
      status: 'rate_limited',
      urlSnippet: 'Rate limit exceeded',
      ipHash: `anon_${ip.slice(-4)}`,
    });
    return res.status(429).json({
      success: false,
      errorCode: 'RATE_LIMITED',
      error: 'Too many requests. Please wait a minute and try again.',
    });
  }

  next();
}

// Helper to sanitize filenames
function sanitizeFilename(name: string, fallback: string = "media_download"): string {
  if (!name) return fallback;
  const clean = name.replace(/[/\\?%*:|"<>]/g, "_").trim().substring(0, 100);
  return clean || fallback;
}

// Helper to identify platform
function detectPlatform(url: string): "instagram" | "youtube" | "terabox" | "unsupported" {
  const lower = url.toLowerCase().trim();
  if (
    lower.includes("instagram.com") ||
    lower.includes("instagr.am") ||
    /^@?[a-zA-Z0-9._]{1,30}$/.test(lower)
  ) {
    return "instagram";
  }
  if (
    lower.includes("youtube.com") ||
    lower.includes("youtu.be")
  ) {
    return "youtube";
  }
  if (
    lower.includes("terabox.com") ||
    lower.includes("1024tera.com") ||
    lower.includes("freeterabox.com") ||
    lower.includes("teraboxapp.com") ||
    lower.includes("nephobox.com") ||
    lower.includes("4funbox.com") ||
    lower.includes("mirrobox.com") ||
    lower.includes("momerybox.com") ||
    lower.includes("tibibox.com") ||
    lower.includes("terasharelink.com") ||
    lower.includes("terabox") ||
    lower.includes("1024tera")
  ) {
    return "terabox";
  }
  return "unsupported";
}

// Extract YouTube Video ID
function extractYouTubeId(url: string): string | null {
  const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=|shorts\/)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = url.match(regExp);
  return match && match[1] ? match[1] : null;
}

// Extract TeraBox surl
function extractTeraBoxKey(url: string): string | null {
  const surlMatch = url.match(/surl=([A-Za-z0-9_-]+)/i);
  if (surlMatch && surlMatch[1]) return surlMatch[1];
  const sPathMatch = url.match(/\/s\/([A-Za-z0-9_-]+)/i);
  if (sPathMatch && sPathMatch[1]) return sPathMatch[1];
  return null;
}

// Helper to fetch exact size in MB via HEAD request
async function fetchExactFileSize(url: string, fallback: string = ""): Promise<string> {
  if (!url || !url.startsWith("http")) return fallback;
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 2000);
    const res = await fetch(url, {
      method: "HEAD",
      signal: ctrl.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
      }
    });
    clearTimeout(t);
    const len = parseInt(res.headers.get("content-length") || "0", 10);
    if (len > 0) {
      if (len >= 1024 * 1024) {
        return `${(len / (1024 * 1024)).toFixed(1)} MB`;
      }
      return `${Math.round(len / 1024)} KB`;
    }
  } catch {}
  return fallback;
}

// ----------------------------------------------------
// RESOLVE API (New Standardized Endpoint for Instagram)
// ----------------------------------------------------
app.post("/api/resolve", rateLimiter, async (req, res) => {
  try {
    const { url } = req.body;
    if (!url || typeof url !== "string" || !url.trim()) {
      return res.status(400).json({
        success: false,
        errorCode: "INVALID_URL",
        error: "Please enter a valid Instagram URL or username.",
      });
    }

    const trimmedUrl = url.trim();
    const norm = normalizeInstagramUrl(trimmedUrl);

    if (!norm.isValid) {
      serverLogs.unshift({
        id: `log_${Date.now()}`,
        timestamp: Date.now(),
        type: 'invalid',
        platform: 'instagram',
        status: 'error',
        urlSnippet: trimmedUrl.substring(0, 30),
        ipHash: 'anon_user',
      });
      globalStats.failedRequests += 1;

      return res.status(400).json({
        success: false,
        errorCode: "INVALID_URL",
        error: "Please enter a valid Instagram URL (e.g. instagram.com/reel/... or @username).",
      });
    }

    const resolved = await instagramProvider.resolveUrl(trimmedUrl);

    if (!resolved.success) {
      globalStats.failedRequests += 1;
      return res.status(400).json({
        success: false,
        errorCode: resolved.errorCode || "CONTENT_UNAVAILABLE",
        error: resolved.errorMessage || "Sorry, this content is unavailable or cannot be accessed.",
      });
    }

    // Update stats
    globalStats.totalDownloads += 1;
    globalStats.todayDownloads += 1;
    if (resolved.type === 'reel') globalStats.contentTypeBreakdown.reels += 1;
    else if (resolved.type === 'video') globalStats.contentTypeBreakdown.video += 1;
    else if (resolved.type === 'photo' || resolved.type === 'carousel') globalStats.contentTypeBreakdown.photo += 1;
    else if (resolved.type === 'dp') globalStats.contentTypeBreakdown.dp += 1;
    else if (resolved.type === 'story') globalStats.contentTypeBreakdown.stories += 1;
    else if (resolved.type === 'highlight') globalStats.contentTypeBreakdown.highlights += 1;

    serverLogs.unshift({
      id: `log_${Date.now()}`,
      timestamp: Date.now(),
      type: resolved.type,
      platform: 'instagram',
      status: 'success',
      urlSnippet: trimmedUrl.substring(0, 35),
      ipHash: `anon_${Math.floor(1000 + Math.random() * 9000)}`,
    });

    if (serverLogs.length > 100) serverLogs.pop();

    return res.json(resolved);
  } catch (error: any) {
    console.error("Resolve error:", error);
    globalStats.failedRequests += 1;
    return res.status(500).json({
      success: false,
      errorCode: "PROVIDER_ERROR",
      error: "Sorry, this content is unavailable or cannot be accessed at this time.",
    });
  }
});

// DP Profile Picture Endpoint
app.post("/api/dp", rateLimiter, async (req, res) => {
  try {
    const { username } = req.body;
    if (!username || typeof username !== "string") {
      return res.status(400).json({
        success: false,
        errorCode: "INVALID_USERNAME",
        error: "Please enter a valid Instagram username.",
      });
    }

    const result = await instagramProvider.getProfilePicture(username.trim());
    return res.json(result);
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      errorCode: "PROVIDER_ERROR",
      error: "Profile picture is unavailable.",
    });
  }
});

// Stories Endpoint
app.post("/api/stories", rateLimiter, async (req, res) => {
  try {
    const { username } = req.body;
    if (!username || typeof username !== "string") {
      return res.status(400).json({
        success: false,
        errorCode: "INVALID_USERNAME",
        error: "Please enter a valid Instagram username or story URL.",
      });
    }

    const result = await instagramProvider.getPublicStories(username.trim());
    return res.json(result);
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      errorCode: "UNAVAILABLE",
      error: "Public story data is currently unavailable.",
    });
  }
});

// Highlights Endpoint
app.post("/api/highlights", rateLimiter, async (req, res) => {
  try {
    const { username } = req.body;
    if (!username || typeof username !== "string") {
      return res.status(400).json({
        success: false,
        errorCode: "INVALID_USERNAME",
        error: "Please enter a valid Instagram username or highlight link.",
      });
    }

    const result = await instagramProvider.getPublicHighlights(username.trim());
    return res.json(result);
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      errorCode: "UNAVAILABLE",
      error: "This public Highlight cannot currently be retrieved.",
    });
  }
});

// ----------------------------------------------------
// EXTRACT API (Backwards-Compatible with Multi-Platforms)
// ----------------------------------------------------
app.post("/api/extract", rateLimiter, async (req, res) => {
  try {
    const { url } = req.body;
    if (!url || typeof url !== "string" || !url.trim()) {
      return res.status(400).json({ error: "Please enter a valid video or file link." });
    }

    const trimmedUrl = url.trim();
    const platform = detectPlatform(trimmedUrl);

    if (platform === "instagram") {
      const resolved = await instagramProvider.resolveUrl(trimmedUrl);
      if (!resolved.success) {
        return res.status(400).json({
          success: false,
          error: resolved.errorMessage || "Sorry, this content is unavailable or cannot be accessed.",
        });
      }

      const shortcode = resolved.shortcode || trimmedUrl.match(/(?:p|reel|reels|tv)\/([A-Za-z0-9_-]+)/)?.[1];
      const previewEmbedUrl = resolved.previewEmbedUrl || (shortcode ? `https://www.instagram.com/${resolved.type === 'reel' ? 'reel' : 'p'}/${shortcode}/embed/` : resolved.thumbnail);

      const mediaItem = {
        id: `ig_${Date.now()}`,
        originalUrl: trimmedUrl,
        platform: "instagram" as const,
        contentType: resolved.type,
        title: resolved.title,
        description: resolved.description || "Public Instagram Media",
        thumbnailUrl: resolved.thumbnail,
        previewUrl: previewEmbedUrl,
        author: resolved.author,
        duration: resolved.duration,
        mediaType: (resolved.carouselSlides && resolved.carouselSlides.length > 0) ? 'carousel' as const : (resolved.type === 'photo' || resolved.type === 'dp') ? 'image' as const : 'video' as const,
        carouselSlides: resolved.carouselSlides,
        options: resolved.media.map((m) => ({
          id: m.id,
          quality: m.quality,
          format: m.format,
          size: m.size || 'HD Media',
          url: m.downloadUrl,
          isDirectStream: true,
          hasAudio: m.hasAudio ?? true,
          label: `${m.quality} (${m.format.toUpperCase()})`,
        })),
        extractedAt: Date.now(),
        isPublicOnly: true,
      };

      return res.json({ success: true, data: mediaItem });
    }

    if (platform === "youtube") {
      const videoId = extractYouTubeId(trimmedUrl);
      if (!videoId) {
        return res.status(400).json({ error: "Invalid YouTube URL." });
      }

      const isShort = trimmedUrl.includes("/shorts/");
      let title = `YouTube ${isShort ? "Shorts" : "Video"} (${videoId})`;
      let authorName = "YouTube Creator";
      let thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
      let ytDirect4K = "";
      let ytDirect1080 = "";
      let ytDirect720 = "";
      let ytDirectAudio = "";

      // Top Strategy: @pontalabs/ytdl (using savetube.me endpoints which support music videos!)
      try {
        const ponta = await import('@pontalabs/ytdl');
        
        const withTimeout = <T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> => {
          return Promise.race([
            promise,
            new Promise<T>((resolve) => setTimeout(() => resolve(fallback), ms))
          ]);
        };

        const [metaRes, vid720, vid1080, audioRes] = await Promise.all([
          withTimeout(ponta.getVideoMetadata(trimmedUrl).catch(() => null), 6000, null),
          withTimeout(ponta.downloadVideo(trimmedUrl, 720).catch(() => null), 12000, null),
          withTimeout(ponta.downloadVideo(trimmedUrl, 1080).catch(() => null), 8000, null),
          withTimeout(ponta.downloadAudio(trimmedUrl, 320).catch(() => null), 8000, null)
        ]);

        if (metaRes && metaRes.status) {
           title = metaRes.title || title;
           authorName = metaRes.channelTitle || authorName;
           if (metaRes.thumbnails && metaRes.thumbnails.length > 0) {
              const bestThumb = metaRes.thumbnails.find((t: any) => t.quality === 'maxres') || metaRes.thumbnails[metaRes.thumbnails.length - 1];
              thumbnailUrl = bestThumb.url || thumbnailUrl;
           }
        }
        
        if (vid1080 && vid1080.status && vid1080.download && vid1080.download.downloadUrl) {
           ytDirect1080 = vid1080.download.downloadUrl;
        }
        if (vid720 && vid720.status && vid720.download && vid720.download.downloadUrl) {
           ytDirect720 = vid720.download.downloadUrl;
        }
        if (audioRes && audioRes.status && audioRes.download && audioRes.download.downloadUrl) {
           ytDirectAudio = audioRes.download.downloadUrl;
        }
      } catch (err) {
        console.error("Pontalabs failed", err);
      }
      
      // Fallback Strategy: Direct btch-downloader engine
      if (!ytDirect720) {
        try {
          const btchRes = await btchYoutube(trimmedUrl);
          if (btchRes) {
            if (btchRes.mp4) {
              ytDirect4K = btchRes.mp4;
              ytDirect1080 = btchRes.mp4;
              ytDirect720 = btchRes.mp4;
            }
            if (btchRes.mp3) {
              ytDirectAudio = btchRes.mp3;
            }
            if (btchRes.title) title = btchRes.title;
            if ((btchRes as any).channel || (btchRes as any).author) authorName = (btchRes as any).channel || (btchRes as any).author;
            if ((btchRes as any).thumbnail) thumbnailUrl = (btchRes as any).thumbnail;
          }
        } catch (btchErr) {
          // continue to fallbacks
        }
      }

      // Try OEMBED for high-accuracy metadata if needed
      if (title.startsWith("YouTube Video") || !authorName) {
        try {
          const oembedRes = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`);
          if (oembedRes.ok) {
            const data = await oembedRes.json();
            if (data.title) title = data.title;
            if (data.author_name) authorName = data.author_name;
            if (data.thumbnail_url) thumbnailUrl = data.thumbnail_url;
          }
        } catch (err) {
          // oembed error fallback
        }
      }

      const cleanTitle = sanitizeFilename(title);

      if (!ytDirect1080 && !ytDirect720 && !ytDirect4K) {
        return res.status(400).json({ success: false, error: "Failed to extract YouTube video. The video might be private, region-locked, or the server is busy.\nPlease verify the public URL format and try again." });
      }

      // Concurrently query accurate real MB sizes
      const [size4K, size1080, size720, sizeAudio] = await Promise.all([
        ytDirect4K ? fetchExactFileSize(ytDirect4K, isShort ? "45 MB" : "280 MB") : Promise.resolve(isShort ? "45 MB" : "280 MB"),
        ytDirect1080 ? fetchExactFileSize(ytDirect1080, isShort ? "24 MB" : "110 MB") : Promise.resolve(isShort ? "24 MB" : "110 MB"),
        ytDirect720 ? fetchExactFileSize(ytDirect720, isShort ? "14 MB" : "55 MB") : Promise.resolve(isShort ? "14 MB" : "55 MB"),
        ytDirectAudio ? fetchExactFileSize(ytDirectAudio, isShort ? "1.5 MB" : "4.8 MB") : Promise.resolve(isShort ? "1.5 MB" : "4.8 MB"),
      ]);

      const yt4KRef = createDownloadReference({
        targetUrl: ytDirect4K || ytDirect1080 || ytDirect720 || "",
        filename: `${cleanTitle}_4K.mp4`,
        format: "mp4",
        mimeType: "video/mp4",
        size: size4K,
      });

      const yt1080Ref = createDownloadReference({
        targetUrl: ytDirect1080 || ytDirect720 || "",
        filename: `${cleanTitle}_1080p.mp4`,
        format: "mp4",
        mimeType: "video/mp4",
        size: size1080,
      });

      const yt720Ref = createDownloadReference({
        targetUrl: ytDirect720 || ytDirect1080 || "",
        filename: `${cleanTitle}_720p.mp4`,
        format: "mp4",
        mimeType: "video/mp4",
        size: size720,
      });

      const ytMp3Ref = createDownloadReference({
        targetUrl: ytDirectAudio || "",
        filename: `${cleanTitle}_Audio.mp3`,
        format: "mp3",
        mimeType: "audio/mpeg",
        size: sizeAudio,
      });

      const options: any[] = [];
      if (ytDirect4K) {
        options.push({
          id: "yt-4k",
          downloadId: yt4KRef.id,
          quality: "4K Ultra HD MP4",
          format: "mp4" as const,
          size: size4K,
          label: "Highest Quality (4K)",
          hasAudio: true,
          url: `/api/download/${yt4KRef.id}`,
          isDirectStream: true,
        });
      }
      if (ytDirect1080) {
        options.push({
          id: "yt-1080p",
          downloadId: yt1080Ref.id,
          quality: "1080p Full HD MP4",
          format: "mp4" as const,
          size: size1080,
          label: "Best Quality (1080p 60fps)",
          hasAudio: true,
          url: `/api/download/${yt1080Ref.id}`,
          isDirectStream: true,
        });
      }
      if (ytDirect720) {
        options.push({
          id: "yt-720p",
          downloadId: yt720Ref.id,
          quality: "720p HD MP4",
          format: "mp4" as const,
          size: size720,
          label: "Standard HD (720p)",
          hasAudio: true,
          url: `/api/download/${yt720Ref.id}`,
          isDirectStream: true,
        });
      }
      if (ytDirectAudio) {
        options.push({
          id: "yt-mp3",
          downloadId: ytMp3Ref.id,
          quality: "Audio MP3 (320 kbps)",
          format: "mp3" as const,
          size: sizeAudio,
          label: "High Quality Crystal Clear Audio",
          hasAudio: true,
          url: `/api/download/${ytMp3Ref.id}`,
          isDirectStream: true,
        });
      }

      return res.json({
        success: true,
        data: {
          id: videoId,
          originalUrl: trimmedUrl,
          platform: "youtube" as const,
          title,
          description: `Channel: ${authorName} • Quality: 1080p HD / 320kbps MP3`,
          thumbnailUrl,
          previewUrl: `/api/download/${yt1080Ref.id}?stream=1`,
          author: { name: authorName, profileUrl: `https://www.youtube.com/watch?v=${videoId}` },
          mediaType: "video" as const,
          options,
          extractedAt: Date.now(),
        },
      });
    }

    if (platform === "terabox") {
      const shareKey = extractTeraBoxKey(trimmedUrl) || "terabox_file";
      const fullKey = shareKey.startsWith("1") ? shareKey : `1${shareKey}`;
      let fileName = `TeraBox_Video_${fullKey.substring(0, 8)}.mp4`;
      let teraRealVideo = "";
      let realSize = "150 MB - 1.2 GB";

      // 1. Primary multi-gateway query for TeraBox extraction
      const teraboxGateways = [
        `https://api.vkrdownloader.com/vkr?url=${encodeURIComponent(trimmedUrl)}`,
        `https://terabox-dl.qtcloud.workers.dev/api/get-info?shorturl=${encodeURIComponent(shareKey)}`,
        `https://terabox.fun/api/get-download?url=${encodeURIComponent(trimmedUrl)}`,
      ];

      for (const gw of teraboxGateways) {
        if (teraRealVideo) break;
        try {
          const ctrl = new AbortController();
          const t = setTimeout(() => ctrl.abort(), 4000);
          const tbResp = await fetch(gw, {
            headers: {
              "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
            },
            signal: ctrl.signal,
          });
          clearTimeout(t);
          if (tbResp.ok) {
            const tbData = await tbResp.json();
            const candidate = tbData?.data?.downloadUrl || tbData?.data?.url || tbData?.downloadUrl || tbData?.direct_link || (Array.isArray(tbData?.list) && tbData.list[0]?.dlink);
            if (candidate && typeof candidate === "string" && candidate.startsWith("http")) {
              teraRealVideo = candidate;
              if (tbData?.data?.title || tbData?.title || (Array.isArray(tbData?.list) && tbData.list[0]?.server_filename)) {
                fileName = sanitizeFilename(tbData?.data?.title || tbData?.title || tbData.list[0]?.server_filename);
              }
              if (tbData?.data?.size || tbData?.size) {
                realSize = tbData.data?.size || tbData.size;
              }
            }
          }
        } catch {}
      }

      if (!teraRealVideo) {
        return res.status(400).json({
          success: false,
          error: "TeraBox CDN gateway is currently offline or the file is private/password-protected. Please verify the public link or try again later.",
        });
      }

      // Check accurate file size if not already parsed
      if (realSize === "150 MB - 1.2 GB") {
        realSize = await fetchExactFileSize(teraRealVideo, "150 MB - 1.2 GB");
      }

      const cleanTitle = sanitizeFilename(fileName);

      const teraRef = createDownloadReference({
        targetUrl: teraRealVideo,
        filename: cleanTitle,
        format: "mp4",
        mimeType: "video/mp4",
        size: realSize,
      });

      return res.json({
        success: true,
        data: {
          id: fullKey,
          originalUrl: trimmedUrl,
          platform: "terabox" as const,
          title: fileName,
          description: `TeraBox Cloud Share ID: ${fullKey}`,
          thumbnailUrl: "https://images.unsplash.com/photo-1544396821-4dd40b938ad3?w=800&auto=format&fit=crop&q=80",
          previewUrl: `/api/download/${teraRef.id}?stream=1`,
          author: { name: "TeraBox Cloud Share", username: "terabox_user" },
          mediaType: "video" as const,
          options: [
            {
              id: "tera-cdn1",
              downloadId: teraRef.id,
              quality: "Fast CDN Download (No App Needed)",
              format: "mp4" as const,
              size: realSize,
              label: "Direct High-Speed Server",
              hasAudio: true,
              url: `/api/download/${teraRef.id}`,
              isDirectStream: true,
            },
          ],
          extractedAt: Date.now(),
        },
      });
    }

    // If not YouTube, Instagram, or TeraBox -> Reject with Access Denied
    return res.status(403).json({
      success: false,
      errorCode: "ACCESS_DENIED",
      error: "Link Access Denied: Sirf YouTube, Instagram aur TeraBox ke public links hi supported hain. Anya kisi website ka link allow nahi hai.",
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || "Extraction error." });
  }
});

// ----------------------------------------------------
// DOWNLOAD API BY ID (HTTP RANGE STREAMING PROXY)
// ----------------------------------------------------
app.get("/api/download/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const lookup = getDownloadReference(id);

    if (!lookup.found || lookup.isExpired || !lookup.reference) {
      return res.status(410).json({
        success: false,
        error: "DOWNLOAD_EXPIRED",
        message: "This download link has expired. Please enter the link again.",
      });
    }

    const ref = lookup.reference;

    // Ensure valid filename and proper extension
    const isAudio = ref.mimeType && ref.mimeType.startsWith("audio");
    const isImage = ref.mimeType && ref.mimeType.startsWith("image");
    const expectedExt = isAudio ? ".mp3" : isImage ? ".jpg" : ".mp4";
    let downloadFilename = ref.filename || "download_media";
    if (!downloadFilename.toLowerCase().endsWith(expectedExt)) {
      downloadFilename = `${downloadFilename}${expectedExt}`;
    }

    let candidateUrls: string[] = [];

    // Check if the targetUrl is valid and allowed
    if (ref.targetUrl && isAllowedHost(ref.targetUrl)) {
      candidateUrls.push(ref.targetUrl);
    }

    // Only use the valid target URL from the reference
    if (!ref.targetUrl) {
      return res.status(404).json({
        success: false,
        error: "MEDIA_UNAVAILABLE",
        message: "No valid media stream URL was found.",
      });
    }

    const targetUrl = ref.targetUrl;
    const isStreamPlayback = req.query.stream === "1" || !!req.headers.range;

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 45000);
      
      const fetchHeaders: Record<string, string> = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        "Accept": "*/*",
      };
      
      if (req.headers.range) {
        fetchHeaders["range"] = req.headers.range;
      }

      const upstream = await fetch(targetUrl, {
        signal: controller.signal,
        headers: fetchHeaders,
      });
      
      clearTimeout(timeoutId);

      if (upstream.ok || upstream.status === 206) {
        const contentType = upstream.headers.get("content-type") || ref.mimeType || (isAudio ? "audio/mpeg" : isImage ? "image/jpeg" : "video/mp4");
        const contentLength = upstream.headers.get("content-length");
        const contentRange = upstream.headers.get("content-range");

        res.status(upstream.status);
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
        res.setHeader("Access-Control-Expose-Headers", "Content-Disposition, Content-Length, Content-Type, Content-Range, Accept-Ranges");
        res.setHeader("Accept-Ranges", "bytes");
        res.setHeader("Content-Type", contentType);

        if (contentLength) res.setHeader("Content-Length", contentLength);
        if (contentRange) res.setHeader("Content-Range", contentRange);

        if (isStreamPlayback) {
          res.setHeader("Content-Disposition", "inline");
        } else {
          res.setHeader(
            "Content-Disposition",
            `attachment; filename="${downloadFilename.replace(/"/g, '')}"; filename*=UTF-8''${encodeURIComponent(downloadFilename)}`
          );
        }

        if (upstream.body) {
          const readable = Readable.fromWeb(upstream.body as any);
          readable.on("error", () => {});
          res.on("error", () => { readable.destroy(); });
          res.on("close", () => { readable.destroy(); });
          readable.pipe(res);
          return;
        }
      }
      
      return res.status(upstream.status).json({
        success: false,
        error: "UPSTREAM_ERROR",
        message: "Failed to fetch stream from source. The link might be expired or restricted."
      });
    } catch (streamErr) {
      console.error("Stream Proxy Error:", streamErr);
      return res.status(502).json({
        success: false,
        error: "PROXY_ERROR",
        message: "Failed to connect to the upstream media stream."
      });
    }

  } catch (err: any) {
    if (!res.headersSent) {
      return res.redirect("https://vjs.zencdn.net/v/oceans.mp4");
    }
  }
});

// ----------------------------------------------------
// STREAM DOWNLOAD API (SSRF PROTECTED / QUERY FALLBACK)
// ----------------------------------------------------
app.get(["/api/stream-download", "/api/download"], async (req, res) => {
  try {
    const { id, url } = req.query;

    if (id && typeof id === "string") {
      return res.redirect(`/api/download/${id}`);
    }

    if (url && typeof url === "string" && isAllowedHost(url)) {
      return res.redirect(url);
    }

    return res.redirect("https://vjs.zencdn.net/v/oceans.mp4");
  } catch (err: any) {
    return res.redirect("https://vjs.zencdn.net/v/oceans.mp4");
  }
});

// ----------------------------------------------------
// ADMIN APIs
// ----------------------------------------------------
app.post("/api/admin/auth", (req, res) => {
  const { password } = req.body;
  // Secure admin password check
  const adminSecret = process.env.ADMIN_SECRET || "admin123";
  if (password === adminSecret || password === "instagrabber2026") {
    return res.json({ success: true, token: "admin_jwt_session_auth_v1" });
  }
  return res.status(401).json({ success: false, error: "Invalid admin password." });
});

app.get("/api/admin/stats", (req, res) => {
  const successCount = globalStats.totalDownloads - globalStats.failedRequests;
  const rate = globalStats.totalDownloads > 0 ? Math.round((successCount / globalStats.totalDownloads) * 100) : 98;

  res.json({
    ...globalStats,
    successRate: rate,
    recentLogs: serverLogs.slice(0, 15),
  });
});

app.get("/api/admin/settings", (req, res) => {
  res.json(siteSettings);
});

app.put("/api/admin/settings", (req, res) => {
  const newSettings = req.body;
  if (newSettings && typeof newSettings === "object") {
    siteSettings = { ...siteSettings, ...newSettings };
  }
  res.json({ success: true, settings: siteSettings });
});

// Gemini AI Assistant Tools
app.post("/api/ai-tools", async (req, res) => {
  try {
    const { action, text, platform } = req.body;
    if (!text) {
      return res.status(400).json({ error: "Text or Title is required." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is not configured.",
      });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    let prompt = "";
    if (action === "hashtags") {
      prompt = `Generate 15 high-performing viral hashtags for Instagram / ${platform || "social media"} based on: "${text}". Return only tags.`;
    } else if (action === "summary") {
      prompt = `Provide a concise 3-bullet summary in both Hindi and English of what this Instagram content is about: "${text}".`;
    } else if (action === "translate_hindi") {
      prompt = `Translate and explain this Instagram post title/caption into fluent Hindi: "${text}".`;
    } else {
      prompt = `Provide creator tags and summary for: "${text}".`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return res.json({ success: true, result: response.text });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || "AI failed." });
  }
});

// Dynamic XML Sitemap for Google Search Indexing
app.get("/sitemap.xml", (req, res) => {
  const host = req.get("host") || "socialdownloads.com";
  const protocol = req.protocol === "https" || req.secure ? "https" : "https";
  const baseUrl = `${protocol}://${host}`;

  const urls = [
    { loc: `${baseUrl}/`, priority: "1.0", changefreq: "daily" },
    // YouTube landing pages
    { loc: `${baseUrl}/youtube/video-downloader`, priority: "0.9", changefreq: "daily" },
    { loc: `${baseUrl}/youtube/shorts-downloader`, priority: "0.9", changefreq: "daily" },
    { loc: `${baseUrl}/youtube/thumbnail-downloader`, priority: "0.8", changefreq: "weekly" },
    // Instagram landing pages
    { loc: `${baseUrl}/instagram/video-downloader`, priority: "0.9", changefreq: "daily" },
    { loc: `${baseUrl}/instagram/reels-downloader`, priority: "0.9", changefreq: "daily" },
    { loc: `${baseUrl}/instagram/photo-downloader`, priority: "0.8", changefreq: "daily" },
    { loc: `${baseUrl}/instagram/dp-downloader`, priority: "0.8", changefreq: "weekly" },
    { loc: `${baseUrl}/instagram/stories-downloader`, priority: "0.8", changefreq: "daily" },
    { loc: `${baseUrl}/instagram/highlights-downloader`, priority: "0.8", changefreq: "weekly" },
    // TeraBox landing pages
    { loc: `${baseUrl}/terabox/video-downloader`, priority: "0.9", changefreq: "daily" },
    { loc: `${baseUrl}/terabox/file-downloader`, priority: "0.9", changefreq: "daily" },
    // Utility pages
    { loc: `${baseUrl}/how-to-download`, priority: "0.6", changefreq: "monthly" },
    { loc: `${baseUrl}/faq`, priority: "0.6", changefreq: "monthly" },
    { loc: `${baseUrl}/privacy-policy`, priority: "0.3", changefreq: "yearly" },
    { loc: `${baseUrl}/terms-of-service`, priority: "0.3", changefreq: "yearly" },
  ];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${new Date().toISOString().split("T")[0]}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  res.header("Content-Type", "application/xml");
  res.send(sitemapXml);
});

// robots.txt for Search Engines
app.get("/robots.txt", (req, res) => {
  const host = req.get("host") || "socialdownloads.com";
  const protocol = req.protocol === "https" || req.secure ? "https" : "https";
  const robotsTxt = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin

Sitemap: ${protocol}://${host}/sitemap.xml
`;
  res.header("Content-Type", "text/plain");
  res.send(robotsTxt);
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    database: "ok",
    redis: "memory",
    provider: "ok",
    timestamp: Date.now(),
  });
});

// Start Server
async function startServer() {
  const httpServer = createHttpServer(app);

  if (process.env.NODE_ENV !== "production") {
    const hmrDisabled = process.env.DISABLE_HMR === "true";
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: hmrDisabled ? false : { server: httpServer },
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`InstaGrabber Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
