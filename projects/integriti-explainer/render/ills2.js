/* Illustrations, part 2 (Penyampai 2 Kuhen + Penyampai 3 Syamil). */
(function (I) {
  const { C, SKIN, INK, f, g, at, rect, circ, ell, path, line, poly, pl, shadow, clamp, ease, back, spring, pop, star, sparkle,
    check, cross, noSign, qmark, bubble, coin, note, cash, moneyBag, person, P, buildingGov, tree, cloud, ground, flagMY } = window.K;

  function gear(x, y, r, teeth, rot, col) {
    const pts = []; const n = teeth * 4;
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + (rot * Math.PI) / 180; const rr = i % 4 < 2 ? r : r * 0.8; pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); }
    return poly(pts, col) + circ(x, y, r * 0.32, "#fff");
  }
  const doc = (x, y, w, h, rot = 0, lines = 4, col = "#fff") => {
    let s = rect(-w / 2, -h / 2, w, h, 14, col); for (let i = 0; i < lines; i++) s += line(-w / 2 + 26, -h / 2 + 40 + i * 32, w / 2 - 26 - (i === lines - 1 ? w * 0.3 : 0), -h / 2 + 40 + i * 32, "#B8C2CC", 8);
    return g(s, at(x, y, 1, rot));
  };

  // ======================= Penyampai 2
  I.stamp = (lt, sc, t) => {
    const cyc = lt % 1.6; const down = cyc < 0.25 ? ease(cyc / 0.25) : cyc < 0.5 ? 1 : 1 - ease((cyc - 0.5) / 0.4);
    let s = shadow(400, 650, 260) + g(doc(0, 0, 360, 280, -4, 5), at(400, 560));
    if (lt > 0.25) s += g(`<circle r="70" fill="none" stroke="${C.red}" stroke-width="12" opacity=".85"/>` + star(0, 0, 36, 5, C.red, "none", 0), at(470, 580, 1, -12));
    const y = 160 + down * 290;
    s += g(rect(-110, 0, 220, 40, 10, C.red) + rect(-90, -40, 180, 44, 10, "#9C1B28") + rect(-20, -170, 40, 140, 14, C.wood) + ell(0, -190, 70, 46, C.wood), at(470, y));
    if (cyc > 0.22 && cyc < 0.45) for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI - Math.PI; s += line(470 + Math.cos(a) * 160, 500 + Math.sin(a) * 60, 470 + Math.cos(a) * 210, 500 + Math.sin(a) * 80, C.orange, 8); }
    return s;
  };

  I.puzzle_two = (lt, sc, t) => {
    const k = ease((lt - 0.2) / 0.9);
    const pieceL = "M-150 -150 H0 V-40 Q50 -60 50 0 Q50 60 0 40 V150 H-150 V40 Q-100 60 -100 0 Q-100 -60 -150 -40Z";
    const pieceR = "M0 -150 H150 V150 H0 V40 Q50 60 50 0 Q50 -60 0 -40Z";
    let s = g(path(pieceL, C.blue), at(360 - (1 - k) * 160, 400, 1, (1 - k) * -18));
    s += g(path(pieceR, C.orange), at(360 + (1 - k) * 200, 400, 1, (1 - k) * 22));
    if (k > 0.97) for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + 0.4; s += sparkle(400 + Math.cos(a) * 250, 400 + Math.sin(a) * 230, 28 * Math.min(1, (lt - 1.1) * 3), C.yellow); }
    return s;
  };

  I.scroll_plan = (lt, sc, t) => {
    const k = ease(lt / 0.9); const h = 60 + 380 * k;
    let s = shadow(400, 690, 250);
    s += rect(190, 400 - h / 2, 420, h, 0, C.cream);
    if (k > 0.5) {
      const o = clamp((k - 0.5) * 2);
      s += `<g opacity="${o}">` + circ(400, 330, 62, "#010066") + circ(412, 330, 52, "none", "none", 0) + `<circle cx="392" cy="330" r="44" fill="#FFCC00"/><circle cx="406" cy="330" r="38" fill="#010066"/>` + star(450, 330, 28, 14, "#FFCC00", "none", 0, 0.5);
      for (let i = 0; i < 3; i++) s += line(250, 430 + i * 40, 550 - i * 50, 430 + i * 40, "#C9B48A", 10);
      s += "</g>";
    }
    s += path(`M190 ${400 - h / 2} H610`, "none", INK, 5) + path(`M190 ${400 + h / 2} H610`, "none", INK, 5);
    s += rect(160, 400 - h / 2 - 30, 480, 46, 23, "#E2C48F") + rect(160, 400 + h / 2 - 16, 480, 46, 23, "#E2C48F");
    s += circ(160, 400 - h / 2 - 7, 22, C.red) + circ(640, 400 - h / 2 - 7, 22, C.red) + circ(160, 400 + h / 2 + 7, 22, C.red) + circ(640, 400 + h / 2 + 7, 22, C.red);
    return s;
  };

  I.gears = (lt, sc, t) => {
    let s = gear(320, 430, 150, 12, t * 40, C.blue) + gear(530, 270, 100, 8, -t * 60 + 11, C.orange) + gear(560, 560, 80, 7, -t * 75, C.teal);
    s += g(check(0, 0, 1.2), at(600, 150, pop(lt, 0.5)));
    return s;
  };

  I.calendar_2004 = (lt, sc, t) => {
    let s = shadow(400, 690, 220) + rect(160, 160, 480, 520, 30, "#fff") + rect(160, 160, 480, 140, 30, C.blue2) + rect(160, 250, 480, 50, 0, C.blue2, "none", 0) + line(160, 300, 640, 300);
    s += rect(230, 130, 26, 80, 13, C.grey) + rect(544, 130, 26, 80, 13, C.grey);
    s += `<text x="400" y="268" text-anchor="middle" font-family="Anton" font-size="92" fill="#fff">2004</text>`;
    for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) s += rect(200 + i * 82, 330 + j * 80, 60, 56, 10, C.light, INK, 3);
    const k = ease((lt - 0.4) / 0.5);
    s += `<path d="M${364 - 54} ${468} a54 46 0 1 0 108 0 a54 46 0 1 0 -110 -6" fill="none" stroke="${C.red}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${k * 340} 400"/>`;
    return s;
  };

  I.flag_my = (lt, sc, t) => {
    let s = shadow(260, 735, 90) + rect(230, 700, 60, 30, 8, C.grey) + rect(248, 110, 24, 600, 10, "#C9D1D9") + circ(260, 104, 18, C.yellow);
    s += flagMY(272, 130 + (1 - ease(lt / 0.8)) * 300, 440, t, 16);
    s += cloud(620, 560, 0.8) + cloud(150, 620, 0.5);
    return s;
  };

  I.community = (lt, sc, t) => {
    const ppl = [
      { skin: SKIN[3], shirt: C.green, hair: "short", seed: 1 },
      { skin: SKIN[0], hijab: C.purple, shirt: C.yellow, longSleeve: true, skirt: true, pants: C.navy, seed: 2 },
      { skin: SKIN[1], shirt: C.red, hair: "bald", age: "old", mustache: true, seed: 3 },
      { skin: SKIN[2], shirt: C.sky, hair: "long", hairColor: "#3B2416", skirt: true, pants: C.pink, seed: 4 },
      { skin: SKIN[4], shirt: C.orange, hair: "curly", age: "kid", seed: 5 },
      { skin: SKIN[0], shirt: C.teal, hair: "spiky", glasses: true, seed: 6 },
    ];
    let s = ell(400, 690, 360, 40, "rgba(0,0,0,.1)", "none", 0);
    ppl.forEach((o, i) => { const x = 110 + i * 116; const jump = Math.max(0, Math.sin(t * 5 + i)) * 8;
      s += g(person(Object.assign({ aL: 60, aL2: -10, aR: 60, aR2: -10, mood: "happy" }, o), t).svg, at(x, 690 - jump, (o.age === "kid" ? 0.62 : 0.6) * pop(lt, i * 0.1))); });
    return s;
  };

  I.stop_hand = (lt, sc, t) => {
    const k = ease(lt / 0.5);
    let s = g(moneyBag(0, 0, 1.1), at(610 + (1 - k) * -120 + Math.sin(t * 9) * 4 * k, 520, 1, 10 * k));
    // big raised palm
    let h = rect(-40, 80, 120, 200, 30, "#4361EE") + path("M-60 -40 Q-70 100 0 120 Q80 120 90 40 L90 -40Z", SKIN[2], INK, 6);
    [[-58, -150], [-18, -170], [22, -165], [62, -140]].forEach(([x, y], i) => { h += rect(x - 18, y, 36, 150, 18, SKIN[2], INK, 5); });
    h += g(rect(-20, -90, 36, 120, 18, SKIN[2], INK, 5), "rotate(-40 -60 40) translate(-80 30)");
    s += g(h, at(300, 430 - (1 - k) * 80, 1.05, -8 + Math.sin(t * 3) * 3));
    s += noSign(610, 520, 150, 22);
    return s;
  };

  I.bird_cage = (lt, sc, t) => {
    let s = shadow(300, 690, 160) + path("M160 660 V340 Q160 180 300 180 Q440 180 440 340 V660Z", "none", INK, 6);
    for (let i = 1; i < 6; i++) s += line(160 + i * 46.6, 220 + Math.abs(3 - i) * 12, 160 + i * 46.6, 660, INK, 5);
    s += rect(140, 650, 320, 30, 10, C.wood) + circ(300, 168, 18, C.yellow);
    const k = ease((lt - 0.2) / 0.6);
    s += g(rect(0, 0, 140, 260, 4, "none", INK, 6) + line(46, 0, 46, 260, INK, 4) + line(93, 0, 93, 260, INK, 4), `translate(440 400) rotate(${-70 * k}) skewY(${-10 * k})`);
    const fl = clamp((lt - 0.5) / 1.6); const bx = 300 + fl * 330, by = 500 - fl * 330 - Math.sin(fl * 6) * 30;
    const wing = Math.sin(t * 22) * 30;
    s += g(ell(0, 0, 52, 40, C.sky) + path(`M-10 -10 Q-40 ${-60 - wing} -70 ${-40 - wing} Q-40 -10 -10 6Z`, "#4CC9F0") + circ(34, -24, 24, C.sky) + circ(42, -28, 5, INK, "none", 0) + poly([[56, -22], [80, -16], [56, -10]], C.orange, INK, 3) + path("M-50 6 L-80 0 L-74 22Z", "#4CC9F0"), at(bx, by, 1, -fl * 18));
    for (let i = 0; i < 3; i++) s += path(`M${560 + i * 50} ${140 + i * 30} q12 -14 24 0 q12 -14 24 0`, "none", INK, 4);
    return s;
  };

  I.gov_building = (lt, sc, t) => {
    let s = shadow(400, 670, 320) + rect(90, 640, 620, 34, 6, "#D8CFC0") + rect(130, 420, 540, 230, 8, "#F7F0E3");
    for (let i = 0; i < 7; i++) s += rect(155 + i * 74, 440, 36, 200, 6, "#fff");
    s += rect(110, 395, 580, 34, 8, "#E9DFCF") + rect(270, 300, 260, 100, 8, "#F7F0E3");
    s += path("M260 310 Q400 120 540 310Z", "#3A86FF") + path("M300 300 Q400 170 500 300", "none", "#9EC5FF", 8);
    s += line(400, 180, 400, 90, INK, 6) + g(flagMY(0, 0, 110, t, 6), at(400, 92, 1));
    s += rect(360, 560, 80, 90, 40, C.navy);
    return s;
  };

  I.office_team = (lt, sc, t) => {
    let s = shadow(400, 700, 340) + rect(80, 520, 640, 30, 10, C.wood) + rect(100, 550, 24, 140, 6, "#9C6B3F") + rect(676, 550, 24, 140, 6, "#9C6B3F");
    const pc = (x) => rect(x - 80, 370, 160, 110, 14, C.navy) + rect(x - 66, 382, 132, 84, 8, `hsl(${200 + Math.sin(t * 2 + x) * 20},80%,75%)`) + rect(x - 14, 480, 28, 40, 4, C.grey) + rect(x - 50, 512, 100, 12, 6, C.grey);
    s += P(230, 700, 0.62, { skin: SKIN[1], shirt: "#fff", tie: C.blue2, hair: "short", lanyard: true, mood: "smile", seed: 1 }, t);
    s += P(570, 700, 0.62, { skin: SKIN[2], hijab: C.navy, shirt: "#A3C4F3", longSleeve: true, lanyard: true, skirt: true, pants: C.navy, mood: "smile", seed: 2 }, t);
    s += pc(230) + pc(570);
    s += g(rect(-90, -60, 180, 120, 16, "#fff") + rect(-90, -60, 180, 34, 16, C.teal) + [0, 1, 2].map((i) => rect(-70 + i * 50, -6, 36, 50, 6, [C.blue, C.orange, C.red][i], INK, 3)).join(""), at(400, 180, pop(lt, 0.3)));
    s += line(320, 240, 230, 320, INK, 4) + line(480, 240, 570, 320, INK, 4);
    return s;
  };

  I.glass_jar = (lt, sc, t) => {
    let s = shadow(400, 700, 210);
    const fill = clamp(lt / 2);
    let inside = ""; for (let i = 0; i < 14; i++) { const row = Math.floor(i / 5), col = i % 5; if (i / 14 < fill + 0.15) inside += coin(270 + col * 64 + (row % 2) * 30, 640 - row * 40, 30, 0, 0.5); }
    inside += doc(360, 470, 120, 150, -12, 3) + doc(450, 500, 110, 140, 10, 3, "#FFF7D6");
    s += inside;
    s += path("M220 260 Q200 300 200 360 V640 Q200 690 260 690 H540 Q600 690 600 640 V360 Q600 300 580 260Z", "rgba(180,225,255,.35)", INK, 7);
    s += rect(230, 220, 340, 50, 16, C.grey) + path("M250 330 Q240 480 260 600", "none", "rgba(255,255,255,.9)", 14);
    s += g(circ(0, 0, 70, "rgba(255,255,255,.4)", INK, 8) + line(50, 50, 110, 110, INK, 18), at(600 - Math.sin(t * 1.5) * 40, 380, pop(lt, 0.6)));
    return s;
  };

  I.receipt = (lt, sc, t) => {
    let s = shadow(400, 720, 240) + rect(180, 480, 440, 200, 30, C.navy) + rect(220, 500, 360, 30, 10, "#0B1324") + rect(470, 560, 110, 60, 10, C.teal) + circ(250, 600, 16, C.red) + circ(300, 600, 16, C.yellow);
    const L = 40 + clamp(lt / 2.6) * 380;
    let r = path(`M0 0 H240 V${-L} l-20 -16 l-20 16 l-20 -16 l-20 16 l-20 -16 l-20 16 l-20 -16 l-20 16 l-20 -16 l-20 16 l-20 -16 l-20 16 V0Z`, "#fff");
    for (let i = 0; i < Math.floor(L / 46); i++) r += line(26, -30 - i * 46, i % 3 === 2 ? 120 : 210, -30 - i * 46, "#9AA5B1", 8);
    s += g(r, at(280, 505));
    if (lt > 1.2) s += g(check(0, 0, 0.9), at(600, 200, pop(lt, 1.2)));
    return s;
  };

  I.target = (lt, sc, t) => {
    let s = shadow(380, 720, 200) + line(380, 600, 300, 720, C.wood, 18) + line(380, 600, 460, 720, C.wood, 18);
    [[260, C.red], [200, "#fff"], [140, C.red], [80, "#fff"], [34, C.red]].forEach(([r, c]) => s += circ(380, 380, r, c));
    const k = clamp((lt - 0.1) / 0.35); const ax = 380 + (1 - k) * 420, ay = 380 - (1 - k) * 260;
    const wob = k >= 1 ? Math.sin((lt - 0.45) * 40) * Math.exp(-(lt - 0.45) * 5) * 8 : 0;
    s += g(line(0, 0, 230, 0, C.navy, 12) + poly([[-30, 0], [10, -18], [10, 18]], C.navy) + poly([[200, 0], [250, -30], [240, 0], [250, 30]], C.orange), `translate(${ax} ${ay}) rotate(${-32 + wob})`);
    return s;
  };

  I.signpost = (lt, sc, t) => {
    let s = ground(640, "#BFE3B4") + rect(-50, 600, 900, 70, 0, "#6B7785", "none", 0);
    for (let i = 0; i < 6; i++) s += rect(((i * 170 - lt * 120) % 1020 + 1020) % 1020 - 120, 628, 80, 12, 6, "#FFD23F", "none", 0);
    s += rect(170, 240, 24, 370, 8, C.wood) + g(path("M0 0 H200 L240 40 L200 80 H0Z", C.teal), at(190, 260)) + g(path("M0 0 H-170 L-210 40 L-170 80 H0Z", C.orange), at(176, 360));
    s += g(path("M0 0 C-50 -50 -50 -120 0 -120 C50 -120 50 -50 0 0Z", C.red) + circ(0, -78, 20, "#fff"), at(680, 560 + Math.sin(t * 5) * 8));
    const vx = 120 + ease(lt / 2.6) * 380;
    s += g(rect(-110, -100, 220, 100, 18, "#fff") + rect(60, -80, 70, 80, 14, C.sky) + circ(-60, 4, 24, INK) + circ(60, 4, 24, INK) + circ(-20, -50, 26, C.yellow) + star(-20, -50, 12, 5, "#E39B00", "none", 0), at(vx, 612));
    return window.K.card("signpost", s, "#CDEBFF");
  };

  // ======================= Penyampai 3
  I.piggy_crack = (lt, sc, t) => {
    let s = shadow(400, 640, 230);
    const shake = lt < 0.6 ? Math.sin(lt * 60) * 6 : 0;
    let pig = ell(0, 0, 220, 160, C.pink) + circ(190, -20, 70, C.pink) + ell(240, -10, 34, 28, "#FF9EBB") + circ(228, -14, 6, INK, "none", 0) + circ(252, -14, 6, INK, "none", 0);
    pig += circ(170, -60, 10, INK, "none", 0) + path("M120 -130 L150 -190 L170 -110Z", C.pink) + rect(-60, -165, 120, 18, 9, INK, "none");
    [[-120, 140], [-40, 150], [60, 150], [140, 140]].forEach(([x, y]) => pig += rect(x - 22, y - 30, 44, 60, 14, "#FF9EBB"));
    pig += path("M-20 -150 L10 -80 L-30 -30 L20 30 L-10 90", "none", INK, 7);
    s += g(pig, at(380 + shake, 450));
    for (let i = 0; i < 6; i++) { const ph = clamp((lt - 0.5 - i * 0.18) / 0.9); if (ph <= 0) continue; s += g(coin(0, 0, 30, 0, Math.abs(Math.cos(t * 7 + i))), at(370 + (i - 2.5) * 40 * ph * 2, 560 + ph * 110 - Math.sin(ph * 3.14) * 80)); }
    return s;
  };

  I.money_mountain = (lt, sc, t) => {
    let s = shadow(400, 700, 340);
    const k = ease(lt / 1);
    let m = "";
    for (let r = 0; r < 6; r++) for (let c = 0; c < 6 - r; c++) m += note(-250 + c * 100 + r * 50, -r * 46, 130, ((r * 7 + c * 13) % 9) - 4);
    s += g(m, `translate(400 ${680}) scale(${0.3 + 0.7 * k})`);
    s += g(moneyBag(0, 0, 1.3), at(400, 360 - 20 * k + Math.sin(t * 3) * 6, k));
    s += moneyBag(150, 640, 0.6 * k) + moneyBag(660, 640, 0.7 * k, "#C9934E");
    return s;
  };

  I.power_chair = (lt, sc, t) => {
    let s = shadow(400, 720, 260) + path("M220 200 Q220 120 300 120 H500 Q580 120 580 200 V520 H220Z", C.maroon || "#8B1E3F") + rect(240, 140, 320, 360, 40, "#A4243B", INK, 5);
    s += star(400, 200, 34, 5, C.yellow);
    const p = person({ skin: SKIN[2], shirt: "#22223B", tie: C.yellow, collar: "#fff", hair: "short", mustache: true, aL: 40, aL2: 60, aR: 30, aR2: 90, mood: "smirk", wide: true, armsFront: true }, t);
    s += g(p.svg, at(400, 620, 1));
    s += rect(190, 500, 420, 70, 20, "#A4243B") + rect(200, 560, 30, 160, 10, INK, "none") + rect(570, 560, 30, 160, 10, INK, "none");
    s += g(rect(-140, -40, 280, 80, 14, C.wood) + rect(-110, -22, 220, 44, 8, C.yellow, INK, 3), at(400, 650, pop(lt, 0.4)));
    return s;
  };

  I.briefcase_x = (lt, sc, t) => {
    let s = shadow(400, 690, 260);
    const open = ease(lt / 0.6);
    s += rect(150, 360, 500, 320, 30, "#6D4C41") + rect(150, 360, 500, 60, 20, "#5D4037");
    s += g(cash(-150, 0, 150, 3, -6) + cash(0, -10, 150, 4, 4) + cash(150, 0, 150, 3, -3), at(400, 400 - open * 30));
    s += g(rect(-250, -60, 500, 60, 20, "#8D6E63") , `translate(400 360) rotate(${-50 * open} -250 0)`);
    s += rect(350, 300, 100, 40, 14, "none", INK, 10);
    s += g(cross(0, 0, 1.6), at(620, 230, pop(lt, 1.6)));
    return s;
  };

  I.bars_up = (lt, sc, t) => {
    let s = line(130, 660, 690, 660, INK, 8);
    const hs = [90, 150, 210, 480]; const cols = [C.sky, C.sky, C.sky, C.red];
    hs.forEach((h, i) => { const k = ease((lt - i * 0.25) / 0.6); const hh = h * k; s += rect(160 + i * 135, 660 - hh, 100, hh, 12, cols[i]); });
    if (lt > 1.2) s += g(moneyBag(0, 0, 0.6), at(615, 150 + Math.sin(t * 4) * 6, pop(lt, 1.2)));
    return s;
  };

  I.envelope_table = (lt, sc, t) => {
    let s = rect(40, 430, 720, 40, 12, C.wood) + rect(80, 470, 30, 260, 8, "#9C6B3F") + rect(690, 470, 30, 260, 8, "#9C6B3F") + rect(40, 400, 720, 40, 10, "#D9A066");
    const k = ease((lt - 0.2) / 1);
    const ex = 160 + k * 380;
    s += g(rect(-100, -60, 200, 120, 10, "#C8A165") + path("M-100 -60 L0 10 L100 -60", "none", INK, 5) + note(10, -70, 130, 8) + note(-10, -82, 130, -6), at(ex, 590));
    s += g(rect(-220, -30, 200, 60, 20, "#2B2D42") + ell(-10, 0, 46, 34, SKIN[1]), at(ex - 90, 600));
    s += g(rect(20, -30, 220, 60, 20, "#5C4D7D") + ell(10, 0, 44, 32, SKIN[3]), at(700 - (1 - k) * 60, 620));
    s += g(ell(0, 0, 60, 40, "rgba(255,255,255,.6)", INK, 5) + circ(0, 0, 22, INK, "none", 0) + circ(8, -8, 7, "#fff", "none", 0), at(400, 230, pop(lt, 0.8)));
    s += line(330, 180, 370, 200, INK, 6) + line(470, 180, 430, 200, INK, 6);
    return s;
  };

  I.contract_sign = (lt, sc, t) => {
    let s = shadow(400, 690, 250) + g(doc(0, 0, 420, 520, -3, 7), at(380, 400));
    s += rect(220, 560, 200, 6, 3, "#9AA5B1", "none");
    const k = clamp(lt / 1.4); let sig = []; for (let i = 0; i <= 40 * k; i++) { const u = i / 40; sig.push([230 + u * 180, 545 - Math.sin(u * 18) * 16 * (1 - u * 0.4)]); }
    if (sig.length > 1) s += pl(sig, C.blue2, 6);
    const tip = sig[sig.length - 1] || [230, 545];
    s += g(rect(-12, -200, 24, 190, 10, C.navy) + poly([[-12, -10], [12, -10], [0, 14]], C.yellow) + ell(30, -120, 70, 46, SKIN[2]) + rect(60, -160, 160, 80, 26, "#fff"), at(tip[0], tip[1], 1, 28));
    s += g(rect(-60, -40, 120, 80, 14, C.orange) + rect(-30, -60, 60, 26, 8, C.orange) + line(-60, 0, 60, 0, INK, 4), at(620, 200, pop(lt, 0.4)));
    return s;
  };

  I.spotlight = (lt, sc, t) => {
    const k = ease((lt - 0.3) / 0.6);
    let s = "";
    const ppl = [{ skin: SKIN[0], shirt: C.grey, hair: "short" }, { skin: SKIN[3], shirt: C.grey, hair: "curly" }, { skin: SKIN[1], shirt: "#2B2D42", tie: C.red, hair: "side", shades: true, mood: "smirk" }, { skin: SKIN[2], hijab: C.grey, shirt: C.grey, skirt: true, longSleeve: true, pants: "#555" }, { skin: SKIN[4], shirt: C.grey, hair: "bald", age: "old" }];
    s += `<polygon points="400,0 ${400 - 160 * k},700 ${400 + 160 * k},700" fill="rgba(255,240,150,${0.75 * k})"/>`;
    ppl.forEach((o, i) => { const x = 120 + i * 140; s += g(person(Object.assign({ mood: i === 2 ? "smirk" : "neutral", seed: i }, o), t).svg, at(x, 700, i === 2 ? 0.66 : 0.56)); });
    s += ell(400, 705, 140 * k, 26 * k, "rgba(255,220,80,.6)", "none", 0) + rect(360, 0, 80, 60, 10, C.navy);
    return s;
  };

  I.sack_hole = (lt, sc, t) => {
    let s = ground(600, "#E9D8A6");
    const k = clamp(lt / 2.6); const x = 180 + k * 380;
    for (let i = 0; i < 10; i++) { const cx = x - 40 - i * 50; if (cx < 40) break; s += ell(cx, 620 + (i % 2) * 10, 22, 8, C.yellow, INK, 3); }
    s += g(path("M-90 -20 Q-110 70 -70 100 H70 Q110 70 90 -20 Q60 -60 0 -60 Q-60 -60 -90 -20Z", "#C9A06A") + path("M-30 -60 L-46 -110 Q0 -96 46 -110 L30 -60Z", "#C9A06A") + ell(-70, 60, 16, 12, INK, "none", 0) + circ(10, 20, 30, C.yellow) + star(10, 20, 14, 5, "#E39B00", "none", 0), at(x, 520 + Math.abs(Math.sin(t * 7)) * -8, 1.2, Math.sin(t * 7) * 3));
    const dropY = ((lt * 2) % 1) * 90; s += g(coin(0, 0, 18, 0, 0.6), at(x - 84, 590 + dropY * 0.3));
    return window.K.card("sack_hole", s, "#FFE8C2");
  };

  I.money_wings = (lt, sc, t) => {
    let s = "";
    [[200, 520, 0], [420, 380, 0.4], [600, 230, 0.8]].forEach(([x, y, d], i) => {
      const k = clamp(lt - d); if (k <= 0) return; const fx = x + k * 120, fy = y - k * 160 + Math.sin(t * 4 + i) * 20; const fl = Math.sin(t * 18 + i) * 28;
      s += g(path(`M-20 -10 Q-80 ${-70 - fl} -130 ${-40 - fl} Q-90 -10 -40 10Z`, "#fff") + path(`M20 -10 Q80 ${-70 - fl} 130 ${-40 - fl} Q90 -10 40 10Z`, "#fff") + note(0, 0, 150, 0), at(fx, fy, pop(lt, d) * 0.9, -12));
    });
    s += P(170, 760, 0.6, { skin: SKIN[1], shirt: C.orange, hair: "short", aL: 160, aL2: 10, aR: 150, aR2: 20, mood: "wow", seed: 3 }, t);
    return s;
  };

  I.broken_bridge = (lt, sc, t) => {
    let s = rect(-50, 560, 900, 300, 0, "#5DADE2", "none", 0);
    for (let i = 0; i < 4; i++) s += path(`M${((i * 230 + t * 40) % 1000) - 100} 620 q20 -12 40 0 q20 -12 40 0`, "none", "#fff", 5);
    s += rect(0, 420, 330, 40, 6, "#8D6E63") + rect(470, 420, 330, 40, 6, "#8D6E63") + rect(60, 460, 40, 160, 6, "#6D4C41") + rect(700, 460, 40, 160, 6, "#6D4C41");
    s += poly([[330, 420], [360, 430], [345, 460], [330, 460]], "#8D6E63") + poly([[470, 420], [445, 435], [462, 460], [470, 460]], "#8D6E63");
    const k = ease(lt / 1.2); const tx = 40 + k * 190; const brake = k > 0.95 ? Math.sin(lt * 30) * 2 : 0;
    s += g(rect(-130, -130, 180, 120, 12, C.blue) + rect(50, -100, 80, 90, 14, C.red) + rect(70, -86, 44, 34, 6, C.sky) + circ(-90, 0, 24, INK) + circ(80, 0, 24, INK) + circ(-40, -70, 30, C.yellow) + star(-40, -70, 14, 5, "#E39B00", "none", 0), at(tx + brake, 400));
    if (lt > 1.2) s += g(cross(0, 0, 0.9), at(400, 260, pop(lt, 1.2)));
    s += g(path("M0 0 C-36 -36 -36 -84 0 -84 C36 -84 36 -36 0 0Z", C.teal) + circ(0, -56, 14, "#fff"), at(700, 410));
    return window.K.card("broken_bridge", s, "#D6F0FF");
  };

  I.coin_stacks = (lt, sc, t) => {
    let s = shadow(400, 690, 320);
    const hs = [5, 8, 11, 14, 17];
    hs.forEach((n, i) => { const shown = Math.min(n, Math.floor((lt - i * 0.15) * 14)); for (let j = 0; j < shown; j++) s += ell(170 + i * 115, 670 - j * 22, 50, 16, j % 2 ? C.yellow : "#FFD55A", INK, 4); });
    const drop = (lt * 3) % 1; s += g(coin(0, 0, 34, 0, 1), at(630, 120 + drop * 140, 1, drop * 360));
    for (let i = 0; i < 4; i++) s += sparkle(200 + i * 140, 220 + (i % 2) * 60, 24 * Math.abs(Math.sin(t * 3 + i)), "#fff");
    return s;
  };

  I.school_build = (lt, sc, t) => {
    let s = ground(640, "#A7D98B") + shadow(400, 645, 280);
    const n = Math.floor(clamp(lt / 2.2) * 36);
    for (let i = 0; i < n; i++) { const r = Math.floor(i / 9), c = i % 9; s += rect(160 + c * 54 + (r % 2) * 10, 600 - r * 40, 50, 36, 4, "#E76F51", INK, 3); }
    if (n >= 36) s += poly([[140, 445], [400, 300], [660, 445]], C.red) + rect(360, 520, 80, 120, 8, C.navy) + line(400, 300, 400, 230, INK, 5) + path(`M400 232 L${460 + Math.sin(t * 6) * 6} 246 L400 262Z`, C.blue);
    s += g(line(0, 0, 0, -460, INK, 12) + line(0, -440, -300, -440, INK, 10) + line(-260 + (n % 9) * 30, -440, -260 + (n % 9) * 30, -300 + (n % 4) * 20, INK, 4) + rect(-276 + (n % 9) * 30, -306 + (n % 4) * 20, 34, 24, 3, "#E76F51", INK, 3), at(720, 640));
    return window.K.card("school_build", s, "#D6F0FF");
  };

  I.abandoned_site = (lt, sc, t) => {
    let s = ground(620, "#C8B88A");
    s += rect(180, 300, 340, 330, 0, "#B0B7BF") ;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) s += rect(200 + c * 80, 320 + r * 76, 50, 50, 2, "#5C6773", INK, 3);
    for (let i = 0; i < 5; i++) s += line(200 + i * 80, 300, 200 + i * 80, 200 - (i % 2) * 40, "#7A848E", 10);
    s += path("M520 300 L560 280 L540 340 L580 360", "none", INK, 5);
    s += g(line(0, 0, 0, -500, "#E9C46A", 16) + line(0, -480, -250, -480, "#E9C46A", 12) + line(-200, -480, -200, -330 + Math.sin(t * 1.5) * 10, INK, 4) + rect(-216, -330 + Math.sin(t * 1.5) * 10, 32, 30, 4, C.grey), at(660, 620, 1, -2));
    for (let i = 0; i < 9; i++) s += path(`M${120 + i * 70} 640 q10 -50 ${10 + (i % 3) * 6} -70 M${130 + i * 70} 640 q-10 -40 -20 -50`, "none", "#6A994E", 7);
    s += g(rect(-80, -40, 160, 80, 8, C.yellow) + line(-80, -40, 80, 40, INK, 14) , at(400, 680, pop(lt, 0.3), -6));
    s += g(path("M0 0 l60 0 l-30 -50 z", C.orange) + rect(-6, 0, 72, 10, 4, C.orange), at(100, 640));
    return window.K.card("abandoned_site", s, "#E8E1D0");
  };

  I.gantt_stuck = (lt, sc, t) => {
    let s = rect(100, 170, 600, 460, 30, "#fff");
    const targets = [1, 0.85, 0.4];
    targets.forEach((tg, i) => { const y = 260 + i * 120; s += rect(150, y, 500, 56, 28, C.light, INK, 4); const k = ease(lt / 1.2) * tg; s += rect(150, y, 500 * k, 56, 28, i === 2 ? C.orange : C.teal, INK, 4); });
    if (lt > 1.1) { s += g(poly([[0, -60], [64, 54], [-64, 54]], C.yellow, INK, 6) + rect(-7, -22, 14, 46, 7, INK, "none") + circ(0, 38, 8, INK, "none", 0), at(560, 500, pop(lt, 1.1), Math.sin(t * 8) * 6)); }
    return s;
  };

  I.heavy_load = (lt, sc, t) => {
    const p = person({ skin: SKIN[3], shirt: C.sky, hair: "bald", age: "old", mustache: true, aL: 150, aL2: 30, aR: 150, aR2: 30, mood: "sad", brows: "worried", tilt: 8, walk: true }, t);
    let s = shadow(400, 720, 180) + g(p.svg, at(400, 720 + Math.abs(Math.sin(t * 3.5)) * 6, 0.95));
    s += g(rect(-200, -120, 400, 160, 40, "#8D99AE") + rect(-140, -200, 280, 110, 30, "#ADB5BD") + cash(-100, -230, 100, 3, -8) + moneyBag(90, -200, 0.5), at(400, 285 + Math.abs(Math.sin(t * 3.5)) * 8, 1, Math.sin(t * 3.5) * 3));
    for (let i = 0; i < 3; i++) s += g(path("M0 0 C-10 14 -10 24 0 24 C10 24 10 14 0 0Z", C.sky, INK, 3), at(540 + i * 20, 320 + ((lt * 1.5 + i * 0.3) % 1) * 60));
    return s;
  };
})(window.ILL);
