/* Deterministic frame renderer: window.renderFrame(frameIndex) draws that frame. */
(function () {
  const D = window.DATA, FPS = D.fps;
  const stage = document.getElementById("stage");
  const LEAD = 0.07;   // a word starts animating this long before it is spoken
  const TD = 0.3;      // scene transition duration (< 0.5 s)

  const LAYOUT = {
    L: { text: { x: 110, y: 120, w: 900, h: 840 }, ill: { cx: 1430, cy: 560, size: 800 } },
    R: { text: { x: 930, y: 120, w: 880, h: 840 }, ill: { cx: 480, cy: 560, size: 800 } },
    C: { text: { x: 140, y: 60, w: 1640, h: 400, center: true }, ill: { cx: 960, cy: 755, size: 620 } },
    FACE: { text: { x: 930, y: 140, w: 880, h: 800 }, face: { x: 150, y: 150, size: 660 } },
    ICONS: { text: { x: 140, y: 70, w: 1640, h: 220, center: true } },
    FINAL: { text: { x: 100, y: 120, w: 940, h: 840 }, ill: { cx: 1440, cy: 560, size: 900 } },
  };

  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const easeOut = (p) => 1 - Math.pow(1 - p, 3);
  const easeInOut = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const backOut = (p, s = 1.7) => 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2);
  const spring = (t, k = 9, w = 16) => (t <= 0 ? 0 : 1 - Math.exp(-k * t) * Math.cos(w * t));
  const bounceOut = (p) => { const n = 7.5625, d = 2.75;
    if (p < 1 / d) return n * p * p; if (p < 2 / d) return n * (p -= 1.5 / d) * p + 0.75;
    if (p < 2.5 / d) return n * (p -= 2.25 / d) * p + 0.9375; return n * (p -= 2.625 / d) * p + 0.984375; };
  const hash = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
  window.EASE = { clamp, easeOut, easeInOut, backOut, spring, bounceOut, hash };

  function el(tag, cls, parent) { const e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; }

  function wordSpan(w, parent) {
    const s = el("span", `w ${w.tier} c-${w.color}`, parent);
    s.textContent = w.w;
    w.el = s;
    return s;
  }

  function buildText(words, box, parent) {
    const tb = el("div", "textbox" + (box.center ? " center" : ""), parent);
    Object.assign(tb.style, { left: box.x + "px", top: box.y + "px", width: box.w + "px", height: box.h + "px" });
    words.forEach((w) => wordSpan(w, tb));
    return tb;
  }

  function fit(tb, box) {
    // largest base size (px) that fits the box
    for (let fs = 13.5; fs >= 5; fs -= 0.25) {
      tb.style.fontSize = fs + "px";
      let ok = tb.scrollHeight <= box.h + 2;
      if (ok) for (const c of tb.querySelectorAll(".w")) { if (c.offsetWidth > box.w) { ok = false; break; } }
      if (ok) return fs;
    }
    return 5;
  }

  // ------------------------------------------------------------- build scenes
  D.scenes.forEach((sc) => {
    const L = LAYOUT[sc.layout];
    sc.root = el("div", "scene bg-" + sc.bg, stage);
    sc.L = L;
    const iconWordIdx = new Set();
    if (sc.icons) sc.icons.forEach((ic) => ic.words.forEach((i) => iconWordIdx.add(i)));
    const textWords = sc.words.filter((w) => !iconWordIdx.has(w.i));
    sc.tb = buildText(textWords, L.text, sc.root);
    if (L.ill) {
      sc.illEl = el("div", "ill", sc.root);
      const s = L.ill.size;
      Object.assign(sc.illEl.style, { left: L.ill.cx - s / 2 + "px", top: L.ill.cy - s / 2 + "px", width: s + "px", height: s + "px" });
    }
    if (sc.layout === "FACE") {
      const f = L.face, spk = D.speakers[sc.spk];
      sc.face = el("div", "facecard", sc.root);
      Object.assign(sc.face.style, { left: f.x + "px", top: f.y + "px", width: f.size + "px", height: f.size + "px" });
      const fr = el("div", "frame", sc.face);
      sc.faceImg = el("img", null, fr);
      const tag = el("div", "nametag", sc.face);
      el("div", "nm", tag).textContent = spk.name;
      el("div", "rl", tag).textContent = "Penyampai " + spk.n;
    }
    if (sc.icons) {
      const n = sc.icons.length, gap = 1640 / n;
      sc.icons.forEach((ic, j) => {
        const slot = el("div", "iconslot", sc.root);
        Object.assign(slot.style, { left: 140 + gap * j + gap / 2 - 200 + "px", top: "320px", width: "400px" });
        ic.slot = slot;
        ic.disc = el("div", "disc", slot);
        const lbl = el("div", "lbl", slot);
        ic.words.forEach((i) => { const w = sc.words.find((x) => x.i === i); if (w.tier !== "small") { w.tier = "big"; if (!w.anim) w.anim = "pop"; } wordSpan(w, lbl); });
        ic.t0 = sc.words.find((x) => x.i === ic.words.find((i) => sc.words.find((x) => x.i === i).tier !== "small")).s;
      });
    }
    if (sc.layout === "FINAL") {
      sc.overlay = el("div", "ill", sc.root);
      Object.assign(sc.overlay.style, { left: 0, top: 0, width: "1920px", height: "1080px" });
    }
  });

  let fitted = false;
  function fitAll() {
    D.scenes.forEach((sc) => { sc.root.style.display = "block"; sc.fs = fit(sc.tb, sc.L.text); sc.root.style.display = "none"; });
    fitted = true;
  }

  // ------------------------------------------------------------- per frame
  function animWord(w, t, frame) {
    const e = w.el; const dt = t - (w.s - LEAD);
    if (dt < 0) { e.style.opacity = 0; e.style.transform = "scale(0.6)"; e.style.clipPath = ""; e.style.textShadow = ""; return; }
    e.style.clipPath = ""; e.style.textShadow = "";
    if (w.tier === "small") {
      const p = clamp(dt / 0.12);
      e.style.opacity = p; e.style.transform = `translateY(${(1 - easeOut(p)) * 16}px) scale(${0.8 + 0.2 * easeOut(p)})`; return;
    }
    if (w.tier === "mid") {
      const p = clamp(dt / 0.18);
      e.style.opacity = p; e.style.transform = `translateY(${(1 - easeOut(p)) * 40}px)`; return;
    }
    switch (w.anim) {
      case "slide": { const p = clamp(dt / 0.26); e.style.opacity = clamp(dt / 0.08);
        e.style.transform = `translateX(${(1 - backOut(p)) * -150}px) skewX(${(1 - p) * -12}deg)`; break; }
      case "glitch": { e.style.opacity = dt < 0.2 ? (frame % 2 ? 1 : 0.55) : 1;
        if (dt < 0.24) { const j = 1 - dt / 0.24; e.style.transform = `translate(${(hash(w.i, frame) - 0.5) * 30 * j}px,${(hash(frame, w.i) - 0.5) * 12 * j}px) skewX(${(hash(w.i + 3, frame) - 0.5) * 20 * j}deg)`;
          e.style.textShadow = `${6 * j}px 0 rgba(0,190,255,.85), ${-6 * j}px 0 rgba(255,0,90,.85)`; }
        else e.style.transform = "none"; break; }
      case "reveal": { const p = easeOut(clamp(dt / 0.24)); e.style.opacity = 1;
        e.style.clipPath = `inset(-10% ${(1 - p) * 100}% -10% 0)`; e.style.transform = `translateX(${(1 - p) * 30}px)`; break; }
      case "drop": { const p = clamp(dt / 0.38); e.style.opacity = clamp(dt / 0.06);
        e.style.transform = `translateY(${(1 - bounceOut(p)) * -170}px)`; break; }
      default: { const s = spring(dt, 10, 17); e.style.opacity = clamp(dt / 0.05);
        e.style.transform = `scale(${0.25 + 0.75 * s})`; }
    }
  }

  function transition(sc, prev, t) {
    const r = sc.root; r.style.clipPath = ""; r.style.transform = ""; r.style.opacity = 1;
    if (prev) { prev.root.style.transform = ""; prev.root.style.clipPath = ""; }
    if (!prev) return;
    const p = easeInOut(clamp((t - sc.start) / TD));
    switch (sc.trans) {
      case "wipeL": r.style.clipPath = `inset(0 ${(1 - p) * 100}% 0 0)`; break;
      case "wipeR": r.style.clipPath = `inset(0 0 0 ${(1 - p) * 100}%)`; break;
      case "wipeUp": r.style.clipPath = `inset(${(1 - p) * 100}% 0 0 0)`; break;
      case "circle": r.style.clipPath = `circle(${p * 1150}px at 50% 50%)`; break;
      case "slideL": r.style.transform = `translateX(${(1 - p) * 1920}px)`; prev.root.style.transform = `translateX(${-p * 1920}px)`; break;
      case "slideUp": r.style.transform = `translateY(${(1 - p) * 1080}px)`; prev.root.style.transform = `translateY(${-p * 400}px)`; break;
      case "zoom": r.style.transform = `scale(${1.35 - 0.35 * p})`; r.style.opacity = p; prev.root.style.transform = `scale(${1 + 0.15 * p})`; break;
    }
  }

  function drawScene(sc, t, frame, pending) {
    const lt = t - sc.start;
    sc.root.style.display = "block";
    sc.words.forEach((w) => animWord(w, t, frame));
    if (sc.illEl) {
      const p = lt - 0.05;
      const s = p <= 0 ? 0 : spring(p, 7, 13);
      const bob = Math.sin(t * 2.1 + sc.k) * 6;
      sc.illEl.style.transform = `translateY(${bob}px) scale(${s})`;
      const fn = window.ILL[sc.ill];
      sc.illEl.innerHTML = `<svg viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg">${fn ? fn(Math.max(0, lt), sc, t) : missing(sc.ill)}</svg>`;
    }
    if (sc.overlay) sc.overlay.innerHTML = `<svg viewBox="0 0 1920 1080">${window.ILL.confetti(t, sc)}</svg>`;
    if (sc.icons) sc.icons.forEach((ic) => {
      const p = t - (ic.t0 - 0.15);
      const s = p <= 0 ? 0 : spring(p, 8, 14);
      ic.disc.style.transform = `scale(${s}) rotate(${(1 - clamp(p / 0.4)) * -25}deg)`;
      ic.disc.innerHTML = `<svg viewBox="0 0 400 400" width="330" height="330">${window.ILL[ic.ill](Math.max(0, p), sc, t)}</svg>`;
    });
    if (sc.face) {
      const spk = D.speakers[sc.spk];
      const idx = clamp(frame - Math.round(spk.start * FPS), 0, sc.faceFrames - 1);
      const src = `faces/${sc.spk + 1}/${String(idx + 1).padStart(4, "0")}.jpg`;
      if (!sc.faceImg.src.endsWith(src)) { sc.faceImg.src = src; pending.push(sc.faceImg.decode().catch(() => {})); }
      const pin = t - sc.start, pout = sc.end - t;
      let s = pin <= 0 ? 0 : spring(pin, 8, 12), x = 0, y = 0, o = 1;
      if (pout < 0.45) { const q = easeInOut(1 - pout / 0.45); s *= 1 - 0.7 * q; x = -260 * q; y = 380 * q; o = 1 - q; }
      sc.face.style.transform = `translate(${x}px,${y}px) scale(${s}) rotate(${(1 - clamp(pin / 0.35)) * -6}deg)`;
      sc.face.style.opacity = o;
    }
  }

  function missing(id) { return `<rect x="100" y="100" width="600" height="600" rx="60" fill="#ddd"/><text x="400" y="420" font-size="60" text-anchor="middle">${id}</text>`; }

  let lastShown = [];
  window.renderFrame = async function (frame) {
    if (!fitted) { await document.fonts.ready; fitAll(); }
    const t = frame / FPS;
    let k = D.scenes.findIndex((s) => t >= s.start && t < s.end);
    if (k < 0) k = D.scenes.length - 1;
    const sc = D.scenes[k];
    const prev = k > 0 && t - sc.start < TD ? D.scenes[k - 1] : null;
    lastShown.forEach((s) => { if (s !== sc && s !== prev) s.root.style.display = "none"; });
    const pending = [];
    if (prev) { drawScene(prev, t, frame, pending); prev.root.style.zIndex = 1; }
    drawScene(sc, t, frame, pending); sc.root.style.zIndex = 2;
    transition(sc, prev, t);
    lastShown = [sc, prev].filter(Boolean);
    await Promise.all(pending);
    return k;
  };
  window.setFaceFrames = (counts) => D.scenes.forEach((sc) => { if (sc.face) sc.faceFrames = counts[sc.spk]; });
})();
