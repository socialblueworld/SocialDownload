async function testPackages() {
  console.log("=== Testing btch-downloader ===");
  try {
    const btch = await import("btch-downloader");
    console.log("btch exports:", Object.keys(btch));
    if (btch.igdl) {
      console.log("Calling btch.igdl for Instagram...");
      const igRes = await btch.igdl("https://www.instagram.com/reel/DcJa2nKo4UC/");
      console.log("btch.igdl result:", JSON.stringify(igRes, null, 2));
    }
    if (btch.youtube) {
      console.log("Calling btch.youtube for YouTube...");
      const ytRes = await btch.youtube("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
      console.log("btch.youtube result:", JSON.stringify(ytRes, null, 2));
    }
  } catch (e) {
    console.error("btch error:", e);
  }

  console.log("\n=== Testing @jerrycoder/instagram-api ===");
  try {
    const jc = await import("@jerrycoder/instagram-api");
    console.log("jerrycoder exports:", Object.keys(jc));
    const fn = jc.default || jc.instagram || jc.igdl || jc;
    if (typeof fn === "function") {
      const res = await fn("https://www.instagram.com/reel/DcJa2nKo4UC/");
      console.log("jerrycoder result:", JSON.stringify(res, null, 2));
    }
  } catch (e) {
    console.error("jerrycoder error:", e);
  }
}
testPackages();
