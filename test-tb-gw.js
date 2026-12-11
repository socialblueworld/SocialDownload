async function testTeraBoxGateways() {
  const surl = "1wH49b1zL_WnFpMhH36224w";
  const fullUrl = `https://teraboxapp.com/s/${surl}`;

  const apis = [
    `https://terabox-dl.qtcloud.workers.dev/api/get-info?shorturl=${surl}`,
    `https://terabox-downloader-api.herokuapp.com/api/fetch?url=${encodeURIComponent(fullUrl)}`,
    `https://api.teraboxdownload.workers.dev/?url=${encodeURIComponent(fullUrl)}`,
    `https://teradownloader.com/api/get-data?url=${encodeURIComponent(fullUrl)}`,
    `https://terabox-api-v2.onrender.com/api/download?url=${encodeURIComponent(fullUrl)}`,
    `https://terabox-app.vercel.app/api?url=${encodeURIComponent(fullUrl)}`
  ];

  for (const api of apis) {
    try {
      console.log("Checking:", api);
      const res = await fetch(api, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        }
      });
      console.log("Status:", res.status);
      if (res.ok) {
        const d = await res.json();
        console.log("Data:", JSON.stringify(d).substring(0, 300));
      }
    } catch (e) {
      console.log("Err:", e.message);
    }
  }
}
testTeraBoxGateways();
