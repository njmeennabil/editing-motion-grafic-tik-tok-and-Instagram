/* Illustrations, part 3 (Penyampai 4 Haqeemi + Penyampai 5 Alia). */
(function (I) {
  const { C, SKIN, INK, f, g, at, rect, circ, ell, path, line, poly, pl, shadow, clamp, ease, back, spring, pop, star, sparkle,
    check, cross, noSign, qmark, bubble, coin, note, cash, moneyBag, person, P, buildingGov, tree, cloud, ground, flagMY } = window.K;

  // ======================= Penyampai 4
  I.rocket_stall = (lt, sc, t) => {
    let s = "";
    for (let i = 0; i < 5; i++) s += g(rect(-40, -200 - i * 30, 80, 200 + i * 30, 6, "#CFD8E3"), at(110 + i * 150, 720));
    const rise = Math.min(lt, 0.8) * 160 - Math.max(0, lt - 0.8) * 60; const sh = lt > 0.8 ? Math.sin(lt * 40) * 5 : 0;
    let r = path("M0 -220 Q70 -150 70 -20 V80 H-70 V-20 Q-70 -150 0 -220Z", "#fff") + circ(0, -70, 34, C.sky, INK, 6) + path("M-70 20 L-130 110 L-70 90Z", C.red) + path("M70 20 L130 110 L70 90Z", C.red) + rect(-40, 80, 80, 26, 6, C.grey);
    s += g(r, at(400 + sh, 520 - rise, 1, lt > 0.8 ? 12 : 0));
    const fy = 640 - rise;
    if (lt <= 0.8) s += path(`M370 ${fy} Q400 ${fy + 140 + Math.sin(t * 30) * 20} 430 ${fy}Z`, C.orange, "none", 0);
    for (let i = 0; i < 6; i++) { const ph = (lt * 0.8 + i / 6) % 1; s += circ(400 + Math.sin(i * 3) * 60 * ph + sh, fy + 40 + ph * 80, 26 + ph * 40, `rgba(90,90,100,${0.6 * (1 - ph)})`, "none", 0); }
    if (lt > 1) s += g(poly([[0, -60], [64, 54], [-64, 54]], C.yellow, INK, 6) + rect(-7, -22, 14, 46, 7, INK, "none") + circ(0, 38, 8, INK, "none", 0), at(640, 200, pop(lt, 1)));
    return s;
  };

  I.broken_busstop = (lt, sc, t) => {
    let s = ground(620, "#9AA5B1");
    for (let i = 0; i < 4; i++) s += ell(150 + i * 170, 680, 40, 10, "#5C6773", "none", 0);
    s += rect(150, 300, 20, 330, 6, C.grey) + rect(470, 300, 20, 330, 6, C.grey) + poly([[120, 300], [520, 300], [500, 250], [140, 250]], C.teal);
    s += path("M260 300 L280 330 L250 360", "none", INK, 5);
    s += g(rect(0, 0, 300, 24, 8, C.wood) + rect(10, 24, 14, 60, 4, INK, "none"), `translate(170 520) rotate(${10 + Math.sin(t * 2) * 2})`);
    s += rect(620, 220, 18, 410, 6, C.navy) + path("M629 230 Q629 190 680 190", "none", C.navy, 14);
    const on = (Math.floor(t * 7) % 3) !== 0; s += ell(690, 200, 36, 16, on ? C.yellow : "#666");
    if (on) s += `<polygon points="660,210 720,210 760,330 620,330" fill="rgba(255,220,80,.35)"/>`;
    s += g(cross(0, 0, 0.8), at(330, 170, pop(lt, 0.6)));
    return window.K.card("broken_busstop", s, "#DCE3EA");
  };

  I.protest = (lt, sc, t) => {
    let s = "";
    const ppl = [
      { skin: SKIN[2], shirt: C.red, hair: "spiky", mood: "sad", brows: "angry" },
      { skin: SKIN[0], hijab: "#2A9D8F", shirt: C.yellow, longSleeve: true, skirt: true, pants: C.navy, mood: "sad", brows: "worried" },
      { skin: SKIN[4], shirt: C.purple, hair: "curly", mood: "sad", brows: "angry" },
      { skin: SKIN[1], shirt: C.orange, hair: "long", hairColor: "#5A3825", skirt: true, pants: C.blue2, mood: "sad", brows: "worried" },
    ];
    const signs = [(x) => cross(0, 0, 0.7), () => path("M0 30 C-60 -10 -40 -60 -6 -40 L10 -10 L-6 6 L12 26 Z M0 30 C60 -10 40 -60 6 -40", "#E63946", INK, 5), () => noSign(0, 0, 40, 12), () => g(path("M-30 0 L-10 20 L30 -24", "none", "#ccc", 12) + line(-36, -30, 36, 30, C.red, 10))];
    ppl.forEach((o, i) => {
      const x = 140 + i * 175, bob = Math.sin(t * 5 + i * 1.5) * 10;
      s += g(rect(-8, -120, 16, 130, 4, C.wood) + rect(-80, -230, 160, 120, 14, "#fff") + g(signs[i](), "translate(0 -170)"), at(x + 40, 470 + bob, pop(lt, i * 0.15)));
      s += g(person(Object.assign({ aR: 160, aR2: 0, seed: i }, o), t).svg, at(x, 740, 0.62));
    });
    return s;
  };

  I.police = (lt, sc, t) => {
    const hat = rect(-62, -78, 124, 34, 12, "#1B2A4A") + path("M-56 -74 Q-60 -120 0 -124 Q60 -120 56 -74Z", "#1B2A4A") + star(0, -96, 14, 5, C.yellow, INK, 3) + rect(-70, -50, 140, 12, 6, INK, "none");
    const salute = lt > 0.4;
    const p = person({ skin: SKIN[1], hijab: "#1B2A4A", shirt: "#2C3E75", longSleeve: true, pants: "#1B2A4A", badge: true, aR: salute ? 145 : 15, aR2: salute ? 95 : 10, mood: "smile", hat: hat.replace(/-124/g, "-128"), seed: 4 }, t);
    let s = circ(400, 400, 300, "rgba(255,255,255,.5)", "none", 0) + shadow(400, 720, 140) + g(p.svg, at(400, 720, 1.18));
    s += g(path("M0 -60 Q50 -40 60 -44 Q62 20 0 64 Q-62 20 -60 -44 Q-50 -40 0 -60Z", C.blue2) + star(0, 0, 22, 5, C.yellow, "none", 0), at(640, 220, pop(lt, 0.5)));
    return s;
  };

  I.youth_selfie = (lt, sc, t) => {
    let s = "";
    const flash = lt > 0.9 && lt < 1.05 ? 0.7 : 0;
    s += P(210, 740, 0.9, { skin: SKIN[3], shirt: C.yellow, hair: "spiky", mood: "happy", aR: 150, aR2: 10, seed: 1, holdR: g(rect(-30, -60, 60, 110, 12, INK) + rect(-23, -52, 46, 90, 6, C.sky), "rotate(-10)") }, t);
    s += P(400, 750, 0.9, { skin: SKIN[0], shirt: C.pink, hair: "pony", hairColor: "#6B4226", skirt: true, pants: C.navy, mood: "grin", aL: 50, aL2: 40, seed: 2 }, t);
    s += P(590, 740, 0.9, { skin: SKIN[2], hijab: C.blue, shirt: C.lime, longSleeve: true, skirt: true, pants: "#3D405B", mood: "happy", aR: 70, aR2: -60, seed: 3 }, t);
    s += `<rect x="0" y="0" width="800" height="800" fill="rgba(255,255,255,${flash})"/>`;
    for (let i = 0; i < 3; i++) s += g(path("M0 20 C-50 -20 -30 -60 0 -30 C30 -60 50 -20 0 20Z", C.red), at(620 + i * 40, 260 - ((lt * 0.8 + i * 0.3) % 1) * 140, 0.6));
    return s;
  };

  I.magnifier_guy = (lt, sc, t) => {
    const p = person({ skin: SKIN[2], shirt: C.teal, hair: "cap", capColor: C.orange, aR: 100, aR2: -30, aL: 20, aL2: 30, mood: "wow", seed: 6 }, t);
    let s = shadow(300, 720, 130) + g(p.svg, at(300, 720, 1.1));
    const sx = 560 + Math.sin(t * 1.8) * 60, sy = 360 + Math.cos(t * 1.5) * 30;
    s += g(doc(0, 0, 220, 280, 6, 5), at(600, 560));
    s += circ(sx, sy, 90, "rgba(200,235,255,.55)", INK, 12) + line(sx - 64, sy + 64, sx - 140, sy + 140, INK, 22);
    s += g(qmark(0, 0, 0.5, C.red), at(sx, sy));
    return s;
    function doc(x, y, w, h, rot, n) { let d = rect(-w / 2, -h / 2, w, h, 14, "#fff"); for (let i = 0; i < n; i++) d += line(-w / 2 + 24, -h / 2 + 40 + i * 40, w / 2 - 24, -h / 2 + 40 + i * 40, "#B8C2CC", 8); return g(d, at(x, y, 1, rot)); }
  };

  I.graduates = (lt, sc, t) => {
    const cap = (col) => poly([[-80, -64], [0, -96], [80, -64], [0, -36]], col) + rect(-40, -62, 80, 26, 6, col) + line(60, -66, 70, -20, C.yellow, 5);
    let s = "";
    s += P(250, 750, 0.95, { skin: SKIN[1], shirt: "#22223B", collar: C.yellow, hair: "short", mood: "happy", aR: 150, aR2: 10, hat: cap("#22223B"), holdR: rect(-30, -14, 60, 28, 10, "#fff") + rect(-6, -14, 12, 28, 2, C.red, "none"), seed: 1 }, t);
    s += P(560, 750, 0.95, { skin: SKIN[3], hijab: "#5E548E", shirt: "#22223B", longSleeve: true, skirt: true, pants: "#22223B", mood: "happy", aL: 150, aL2: 10, hat: cap("#22223B").replace(/-96/g, "-110").replace(/-64/g, "-78").replace(/-36/g, "-50"), seed: 2 }, t);
    for (let i = 0; i < 4; i++) { const ph = (lt * 0.6 + i * 0.25) % 1; s += g(cap(C.navy), at(150 + i * 170, 180 - Math.sin(ph * 3.14) * 80, 0.6 * pop(lt, 0.4 + i * 0.1), ph * 360)); }
    return s;
  };

  I.newspaper = (lt, sc, t) => {
    let s = shadow(330, 700, 230);
    const k = ease(lt / 0.6);
    let np = rect(-210, -150, 420, 300, 10, "#F8F4E8") + rect(-180, -120, 360, 46, 6, INK, "none") + rect(-180, -56, 160, 120, 6, "#BFD7EA", INK, 3);
    for (let i = 0; i < 5; i++) np += line(0, -46 + i * 26, 180, -46 + i * 26, "#9AA5B1", 7);
    for (let i = 0; i < 3; i++) np += line(-180, 90 + i * 0, 180, 90, "#9AA5B1", 7);
    s += g(np, at(330, 520, k, -6 + (1 - k) * 90));
    s += g(rect(-140, -100, 280, 190, 18, C.navy) + rect(-120, -82, 240, 150, 10, C.red) + circ(-50, -20, 26, "#fff", "none", 0) + rect(-80, 10, 60, 50, 10, "#fff", "none") + rect(10, 30, 90, 14, 7, "#fff", "none") + rect(10, 0, 70, 14, 7, C.yellow, "none") + rect(-30, 90, 60, 30, 8, C.grey), at(560, 260, pop(lt, 0.4)));
    s += circ(680, 190, 10 + Math.abs(Math.sin(t * 5)) * 4, C.red, "none", 0);
    return s;
  };

  I.no_bribe = (lt, sc, t) => {
    let s = g(rect(-150, -100, 300, 200, 14, "#C8A165") + path("M-150 -100 L0 20 L150 -100", "none", INK, 6) + note(-20, -120, 180, -10) + note(20, -132, 180, 6), at(400, 430 + Math.sin(t * 3) * 6));
    const k = back(lt / 0.4);
    s += g(noSign(0, 0, 250, 40), `translate(400 400) scale(${k}) rotate(${(1 - clamp(lt / 0.4)) * -90})`);
    return s;
  };

  I.megaphone = (lt, sc, t) => {
    let s = "";
    for (let i = 0; i < 3; i++) { const ph = (lt * 1.2 + i / 3) % 1; s += `<path d="M${470 + ph * 200} ${260 - ph * 120} Q${560 + ph * 260} 400 ${470 + ph * 200} ${540 + ph * 120}" fill="none" stroke="${C.orange}" stroke-width="14" stroke-linecap="round" opacity="${1 - ph}"/>`; }
    s += g(path("M-180 -40 L60 -150 V150 L-180 40Z", C.red) + rect(-230, -50, 60, 100, 16, "#fff") + rect(-150, 30, 40, 110, 14, INK, "none") + ell(60, 0, 30, 150, "#FF8C8C"), at(380, 400, 1, -6 + Math.sin(t * 8) * 2));
    const icons = [check(0, 0, 0.55), g(circ(0, 0, 34, C.blue) + rect(-14, -4, 28, 30, 4, "#fff", "none") + circ(0, -14, 10, "#fff", "none", 0)), g(circ(0, 0, 34, C.yellow) + path("M0 -18 l6 12 13 2 -9 9 2 13 -12 -6 -12 6 2 -13 -9 -9 13 -2z", "#fff", "none", 0))];
    icons.forEach((ic, i) => { const ph = clamp(lt - 0.3 - i * 0.35); s += g(ic, at(560 + ph * 140, 400 + (i - 1) * 180 * ph, pop(lt, 0.3 + i * 0.35))); });
    s += P(150, 770, 0.75, { skin: SKIN[4], shirt: C.green, hair: "short", aR: 90, aR2: 0, mood: "talk", seed: 9 }, t);
    return s;
  };

  I.phone_check = (lt, sc, t) => {
    let s = g(rect(-150, -280, 300, 560, 46, INK) + rect(-130, -250, 260, 490, 28, "#F1F5F9") + rect(-40, -268, 80, 12, 6, "#444", "none") +
      rect(-110, -220, 220, 70, 16, "#fff", INK, 3) + rect(-110, -130, 220, 120, 16, "#fff", INK, 3) + line(-90, -190, 60, -190, "#B8C2CC", 8) + line(-90, -100, 80, -100, "#B8C2CC", 8) + line(-90, -70, 40, -70, "#B8C2CC", 8), at(400, 420, 1, -4));
    s += g(check(0, 0, 1.5), at(420, 520, pop(lt, 0.25)));
    for (let i = 0; i < 5; i++) s += sparkle(400 + Math.cos(i * 1.3) * 300, 400 + Math.sin(i * 1.3) * 300, 26 * Math.abs(Math.sin(t * 3 + i)), C.teal);
    return s;
  };

  I.books = (lt, sc, t) => {
    let s = shadow(380, 700, 280);
    const bk = [[C.red, 300], [C.blue, 330], [C.teal, 280], [C.yellow, 320], [C.purple, 300]];
    bk.forEach(([c, w], i) => { const k = ease((lt - i * 0.12) / 0.35); if (k <= 0) return; s += g(rect(-w / 2, -26, w, 52, 10, c) + rect(-w / 2 + 14, -14, w - 60, 28, 6, "#fff", "none"), at(370 + (i % 2) * 20, 670 - i * 56 - (1 - k) * 200)); });
    s += line(620, 690, 620, 420, INK, 10) + line(620, 420, 520, 330, INK, 10) + path("M470 300 L590 300 L560 360 L500 360Z", C.orange) + ell(620, 700, 70, 16, INK, "none", 0);
    s += `<polygon points="500,360 560,360 600,540 460,540" fill="rgba(255,230,120,.35)"/>`;
    s += g(path("M0 -30 Q40 -40 70 -30 V30 Q40 20 0 30 Q-40 20 -70 30 V-30 Q-40 -40 0 -30Z", "#fff") + line(0, -30, 0, 30, INK, 4), at(300, 220 + Math.sin(t * 3) * 10, pop(lt, 0.7)));
    return s;
  };

  I.clock = (lt, sc, t) => {
    let s = shadow(400, 690, 200) + line(300, 620, 260, 690, INK, 12) + line(500, 620, 540, 690, INK, 12);
    const ring = lt > 1.6 ? Math.sin(lt * 50) * 4 : 0;
    s += g(circ(-130, -170, 60, C.red) + circ(130, -170, 60, C.red) + rect(-10, -250, 20, 40, 6, INK, "none"), at(400 + ring, 400));
    s += circ(400 + ring, 400, 230, C.red) + circ(400 + ring, 400, 190, "#fff");
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; s += line(400 + ring + Math.cos(a) * 160, 400 + Math.sin(a) * 160, 400 + ring + Math.cos(a) * 176, 400 + Math.sin(a) * 176, INK, i % 3 ? 5 : 9); }
    const sec = Math.floor(lt) * 6 * 5; const mn = lt * 12;
    s += line(400 + ring, 400, 400 + ring + Math.sin((mn * Math.PI) / 180) * 140, 400 - Math.cos((mn * Math.PI) / 180) * 140, INK, 12);
    s += line(400 + ring, 400, 400 + ring + Math.sin(((sec + 90) * Math.PI) / 180) * 100, 400 - Math.cos(((sec + 90) * Math.PI) / 180) * 100, INK, 14);
    s += line(400 + ring, 400, 400 + ring + Math.sin((lt * 360 * Math.PI) / 180) * 160, 400 - Math.cos((lt * 360 * Math.PI) / 180) * 160, C.red, 5) + circ(400 + ring, 400, 14, INK, "none", 0);
    return s;
  };

  // ======================= Penyampai 5
  I.teacher = (lt, sc, t) => {
    let s = rect(60, 120, 500, 330, 16, "#fff", INK, 8) + rect(60, 440, 500, 20, 6, C.grey);
    const k = clamp(lt / 1.8);
    s += g(path("M0 -60 Q40 -40 50 -40 Q52 10 0 50 Q-52 10 -50 -40 Q-40 -40 0 -60Z", "none", C.blue2, 8), at(190, 280, ease(k * 2)));
    s += `<path d="M280 260 H${280 + 220 * clamp(k * 2 - 0.3)}" stroke="${C.teal}" stroke-width="12" stroke-linecap="round"/><path d="M280 320 H${280 + 180 * clamp(k * 2 - 0.7)}" stroke="${C.orange}" stroke-width="12" stroke-linecap="round"/>`;
    s += g(path("M0 0 l14 14 28 -30", "none", C.teal, 10), at(190, 380, pop(lt, 1.2)));
    const p = person({ skin: SKIN[1], hijab: C.pink, shirt: "#5E60CE", longSleeve: true, skirt: true, pants: "#3A0CA3", aL: 130, aL2: -20, aR: 15, aR2: 50, mood: "talk", glasses: true, seed: 5, holdL: rect(-6, -40, 12, 50, 4, C.yellow) }, t);
    s += shadow(640, 740, 110) + g(p.svg, at(640, 740, 0.95));
    return s;
  };

  I.school_desk = (lt, sc, t) => {
    let s = rect(0, 640, 800, 160, 0, "#E9C891", "none", 0) + shadow(400, 690, 300);
    s += rect(170, 380, 460, 40, 10, C.wood) + rect(190, 420, 420, 110, 6, "#B07D4C") + rect(200, 520, 24, 170, 6, C.grey) + rect(576, 520, 24, 170, 6, C.grey);
    s += rect(230, 560, 340, 30, 8, C.wood) + rect(250, 590, 20, 100, 6, C.grey) + rect(530, 590, 20, 100, 6, C.grey);
    s += g(rect(-60, -30, 120, 14, 4, C.red) + rect(-56, -46, 112, 16, 4, C.blue) + rect(30, -70, 10, 60, 3, C.yellow, INK, 3), at(300, 380));
    s += g(path("M-70 -40 Q-70 -110 0 -110 Q70 -110 70 -40 V90 Q70 110 50 110 H-50 Q-70 110 -70 90Z", C.teal) + rect(-50, 10, 100, 60, 14, "#3D9970") + path("M-40 -110 Q0 -160 40 -110", "none", INK, 8), at(560, 300 + Math.sin(t * 3) * 4, pop(lt, 0.3), 6));
    s += g(star(0, 0, 40, 5), at(640, 150, pop(lt, 0.8), t * 30));
    return window.K.card("school_desk", s, "#FFF3D6");
  };

  I.sprout = (lt, sc, t) => {
    let s = path("M240 600 L270 720 H530 L560 600Z", "#E07A5F") + rect(225, 580, 350, 40, 12, "#C8553D") + ell(400, 585, 160, 20, "#6B4226", "none", 0);
    const k = ease((lt - 0.4) / 1.4);
    s += `<path d="M400 585 Q${400 + Math.sin(t * 2) * 10} ${585 - 160 * k} 400 ${585 - 300 * k}" stroke="#2D6A4F" stroke-width="16" fill="none" stroke-linecap="round"/>`;
    if (k > 0.2) s += g(path("M0 0 Q-90 -60 -150 0 Q-80 40 0 0Z", C.lime), at(400, 585 - 150 * k, k)) + g(path("M0 0 Q90 -60 150 0 Q80 40 0 0Z", C.green2), at(400, 585 - 220 * k, k));
    if (k > 0.7) s += circ(400, 585 - 300 * k - 20, 34 * (k - 0.6) * 2.5, C.pink) + circ(400, 585 - 300 * k - 20, 12 * (k - 0.6) * 2.5, C.yellow);
    let can = path("M0 0 H160 V110 Q160 130 140 130 H20 Q0 130 0 110Z", C.blue) + path("M150 20 Q200 -10 210 40", "none", INK, 10) + path("M0 30 L-120 -40 L-110 -60 L10 0Z", C.blue);
    s += g(can, `translate(610 220) rotate(${-20 + Math.sin(t * 3) * 4})`);
    for (let i = 0; i < 6; i++) { const ph = (lt * 2 + i / 6) % 1; s += g(path("M0 0 C-8 12 -8 20 0 20 C8 20 8 12 0 0Z", "#4CC9F0", INK, 3), at(470 - ph * 40 + i * 6, 210 + ph * 300)); }
    return s;
  };

  I.kids = (lt, sc, t) => {
    let s = ground(660, "#A7D98B");
    const bag = (col) => rect(-36, -40, 72, 90, 18, col);
    const kids = [
      { skin: SKIN[0], hijab: "#fff", shirt: C.sky, longSleeve: true, skirt: true, pants: C.navy, age: "kid" },
      { skin: SKIN[3], shirt: "#fff", pants: C.navy, hair: "curly", age: "kid", tie: C.green },
      { skin: SKIN[1], shirt: C.yellow, pants: C.blue2, hair: "bun", hairColor: "#1B1B1B", age: "kid", skirt: true },
      { skin: SKIN[4], shirt: "#fff", pants: C.green, hair: "short", age: "kid" },
    ];
    kids.forEach((o, i) => { const x = 150 + i * 170, hop = Math.abs(Math.sin(t * 6 + i)) * 14;
      s += shadow(x, 690, 60) + g(g(bag([C.red, C.orange, C.purple, C.teal][i]), "translate(-50 -200)") + person(Object.assign({ aL: 40, aL2: 30, aR: 70, aR2: -20, mood: "happy", seed: i, walk: true }, o), t).svg, at(x + Math.min(lt, 2) * 20, 690 - hop, 0.85 * pop(lt, i * 0.12))); });
    s += cloud(620, 140, 0.7) + circ(130, 140, 50 + Math.sin(t * 2) * 4, C.yellow);
    return window.K.card("kids", s, "#D6F0FF");
  };

  I.brave_citizen = (lt, sc, t) => {
    const cape = path(`M-60 -330 Q${-170 + Math.sin(t * 5) * 20} -120 ${-150 + Math.sin(t * 5 + 1) * 30} -40 L60 -60 Q40 -200 60 -330Z`, C.red);
    const p = person({ skin: SKIN[2], hijab: C.navy, shirt: C.blue2, longSleeve: true, skirt: true, pants: C.navy, aR: 90, aR2: -80, aL: 40, aL2: 40, mood: "smile", brows: "angry", badge: true, seed: 8 }, t);
    let s = shadow(330, 730, 130) + g(cape + p.svg, at(330, 730, 1.15));
    const k = ease((lt - 0.3) / 0.5);
    s += g(rect(-90, -60, 180, 120, 12, "#C8A165") + path("M-90 -60 L0 10 L90 -60", "none", INK, 5) + note(0, -70, 130, 8), at(600 + k * 150, 330 - k * 120, 1, k * 60));
    if (lt > 0.4) for (let i = 0; i < 4; i++) s += line(480, 300 + i * 30, 520 + i * 10, 290 + i * 34, C.orange, 8);
    s += g(star(0, 0, 36), at(160, 180, pop(lt, 0.6), t * 40));
    return s;
  };

  I.scales = (lt, sc, t) => {
    const ang = Math.sin(t * 1.8) * 8 + 10 * ease(lt / 0.8);
    let s = shadow(400, 700, 180) + rect(300, 660, 200, 40, 12, C.wood) + rect(385, 220, 30, 450, 10, C.gold || "#F4A300") + circ(400, 210, 30, C.yellow);
    const beam = rect(-260, -12, 520, 24, 12, "#F4A300");
    const pan = (x, dy, inner) => g(line(-70, 0, 0, -150, INK, 4) + line(70, 0, 0, -150, INK, 4) + path("M-90 0 Q0 70 90 0Z", "#FFD166") + inner, at(x, 150 + dy));
    const r = (ang * Math.PI) / 180;
    s += g(beam, `translate(400 240) rotate(${ang})`);
    s += pan(400 - Math.cos(r) * 240, 240 - Math.sin(r) * 240 - 150 + 150, g(cash(0, -20, 100, 3), ""));
    s += pan(400 + Math.cos(r) * 240, 240 + Math.sin(r) * 240 - 150 + 150, star(0, -30, 30, 5, C.teal));
    return s.replace(/translate\(([\d.\-]+) ([\d.\-]+)\)/g, (m, a, b) => m);
  };

  I.checklist = (lt, sc, t) => {
    let s = shadow(400, 720, 230) + rect(200, 130, 400, 560, 26, C.wood) + rect(230, 170, 340, 500, 14, "#fff") + rect(330, 110, 140, 60, 18, C.grey);
    for (let i = 0; i < 4; i++) {
      const y = 250 + i * 110; s += rect(260, y - 30, 60, 60, 12, "#fff", INK, 5) + line(350, y, 530 - (i % 2) * 50, y, "#B8C2CC", 12);
      const k = clamp((lt - 0.3 - i * 0.4) / 0.25); if (k > 0) s += `<path d="M270 ${y} l18 20 36 -44" fill="none" stroke="${C.teal}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${k * 90} 100"/>`;
    }
    s += g(rect(-12, -150, 24, 140, 8, C.orange) + poly([[-12, -10], [12, -10], [0, 16]], "#F6D2B5"), at(560 + Math.sin(t * 4) * 6, 600, 1, 30));
    return s;
  };

  I.hands_stack = (lt, sc, t) => {
    let s = circ(400, 420, 290, "rgba(255,255,255,.55)", "none", 0);
    const arms = [[-1, SKIN[0], C.red], [1, SKIN[3], C.blue], [-1, SKIN[1], C.yellow], [1, SKIN[4], C.teal], [-1, SKIN[2], C.purple], [1, SKIN[1], C.orange]];
    arms.forEach(([side, sk, sl], i) => {
      const k = ease((lt - i * 0.14) / 0.35); if (k <= 0) return;
      const y = 560 - i * 52, x = 400 + side * (40 + (1 - k) * 420);
      let a = rect(0, -38, 420, 76, 34, sl) + rect(-10, -42, 40, 84, 14, "#fff");
      a += path("M-10 -36 Q-120 -46 -150 -10 Q-156 30 -110 40 L-10 38Z", sk, INK, 5) + rect(-70, -60, 26, 40, 13, sk, INK, 4);
      s += g(a, `translate(${x} ${y}) scale(${-side} 1)`);
    });
    if (lt > 1) for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + t; s += sparkle(400 + Math.cos(a) * 300, 400 + Math.sin(a) * 280, 22, C.yellow); }
    return s;
  };

  I.finale = (lt, sc, t) => {
    let s = "";
    s += line(640, 70, 640, 520, "#C9D1D9", 14) + flagMY(646, 80, 230, t, 10);
    const ppl = [
      { skin: SKIN[3], shirt: C.red, hair: "short", aL: 160, aL2: 0, aR: 150, aR2: 10 },
      { skin: SKIN[0], hijab: C.purple, shirt: C.yellow, longSleeve: true, skirt: true, pants: C.navy, aR: 165, aR2: 0 },
      { skin: SKIN[1], shirt: C.teal, hair: "spiky", glasses: true, aL: 150, aL2: 20, aR: 160, aR2: 0 },
      { skin: SKIN[2], hijab: C.orange, shirt: C.blue, longSleeve: true, skirt: true, pants: "#3D405B", aL: 160, aL2: 0 },
      { skin: SKIN[4], shirt: C.lime, hair: "curly", age: "kid", aL: 150, aL2: 10, aR: 150, aR2: 10 },
      { skin: SKIN[1], shirt: "#fff", hair: "bald", age: "old", mustache: true, aR: 140, aR2: 20 },
    ];
    const pos = [[150, 560, 0.62], [300, 600, 0.64], [460, 560, 0.62], [230, 770, 0.66], [400, 790, 0.6], [570, 760, 0.64]];
    ppl.forEach((o, i) => { const [x, y, sz] = pos[i]; const jump = Math.max(0, Math.sin(t * 6 + i * 1.1)) * 18;
      s += shadow(x, y, 60) + g(person(Object.assign({ mood: "happy", seed: i }, o), t).svg, at(x, y - jump, sz * pop(lt, 0.2 + i * 0.1))); });
    for (let i = 0; i < 6; i++) s += sparkle(100 + i * 130, 120 + (i % 3) * 50, 26 * Math.abs(Math.sin(t * 3 + i)), [C.yellow, C.red, C.blue][i % 3]);
    return s;
  };
})(window.ILL);
