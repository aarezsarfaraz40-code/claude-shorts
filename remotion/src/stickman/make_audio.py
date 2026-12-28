"""Build voiceover + original SFX/music for a reel, and the timeline the animation follows.

Usage: python make_audio.py <model_dir>
  model_dir holds kokoro-v1.0.onnx and voices-v1.0.bin (free, Apache-2.0).
"""
import json
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

HERE = Path(__file__).parent
SR = 24000
VOICE, SPEED = "am_michael", 1.08

# (id, pause before the line in seconds, spoken text)
LINES = [
    ("hook", 0.15, "Three men. One well. And the water is rising."),
    ("panic", 0.45, "The first one panics. He claws at the walls, until his arms give out."),
    ("plan", 0.45, "The second one has a plan. Stack the rocks, and climb."),
    ("fail", 0.25, "But rocks don't float."),
    ("calm", 0.70, "The third one does something that looks like giving up."),
    ("float", 0.35, "He lies back, and lets the water carry him."),
    ("twist", 0.90, "The thing drowning them, was his way out."),
    ("rope", 0.60, "Then he drops a rope."),
    ("ask", 0.60, "So, which one are you?"),
]
TAIL = 1.6

rng = np.random.default_rng(7)


def t(dur):
    return np.arange(int(dur * SR)) / SR


def splash(dur=0.6):
    n = rng.standard_normal(int(dur * SR))
    n = np.convolve(n, np.ones(6) / 6, mode="same")
    return n * np.exp(-t(dur) * 7) * 0.35


def thud():
    x = t(0.35)
    return np.sin(2 * np.pi * 70 * x) * np.exp(-x * 14) * 0.6


def chime():
    x = t(1.6)
    y = sum(np.sin(2 * np.pi * f * x) for f in (523.25, 659.25, 783.99, 1046.5))
    return y * np.exp(-x * 2.4) * 0.09


def bed(total):
    """Low drone plus a heartbeat that speeds up as the water rises."""
    x = t(total)
    y = (np.sin(2 * np.pi * 55 * x) + 0.6 * np.sin(2 * np.pi * 82.4 * x)) * 0.035
    y *= 0.8 + 0.2 * np.sin(2 * np.pi * 0.25 * x)
    beat, pos = thud() * 0.28, 0.0
    while pos < total - 0.5:
        i = int(pos * SR)
        y[i:i + len(beat)] += beat[: len(y) - i]
        pos += 1.0 - 0.45 * (pos / total)
    return y


def main(model_dir):
    model = Kokoro(f"{model_dir}/kokoro-v1.0.onnx", f"{model_dir}/voices-v1.0.bin")
    voice, cues, cursor = [], [], 0.0
    for key, gap, text in LINES:
        audio, sr = model.create(text, voice=VOICE, speed=SPEED, lang="en-us")
        assert sr == SR
        start = cursor + gap
        cursor = start + len(audio) / SR
        voice.append((start, audio))
        cues.append({"id": key, "start": round(start, 3), "end": round(cursor, 3), "text": text})

    total = cursor + TAIL
    mix = bed(total)

    def add(at, sound):
        i = int(at * SR)
        mix[i:i + len(sound)] += sound[: max(0, len(mix) - i)]

    for start, audio in voice:
        add(start, audio * 0.95)
    cue = {c["id"]: c for c in cues}
    add(0.0, splash(1.0))
    for k in range(4):
        add(cue["panic"]["start"] + 0.9 + k * 0.75, splash(0.35) * 0.6)
    for k in range(3):
        add(cue["plan"]["start"] + 1.0 + k * 0.6, thud() * 0.7)
    add(cue["fail"]["start"] + 0.3, splash(1.1))
    add(cue["float"]["start"], splash(0.8) * 0.5)
    add(cue["twist"]["start"] + 0.1, chime())
    add(cue["rope"]["start"] + 0.7, thud())

    mix /= max(1.0, np.abs(mix).max() / 0.97)
    out = HERE.parents[1] / "public"
    out.mkdir(exist_ok=True)
    sf.write(out / "reel.wav", mix, SR)
    (HERE / "timeline.json").write_text(json.dumps({"duration": round(total, 3), "cues": cues}, indent=1))
    print(f"duration {total:.2f}s")
    for c in cues:
        print(f"  {c['start']:6.2f}-{c['end']:6.2f} {c['id']}")


if __name__ == "__main__":
    main(sys.argv[1])
