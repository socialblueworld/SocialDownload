import fs from 'fs';

const filePath = 'server.ts';
let content = fs.readFileSync(filePath, 'utf8');

const replacementBlock = `      let ytDirect4K = "";
      let ytDirect1080 = "";
      let ytDirect720 = "";
      let ytDirectAudio = "";

      // Top Strategy: @pontalabs/ytdl (using savetube.me endpoints which support music videos!)
      try {
        const ponta = await import('@pontalabs/ytdl');
        const [metaRes, vid720, vid1080, audioRes] = await Promise.all([
          ponta.getVideoMetadata(trimmedUrl).catch(() => null),
          ponta.downloadVideo(trimmedUrl, 720).catch(() => null),
          ponta.downloadVideo(trimmedUrl, 1080).catch(() => null),
          ponta.downloadAudio(trimmedUrl, 320).catch(() => null)
        ]);

        if (metaRes && metaRes.status) {
           title = metaRes.title || title;
           authorName = metaRes.channelTitle || authorName;
           if (metaRes.thumbnails && metaRes.thumbnails.length > 0) {
              const bestThumb = metaRes.thumbnails.find(t => t.quality === 'maxres') || metaRes.thumbnails[metaRes.thumbnails.length - 1];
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
            if (btchRes.channel || btchRes.author) authorName = btchRes.channel || btchRes.author;
            if (btchRes.thumbnail) thumbnailUrl = btchRes.thumbnail;
          }
        } catch (btchErr) {
          // continue to fallbacks
        }
      }

      // Try OEMBED for high-accuracy metadata if needed
      if (title.startsWith("YouTube Video") || !authorName) {
        try {
          const oembedRes = await fetch(\`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=\${videoId}&format=json\`);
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
        return res.status(400).json({ success: false, error: "Failed to extract YouTube video. The video might be private, region-locked, or the server is busy.\\nPlease verify the public URL format and try again." });
      }

      const yt4KRef = createDownloadReference({
        targetUrl: ytDirect4K || ytDirect1080 || ytDirect720 || "",
        filename: \`\${cleanTitle}_4K.mp4\`,
        format: "mp4",
        mimeType: "video/mp4",
        size: isShort ? "30 - 80 MB" : "250 - 800 MB",`;

const parts = content.split('      let ytDirect4K = "";');
if (parts.length > 1) {
    const p1 = parts[0];
    const p2 = parts[1].split('      const yt4KRef = createDownloadReference({')[1];
    
    if (p2) {
       fs.writeFileSync(filePath, p1 + replacementBlock + '\n' + p2);
       console.log('Replaced successfully');
    } else {
       console.error('Could not find end split point');
    }
} else {
    console.error('Could not find start split point');
}
