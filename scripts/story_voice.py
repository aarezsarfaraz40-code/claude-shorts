#!/usr/bin/env python3
"""Voice, sound and timing for an animated story episode. Runs offline, no paid API.

Usage:
  ~/.story-voice/venv/bin/python scripts/story_voice.py EPISODE.json

Writes remotion/public/stories/<id>/audio.wav and timeline.json (line, word and
mouth-movement timings). Text supports {spoken words|caption text}.
"""
import difflib
import json
import re
import sys
import tempfile
from pathlib import Path

import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parent.parent
MODELS = Path.home() / ".story-voice" / "models"
SR = 48000
FPS = 30
RNG = np.random.default_rng(7)


def load_kokoro(names):
    from kokoro_onnx import Kokoro

    voices = {n: np.fromfile(MODELS / f"{n}.bin", dtype=np.float32).reshape(-1, 1, 256) for n in names}
    path = Path(tempfile.mkdtemp()) / "voices.npz"
    np.savez(path, **voices)
    return Kokoro(str(MODELS / "model.onnx"), str(path))


def resample(x, src, dst=SR):
    n = int(len(x) * dst / src)
    spec = np.fft.rfft(x)
    out = np.zeros(n // 2 + 1, dtype=complex)
    k = min(len(spec), len(out))
    out[:k] = spec[:k]
    return np.fft.irfft(out, n) * (n / len(x))


def bandpass(x, lo, hi):
    f = np.fft.rfftfreq(len(x), 1 / SR)
    gain = 1 / (1 + (lo / np.maximum(f, 1)) ** 6) / (1 + (f / hi) ** 8)
    return np.fft.irfft(np.fft.rfft(x) * gain, len(x))


def level(x, rms):
    active = x[np.abs(x) > 0.02 * np.abs(x).max()]
    return x * rms / np.sqrt(np.mean(active**2))


def parse(text):
    """-> [(caption token, [spoken words])]"""
    units = []
    for m in re.finditer(r"\{([^|]+)\|([^}]+)\}(\S*)|(\S+)", text):
        if m.group(1):
            units.append((m.group(2) + m.group(3), m.group(1).split()))
        else:
            units.append((m.group(4), [m.group(4)]))
    return units


def norm(w):
    return re.sub(r"[^a-z0-9]", "", w.lower())


def align(units, heard, duration):
    """Time every caption token, using recognised words as anchors."""
    spoken = [w for _, ws in units for w in ws]
    starts, ends = [None] * len(spoken), [None] * len(spoken)
    sm = difflib.SequenceMatcher(a=[norm(w) for w in spoken], b=[norm(h[0]) for h in heard], autojunk=False)
    for a, b, n in sm.get_matching_blocks():
        for i in range(n):
            starts[a + i], ends[a + i] = heard[b + i][1], heard[b + i][2]
    i = 0
    while i < len(spoken):
        if starts[i] is not None:
            i += 1
            continue
        j = i
        while j < len(spoken) and starts[j] is None:
            j += 1
        t0 = ends[i - 1] if i else 0.0
        t1 = starts[j] if j < len(spoken) else duration
        weights = np.cumsum([0] + [len(w) + 1 for w in spoken[i:j]])
        for k in range(i, j):
            starts[k] = t0 + (t1 - t0) * weights[k - i] / weights[-1]
            ends[k] = t0 + (t1 - t0) * weights[k - i + 1] / weights[-1]
        i = j
    out, p = [], 0
    for cap, ws in units:
        out.append({"text": cap, "start": float(starts[p]), "end": float(ends[p + len(ws) - 1])})
        p += len(ws)
    return out


# --- synthesised sounds (no samples, nothing to license) ---
def tt(d):
    return np.arange(int(d * SR)) / SR


def sfx(name):
    if name == "ring":
        t = tt(1.1)
        trill = np.sin(2 * np.pi * 880 * t) * (np.sin(2 * np.pi * 11 * t) > 0) + np.sin(2 * np.pi * 1108 * t) * (np.sin(2 * np.pi * 11 * t) <= 0)
        return bandpass(trill * np.minimum(1, (1.1 - t) * 8), 300, 4000) * 0.10
    if name == "click":
        t = tt(0.08)
        return np.sin(2 * np.pi * 1400 * t) * np.exp(-t * 70) * 0.25
    if name == "hit":
        t = tt(1.4)
        return (np.sin(2 * np.pi * (42 * t + 6 * (1 - np.exp(-t * 14)))) * np.exp(-t * 3.2)) * 0.5
    if name == "whoosh":
        t = tt(0.45)
        return bandpass(RNG.normal(size=len(t)), 500, 3500) * np.sin(np.pi * t / 0.45) ** 3 * 0.16
    if name == "ding":
        t = tt(0.9)
        return sum(np.sin(2 * np.pi * f * t) * a for f, a in ((1175, 1), (2350, 0.35), (3525, 0.12))) * np.exp(-t * 6) * 0.14
    if name == "door":
        t = tt(1.0)
        f = 260 + 160 * t + 25 * np.sin(2 * np.pi * 7 * t)
        creak = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (0.4 + 0.6 * RNG.random(len(t)))
        out = bandpass(creak, 400, 2200) * np.sin(np.pi * t) * 0.10
        c = tt(0.05)
        out[: len(c)] += RNG.normal(size=len(c)) * np.exp(-c * 90) * 0.25
        return out
    raise ValueError(f"unknown sfx {name}")


def music(moods, total):
    t = tt(total)
    env = {m: np.zeros(len(t)) for m in ("tense", "warm")}
    for start, end, mood in moods:
        if mood in env:
            env[mood][int(start * SR) : int(end * SR)] = 1
    k = int(0.3 * SR)
    kernel = np.ones(k) / k
    n = len(t) + k
    for m in env:
        env[m] = np.fft.irfft(np.fft.rfft(env[m], n) * np.fft.rfft(kernel, n), n)[: len(t)]
    wob = 1 + 0.25 * np.sin(2 * np.pi * 0.3 * t)
    tense = sum(np.sin(2 * np.pi * f * t + p) for f, p in ((55, 0), (110.4, 1), (130.8, 2), (164.6, 3), (233.1, 4))) * 0.03 * wob
    for beat in np.arange(0, total - 0.4, 0.9):
        for off, a in ((0, 1.0), (0.2, 0.65)):
            i, b = int((beat + off) * SR), tt(0.18)
            seg = np.sin(2 * np.pi * 52 * b) * np.exp(-b * 20) * a * 0.32
            seg = seg[: max(0, len(tense) - i)]
            tense[i : i + len(seg)] += seg
    warm = np.zeros(len(t))
    chords = [(220, 261.6, 329.6), (174.6, 220, 261.6), (261.6, 329.6, 392), (196, 246.9, 293.7)]
    for n_, s in enumerate(np.arange(0, total, 0.25)):
        f = chords[(n_ // 8) % 4][(0, 1, 2, 1)[n_ % 4]] * 2
        i, b = int(s * SR), tt(0.5)
        seg = (np.sin(2 * np.pi * f * b) + 0.3 * np.sin(4 * np.pi * f * b)) * np.exp(-b * 7) * np.minimum(1, b * 300) * 0.045
        seg = seg[: len(warm) - i]
        warm[i : i + len(seg)] += seg
    return tense * env["tense"] + warm * env["warm"]


def main():
    episode = json.loads(Path(sys.argv[1]).read_text())
    cast = episode["cast"]
    from faster_whisper import WhisperModel

    kokoro = load_kokoro({c["voice"] for c in cast.values()})
    asr = WhisperModel("base.en", device="cpu", compute_type="int8")

    lead, cursor = 0.15, 0.15
    clips, lines, moods, report = [], [], [], []
    for line in episode["lines"]:
        who = cast[line["speaker"]]
        units = parse(line["text"])
        spoken = " ".join(w for _, ws in units for w in ws)
        lang = "en-gb" if who["voice"].startswith("b") else "en-us"
        raw, sr = kokoro.create(spoken, voice=who["voice"], speed=line.get("speed", who.get("speed", 1.0)), lang=lang)
        segs, _ = asr.transcribe(resample(raw, sr, 16000).astype(np.float32), word_timestamps=True, language="en")
        heard = [(w.word.strip(), w.start, w.end) for s in segs for w in s.words]
        report.append((spoken, " ".join(h[0] for h in heard)))

        x = resample(raw, sr)
        if line.get("fx") == "phone":
            x = np.tanh(bandpass(x, 380, 3300) * 4)
        x = level(x, 0.13)
        dur = len(x) / SR
        words = [{**w, "start": w["start"] + cursor, "end": w["end"] + cursor} for w in align(units, heard, dur)]
        lines.append({"speaker": line["speaker"], "shot": line["shot"], "start": cursor, "end": cursor + dur, "words": words})
        clips.append((cursor, x))
        for name, off in line.get("sfx", []):
            clips.append((cursor + off, sfx(name)))
        nxt = cursor + dur + line.get("pause", 0.15)
        moods.append((cursor - lead if cursor == lead else cursor, nxt, line.get("mood", "tense")))
        cursor = nxt

    total = cursor
    mix = music(moods, total)
    for start, x in clips:
        i = int(start * SR)
        x = x[: len(mix) - i]
        mix[i : i + len(x)] += x
    mix = np.tanh(mix * 1.1)
    mix *= 0.89 / np.abs(mix).max()

    # mouth openness per frame, from the voice alone
    frames = int(np.ceil(total * FPS))
    voice = np.zeros(int(total * SR) + SR)
    for (start, x), _ in zip([c for c in clips if any(abs(c[0] - l["start"]) < 1e-9 and len(c[1]) == round((l["end"] - l["start"]) * SR) for l in lines)], lines):
        voice[int(start * SR) : int(start * SR) + len(x)] += x
    hop = SR // FPS
    mouth = np.array([np.sqrt(np.mean(voice[f * hop : (f + 1) * hop] ** 2)) for f in range(frames)])
    mouth = np.clip(mouth / 0.2, 0, 1)

    out = ROOT / "remotion" / "public" / "stories" / episode["id"]
    out.mkdir(parents=True, exist_ok=True)
    sf.write(out / "audio.wav", mix, SR)
    (out / "timeline.json").write_text(json.dumps({
        "id": episode["id"], "duration": total, "audio": f"stories/{episode['id']}/audio.wav",
        "lines": lines, "mouth": [round(float(m), 3) for m in mouth],
    }))
    for want, got in report:
        same = [norm(w) for w in want.split()] == [norm(w) for w in got.split()]
        print("OK  " if same else "DIFF", want, "" if same else f"\n     heard: {got}")
    print(f"duration {total:.1f}s -> {out}")


if __name__ == "__main__":
    main()
