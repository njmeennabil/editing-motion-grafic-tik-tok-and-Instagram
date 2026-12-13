/* Illustrations, part 1 (Penyampai 1 + icons + confetti). Each: (lt = seconds since scene start, sc, t) -> SVG in 800x800. */
window.ILL = window.ILL || {};
(function (I) {
  const { C, SKIN, INK, g, at, rect, circ, ell, path, line, poly, pl, shadow, clamp, ease, back, spring, pop, star, sparkle,
    check, cross, noSign, qmark, bubble, coin, note, cash, moneyBag, person, P, buildingGov, tree, cloud, flagMY } = window.K;

  I.thinker = (lt, sc, t) => {
    let s = circ(400, 420, 330, "rgba(255,255,255,.55)", "none", 0);
    const p = person({ skin: SKIN[1], hijab: "#7B61FF", shirt: "#FFB4A2", longSleeve: true, pants: C.navy, skirt: true, aR: 150, aR2: 120, aL: 20, aL2: 70, mood: "neutral", seed: 1 }, t);
    s += shadow(380, 720, 130) + g(p.svg, at(380, 720, 1.18));
    [[590, 230, 1.1, 0.3], [650, 380, 0.7, 0.6], [520, 140, 0.6, 0.9]].forEach(([x, y, sz, d], i) => {
      const k = pop(lt, d); s += g(qmark(0, 0, sz), at(x, y + Math.sin(t * 3 + i) * 10, k, Math.sin(t * 2 + i) * 12));
    });
    [[170, 230], [230, 120], [130, 380]].forEach(([x, y], i) => { s += g(coin(0, 0, 32, 0, Math.abs(Math.cos(t * 3 + i))), at(x, y + Math.sin(t * 2.5 + i) * 14, pop(lt, 0.4 + i * 0.2))); });
    return s;
  };

  I.calendar_cycle = (lt, sc, t) => {
    let s = "";
    const r = 250, a0 = t * 90;
    s += `<g transform="rotate(${a0} 400 400)"><path d="M400 150 A250 250 0 1 1 170 300" fill="none" stroke="${C.orange}" stroke-width="26" stroke-linecap="round"/>` + poly([[150, 250], [215, 300], [140, 340]], C.orange, "none", 0) + "</g>";
    s += rect(250, 250, 300, 300, 30, "#fff") + rect(250, 250, 300, 90, 30, C.red) + rect(250, 300, 300, 40, 0, C.red, "none", 0) + line(250, 340, 550, 340);
    s += rect(300, 225, 20, 60, 10, C.grey) + rect(480, 225, 20, 60, 10, C.grey);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const on = (i + j * 4) <= Math.floor(lt * 6) % 12; s += rect(280 + i * 64, 365 + j * 58, 44, 40, 8, on ? C.yellow : C.light, INK, 3); }
    return s;
  };

  I.gov_money = (lt, sc, t) => {
    let s = shadow(400, 600, 260) + buildingGov(400, 590, 1.35);
    for (let i = 0; i < 7; i++) {
      const ph = (lt * 0.9 + i / 7) % 1; const x = 400 + (i - 3) * 50 + Math.sin(i) * 30;
      s += g(note(0, 0, 110), at(x + ph * (i - 3) * 30, 520 + ph * 220, clamp(lt * 3), Math.sin(t * 5 + i) * 30));
    }
    s += moneyBag(170, 690, 0.75) + moneyBag(640, 700, 0.6, "#C9934E");
    return s;
  };

  // ---- round icons (400x400)
  I.ic_school = (lt, sc, t) => {
    let s = rect(0, 0, 400, 400, 0, "#CDEBFF", "none", 0) + rect(0, 300, 400, 100, 0, "#9ED48A", "none", 0);
    s += rect(80, 170, 240, 140, 6, "#F4D35E") + poly([[60, 175], [200, 95], [340, 175]], C.red) + rect(175, 230, 50, 80, 6, C.navy);
    s += rect(100, 200, 50, 40, 4, "#fff") + rect(250, 200, 50, 40, 4, "#fff") + circ(200, 145, 18, "#fff");
    s += line(200, 95, 200, 40, INK, 5) + path(`M200 42 L${250 + Math.sin(t * 6) * 6} ${52} L200 66Z`, C.blue);
    return s;
  };
  I.ic_hospital = (lt, sc, t) => {
    let s = rect(0, 0, 400, 400, 0, "#FFE3E3", "none", 0) + rect(0, 310, 400, 90, 0, "#B8D8C0", "none", 0);
    s += rect(90, 120, 220, 195, 8, "#fff") + rect(170, 245, 60, 70, 6, C.sky);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) s += rect(110 + i * 140, 150 + j * 50, 40, 30, 4, C.sky, INK, 3);
    const k = 1 + Math.sin(t * 6) * 0.06;
    s += g(rect(-22, -60, 44, 120, 8, C.red) + rect(-60, -22, 120, 44, 8, C.red), at(200, 100, k * 0.6));
    return s;
  };
  I.ic_road = (lt, sc, t) => {
    let s = rect(0, 0, 400, 400, 0, "#D7F0C8", "none", 0);
    s += poly([[150, 0], [250, 0], [400, 400], [0, 400]], "#5C6773", "none", 0);
    for (let i = 0; i < 6; i++) { const y = ((i * 80 + lt * 260) % 480) - 60; const w = 6 + y * 0.03; s += rect(200 - w / 2, y, w, 40, 3, "#FFD23F", "none", 0); }
    s += g(rect(-60, -40, 120, 60, 16, C.red) + rect(-40, -70, 80, 40, 12, C.sky) + circ(-34, 22, 16, INK) + circ(34, 22, 16, INK), at(260, 300, 0.9));
    return s;
  };
  I.ic_park = (lt, sc, t) => {
    let s = rect(0, 0, 400, 400, 0, "#FFF2C7", "none", 0) + rect(0, 290, 400, 110, 0, "#A7D98B", "none", 0);
    s += tree(90, 300, 1.05) + tree(320, 300, 0.8, C.teal);
    s += rect(150, 250, 140, 16, 6, C.wood) + rect(150, 222, 140, 16, 6, C.wood) + rect(160, 262, 12, 40, 4, INK, "none") + rect(268, 262, 12, 40, 4, INK, "none");
    s += line(330, 150, 330, 300, INK, 8) + circ(330, 140, 22 + Math.sin(t * 5) * 2, C.yellow);
    return s;
  };

  I.seesaw = (lt, sc, t) => {
    const ang = Math.sin(t * 2.2) * 12 - 4;
    let s = shadow(400, 640, 280) + poly([[400, 520], [330, 640], [470, 640]], C.orange);
    let beam = rect(-300, -18, 600, 36, 14, C.wood);
    let coinsL = ""; for (let i = 0; i < 6; i++) coinsL += ell(-220, -30 - i * 18, 52, 14, C.yellow, INK, 4);
    beam += coinsL + g(moneyBag(0, 0, 0.8), at(230, -110));
    s += g(beam, `translate(400 510) rotate(${ang})`);
    s += g(qmark(0, 0, 0.9, C.blue), at(400, 260 + Math.sin(t * 3) * 10, pop(lt, 0.3)));
    return s;
  };

  I.bribe_hands = (lt, sc, t) => {
    const k = ease(lt / 0.8);
    let s = circ(400, 400, 300, "rgba(255,255,255,.5)", "none", 0);
    // giver (left, suit sleeve)
    const gx = -250 + 170 * k;
    s += g(rect(-260, -45, 260, 90, 20, "#2B2D42") + rect(-30, -50, 50, 100, 14, "#fff") + ell(60, 0, 70, 48, SKIN[0]) + rect(70, -20, 70, 26, 13, SKIN[0]) + cash(120, -30, 170, 4, -10), at(400 + gx, 330));
    // receiver (right, palm up)
    const rx = 250 - 120 * k;
    let palm = "";
    for (let i = 0; i < 4; i++) palm += rect(-150 - i * 4, -22 + i * 16, 70, 20, 10, SKIN[3], INK, 4);
    palm += path("M-20 -40 Q-90 -50 -110 -10 Q-110 40 -60 52 L-10 50Z", SKIN[3], INK, 5) + rect(-70, -62, 22, 56, 11, SKIN[3], INK, 4);
    s += g(rect(0, -45, 260, 90, 20, "#5C4D7D") + palm + rect(-20, -50, 44, 100, 14, "#fff"), at(400 + rx, 480));
    for (let i = 0; i < 3; i++) s += sparkle(250 + i * 150, 200 + (i % 2) * 40, 20 * clamp(lt - 0.6 - i * 0.1) , C.yellow);
    return s;
  };

  I.graph_down = (lt, sc, t) => {
    let s = rect(110, 140, 580, 460, 30, "#fff") + line(170, 540, 640, 540, C.grey, 6) + line(170, 540, 170, 190, C.grey, 6);
    const pts = [[180, 230], [270, 280], [350, 250], [440, 360], [520, 330], [620, 500]];
    const p = clamp(lt / 1.6) * (pts.length - 1);
    const vis = []; for (let i = 0; i <= Math.floor(p); i++) vis.push(pts[i]);
    const i0 = Math.floor(p), fr = p - i0; if (i0 < pts.length - 1) vis.push([pts[i0][0] + (pts[i0 + 1][0] - pts[i0][0]) * fr, pts[i0][1] + (pts[i0 + 1][1] - pts[i0][1]) * fr]);
    s += pl(vis, C.red, 16);
    vis.forEach((q, i) => { if (i < vis.length - 1 || fr > 0.95) s += circ(q[0], q[1], 12, "#fff", C.red, 6); });
    const tip = vis[vis.length - 1];
    if (p > 4.6) s += g(poly([[-40, -30], [40, -30], [0, 40]], C.red), at(tip[0] + 30, tip[1] + 60 + Math.sin(t * 6) * 6));
    s += g(coin(0, 0, 40, 0, 1), at(640, 640 + Math.min(0, Math.sin(t * 4) * 20), 1, t * 40));
    return s;
  };

  I.map_my = (lt, sc, t) => {
    // simplified outline of Peninsular Malaysia and Malaysian Borneo
    const pen = "M120 170 L165 160 L200 190 L215 240 L245 290 L262 350 L282 400 L300 452 L292 482 L262 486 L236 458 L210 410 L184 352 L160 300 L140 244 L118 205Z";
    const bor = "M420 420 L470 380 L520 372 L566 340 L600 300 L630 250 L668 232 L700 262 L716 300 L690 330 L660 352 L612 376 L580 410 L540 440 L490 462 L452 470 L420 455Z";
    let s = circ(400, 380, 330, "rgba(255,255,255,.5)", "none", 0);
    const k = ease(lt / 0.6);
    s += g(path(pen, "#57B894", INK, 6) + path(bor, "#57B894", INK, 6), `translate(0 ${30 + (1 - k) * 40})`);
    [[230, 370], [560, 410], [660, 290], [180, 260]].forEach(([x, y], i) => {
      const r = 18 + ((t * 1.3 + i * 0.3) % 1) * 50;
      s += `<circle cx="${x}" cy="${y + 30}" r="${r}" fill="none" stroke="${C.red}" stroke-width="5" opacity="${1 - ((t * 1.3 + i * 0.3) % 1)}"/>`;
      s += g(path("M0 0 C-30 -30 -30 -70 0 -70 C30 -70 30 -30 0 0Z", C.red) + circ(0, -46, 10, "#fff", "none", 0), at(x, y + 30, pop(lt, 0.3 + i * 0.15)));
    });
    // people small
    s += P(250, 690, 0.42, { skin: SKIN[2], shirt: C.orange, mood: "sad", hair: "short", seed: 2 }, t) + P(360, 700, 0.46, { skin: SKIN[0], hijab: C.teal, shirt: C.pink, skirt: true, longSleeve: true, mood: "sad", seed: 3 }, t) + P(470, 690, 0.42, { skin: SKIN[3], shirt: C.purple, hair: "curly", mood: "sad", seed: 4 }, t);
    return s;
  };

  I.video_player = (lt, sc, t) => {
    let s = shadow(400, 640, 280) + rect(100, 170, 600, 420, 34, C.navy) + rect(130, 200, 540, 320, 18, "#9BD4F5");
    s += circ(260, 300, 40, C.yellow, "none", 0) + path("M130 470 L260 360 L360 450 L460 330 L670 500 L670 520 L130 520Z", "#57B894", "none", 0);
    const k = pop(lt, 0.15);
    s += g(circ(0, 0, 70, "#fff") + poly([[-20, -34], [-20, 34], [36, 0]], C.red, "none", 0), at(400, 360, k * (1 + Math.sin(t * 5) * 0.04)));
    s += rect(150, 545, 500, 14, 7, "#44507A", "none", 0) + rect(150, 545, 500 * clamp(lt / 3), 14, 7, C.red, "none", 0) + circ(150 + 500 * clamp(lt / 3), 552, 14, "#fff");
    return s;
  };

  I.discussion = (lt, sc, t) => {
    let s = shadow(400, 640, 300) + ell(400, 560, 230, 60, C.wood) + rect(380, 570, 40, 70, 8, "#9C6B3F");
    s += P(180, 650, 0.66, { skin: SKIN[3], shirt: C.green, hair: "short", aR: 60, aR2: 40, mood: "talk", seed: 1 }, t);
    s += P(400, 600, 0.6, { skin: SKIN[0], hijab: C.pink, shirt: C.blue, longSleeve: true, skirt: true, pants: C.navy, mood: "smile", seed: 2 }, t);
    s += P(620, 650, 0.66, { skin: SKIN[1], shirt: C.orange, hair: "spiky", glasses: true, aL: 70, aL2: 50, mood: "happy", seed: 3 }, t);
    s += g(bubble(-70, -50, 140, 90) + circ(-30, -5, 9, C.ink, "none", 0) + circ(0, -5, 9, C.ink, "none", 0) + circ(30, -5, 9, C.ink, "none", 0), at(170, 190, pop(lt, 0.2)));
    s += g(bubble(-70, -50, 140, 90, C.yellow, "right") + star(0, -5, 26, 5, "#fff", INK, 4), at(620, 170, pop(lt, 0.7)));
    s += g(bubble(-60, -45, 120, 80, "#fff") + circ(0, -5, 20, C.lime, INK, 4), at(410, 110, pop(lt, 1.2)));
    return s;
  };

  I.shield = (lt, sc, t) => {
    let s = "";
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2 + t * 0.4; s += line(400 + Math.cos(a) * 250, 400 + Math.sin(a) * 250, 400 + Math.cos(a) * 330, 400 + Math.sin(a) * 330, "#fff", 14); }
    const sh = "M0 -230 Q110 -170 200 -180 Q210 60 0 230 Q-210 60 -200 -180 Q-110 -170 0 -230Z";
    s += g(path(sh, C.blue2, INK, 8) + path("M0 -190 Q90 -140 160 -146 Q166 40 0 186Z", "#4F7BFF", "none", 0) + path("M0 -170 Q-80 -126 -150 -130 Q-152 30 0 160Z", "#2E5BE0", "none", 0) +
      pl([[-80, 0], [-20, 60], [90, -60]], "#fff", 34) , at(400, 400, back(lt / 0.5)));
    [[180, 200], [620, 230], [640, 560], [170, 560]].forEach(([x, y], i) => { s += sparkle(x, y, 30 * Math.abs(Math.sin(t * 3 + i)), C.yellow); });
    return s;
  };

  I.bulb_youth = (lt, sc, t) => {
    let s = "";
    const on = lt > 0.6; const glow = on ? 0.5 + Math.sin(t * 8) * 0.1 : 0;
    s += `<circle cx="400" cy="220" r="170" fill="rgba(255,214,0,${glow})"/>`;
    for (let i = 0; i < 9 && on; i++) { const a = -Math.PI + (i / 8) * Math.PI; s += line(400 + Math.cos(a) * 130, 230 + Math.sin(a) * 130, 400 + Math.cos(a) * 175, 230 + Math.sin(a) * 175, C.orange, 10); }
    s += circ(400, 220, 95, on ? C.yellow : "#fff") + rect(360, 300, 80, 60, 12, C.grey) + line(365, 320, 435, 320, INK, 4) + line(365, 340, 435, 340, INK, 4) + path("M375 250 Q400 200 425 250", "none", INK, 5);
    s += P(250, 720, 0.74, { skin: SKIN[2], shirt: C.red, hair: "side", aR: 150, aR2: 20, mood: on ? "happy" : "wow", seed: 5 }, t);
    s += P(560, 720, 0.74, { skin: SKIN[0], hijab: C.yellow, shirt: C.teal, longSleeve: true, skirt: true, pants: "#3D405B", aL: 150, aL2: 20, mood: on ? "happy" : "wow", seed: 6 }, t);
    return s;
  };

  I.greedy_man = (lt, sc, t) => {
    let s = circ(400, 420, 300, "rgba(0,0,0,.06)", "none", 0);
    const p = person({ skin: SKIN[1], shirt: "#2B2D42", tie: C.red, collar: "#fff", pants: "#2B2D42", hair: "side", shades: true, mood: "smirk", aL: 40, aL2: 80, aR: 40, aR2: 80, armsFront: true, wide: true }, t);
    s += shadow(400, 720, 140) + g(p.svg, at(400, 720, 1.15));
    s += g(moneyBag(0, 0, 1), at(400, 540 + Math.sin(t * 4) * 4));
    for (let i = 0; i < 4; i++) { const ph = (lt * 0.8 + i * 0.25) % 1; s += g(note(0, 0, 90), at(200 + i * 130, 120 + ph * 300, 1, ph * 200 + i * 40)); }
    return s;
  };

  I.leak_pipe = (lt, sc, t) => {
    let s = rect(40, 200, 720, 90, 30, "#8FA3B8") + rect(300, 180, 60, 130, 10, "#6B7F95") + rect(500, 180, 60, 130, 10, "#6B7F95");
    s += path("M420 280 L440 310 L455 284 L470 312 L485 282", "none", INK, 6);
    for (let i = 0; i < 6; i++) { const ph = (lt * 1.1 + i / 6) % 1; s += g(coin(0, 0, 26, 0, Math.abs(Math.cos(t * 6 + i))), at(452 + Math.sin(i * 7) * 14, 320 + ph * 330)); }
    let pile = ""; for (let i = 0; i < 5; i++) for (let j = 0; j <= i; j++) pile += ell(380 + j * 40 - i * 20 + 60, 700 - (4 - i) * 16, 30, 10, C.yellow, INK, 3);
    s += shadow(460, 712, 140) + pile;
    s += g(path("M0 0 C-14 18 -14 30 0 30 C14 30 14 18 0 0Z", C.sky, INK, 4), at(300, 320 + ((lt * 1.6) % 1) * 300));
    return s;
  };

  I.confetti = (t, sc) => {
    const t0 = sc.words[sc.words.length - 1].e - 0.1; const lt = t - t0; if (lt < 0) return "";
    let s = ""; const cols = [C.red, C.yellow, C.blue, C.teal, C.pink, C.orange, C.purple];
    for (let i = 0; i < 90; i++) {
      const h = Math.sin(i * 91.7) * 0.5 + 0.5, h2 = Math.sin(i * 13.3) * 0.5 + 0.5;
      const x = h * 1920 + Math.sin(lt * 3 + i) * 40, y = -40 + lt * (420 + h2 * 380) - h2 * 200;
      s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="18" height="30" rx="4" fill="${cols[i % 7]}" transform="rotate(${(lt * 300 * (h - 0.5)).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    }
    return s;
  };
})(window.ILL);
