"""Mix SFX (sfx-kit, CC0) under the untouched original voice-over, then mux with out/frames -> out/rasuah_tiktok.mp4"""
import subprocess, pathlib

ROOT = pathlib.Path(__file__).resolve().parent
SFX = ROOT.parents[1] / 'vendor/sfx-kit/sounds'
F = {p.stem: p for p in SFX.rglob('*.wav')}

# (time s, sound, gain dB) — times follow the voice-over word starts used in anim.js
CUES = [
    (0.00, 'whoosh-medium-hard', -10), (0.70, 'pop-small-in', -12), (1.20, 'pop-small-in', -12),
    (1.60, 'cinematic-drum-big', -4), (1.64, 'digital-glitch-clear', -14), (1.90, 'pop-medium-in', -14),
    (3.12, 'whoosh-fast-hard', -12), (4.06, 'pop-small-in', -13), (4.90, 'impact-deep-hard', -6),
    (5.45, 'digital-glitch-clear', -13), (5.66, 'pop-small-in', -14), (6.40, 'pop-medium-in', -12), (6.75, 'impact-medium-soft', -10),
    (6.92, 'whoosh-fast-hard', -12), (7.10, 'pop-small-in', -14), (7.30, 'pop-small-in', -14), (7.92, 'whoosh-medium-soft', -12),
    (8.74, 'pop-medium-in', -12), (9.30, 'tone-step-1', -15), (9.45, 'tone-step-2', -15), (9.60, 'tone-step-3', -15),
    (9.78, 'whoosh-fast-soft', -12), (10.46, 'impact-medium-soft', -8), (11.12, 'pop-medium-in', -12), (11.94, 'impact-deep-hard', -6),
    (12.38, 'impact-medium-soft', -12), (12.82, 'whoosh-fast-hard', -12), (13.08, 'cinematic-drum-big', -6),
    (14.70, 'digital-glitch-clear', -13), (14.85, 'pop-medium-in', -12), (15.20, 'data-decrease-medium', -12), (16.10, 'impact-medium-soft', -10),
    (16.57, 'whoosh-fast-hard', -12), (17.95, 'whoosh-fast-soft', -12), (18.27, 'impact-deep-hard', -6), (18.62, 'boom-hit-medium', -8),
    (19.69, 'whoosh-fast-hard', -12), (21.12, 'impact-deep-hard', -6), (21.16, 'digital-glitch-clear', -14), (22.46, 'pop-medium-in', -12),
    (22.99, 'whoosh-fast-hard', -12), (23.58, 'cinematic-drum-big', -5), (23.96, 'whoosh-fast-soft', -12),
    (24.94, 'whoosh-fast-hard', -12), (25.88, 'impact-deep-hard', -6), (26.54, 'whoosh-fast-hard', -12), (26.70, 'time-clock-fast', -14),
    (28.36, 'boom-hit-medium', -7), (28.40, 'digital-glitch-clear', -12), (28.62, 'shimmer-medium-bright', -10),
    (29.38, 'impact-medium-soft', -10), (31.02, 'cinematic-drum-big', -4), (32.70, 'impact-deep-hard', -6),
    (33.14, 'whoosh-fast-hard', -12), (33.92, 'shimmer-medium-bright', -11), (35.68, 'pop-small-in', -14), (36.08, 'pop-small-in', -13),
    (36.85, 'whoosh-fast-hard', -12),
    (37.60, 'tone-step-1', -11), (37.90, 'writing-pen-tick', -12), (38.84, 'tone-step-2', -11), (39.14, 'writing-pen-tick', -12),
    (40.10, 'tone-step-3', -11), (40.40, 'writing-pen-tick', -12), (41.52, 'tone-step-4', -11), (41.82, 'writing-pen-tick', -12),
    (42.54, 'shimmer-medium-bright', -12),
    (43.11, 'whoosh-fast-hard', -12), (43.24, 'whoosh-fast-soft', -11), (43.76, 'whoosh-fast-soft', -11), (44.58, 'cinematic-drum-big', -4),
    (45.42, 'whoosh-fast-hard', -12), (45.95, 'transform-grow', -13), (46.50, 'impact-medium-soft', -10), (47.32, 'shimmer-medium-bright', -10),
    (48.40, 'pop-small-in', -13), (49.64, 'pop-medium-in', -13),
    (50.33, 'whoosh-fast-hard', -12), (50.56, 'impact-deep-hard', -6), (51.08, 'impact-deep-hard', -6), (51.38, 'whoosh-fast-soft', -12),
    (51.76, 'impact-deep-hard', -6), (52.68, 'cinematic-drum-big', -4), (52.75, 'shimmer-medium-bright', -11),
    (53.59, 'whoosh-medium-soft', -12), (53.70, 'notification-message-in-soft', -10), (56.95, 'pop-medium-in', -11),
    (57.15, 'pop-small-in', -13), (57.30, 'pop-small-in', -13),
]

def run():
    inputs, chains = ['-i', str(ROOT / 'audio/source.mp4')], []
    for i, (t, name, db) in enumerate(CUES, start=1):
        inputs += ['-i', str(F[name])]
        ms = int(t * 1000)
        chains.append(f'[{i}:a]aresample=44100,aformat=channel_layouts=stereo,volume={db}dB,adelay={ms}|{ms}[s{i}]')
    sfx = ''.join(f'[s{i}]' for i in range(1, len(CUES) + 1))
    graph = ';'.join(chains + [
        f'{sfx}amix=inputs={len(CUES)}:normalize=0[fx]',
        '[0:a]volume=-3dB[vo]',
        '[vo][fx]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.93:level=false[out]',
    ])
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *inputs, '-filter_complex', graph, '-map', '[out]',
                    '-c:a', 'pcm_s16le', str(ROOT / 'out/mix.wav')], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', str(ROOT / 'out/frames/frame_%04d.jpg'),
                    '-i', str(ROOT / 'out/mix.wav'), '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p',
                    '-profile:v', 'high', '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '192k', '-shortest',
                    str(ROOT / 'out/rasuah_tiktok.mp4')], check=True)

if __name__ == '__main__':
    run()
