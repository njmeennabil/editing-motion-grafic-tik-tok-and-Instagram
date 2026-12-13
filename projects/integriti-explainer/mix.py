"""Audio mix: denoised voice (per-speaker loudness-normalised) + synced SFX + very soft ducked music.

usage: python3 mix.py <denoised_voice_48k.wav> <music.wav (48k stereo)> <out.wav>
"""
import json, os, subprocess, sys
import numpy as np, soundfile as sf, pyloudnorm as pyln

HERE = os.path.dirname(os.path.abspath(__file__))
SFX_DIR = os.path.join(HERE, "..", "..", "vendor", "sfx-kit")
SR = 48000
VOICE_LUFS = -16.0 - 3.01  # mono target; duplicated to stereo it measures -16 LUFS
SFX_BUS_DB = -5.0      # extra trim on every sound effect so the voice stays on top
MUSIC_LUFS = -32.0     # stereo bed level before ducking (16 dB under the voice)
DUCK_DB = -7.0         # further reduction while someone speaks

voice_path, music_path, out_path = sys.argv[1:4]
words = json.load(open(os.path.join(HERE, "words.json")))
cues = json.load(open(os.path.join(HERE, "sfx_cues.json")))
meta = {s["id"]: s for s in json.load(open(os.path.join(SFX_DIR, "sounds.json")))["sounds"]}
B = [0, 48.47, 88.83, 141.6, 181.13]

# ---------------------------------------------------------------- voice
v, sr = sf.read(voice_path, dtype="float64"); assert sr == SR
if v.ndim > 1: v = v.mean(1)
meter = pyln.Meter(SR)
# high-pass 70 Hz (2nd order biquad)
def biquad_hp(x, f0, q=0.707):
    w0 = 2 * np.pi * f0 / SR; al = np.sin(w0) / (2 * q); c = np.cos(w0)
    b = np.array([(1 + c) / 2, -(1 + c), (1 + c) / 2]); a = np.array([1 + al, -2 * c, 1 - al])
    from scipy.signal import lfilter
    return lfilter(b / a[0], a / a[0], x)
v = biquad_hp(v, 70)
edges = [int(b * SR) for b in B] + [len(v)]
gains = np.zeros(len(v))
for i in range(5):
    a, b = edges[i], edges[i + 1]
    L = meter.integrated_loudness(v[a:b])
    gains[a:b] = 10 ** ((VOICE_LUFS - L) / 20)
    print(f"speaker {i+1}: {L:6.1f} LUFS -> gain {VOICE_LUFS - L:+.1f} dB")
# smooth gain steps over 20 ms
k = int(0.02 * SR); gains = np.convolve(np.pad(gains, (k, k), mode="edge"), np.ones(k) / k, mode="same")[k:-k]
v = v * gains
# gentle compressor (RMS, 3:1 above -22 dBFS) to even out words
def compress(x, thr_db=-22, ratio=3.0, win=0.03):
    from scipy.ndimage import uniform_filter1d
    env = uniform_filter1d(x * x, int(win * SR))
    lvl = 10 * np.log10(env + 1e-12)
    over = np.maximum(0, lvl - thr_db)
    gr = uniform_filter1d(-(over - over / ratio), int(0.01 * SR))
    return x * 10 ** (gr / 20)
v = compress(v)
v *= 10 ** ((VOICE_LUFS - meter.integrated_loudness(v)) / 20)

# speech mask from word timings
speech = np.zeros(len(v), bool)
for w in words:
    speech[max(0, int((w["s"] - 0.05) * SR)):int((w["e"] + 0.05) * SR)] = True

N = len(v)
mix_sfx = np.zeros((N, 2))
for c in cues:
    m = meta[c["id"]]
    x, sr2 = sf.read(os.path.join(SFX_DIR, m["file"]), dtype="float64"); assert sr2 == SR
    if x.ndim == 1: x = np.stack([x, x], 1)
    start = int((c["t"] - m["sync"]["at"]) * SR)
    on, be = int(m["timing"]["onset"] * SR), int(m["timing"]["body_end"] * SR)
    overl = speech[max(0, start + on):max(0, start + be)].any()
    g = c.get("gain", 0) + SFX_BUS_DB + (m["under_voiceover_db"] if overl else 0)
    a, b = max(0, start), min(N, start + len(x))
    mix_sfx[a:b] += x[a - start:b - start] * 10 ** (g / 20)

# ---------------------------------------------------------------- music
mu, sr3 = sf.read(music_path, dtype="float64"); assert sr3 == SR
if mu.ndim == 1: mu = np.stack([mu, mu], 1)
mu = mu[:N] if len(mu) >= N else np.pad(mu, ((0, N - len(mu)), (0, 0)))
mu *= 10 ** ((MUSIC_LUFS - meter.integrated_loudness(mu)) / 20)
duck = np.where(speech, 10 ** (DUCK_DB / 20), 1.0)
kk = int(0.25 * SR); duck = np.convolve(np.pad(duck, (kk, kk), mode="edge"), np.ones(kk) / kk, mode="same")[kk:-kk]
fade = np.ones(N); fi, fo = int(1.0 * SR), int(3.0 * SR)
fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo)
mu *= (duck * fade)[:, None]

# ---------------------------------------------------------------- sum + limiter
voice2 = np.stack([v, v], 1)
out = voice2 + mix_sfx + mu
peak = np.abs(out).max()
ceiling = 10 ** (-1.5 / 20)
if peak > ceiling:  # look-ahead peak limiter: min-filtered gain, smoothed
    from scipy.ndimage import minimum_filter1d, uniform_filter1d
    g = np.minimum(1, ceiling / np.maximum(np.abs(out).max(1), 1e-9))
    g = uniform_filter1d(minimum_filter1d(g, int(0.01 * SR)), int(0.005 * SR))
    out *= g[:, None]
    out = np.clip(out, -ceiling, ceiling)
sf.write(out_path, out.astype(np.float32), SR, subtype="PCM_24")
for name, sig in [("voice", voice2), ("sfx", mix_sfx), ("music", mu), ("mix", out)]:
    try: L = meter.integrated_loudness(sig)
    except Exception: L = float("nan")
    print(f"{name:6s} integrated {L:6.1f} LUFS  peak {20*np.log10(np.abs(sig).max()+1e-12):6.1f} dBFS")
np.save(out_path + ".speech.npy", speech)
sf.write(out_path.replace(".wav", "_stem_voice.wav"), v.astype(np.float32), SR, subtype="PCM_24")
sf.write(out_path.replace(".wav", "_stem_bed.wav"), (mix_sfx + mu).astype(np.float32), SR, subtype="PCM_24")
