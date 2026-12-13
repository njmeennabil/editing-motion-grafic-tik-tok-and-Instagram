# Integriti explainer — kinetic typography (16:9)

Video orang bercakap (5 penyampai) ditukar kepada video motion graphic explainer gaya kinetic typography,
Bahasa Melayu, 1920×1080, 30 fps, 3:35.77 (sama dengan video asal). Audio asal dikekalkan sebagai narasi.

**Output:** `output/integriti_explainer_16x9.mp4`

## Apa yang dibuat
| Bahagian | Cara |
|---|---|
| Noise reduction | DeepFilterNet3 pada keseluruhan audio (angin, kipas, bunyi bilik). Lantai bunyi semasa jeda: median −73.5 dBFS (Kuhen asalnya −32 dB). |
| Kelantangan | Setiap penyampai dinormalkan berasingan (dalam ±0.5 dB), kompresor lembut, limiter −1.5 dBTP. Akhir: −15.9 LUFS. |
| Teks = suara | Skrip disemak dengan 3 model (Whisper large-v3, Malaysian-Whisper, MMS) + skor akustik; masa setiap perkataan dari forced alignment (MMS_FA). Semakan automatik: 399/399 perkataan di skrin sama persis dan ikut urutan; tiada perkataan muncul awal. |
| SFX | `vendor/sfx-kit` (CC0) — duit, amaran, buzzer, ding positif, pop/stamp, boing (soalan), whoosh peralihan, tada + tepukan. Tiada bunyi sama berturut-turut; ~11 dB di bawah suara. |
| Muzik | "Your Breath" oleh Eugenio Mininni, Mixkit #634 (Mixkit Stock Music Free License) — sangat perlahan (≈20 dB di bawah suara), duck semasa bercakap. Tidak disimpan dalam repo. |
| Muka penyampai | Kad bucu bulat + nama, 3.6–4.5 s pada awal bahagian setiap penyampai, kemudian mengecil dan hilang. |
| Ilustrasi | 75 visual 2D vektor, setiap satu digunakan sekali — lihat `ILLUSTRATIONS.md`. |

## Beza skrip vs suara (teks ikut suara)
- P2 Kuhen: tiada "selamat sejahtera semua" dalam video; "Semuanya, semuanya bermula" (disebut dua kali); "**Diperkenalkan**" (skrip: dipergelarkan); "PIN **ialah**" (skrip: adalah); "**diedarkan**" (skrip: direkodkan); "**disarankan**" (skrip: disalurkan).
- P4 Haqeemi: "Jadi, **apakah** kesan".
- P5 Alia: "bantu **untuk** mengurangkan"; "bermula **dari** diri".
- Kurang pasti: "demi **kebebasan** diri" — model berbelah bahagi antara "kebebasan" dan "keperluan"; dikekalkan ikut skrip.

## Bina semula
```bash
python3 plan.py                    # words.json -> render/data.js, sfx_cues.json, ILLUSTRATIONS.md
python3 mix.py voice_dn48.wav music48.wav mix.wav   # audio
cd render && node capture.js /tmp/frames 0:6472 jpeg  # bingkai (Playwright)
```
`render/faces/` (bingkai muka dari video asal) dijana semula dengan ffmpeg dari crop dalam `plan.py` dan tidak disimpan dalam repo.
