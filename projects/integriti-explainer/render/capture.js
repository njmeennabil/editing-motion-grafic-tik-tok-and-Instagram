// node capture.js <outdir> <frame list | start:end> [jpeg]
// Renders frames of index.html to images with headless Chromium.
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

(async () => {
  const [outdir, spec, fmt = "png"] = process.argv.slice(2);
  let frames;
  if (spec.includes(":")) { const [a, b] = spec.split(":").map(Number); frames = []; for (let i = a; i < b; i++) frames.push(i); }
  else frames = spec.split(",").map(Number);
  fs.mkdirSync(outdir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  page.on("pageerror", (e) => { console.error("PAGEERROR", e.message); });
  page.on("console", (m) => { if (m.type() === "error") console.error("CONSOLE", m.text()); });
  await page.goto("file://" + path.join(__dirname, "index.html"));
  const counts = JSON.parse(fs.readFileSync(path.join(__dirname, "face_counts.json")));
  await page.evaluate((c) => window.setFaceFrames(c), counts);
  const stage = await page.$("#stage");
  const t0 = Date.now();
  for (const fr of frames) {
    await page.evaluate((f) => window.renderFrame(f), fr);
    const name = path.join(outdir, String(fr).padStart(5, "0") + (fmt === "jpeg" ? ".jpg" : ".png"));
    await stage.screenshot({ path: name, type: fmt === "jpeg" ? "jpeg" : "png", quality: fmt === "jpeg" ? 95 : undefined });
  }
  console.log(`rendered ${frames.length} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  await browser.close();
})();
