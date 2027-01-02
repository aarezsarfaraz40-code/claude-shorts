#!/usr/bin/env python3
"""Synthesize the quiet UI sound effects used by the Shadow reels (remotion/public/bazaar/).
All mono 48 kHz, peak -6 dB.  Run: python3 reels/tools/make_sfx.py"""
import numpy as np, wave, os
SR = 48000; OUT = os.path.join(os.path.dirname(__file__), "../../remotion/public/bazaar")
rng = np.random.default_rng(7)
def t(d): return np.arange(int(SR * d)) / SR
def env(x, a, r): n = len(x); e = np.ones(n); na = max(1, int(SR * a)); e[:na] = np.linspace(0, 1, na); e *= np.exp(-np.arange(n) / (SR * r)); return x * e
def bp(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x))
def sweep_noise(d, f0, f1, shape):
    n = rng.standard_normal(int(SR * d)); out = np.zeros_like(n); seg = 1024
    for i in range(0, len(n), seg):
        c = f0 + (f1 - f0) * (i / len(n)); out[i:i + seg] = bp(np.pad(n[i:i + seg], (0, max(0, seg - len(n[i:i + seg])))), c * 0.6, c * 1.6)[:len(n[i:i + seg])]
    return out * shape(np.linspace(0, 1, len(out)))
def save(name, x):
    x = x / (np.abs(x).max() + 1e-9) * 10 ** (-6 / 20)
    with wave.open(os.path.join(OUT, name + ".wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
bell_shape = lambda u: np.sin(np.pi * u) ** 2
save("sfx_whoosh", sweep_noise(0.45, 400, 3000, bell_shape))
save("swish_long", sweep_noise(0.9, 300, 4000, bell_shape))
save("swish_short", sweep_noise(0.25, 800, 4000, bell_shape))
save("sfx_riser", sweep_noise(1.2, 200, 5000, lambda u: u ** 2 * (1 - np.clip((u - 0.95) / 0.05, 0, 1))))
x = t(0.12); save("sfx_pop", env(np.sin(2 * np.pi * (900 - 2500 * x) * x), 0.002, 0.03))
x = t(0.05); save("sfx_tick", env(np.sin(2 * np.pi * 2200 * x) + 0.3 * bp(rng.standard_normal(len(x)), 2000, 8000), 0.0005, 0.008))
x = t(0.9); save("sfx_ding", env(np.sin(2 * np.pi * 1320 * x) + 0.4 * np.sin(2 * np.pi * 2640 * x), 0.002, 0.25))
x = t(1.6); save("sfx_bell", env(sum(a * np.sin(2 * np.pi * f * x) for f, a in [(880, 1), (1760, .5), (2350, .3), (3520, .15)]), 0.002, 0.45))
x = t(0.6); save("sfx_impact", env(np.sin(2 * np.pi * (120 * np.exp(-x * 6) + 45) * x) + 0.5 * env(bp(rng.standard_normal(len(x)), 60, 1500), 0.001, 0.04), 0.001, 0.15))
print("ok")
