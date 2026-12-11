async function testTeraBoxDirect() {
  const surl = "1wH49b1zL_WnFpMhH36224w";
  console.log("Testing TeraBox direct web APIs for surl:", surl);

  try {
    // 1. TeraBox share info
    const res = await fetch(`https://www.terabox.app/api/shorturlinfo?shorturl=${surl}`, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Referer": "https://www.terabox.app/",
        "Accept": "application/json"
      }
    });
    console.log("shorturlinfo status:", res.status);
    const text = await res.text();
    console.log("shorturlinfo response:", text.substring(0, 300));
  } catch (e) {
    console.log("shorturlinfo error:", e.message);
  }

  try {
    // 2. TeraBox share list
    const res2 = await fetch(`https://www.terabox.app/share/list?app_id=250528&shorturl=${surl}&root=1`, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Referer": "https://www.terabox.app/",
        "Accept": "application/json"
      }
    });
    console.log("share list status:", res2.status);
    const text2 = await res2.text();
    console.log("share list response:", text2.substring(0, 300));
  } catch (e) {
    console.log("share list error:", e.message);
  }
}
testTeraBoxDirect();
