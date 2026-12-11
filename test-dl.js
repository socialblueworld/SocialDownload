async function testRealDownload() {
  const { igdl, youtube } = await import("btch-downloader");
  const igRes = await igdl("https://www.instagram.com/reel/DcJa2nKo4UC/");
  const videoUrl = igRes.result?.[0]?.url;
  console.log("Extracted video URL:", videoUrl?.substring(0, 100));

  if (videoUrl) {
    const res = await fetch(videoUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
      }
    });
    console.log("Download status:", res.status);
    console.log("Content-Type:", res.headers.get("content-type"));
    console.log("Content-Length:", res.headers.get("content-length"));
    const buf = await res.arrayBuffer();
    console.log("Downloaded buffer bytes:", buf.byteLength);
  }
}
testRealDownload();
