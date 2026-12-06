# Rasuah — TikTok 9:16 (57.8 s)

A new animation over the **original voice-over (unchanged)**, timed word by word.
House style: Kinetic Typography + Floating UI Widget + Animated Infographic.

| File | What it is |
|---|---|
| `export/rasuah_tiktok.mp4` | Final video, 1080×1920, 30 fps, H.264 + AAC — ready to post on TikTok |
| `export/storyboard.jpg` | 17 key frames, one per scene |
| `export/keyframes/` | Those key frames at full size (file name = time and frame number) |
| `index.html` + `anim.js` | The animation (open `index.html` and click to play with sound; `?t=12.3` shows one moment) |
| `render.mjs` | Renders every frame to `out/frames/frame_0001.jpg …` |
| `mix.py` | Puts SFX (sfx-kit, CC0) under the voice and builds the MP4 |

Rebuild:

```bash
node render.mjs
python3 mix.py
```
