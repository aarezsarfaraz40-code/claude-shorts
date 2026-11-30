#!/usr/bin/env python3
"""Original laid-back West-coast / G-funk style instrumental bed (copyright-free, written from scratch).
92 BPM, Dm7 - Gm7 - Bbmaj7 - A7 loop: boom-bap drums, round synth bass, Rhodes-like chords,
a soft portamento "whine" lead every other 8 bars. Meant to sit very low under a voiceover.
Usage: python3 make_gfunk.py out.wav seconds"""
import sys, wave
import numpy as np

SR = 44100
DUR = float(sys.argv[2])
BPM = 92.0
BEAT = 60 / BPM
BAR = 4 * BEAT
N = int(SR * (DUR + 2))
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(3)


def hz(m): return 440 * 2 ** ((m - 69) / 12)


def put(sig, t, pan=0.0, gain=1.0):
    i = int(t * SR)
    if i >= N: return
    j = min(N, i + len(sig)); s = sig[: j - i] * gain
    L[i:j] += s * (1 - max(0, pan)); R[i:j] += s * (1 + min(0, pan))


def kick():
    n = int(0.35 * SR); t = np.arange(n) / SR
    f = 48 + 90 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7) * 0.9


def snare():
    n = int(0.25 * SR); t = np.arange(n) / SR
    s = rng.standard_normal(n) * np.exp(-t * 16) * 0.5 + np.sin(2 * np.pi * 185 * t) * np.exp(-t * 22) * 0.35
    return np.convolve(s, np.ones(3) / 3, "same")


def hat(open_=False):
    n = int((0.14 if open_ else 0.04) * SR); t = np.arange(n) / SR
    s = np.diff(np.r_[0, rng.standard_normal(n)])
    return s * np.exp(-t * (16 if open_ else 80)) * 0.16


def rhodes(notes, dur):
    n = int(dur * SR); t = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * hz(m) * t) * (1 + 0.25 * np.sin(2 * np.pi * hz(m) * 2 * t)) for m in notes)
    trem = 1 + 0.15 * np.sin(2 * np.pi * 4.5 * t)
    return s * trem * np.minimum(1, t / 0.01) * np.exp(-t * 1.1) * 0.09


def bass(m, dur):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * hz(m) * t) + 0.3 * np.sin(2 * np.pi * hz(m) * 2 * t)
    return np.tanh(s * 1.4) * np.minimum(1, t / 0.008) * np.exp(-t * 2.2) * 0.45


def whine(m1, m2, dur):
    n = int(dur * SR); t = np.arange(n) / SR
    k = np.clip(t / (dur * 0.35), 0, 1)
    f = hz(m1) * (hz(m2) / hz(m1)) ** k * (1 + 0.012 * np.sin(2 * np.pi * 5.5 * t))
    ph = np.cumsum(f) / SR
    s = np.sin(2 * np.pi * ph) + 0.35 * np.sin(4 * np.pi * ph)
    return s * np.minimum(1, t / 0.06) * np.minimum(1, (dur - t) / 0.25) * 0.07


CHORDS = [[62, 65, 69, 72], [55, 58, 62, 65], [58, 62, 65, 69], [57, 61, 64, 67]]  # Dm7 Gm7 Bbmaj7 A7
ROOTS = [38, 43, 46, 45]
BASSLINE = [(0, 0), (1.5, 0), (2.5, 7), (3.25, 12)]  # (beat offset, semitone)
WHINE = [(81, 84), (84, 81), (81, 77), (76, 79)]

bars = int(DUR / BAR) + 1
for b in range(bars):
    t0 = b * BAR
    c = b % 4
    put(rhodes(CHORDS[c], BAR * 0.98), t0, 0.15)
    for off, semi in BASSLINE:
        put(bass(ROOTS[c] + semi, BEAT * 0.9), t0 + off * BEAT)
    for beat in range(4):
        tb = t0 + beat * BEAT
        if beat in (0, 2): put(kick(), tb)
        if beat == 2 and b % 2: put(kick(), tb + BEAT * 0.5, 0, 0.6)
        if beat in (1, 3): put(snare(), tb, 0, 0.8)
        for h in range(2):  # swung 8ths
            put(hat(open_=(beat == 3 and h == 1)), tb + h * BEAT * 0.58, -0.25)
    if (b // 8) % 2 == 1:  # lead whine every other 8 bars
        m1, m2 = WHINE[c]
        put(whine(m1, m2, BAR * 0.9), t0 + 0.05, -0.2)

mix = np.stack([L, R], 1)[: int(SR * DUR)]
fade = np.minimum(1, np.minimum(np.arange(len(mix)) / (SR * 2.0), (len(mix) - np.arange(len(mix))) / (SR * 3.0)))
mix *= fade[:, None]
mix = np.tanh(mix * 1.2)
mix /= np.max(np.abs(mix)) + 1e-9
mix *= 0.85
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("ok", DUR)
