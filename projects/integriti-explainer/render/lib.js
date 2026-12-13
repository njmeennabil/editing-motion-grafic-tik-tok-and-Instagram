/* Flat, rounded, friendly SVG toolkit used by every illustration. */
(function () {
  const INK = "#1E2A3A";
  const C = {
    ink: INK, red: "#E63946", red2: "#C1121F", green: "#2A9D8F", green2: "#43AA8B", lime: "#90BE6D",
    yellow: "#FFC93C", gold: "#F4A300", orange: "#F77F00", blue: "#3A86FF", blue2: "#1D4ED8", sky: "#8ECAE6",
    navy: "#22305A", purple: "#7B61FF", pink: "#FF7AA2", teal: "#06A77D", brown: "#8D5A3B", grey: "#9AA5B1",
    light: "#EEF2F6", white: "#FFFFFF", cream: "#FFF4DC", money: "#4CAF6A", money2: "#2E8B57", wood: "#C68B59",
  };
  const SKIN = ["#F6D2B5", "#E9B48A", "#C98B5E", "#9A623E", "#6E4128"];
  const S = 5; // default outline width

  const f = (n) => Math.round(n * 10) / 10;
  const g = (inner, tr = "") => `<g${tr ? ` transform="${tr}"` : ""}>${inner}</g>`;
  const at = (x, y, s = 1, r = 0) => `translate(${f(x)} ${f(y)})${r ? ` rotate(${f(r)})` : ""}${s !== 1 ? ` scale(${f(s * 1000) / 1000})` : ""}`;
  const st = (fill, stroke = INK, w = S) => `fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const rect = (x, y, w, h, rx, fill, stroke = INK, sw = S) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" ${st(fill, stroke, sw)}/>`;
  const circ = (x, y, r, fill, stroke = INK, sw = S) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" ${st(fill, stroke, sw)}/>`;
  const ell = (x, y, rx, ry, fill, stroke = INK, sw = S) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" ${st(fill, stroke, sw)}/>`;
  const path = (d, fill, stroke = INK, sw = S) => `<path d="${d}" ${st(fill, stroke, sw)}/>`;
  const line = (x1, y1, x2, y2, stroke = INK, sw = S) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>`;
  const poly = (pts, fill, stroke = INK, sw = S) => `<polygon points="${pts.map((p) => f(p[0]) + "," + f(p[1])).join(" ")}" ${st(fill, stroke, sw)}/>`;
  const pl = (pts, stroke = INK, sw = S, fill = "none") => `<polyline points="${pts.map((p) => f(p[0]) + "," + f(p[1])).join(" ")}" ${st(fill, stroke, sw)}/>`;
  const shadow = (x, y, rx, ry = rx * 0.18) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="rgba(0,0,0,.13)"/>`;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const ease = (p) => 1 - Math.pow(1 - clamp(p), 3);
  const back = (p, s = 1.8) => { p = clamp(p); return 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2); };
  const spring = (t, k = 8, w = 14) => (t <= 0 ? 0 : 1 - Math.exp(-k * t) * Math.cos(w * t));
  const pop = (t, d = 0) => spring(t - d);  // scale 0 -> 1 with overshoot after delay d

  function star(x, y, r, n = 5, fill = C.yellow, stroke = INK, sw = S, ir = 0.45) {
    const pts = [];
    for (let i = 0; i < n * 2; i++) { const a = (Math.PI * i) / n - Math.PI / 2; const rr = i % 2 ? r * ir : r; pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); }
    return poly(pts, fill, stroke, sw);
  }
  const sparkle = (x, y, r, fill = C.yellow) => path(`M${x} ${y - r} Q${x + r * .18} ${y - r * .18} ${x + r} ${y} Q${x + r * .18} ${y + r * .18} ${x} ${y + r} Q${x - r * .18} ${y + r * .18} ${x - r} ${y} Q${x - r * .18} ${y - r * .18} ${x} ${y - r}Z`, fill, "none", 0);
  const check = (x, y, s = 1, col = C.teal) => g(circ(0, 0, 60, col) + pl([[-28, 2], [-8, 24], [30, -22]], "#fff", 14), at(x, y, s));
  const cross = (x, y, s = 1, col = C.red) => g(circ(0, 0, 60, col) + line(-24, -24, 24, 24, "#fff", 14) + line(24, -24, -24, 24, "#fff", 14), at(x, y, s));
  const noSign = (x, y, r, sw = 26) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${C.red}" stroke-width="${sw}"/>` + line(x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, C.red, sw);
  const qmark = (x, y, s = 1, col = C.orange) => g(`<path d="M-30 -40 Q-30 -80 5 -80 Q40 -80 40 -45 Q40 -20 10 -8 Q0 -3 0 15" fill="none" stroke="${col}" stroke-width="22" stroke-linecap="round"/>` + circ(0, 48, 13, col, "none", 0), at(x, y, s));
  function bubble(x, y, w, h, fill = "#fff", tail = "left") {
    const tx = tail === "left" ? x + w * 0.22 : x + w * 0.78; const dx = tail === "left" ? -22 : 22;
    return path(`M${x + 24} ${y} H${x + w - 24} Q${x + w} ${y} ${x + w} ${y + 24} V${y + h - 24} Q${x + w} ${y + h} ${x + w - 24} ${y + h} H${tx + 22} L${tx + dx} ${y + h + 30} L${tx - 8} ${y + h} H${x + 24} Q${x} ${y + h} ${x} ${y + h - 24} V${y + 24} Q${x} ${y} ${x + 24} ${y}Z`, fill);
  }

  // ---------------------------------------------------------------- money
  const coin = (x, y, r = 30, rot = 0, sq = 1) => g(ell(0, 0, r, r * sq, C.yellow) + ell(0, 0, r * 0.66, r * 0.66 * sq, "none", "#E39B00", 4) + (sq > 0.5 ? star(0, 0, r * 0.32, 5, "#E39B00", "none", 0) : ""), at(x, y, 1, rot));
  const note = (x, y, w = 150, rot = 0) => { const h = w * 0.5; return g(rect(-w / 2, -h / 2, w, h, 10, C.money) + rect(-w / 2 + 12, -h / 2 + 10, w - 24, h - 20, 6, "none", "#2E6B45", 3) + circ(0, 0, h * 0.24, C.lime, "#2E6B45", 3) + circ(-w * 0.32, 0, 5, "#2E6B45", "none", 0) + circ(w * 0.32, 0, 5, "#2E6B45", "none", 0), at(x, y, 1, rot)); };
  const cash = (x, y, w = 160, n = 4, rot = 0) => { let s = ""; for (let i = 0; i < n; i++) s += note(0, -i * 10, w); return g(s + rect(-14, -w * 0.25 - (n - 1) * 10 - 4, 28, w * 0.5 + (n - 1) * 10 + 8, 4, C.yellow, INK, 3), at(x, y, 1, rot)); };
  const moneyBag = (x, y, s = 1, col = "#D9A35B") => g(
    path("M-70 -40 Q-110 40 -80 90 Q-40 120 0 120 Q40 120 80 90 Q110 40 70 -40 Q40 -70 0 -70 Q-40 -70 -70 -40Z", col) +
    path("M-35 -70 L-50 -110 Q0 -95 50 -110 L35 -70Z", col) + rect(-42, -80, 84, 18, 9, "#8D5A3B") +
    circ(0, 30, 34, C.yellow) + star(0, 30, 16, 5, "#E39B00", "none", 0), at(x, y, s));

  // ---------------------------------------------------------------- person
  function arm(sx, sy, a1, a2, side, sleeve, skin, l1, l2, w, longSleeve) {
    const d = side < 0 ? -1 : 1;
    const r1 = (a1 * Math.PI) / 180, r2 = ((a1 + a2) * Math.PI) / 180;
    const ex = sx + d * Math.sin(r1) * l1, ey = sy + Math.cos(r1) * l1;
    const hx = ex + d * Math.sin(r2) * l2, hy = ey + Math.cos(r2) * l2;
    const svg = `<path d="M${f(sx)} ${f(sy)} L${f(ex)} ${f(ey)} L${f(hx)} ${f(hy)}" fill="none" stroke="${INK}" stroke-width="${w + 10}" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M${f(sx)} ${f(sy)} L${f(ex)} ${f(ey)}${longSleeve ? ` L${f(hx)} ${f(hy)}` : ""}" fill="none" stroke="${sleeve}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` +
      (longSleeve ? "" : `<path d="M${f(ex)} ${f(ey)} L${f(hx)} ${f(hy)}" fill="none" stroke="${skin}" stroke-width="${w - 4}" stroke-linecap="round"/>`) +
      circ(hx, hy, w * 0.55, skin, INK, 4);
    return { svg, hx, hy };
  }

  function face(o, t) {
    const blink = ((t * 0.9 + (o.seed || 0)) % 3.3) > 3.15;
    let s = "";
    const ex = 19, ey = -4;
    if (o.glasses) s += circ(-ex, ey, 15, "rgba(255,255,255,.35)", INK, 4) + circ(ex, ey, 15, "rgba(255,255,255,.35)", INK, 4) + line(-4, ey, 4, ey, INK, 4);
    if (o.shades) s += path(`M-38 ${ey - 10} H38 V${ey + 4} Q38 ${ey + 14} 24 ${ey + 14} H10 Q2 ${ey + 14} 0 ${ey + 2} Q-2 ${ey + 14} -10 ${ey + 14} H-24 Q-38 ${ey + 14} -38 ${ey + 4}Z`, INK, INK, 3);
    else if (blink) s += line(-ex - 6, ey, -ex + 6, ey, INK, 4) + line(ex - 6, ey, ex + 6, ey, INK, 4);
    else s += ell(-ex, ey, 5.5, 7, INK, "none", 0) + ell(ex, ey, 5.5, 7, INK, "none", 0);
    if (o.brows === "worried") s += line(-26, -22, -12, -18, INK, 4) + line(26, -22, 12, -18, INK, 4);
    if (o.brows === "angry") s += line(-26, -20, -12, -15, INK, 4) + line(26, -20, 12, -15, INK, 4);
    s += circ(-30, 14, 8, "rgba(255,110,110,.35)", "none", 0) + circ(30, 14, 8, "rgba(255,110,110,.35)", "none", 0);
    const m = o.mood || "smile";
    if (m === "smile") s += path("M-14 18 Q0 30 14 18", "none", INK, 4.5);
    else if (m === "happy") s += path("M-17 15 Q0 40 17 15 Z", "#7A1F2B", INK, 4);
    else if (m === "sad") s += path("M-13 28 Q0 17 13 28", "none", INK, 4.5);
    else if (m === "wow") s += ell(0, 24, 8, 11, "#7A1F2B", INK, 4);
    else if (m === "talk") { const o2 = 3 + Math.abs(Math.sin(t * 11 + (o.seed || 0))) * 9; s += ell(0, 22, 11, o2, "#7A1F2B", INK, 4); }
    else if (m === "grin") s += path("M-18 14 Q0 34 18 14 Z", "#fff", INK, 4) + line(-16, 18, 16, 18, INK, 2);
    else if (m === "smirk") s += path("M-10 22 Q6 26 16 14", "none", INK, 4.5);
    else s += line(-10, 22, 10, 22, INK, 4.5);
    if (o.beard) s += path("M-42 0 Q-40 52 0 56 Q40 52 42 0 Q30 34 0 36 Q-30 34 -42 0Z", o.hairColor || INK, "none", 0);
    if (o.mustache) s += path("M-16 12 Q0 4 16 12 Q0 10 -16 12Z", o.hairColor || INK, INK, 3);
    return s;
  }

  function hair(o, back) {
    const hc = o.hairColor || "#2B1B12"; const st2 = o.hair || "short";
    if (back) {
      if (st2 === "long") return path("M-56 -20 Q-66 70 -40 110 L40 110 Q66 70 56 -20Z", hc);
      if (st2 === "bun") return circ(0, -62, 24, hc);
      if (st2 === "pony") return path("M40 -30 Q90 10 70 80 Q60 40 34 10Z", hc);
      return "";
    }
    switch (st2) {
      case "short": return path("M-54 -8 Q-58 -62 0 -62 Q58 -62 54 -8 Q46 -34 20 -38 Q-10 -26 -54 -8Z", hc);
      case "spiky": return path("M-54 -6 L-58 -40 L-40 -48 L-34 -70 L-12 -58 L0 -78 L14 -58 L36 -70 L40 -48 L58 -40 L54 -6 Q30 -34 0 -34 Q-30 -34 -54 -6Z", hc);
      case "curly": return [[-40, -30], [-22, -48], [0, -54], [22, -48], [40, -30], [-50, -10], [50, -10]].map((p) => circ(p[0], p[1], 20, hc, INK, 4)).join("");
      case "long": case "bun": case "pony": return path("M-54 -2 Q-56 -62 0 -62 Q56 -62 54 -2 Q40 -40 -6 -36 Q-30 -30 -54 -2Z", hc);
      case "side": return path("M-54 -4 Q-60 -64 4 -62 Q60 -58 54 -4 Q44 -44 -20 -40 Q-40 -30 -54 -4Z", hc);
      case "bald": return path("M-50 -2 Q-56 -20 -48 -26 L-44 4Z", hc) + path("M50 -2 Q56 -20 48 -26 L44 4Z", hc);
      case "cap": return path("M-54 -14 Q-54 -66 0 -66 Q54 -66 54 -14Z", o.capColor || C.red) + path("M20 -18 Q80 -22 90 -6 L30 -10Z", o.capColor || C.red);
      default: return "";
    }
  }

  /** person(o, t): feet centre at (0,0), adult ~440 high. Returns {svg, L:{x,y}, R:{x,y}} (hand positions, local). */
  function person(o, t = 0) {
    o = Object.assign({ skin: SKIN[1], shirt: C.blue, pants: C.navy, aL: 12, aL2: 8, aR: 12, aR2: 8, mood: "smile" }, o);
    const kid = o.age === "kid", old = o.age === "old";
    const legH = kid ? 120 : 175, torsoH = kid ? 120 : 150, headR = kid ? 58 : 54;
    const hipY = -legH, shY = hipY - torsoH + 22, headY = hipY - torsoH - headR + 6;
    const tw = kid ? 104 : (o.wide ? 150 : 128);
    let s = "";
    const back = hair(o, true);
    if (back && !o.hijab) s += g(back, `translate(0 ${headY})`);
    // legs / skirt
    if (o.skirt) {
      s += path(`M${-tw / 2 + 6} ${hipY - 30} L${-tw / 2 - 22} -18 Q0 -4 ${tw / 2 + 22} -18 L${tw / 2 - 6} ${hipY - 30}Z`, o.pants);
      s += ell(-24, -8, 24, 12, INK, "none", 0) + ell(24, -8, 24, 12, INK, "none", 0);
    } else {
      const lw = kid ? 28 : 34; const sw = o.walk ? Math.sin(t * 7) * 18 : 0;
      for (const d of [-1, 1]) {
        const fx = d * 24 + d * sw * (d > 0 ? 1 : -1) * 0.5;
        s += `<path d="M${d * 24} ${hipY} L${f(fx)} -14" stroke="${INK}" stroke-width="${lw + 10}" stroke-linecap="round"/>`;
        s += `<path d="M${d * 24} ${hipY} L${f(fx)} -14" stroke="${o.pants}" stroke-width="${lw}" stroke-linecap="round"/>`;
        s += ell(fx + d * 10, -6, 26, 13, o.shoes || INK, INK, 3);
      }
    }
    // arms behind/torso
    const armW = kid ? 24 : 28, l1 = kid ? 62 : 82, l2 = kid ? 58 : 74;
    const AL = arm(-tw / 2 + 8, shY, o.aL, o.aL2, -1, o.sleeve || o.shirt, o.skin, l1, l2, armW, o.longSleeve);
    const AR = arm(tw / 2 - 8, shY, o.aR, o.aR2, 1, o.sleeve || o.shirt, o.skin, l1, l2, armW, o.longSleeve);
    const torso = rect(-tw / 2, hipY - torsoH, tw, torsoH + (o.skirt ? -10 : 14), 38, o.shirt);
    s += (o.armsFront ? torso + AL.svg + AR.svg : AL.svg + AR.svg + torso);
    if (o.tie) s += poly([[0, hipY - torsoH + 8], [-10, hipY - torsoH + 26], [0, hipY - 40], [10, hipY - torsoH + 26]], o.tie, INK, 3);
    if (o.collar) s += poly([[-26, hipY - torsoH + 2], [0, hipY - torsoH + 26], [26, hipY - torsoH + 2]], o.collar, INK, 3);
    if (o.badge) s += star(tw / 4, hipY - torsoH + 46, 14, 5, C.yellow, INK, 3);
    if (o.lanyard) s += pl([[-20, hipY - torsoH + 4], [0, hipY - torsoH + 70], [20, hipY - torsoH + 4]], C.red, 4) + rect(-14, hipY - torsoH + 66, 28, 34, 5, "#fff", INK, 3);
    if (o.stripes) for (let i = 1; i < 5; i++) s += line(-tw / 2 + 10, hipY - torsoH + i * 30, tw / 2 - 10, hipY - torsoH + i * 30, o.stripes, 5);
    // head
    let hd = "";
    if (o.hijab) {
      hd += path("M-74 10 Q-78 -78 0 -78 Q78 -78 74 10 Q80 90 60 110 L-60 110 Q-80 90 -74 10Z", o.hijab);
      hd += ell(0, 0, 44, 50, o.skin, INK, 4) + face(o, t);
      hd += path("M-46 -18 Q-40 -60 0 -60 Q40 -60 46 -18 Q20 -44 0 -44 Q-20 -44 -46 -18Z", o.hijab, "none", 0);
    } else {
      hd += `<rect x="-14" y="30" width="28" height="40" fill="${o.skin}" stroke="${INK}" stroke-width="4"/>`;
      hd += circ(-headR + 2, 2, 11, o.skin, INK, 4) + circ(headR - 2, 2, 11, o.skin, INK, 4);
      hd += circ(0, 0, headR, o.skin, INK, 5) + face(o, t) + hair(old ? Object.assign({}, o, { hairColor: "#D9D9D9" }) : o, false);
    }
    if (o.hat) hd += o.hat;
    s += g(hd, `translate(0 ${headY})${o.tilt ? ` rotate(${o.tilt})` : ""}`);
    if (o.holdL) s += g(o.holdL, `translate(${f(AL.hx)} ${f(AL.hy)})`);
    if (o.holdR) s += g(o.holdR, `translate(${f(AR.hx)} ${f(AR.hy)})`);
    return { svg: s, L: { x: AL.hx, y: AL.hy }, R: { x: AR.hx, y: AR.hy }, headY };
  }
  const P = (x, y, sc, o, t) => shadow(x, y, 80 * sc) + g(person(o, t).svg, at(x, y, sc));

  // ---------------------------------------------------------------- scenery
  function buildingGov(x, y, s = 1, col = "#F4EDE1") {
    let c = "";
    for (let i = 0; i < 5; i++) c += rect(-150 + i * 66, -150, 34, 150, 4, "#fff");
    return g(rect(-200, -20, 400, 30, 6, "#D8CFC0") + rect(-180, -170, 360, 160, 6, col) + c +
      poly([[-200, -170], [0, -260], [200, -170]], "#E9DFCF") + circ(0, -200, 22, C.yellow) + rect(-30, -90, 60, 80, 30, C.navy), at(x, y, s));
  }
  function tree(x, y, s = 1, col = C.green2) {
    return g(rect(-12, -80, 24, 80, 8, C.wood) + circ(0, -120, 60, col) + circ(-40, -90, 40, col) + circ(40, -90, 40, col), at(x, y, s));
  }
  const cloud = (x, y, s = 1) => g(path("M-60 20 Q-80 20 -80 0 Q-80 -22 -56 -22 Q-50 -50 -18 -48 Q4 -70 32 -50 Q66 -52 66 -20 Q86 -18 84 2 Q82 20 60 20Z", "#fff", INK, 4), at(x, y, s));
  const ground = (y, col = "#BFE3B4") => rect(-50, y, 900, 400, 0, col, "none", 0);
  // rounded framed card for illustrations that have their own scenery
  const card = (id, inner, bg = "#DFF1FF") => `<defs><clipPath id="cc-${id}"><rect x="40" y="70" width="720" height="660" rx="70"/></clipPath></defs>` +
    `<rect x="52" y="86" width="720" height="660" rx="70" fill="rgba(0,0,0,.12)"/>` +
    `<g clip-path="url(#cc-${id})"><rect x="40" y="70" width="720" height="660" fill="${bg}"/>${inner}</g>` +
    `<rect x="40" y="70" width="720" height="660" rx="70" fill="none" stroke="#fff" stroke-width="16"/>`;

  // Jalur Gemilang with a wave
  function flagMY(x, y, w, t, amp = 10) {
    const h = w * 0.5, n = 14, cols = 24; let s = "";
    const wv = (u, v) => [x + u * w, y + v * h + Math.sin(u * 5.5 - t * 6) * amp * u - u * amp * 0.3];
    for (let i = 0; i < n; i++) {
      const top = [], bot = [];
      for (let j = 0; j <= cols; j++) { const u = j / cols; top.push(wv(u, i / n)); bot.unshift(wv(u, (i + 1) / n)); }
      s += poly(top.concat(bot), i % 2 ? "#fff" : C.red2, "none", 0);
    }
    const cw = 0.5, ch = 8 / 14, top = [], bot = [];
    for (let j = 0; j <= 12; j++) { const u = (j / 12) * cw; top.push(wv(u, 0)); bot.unshift(wv(u, ch)); }
    s += poly(top.concat(bot), "#010066", "none", 0);
    const [cx, cy] = wv(0.17, 0.29);
    s += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${h * 0.2}" fill="#FFCC00"/><circle cx="${f(cx + h * 0.06)}" cy="${f(cy)}" r="${h * 0.17}" fill="#010066"/>`;
    s += star(cx + h * 0.27, cy, h * 0.15, 14, "#FFCC00", "none", 0, 0.5);
    // outline
    const outl = []; for (let j = 0; j <= cols; j++) outl.push(wv(j / cols, 0)); for (let j = cols; j >= 0; j--) outl.push(wv(j / cols, 1));
    s += poly(outl, "none", INK, 5);
    return s;
  }

  window.K = { C, SKIN, INK, f, g, at, st, rect, circ, ell, path, line, poly, pl, shadow, clamp, ease, back, spring, pop, star, sparkle,
    check, cross, noSign, qmark, bubble, coin, note, cash, moneyBag, person, P, buildingGov, tree, cloud, ground, card, flagMY };
})();
