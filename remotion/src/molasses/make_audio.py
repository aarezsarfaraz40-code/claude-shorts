"""Voiceover, word timings, music and SFX for the molasses reel. All generated locally.

Usage (from remotion/): python src/molasses/make_audio.py <kokoro model dir>
"""
import json
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from faster_whisper import WhisperModel
from kokoro_onnx import Kokoro

HERE = Path(__file__).parent
SR = 24000
VOICE, SPEED = "am_michael", 1.22

# One line per shot: (shot id, pause before, text)
LINES = [
    ("wave", 0.05, "A wave of syrup once swallowed a whole city street."),
    ("notwater", 0.10, "Not water. Syrup."),
    ("tank", 0.20, "In 1919, a Boston company had a giant tank,"),
    ("fill", 0.02, "and filled it with over two million gallons of molasses."),
    ("problem", 0.15, "There was one problem."),
    ("leak", 0.15, "But the tank was leaking."),
    ("kids", 0.15, "Kids would walk up with cups, and collect it."),
    ("fix", 0.20, "So the company fixed it,"),
    ("paint", 0.10, "by painting the tank brown."),
    ("hide", 0.10, "Now you couldn't see the leaks."),
    ("day", 0.35, "Then, one January afternoon,"),
    ("burst", 0.20, "the tank exploded."),
    ("tall", 0.45, "A wave taller than a two story house"),
    ("race", 0.02, "raced down the street at thirty five miles an hour."),
    ("run", 0.15, "You could not outrun it."),
    ("cold", 0.30, "Then night came, and the cold made it thicker."),
    ("stuck", 0.10, "People trapped inside couldn't pull themselves out."),
    ("dead", 0.30, "Twenty one people died."),
    ("blame", 0.35, "The company blamed bombers."),
    ("court", 0.15, "But after years of hearings, they were found responsible."),
    ("end", 0.35, "They painted the problem instead of fixing it. And that is how,"),
]
TAIL = 0.12
rng = np.random.default_rng(3)


def t(d):
    return np.arange(int(d * SR)) / SR


def noise(d, smooth=1):
    n = rng.standard_normal(int(d * SR))
    return np.convolve(n, np.ones(smooth) / smooth, mode="same")


def whoosh(d=0.22):
    return noise(d, 4) * np.sin(np.pi * t(d) / d) ** 2 * 0.12


def drip():
    x = t(0.12)
    return np.sin(2 * np.pi * (500 + 5000 * x) * x) * np.exp(-x * 35) * 0.3


def boom():
    x = t(1.8)
    y = np.sin(2 * np.pi * (60 - 14 * x) * x) * np.exp(-x * 2.2) * 0.8
    return y + noise(1.8, 20) * np.exp(-x * 4) * 1.2


def rumble(d):
    x = t(d)
    env = np.minimum(1, x / 0.3) * np.minimum(1, (d - x) / 0.6)
    return noise(d, 90) * env * 1.6


def pluck(freq, d=0.3):
    x = t(d)
    return (np.sin(2 * np.pi * freq * x) + 0.3 * np.sin(4 * np.pi * freq * x)) * np.exp(-x * 12)


def music(total, burst_at, dead_at):
    y = np.zeros(int(total * SR))
    step = 60 / 112 / 2
    notes = [110, 110, 130.8, 110, 164.8, 110, 130.8, 98]
    i, pos = 0, 0.0
    while pos < total - 0.4:
        quiet = dead_at - 0.2 < pos < dead_at + 3.0 or burst_at - 0.7 < pos < burst_at
        if not quiet:
            p = pluck(notes[i % 8]) * (0.11 if pos < burst_at else 0.15)
            j = int(pos * SR)
            y[j:j + len(p)] += p[: len(y) - j]
            if pos > burst_at and i % 2 == 0:
                k = pluck(55, 0.25) * 0.25
                y[j:j + len(k)] += k[: len(y) - j]
        i += 1
        pos += step
    return y


def main(model_dir):
    tts = Kokoro(f"{model_dir}/kokoro-v1.0.onnx", f"{model_dir}/voices-v1.0.bin")
    asr = WhisperModel("base.en", device="cpu", compute_type="int8")
    public = HERE.parents[1] / "public"
    public.mkdir(exist_ok=True)

    shots, words, clips, cursor = [], [], [], 0.0
    for key, gap, text in LINES:
        audio, sr = tts.create(text, voice=VOICE, speed=SPEED, lang="en-us")
        assert sr == SR
        loud = np.flatnonzero(np.abs(audio) > 0.01)
        audio = audio[max(0, loud[0] - 400): loud[-1] + 1600]
        start = cursor + gap
        dur = len(audio) / SR
        cursor = start + dur
        clips.append((start, audio))
        shots.append({"id": key, "start": round(start - gap, 3)})

        # Word timings: use whisper's when its word count matches the script, else estimate.
        segs, _ = asr.transcribe(np.interp(np.arange(0, len(audio), SR / 16000), np.arange(len(audio)), audio).astype("float32"), word_timestamps=True, initial_prompt=text)
        heard = [w for s in segs for w in s.words]
        script = text.split()
        if len(heard) == len(script):
            times = [start + w.start for w in heard]
        else:
            lengths = np.array([len(w) + 2 for w in script], float)
            times = list(start + dur * np.concatenate([[0], np.cumsum(lengths)[:-1]]) / lengths.sum())
        for w, at in zip(script, times):
            words.append({"w": w.strip(",."), "t": round(float(at), 3)})

    total = cursor + TAIL
    for i, s in enumerate(shots):
        s["end"] = shots[i + 1]["start"] if i + 1 < len(shots) else round(total, 3)
    at = {s["id"]: s["start"] for s in shots}

    mix = music(total, at["burst"], at["dead"])

    def add(when, sound, gain=1.0):
        i = max(0, int(when * SR))
        mix[i:i + len(sound)] += sound[: max(0, len(mix) - i)] * gain

    for s in shots[1:]:
        add(s["start"] - 0.1, whoosh())
    for k in range(7):
        add(at["leak"] + 0.1 + k * 0.28, drip())
    for k in range(4):
        add(at["kids"] + 0.4 + k * 0.45, drip(), 0.7)
    add(at["wave"], rumble(2.0), 0.6)
    add(at["burst"] - 0.7, noise(0.7, 3) * (t(0.7) / 0.7) ** 3, 0.18)
    add(at["burst"] + 0.35, boom())
    add(at["tall"], rumble(at["run"] - at["tall"] + 1.2))
    add(at["court"] + 2.0, boom(), 0.25)
    for start, audio in clips:
        add(start, audio, 1.15)

    mix = np.tanh(mix * 1.1) * 0.9
    sf.write(public / "molasses.wav", mix, SR)
    data = {"duration": round(total, 3), "shots": shots, "words": words}
    (HERE / "timeline.json").write_text(json.dumps(data, indent=1))
    print(f"duration {total:.1f}s, {len(words)} words, {len(words) / total:.2f} w/s")


if __name__ == "__main__":
    main(sys.argv[1])
