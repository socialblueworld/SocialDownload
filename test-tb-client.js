async function testTeraBoxClient() {
  try {
    const { TeraBoxApp } = await import("terabox-api");
    const client = new TeraBoxApp();
    const shortcode = "1wH49b1zL_WnFpMhH36224w";
    console.log("Testing client.shortUrlInfo...");
    const info = await client.shortUrlInfo(shortcode);
    console.log("shortUrlInfo:", JSON.stringify(info, null, 2));
    
    console.log("Testing client.shortUrlList...");
    const list = await client.shortUrlList(shortcode);
    console.log("shortUrlList:", JSON.stringify(list, null, 2));
  } catch (e) {
    console.error("TeraBox client err:", e);
  }
}
testTeraBoxClient();
