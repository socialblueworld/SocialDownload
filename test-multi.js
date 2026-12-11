async function testMulti() {
  const { igdl, youtube, ttdl, fbdown } = await import("btch-downloader");

  console.log("1. Testing Instagram Reel:");
  const ig = await igdl("https://www.instagram.com/reel/DcJa2nKo4UC/");
  console.log("IG result:", JSON.stringify(ig, null, 2));

  console.log("2. Testing YouTube Video:");
  const yt = await youtube("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
  console.log("YT result:", JSON.stringify(yt, null, 2));

  console.log("3. Testing YouTube Shorts:");
  const yts = await youtube("https://www.youtube.com/shorts/3j5b1d-QY2s");
  console.log("YT Shorts result:", JSON.stringify(yts, null, 2));
}
testMulti();
