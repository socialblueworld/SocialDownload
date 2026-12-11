async function testTeraBox() {
  console.log("=== Testing TeraBox ===");
  const testUrls = [
    "https://teraboxapp.com/s/1wH49b1zL_WnFpMhH36224w",
    "https://terabox.com/s/1aB2c3D4e5F6",
    "https://1024tera.com/s/1zX9yW8vU7tS"
  ];

  // Check if btch has terabox or aio
  try {
    const btch = await import("btch-downloader");
    if (btch.aio) {
      console.log("Testing btch.aio for terabox...");
      const res = await btch.aio("https://teraboxapp.com/s/1wH49b1zL_WnFpMhH36224w");
      console.log("btch.aio result:", JSON.stringify(res, null, 2));
    }
  } catch (e) {
    console.log("btch aio err:", e.message);
  }

  // Check open terabox apis
  const tbApis = [
    "https://yt-api.com/terabox?url=",
    "https://terabox-dl.qtcloud.workers.dev/api/get-info?shorturl=",
    "https://api.teraboxdownload.workers.dev/?url=",
    "https://teradownloader.com/api/get-data?url="
  ];

  for (const api of tbApis) {
    try {
      const u = api + encodeURIComponent(testUrls[0]);
      console.log("Testing:", u);
      const r = await fetch(u, {
        headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" }
      });
      console.log("Status:", r.status);
      if (r.ok) {
        const d = await r.json();
        console.log("Response:", JSON.stringify(d).substring(0, 300));
      }
    } catch (e) {
      console.log("Err:", e.message);
    }
  }
}
testTeraBox();
