async function test() {
  const shortcode = "DcJa2nKo4UC";
  const url = `https://www.instagram.com/reel/${shortcode}/`;

  console.log("=== Testing Instagram Embed ===");
  try {
    const resp = await fetch(`https://www.instagram.com/reel/${shortcode}/embed/captioned/`, {
      headers: {
        "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 16_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5 Mobile/15E148 Safari/604.1"
      }
    });
    const html = await resp.text();
    console.log("HTML has mp4?", html.includes(".mp4"));
    const mp4Matches = html.match(/https:[^"'\s\\]+\.mp4[^"'\s\\]*/g);
    console.log("mp4 matches:", mp4Matches ? mp4Matches.length : 0);
    if (mp4Matches) {
      mp4Matches.forEach((m, idx) => console.log(idx, m.replace(/\\u0026/g, "&").replace(/&amp;/g, "&").replace(/\\\//g, "/").substring(0, 120)));
    }
  } catch (e) {
    console.log("Embed error:", e.message);
  }

  console.log("\n=== Testing Free Video API / Scrapers ===");
  const testEndpoints = [
    {
      name: "FastDL / SnapInsta mirror",
      url: "https://api.vkrdownloader.com/vkr?url=" + encodeURIComponent(url)
    },
    {
      name: "InstaVideoSave",
      url: "https://api.reelsaver.net/api/v1/download?url=" + encodeURIComponent(url)
    },
    {
      name: "IG-API Public",
      url: "https://social-downloader.top/api/instagram?url=" + encodeURIComponent(url)
    },
    {
      name: "Cobalt instance 1",
      url: "https://api.cobalt.tools/api/json",
      method: "POST",
      body: JSON.stringify({ url, videoQuality: "1080" })
    }
  ];

  for (const ep of testEndpoints) {
    try {
      console.log("Testing:", ep.name);
      const res = await fetch(ep.url, {
        method: ep.method || "GET",
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: ep.body
      });
      console.log(ep.name, "Status:", res.status);
      if (res.ok) {
        const d = await res.json();
        console.log(ep.name, "Response preview:", JSON.stringify(d).substring(0, 300));
      }
    } catch (err) {
      console.log(ep.name, "Error:", err.message);
    }
  }
}
test();
