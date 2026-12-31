# claude-shorts

Standalone interactive shortform video creator. Extracts viral-ready short clips from longform videos using an interactive Claude Code workflow with Remotion-rendered premium captions.

## Architecture

- **Claude Code** is the orchestrator — reads transcripts, scores segments, presents to user interactively
- **faster-whisper** handles GPU-accelerated transcription with word-level timestamps
- **Remotion** renders 1080x1920 vertical video with animated captions (single-pass)
- **FFmpeg** extracts audio, cuts segments (stream copy), and does platform-specific export encoding

## Key Commands

```bash
bash setup.sh          # Install Python + Node dependencies (one-time)
bash install.sh        # Copy skill to ~/.claude/skills/shorts/
```

## Python Virtual Environment

Scripts use `~/.video-skill/` venv if it exists (shared with claude-video), otherwise `~/.shorts-skill/`. Activate before running Python scripts:

```bash
source ~/.video-skill/bin/activate   # or ~/.shorts-skill/bin/activate
```

## Remotion

The Remotion project lives in `remotion/`. After `bash setup.sh`:

```bash
cd remotion && npx remotion preview  # Preview compositions in browser
node remotion/render.mjs             # Headless render (used by pipeline)
```

## Temp Files

Pipeline stores intermediate files in `$SHORTS_TMP` (defaults to `/tmp/claude-shorts/`). Override with `export SHORTS_TMP="/path/to/dir"` for systems with limited `/tmp` space. The directory is created automatically and cleaned between runs.

## Dependencies

- FFmpeg (system) — audio extraction, segment cutting, export encoding
- Python 3.10+ with faster-whisper, mediapipe, numpy, opencv-python
- Node.js 18+ with remotion, @remotion/captions, zod
- NVIDIA GPU recommended (NVENC encoding, CUDA transcription)

## GTA HIGHEST reels

For GTA 6 news reels (channel "GTA HIGHEST"), ALWAYS follow `reels/STYLE.md`
(voice, Montserrat word-by-word text, safe zone, logo, music, ~40 s length).
Scripts are in `reels/SCRIPTS.md`, one JSON spec per reel in `reels/specs/`.

## Shadow GTA Plays reels

For "Shadow GTA Plays" reels (Mike voice), ALWAYS follow `reels/SHADOW_STYLE.md`:
gameplay keeps playing full-screen with small picture cards popping over it, and the
pictures are the owner's own reference pictures (cropped, only lightly colour-graded),
not brand-new AI images.

Numbering + description Doc (from 31 Dec 2026): videos 1–35 are done. Every new Shadow
video continues the count (#36, #37, ...). Name the delivered mp4 `NN_<name>.mp4` and
append its full SEO pack ("VIDEO NN: ..." heading, same layout as videos 1–35) to the end
of the Google Doc "Shadow GTA – 35 shorts – descriptions & SEO (16–31 Dec)",
id `140QW8_OpfORR-z_udDGYKGEhyEnYkuNgSA8_rW9wNdQ`, in the owner's "shadow gta 2027"
Drive folder. Don't write to any other Doc. Videos are sent in chat (Drive connector
only takes files up to ~7 MB). EVERY new Shadow video gets background music (owner's
request, overrides the "no music" line in SHADOW_STYLE.md): San Andreas theme (owner's
upload, keep a copy at remotion/public/shadowmusic/sa_theme.mp3, not committed), cut from
19.3 s where the beat starts, loudnorm -27 LUFS under the -14 LUFS voice, 0.3 s fade-in,
2 s fade-out, mixed over the whole video after the render.
