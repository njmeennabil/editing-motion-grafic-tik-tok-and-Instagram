// Render anim.js frame by frame to JPEGs.
//   node render.mjs                -> every frame into out/frames/
//   node render.mjs --stills 1.9,5 -> only those moments into out/stills/
import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.mp4': 'video/mp4' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
}).listen(0);
const url = `http://127.0.0.1:${server.address().port}/index.html?render`;

const args = process.argv.slice(2);
const stillsArg = args.includes('--stills') ? args[args.indexOf('--stills') + 1] : null;
const WORKERS = 4;

const browser = await chromium.launch();
async function page() {
  const p = await browser.newPage({ viewport: { width: 540, height: 960 } });
  await p.goto(url); await p.evaluate(() => window.READY);
  return p;
}
const grab = (p, t, q) => p.evaluate(([t, q]) => { window.draw(t); return document.getElementById('c').toDataURL('image/jpeg', q); }, [t, q]);
const save = (file, data) => fs.writeFileSync(file, Buffer.from(data.split(',')[1], 'base64'));

if (stillsArg) {
  const dir = path.join(ROOT, 'out/stills'); fs.mkdirSync(dir, { recursive: true });
  const p = await page();
  for (const s of stillsArg.split(',')) { const t = parseFloat(s); save(path.join(dir, `t${t.toFixed(2)}.jpg`), await grab(p, t, .9)); }
} else {
  const dir = path.join(ROOT, 'out/frames'); fs.mkdirSync(dir, { recursive: true });
  const dur = await (await page()).evaluate(() => window.DUR), fps = 30, n = Math.round(dur * fps);
  let next = 0, done = 0; const t0 = Date.now();
  await Promise.all(Array.from({ length: WORKERS }, async () => {
    const p = await page();
    while (next < n) {
      const i = next++;
      save(path.join(dir, `frame_${String(i + 1).padStart(4, '0')}.jpg`), await grab(p, i / fps, .93));
      if (++done % 150 === 0) console.log(`${done}/${n} frames  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
  }));
  console.log(`done: ${n} frames`);
}
await browser.close(); server.close();
