async function testYtDownload() {
  const { youtube } = await import("btch-downloader");
  const ytRes = await youtube("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
  console.log("YT Res mp4:", ytRes.mp4?.substring(0, 100));
  if (ytRes.mp4) {
    const res = await fetch(ytRes.mp4, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
      }
    });
    console.log("YT Download status:", res.status);
    console.log("YT Content-Type:", res.headers.get("content-type"));
    console.log("YT Content-Length:", res.headers.get("content-length"));
  }
}
testYtDownload();
