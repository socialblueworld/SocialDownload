async function testTbApi() {
  try {
    const tb = await import("terabox-api");
    console.log("terabox-api exports:", Object.keys(tb));
    const fn = tb.default || tb.getDownloadLink || tb.terabox || tb;
    console.log("type:", typeof fn);
  } catch (e) {
    console.error("tb error:", e);
  }
}
testTbApi();
