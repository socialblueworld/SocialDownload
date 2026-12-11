async function testCobalt() {
  const url = "https://www.instagram.com/reel/DcJa2nKo4UC/";
  const cobaltInstances = [
    "https://api.cobalt.tools",
    "https://cobalt.tools/api",
    "https://cobalt-api.kwiatekm.tokyo",
    "https://co.wuk.sh",
    "https://cobalt.api.scav.top"
  ];

  for (const inst of cobaltInstances) {
    try {
      console.log("Checking cobalt:", inst);
      const res = await fetch(`${inst.replace(/\/api$/, "")}/`, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
        },
        body: JSON.stringify({
          url: url
        })
      });
      console.log(inst, "Status:", res.status);
      const txt = await res.text();
      console.log(inst, "Body:", txt.substring(0, 300));
    } catch (e) {
      console.log(inst, "Error:", e.message);
    }
  }
}
testCobalt();
