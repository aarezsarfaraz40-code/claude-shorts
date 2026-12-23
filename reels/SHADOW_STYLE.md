# Shadow GTA Plays — Reel Rules (owner's standing instructions)

Owner is non-technical: reply in simple Roman Urdu, at most one question at a time.

## Edit format (ALWAYS)
- Full-screen colour-graded GTA gameplay keeps playing in the background the whole reel
  (`mapdoc/foot.mp4`, `shadow6/trailer.mp4`, `nikodoc/gta4.mp4`).
  NEW (Dec 21): owner's own 5.5-min gameplay recording `shadowgp/gp1.mp4` (1280x720, gitignored; the older
  footage files are gone from the cloud box). Use `({ ...F(at, src), file: "shadowgp/gp1.mp4" })`. Skip 48 s (map),
  108–124 s (garage/repair menu), 256–264 s (keypad / computer screen close-ups). UPDATED (owner, Dec 13):
  re-using footage moments from earlier reels is FINE — mix gameplay-leak clips (`F(...)`) with
  trailer shots (`TR(...)`) in the same reel. Pick clean, non-underwater moments (prefer driving
  shots for driving topics; skip trailer logo/title cards).
- Behind the animations the background is softly blurred + dimmed: pass `grade={BG_SOFT}` to
  `<Gameplay>` (from popKit) so the overlays read clearly.
- Pictures pop in as SMALL cards over the gameplay, with text/chips/stamps below them and
  animated captions at the bottom. Shared pieces: `remotion/src/promo/popKit.tsx`
  (templates: `ShadowG4.tsx`, `ShadowRefs.tsx`, `ShadowJug.tsx`, `ShadowCh3.tsx`).
- Do NOT make full-screen picture slideshows (the Dec 8 / Lucia / Animals / Property style was rejected).
- Vary and improve the card animations each reel.

## Pictures (from the owner's reference screenshots)
- USE THE ACTUAL PICTURES from the reference images the owner sends: crop each picture out of the
  screenshot and keep it the same (same subject, same composition).
- Only touch it up lightly: colour grading, lighting, small background tweaks, upscale/clean.
  Do NOT generate a completely new AI image of the subject.
- Remove other channels' watermarks / handles / logos (e.g. gta6latest, grandtheftauto6, incitable)
  from the cropped pictures.
- "Movie/thing vs GTA 6" comparison pictures: show ONLY the real movie/source side. Never show the
  page's GTA 6 look-alike half (often AI-made), and don't describe how it looks in game; just say
  it is referenced in GTA 6 (e.g. a "✓ ALSO IN GTA 6" sticker).
- NEVER put the whole screenshot / whole graphic / whole poster in the video (no full infographic,
  full map-with-header, full poster, full tier-list). If the screenshot has several categories or
  items (e.g. 5 categories, 8 awards, 13 weapons), crop each item/category out SEPARATELY and show
  them one by one as their own cards. The full picture (with the page's logo, header, title text)
  is never used, not even as an intro card.
- If a reference has no usable picture for something, ask the owner before generating a new one.

## Audio, length, text
- Mike VO (ElevenLabs `cBTYF7NiJbR8Bvmdeuse`, eleven_v4), NO background music, quiet SFX only.
- About 30–40 s. Text never covers faces, stays inside the safe zone, centred.
- Rumours / unverified claims must be framed honestly (FAN THEORY / NOT CONFIRMED stamps).

## Deliverables for every reel
- MP4 (1080x1920) + copy-paste SEO: thumbnail prompt, title, description, tags (< 500 chars),
  pin comment, IG caption. Max 5 hashtags in any description/caption.
