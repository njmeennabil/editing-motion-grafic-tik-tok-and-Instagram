---
name: gaya-editing-saya
description: The owner's personal motion-graphics editing style for TikTok and Instagram (Reels) — the three widget types they use (Floating UI Widget, Kinetic Typography, Animated Infographic). Use for EVERY video, animation, motion graphic, overlay or edit made in this repo, before choosing motions, styles or sounds, and whenever the user says "gaya saya", "style saya", "macam biasa" or asks for a widget.
---

# Gaya Editing Saya (My Editing Style)

Platform: **TikTok & Instagram Reels** — vertical **9:16 (1080×1920)**, 30 fps unless told otherwise.
Keep text and widgets inside the safe area (avoid top ~250 px and bottom ~400 px where the app UI sits, and the right ~150 px with the like/comment buttons).

## Jenis widget (widget types)

Every edit is built from one or more of these three. Ask which one(s) if the user doesn't say.

### 1. Floating UI Widget
UI-style cards, panels, chat bubbles, notifications, buttons, stat cards or app mockups that float over the footage.
- Soft glass / rounded cards, gentle shadow, slight parallax drift or float (never fully static).
- Enter with a spring pop or slide-up + fade; exit quickly.
- Good sources: `opus-motion` (UI mockups, data/HUD, `testimonial-chat`, `app-store-preview`), `ui-ux-pro-max` / `ui-styling` / `design-system` for the card design, `motion-broll`.
- Sound: soft pops / UI clicks (`sfx-kit`).

### 2. Kinetic Typography
Animated words that carry the message — synced to the voice or beat.
- Big, bold, high-contrast words; one idea per beat; highlight the key word (colour, scale or stamp).
- Motion: word-by-word reveal, scale punch, slam, slide, mask wipe; timed to speech/beat.
- Good sources: `opus-motion` (titles, `stamp-slam`, `social-short-captions`), `explainer-high-energy` / `explainer-engaging`, `lemo-opuscar` styles.
- Sound: whooshes and hits on key words (`sfx-kit`, `sound-effects`).

### 3. Animated Infographic
Data and facts shown visually — numbers, charts, steps, timelines, comparisons.
- Count-up numbers, bars/lines that grow, icons that build step by step; one number per moment.
- Clear labels, readable on a phone in under 2 seconds.
- Good sources: `opus-motion` (`stats-reveal`, data/HUD, `history-timeline`, `onboarding-steps`), `explainer-default`, `openmontage` (animated-explainer pipeline).
- Sound: `tone-step-*` and data ticks as items build (`sfx-kit`).

## Gaya tetap: "Clipping Meme" (diluluskan owner, video ArtCraft)
**Default untuk semua video** melainkan owner minta lain. Rujukan & template: `projects/artcraft-tiktok/`
(salin `engine.js`, `style.css`, `index.html`, `timeline.py`, `shoot.js`, `board.py`, `render.js`, `sfx.py`, `music.py`; tulis `shots.js` baru).

**Aliran kerja**
1. Owner bagi skrip + VO (biasanya folder Drive). Transkrip dengan masa setiap perkataan, buang senyap panjang.
2. Buat storyboard frame by frame dan **hantar dulu; jangan render sebelum owner setuju**.
3. Render penuh, semak, hantar. Tawarkan juga versi tanpa muzik (VO + SFX) untuk lagu TikTok.
- Kalau ada ayat VO yang salah fakta atau tersasul, cadang potong dan beritahu owner; jangan ubah senyap-senyap.
- Cakap Bahasa Melayu santai dengan owner; teks dalam video pun sama ("korang", "aku", "nak").

**Visual**
- 9:16 penuh. Warna rata terang bertukar setiap shot: kuning `#ffc92e`, merah `#ea3b2e`, biru `#4e7bfb`, hijau `#12a866`, kertas `#f4f0e6`, gelap `#101116`, atau warna jenama topik.
- Latar: grid alas potong (cutting mat) atau sinar berputar.
- Meme pada punch line: foto berbingkai putih dengan kotak selection biru putus-putus + cursor, atau cutout sticker outline putih. Semak kualiti cutout; kalau buruk guna foto berbingkai.
- Teks: Archivo 900 condensed huruf besar, 1-2 baris, kata kunci warna lain; nama produk Archivo expanded; label JetBrains Mono.
- Cop senget (stamp) untuk kata kunci, kad UI putih terapung, ikon/skrin **sebenar** produk, garis pangkah merah untuk "ganti X".
- Senarai panjang: satu item satu skrin (~0.7 s, kiraan 05/15), kemudian jadual penuh dengan highlight berjalan.
- Kapsyen: kotak gelap di y~1424, maks 4 perkataan, perkataan semasa kuning, ikut VO, tak bercampur dua ayat.
- Setiap elemen masuk tepat pada perkataan VO. Peralihan 0.3 s: cut, up, left, iris. Tiada frame beku > 1.5 s.
- CTA hujung: kotak komen menaip kata kunci, mesej link, butang Follow.

**Audio**: VO paling jelas; SFX dari `vendor/sfx-kit` pada setiap gerakan; beat 112 BPM yang turun bila VO bercakap; -14 LUFS, puncak bawah -1.5 dBFS.

**Jangan**: tiru video rujukan sebijik, reka angka/fakta, commit VO atau klip meme ke GitHub.

## Rules
- Hook in the first 1–2 seconds; keep pace fast (cut or change something every ~1–2 s).
- Check a contact sheet / still of the render before handing over.
- If the user adds new style details (fonts, colours, brand, pacing), **add them to this file**.
