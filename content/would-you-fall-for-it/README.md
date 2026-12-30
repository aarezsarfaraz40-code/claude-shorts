# Would You Fall For It?

2D animated scam stories in English for US/UK viewers. Each short runs a call clock,
hides three red flags, and asks: at what second would you hang up?

## Make an episode

One-time voice setup (free, runs locally, Kokoro-82M, Apache-2.0):

```bash
mkdir -p ~/.story-voice/models && cd ~/.story-voice
python3 -m venv venv && ./venv/bin/pip install kokoro-onnx soundfile faster-whisper
B=https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main
curl -fL -o models/model.onnx $B/onnx/model.onnx
for v in af_bella af_heart am_michael am_fenrir bf_emma; do curl -fL -o models/$v.bin $B/voices/$v.bin; done
```

From the repository root:

```bash
~/.story-voice/venv/bin/python scripts/story_voice.py remotion/src/stories/episodes/01-voice-clone.json
node remotion/render-story.mjs --id 01-voice-clone --out shorts/raw/short_01.mp4
bash scripts/export.sh --input-dir shorts/raw --platform youtube --output-dir shorts/final
```

Set `REMOTION_BROWSER` to a Chrome headless shell if Remotion cannot download its own.

## Rules

- Dramatised stories, no real names. Every claim needs an official source in `sources.md`.
- Show how to spot a scam, never how to run one. No income claims.
- Affiliate links carry a disclosure.
