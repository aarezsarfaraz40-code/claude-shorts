/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): Manni L. Perez (Lucia) wins Best Performance at The Game Awards 2026.
 * Owner's source clip: the top (award show) panel is cropped out and shown FULL SCREEN; the bottom still image
 * and its burnt-in captions are removed. Intro + outro run over GTA 6 footage (Lucia trailer shots + our gameplay)
 * with small picture cards popping in; Mike VO with dramatic pauses; our own word-by-word captions. No music.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CLIP_WORDS, INTRO_WORDS, OUTRO_WORDS } from "./shadowTga26Words";
import { C, Captions, Chip, CutFlash, F, Gameplay, ImgCard, Poll, SHADOW, Shot, Stamp, Subscribe, T, Title, fontCSS, makePages, pop, vis } from "./popKit";

export const TGA26_DURATION = 38.8;
const CLIP_AT = 13.4, CLIP_END = 33.66;
const TR = (at: number, src: number, fx = 0.5): Shot => ({ at, file: "shadow6/trailer.mp4", src, fx, srcW: 1280, srcH: 576 });
const CL = (at: number, src: number, fx: number): Shot => ({ at: CLIP_AT + at, file: "shadowtga26/clip.mp4", src, fx, srcW: 1440, srcH: 1148 });
const SHOTS: Shot[] = [
  TR(0, 95.0, 0.5), TR(3.1, 75.0, 0.45), TR(6.3, 113.0, 0.5), F(9.0, 1330.2, 0.45), TR(11.9, 159.0, 0.5),
  // award clip (already trimmed to 5 parts): presenters, seat, walk, trophy, podium
  CL(0, 0, 0.36), CL(6.4, 6.4, 0.6), CL(10.0, 10.0, 0.58), CL(11.2, 11.2, 0.76), CL(12.2, 12.2, 0.86), CL(13.0, 13.0, 0.44), CL(16.8, 16.8, 0.5),
  F(CLIP_END, 1358.3, 0.5),
];
const P_INTRO = makePages(INTRO_WORDS), P_CLIP = makePages(CLIP_WORDS), P_OUTRO = makePages(OUTRO_WORDS);
const isClip = (s: Shot) => s.file.includes("shadowtga26");

export const ShadowTga26: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 36.4, tapT = 37.5;
  const inClip = t >= CLIP_AT && t < CLIP_END;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).filter((s) => !isClip(s) || s.at === CLIP_AT || s.at === CLIP_END).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [1.84, "pop", 0.08], [3.2, "whoosh", 0.1], [3.3, "pop", 0.08], [4.7, "pop", 0.07],
    [7.3, "whoosh", 0.1], [7.9, "ding", 0.1], [9.99, "pop", 0.08], [10.9, "pop", 0.08],
    [11.9, "riser", 0.05], [12.5, "pop", 0.08], [CLIP_AT, "boom", 0.07],
    [35.44, "pop", 0.08], [35.6, "pop", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  // original show audio: full for the announcement, softer after, ducked under the outro VO
  const clipVol = (fr: number) => {
    const s = fr / fps;
    if (s < 6.4) return 0.95;
    if (s > CLIP_END - CLIP_AT - 1.6) return 0.22;
    return 0.6;
  };
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : TGA26_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}>
          <Gameplay s={s} dur={e - s.at} grade={isClip(s) ? "contrast(1.06) saturate(1.06) brightness(1.02)" : undefined} />
        </Sequence>;
      })}
      <AbsoluteFill style={{ background: inClip ? "linear-gradient(180deg, rgba(0,0,0,.3), rgba(0,0,0,0) 30%, rgba(0,0,0,0) 65%, rgba(0,0,0,.4))" : "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((s) => s.at)} />

      {/* ---------- intro (GTA 6 footage + pop cards) ---------- */}
      <Title t={t} at={0.1} b={3.05} y={330} size={88} text="LUCIA JUST WON 🏆" hl={["LUCIA"]} />
      <Chip t={t} at={1.84} b={3.05} y={460} bg={C.purple} size={50} from="pop">THE GAME AWARDS 2026</Chip>

      <ImgCard t={t} a={3.2} b={7.2} src="shadowtga26/seat.png" top={400} w={640} ratio={920 / 840} mode="polaroid" accent={C.pink} />
      <Chip t={t} at={3.26} b={7.2} y={1150} bg={C.pink} size={56} from="pop">MANNI L. PEREZ</Chip>
      <Chip t={t} at={4.7} b={7.2} y={1265} size={42} from="right">🎭 THE ACTRESS BEHIND LUCIA CAMINOS</Chip>

      <ImgCard t={t} a={7.3} b={12.3} src="shadowtga26/trophy.png" top={380} w={520} ratio={840 / 1000} mode="drop" accent={C.yellow}
        badge={<div style={{ position: "absolute", right: -40, top: -30, fontSize: 96, transform: `scale(${pop(t, 7.9)}) rotate(${(1 - pop(t, 7.9)) * 90 + 10}deg)` }}>🏆</div>} />
      <Stamp t={t} at={7.9} b={9.6} y={1110} text="BEST PERFORMANCE" color={C.purple} size={74} />
      <Title t={t} at={9.0} b={12.3} y={1090} size={64} text="SHE BEAT 👇" hl={["BEAT"]} />
      <Chip t={t} at={9.99} b={12.3} y={1200} bg={C.red} size={46}>😈 RESIDENT EVIL STAR</Chip>
      <Chip t={t} at={10.9} b={12.3} y={1305} bg="#1F2937" size={46} from="right">🔫 007 FIRST LIGHT STAR</Chip>

      {t > 12.4 && t < CLIP_AT && <div style={{ position: "absolute", left: 0, right: 0, top: 1150, display: "flex", justifyContent: "center", opacity: vis(t, 12.45, CLIP_AT) }}>
        <div style={{ transform: `translateY(-50%) scale(${pop(t, 12.45)}) rotate(-3deg)`, padding: "14px 40px 20px", borderRadius: 26, background: C.red, border: "6px solid #fff", boxShadow: SHADOW, ...T(66) }}>▶ WATCH THE MOMENT</div>
      </div>}

      {/* ---------- the award clip, full screen ---------- */}
      {inClip && <div style={{ position: "absolute", left: 40, top: 250, display: "flex", alignItems: "center", gap: 12, padding: "8px 18px 10px", borderRadius: 14, background: "rgba(0,0,0,.6)", opacity: vis(t, CLIP_AT, CLIP_END) }}>
        <div style={{ width: 18, height: 18, borderRadius: 9, background: C.red, opacity: Math.floor(t * 2) % 2 ? 1 : 0.35 }} />
        <div style={T(28, { letterSpacing: 2 })}>THE GAME AWARDS 2026</div>
      </div>}
      <Captions t={t} pages={P_CLIP} stop={CLIP_AT + 6.4} y={1520} />
      <Chip t={t} at={CLIP_AT + 6.7} b={CLIP_AT + 9.9} y={1250} bg={C.pink} size={50}>💗 MANNI L. PEREZ = LUCIA</Chip>
      <Stamp t={t} at={CLIP_AT + 13.4} b={CLIP_AT + 16.7} y={1250} text="🏆 BEST PERFORMANCE" color={C.purple} size={70} />

      {/* ---------- outro ---------- */}
      <Title t={t} at={35.44} b={36.3} y={820} size={70} text="DID SHE DESERVE IT? 👇" hl={["DESERVE"]} />
      <Poll t={t} at={35.6} b={36.3} y={1000} />
      <Subscribe t={t} at={subAt} tap={tapT} />

      <Captions t={t} pages={P_INTRO} stop={CLIP_AT - 0.1} />
      <Captions t={t} pages={P_OUTRO} stop={36.3} />

      <Audio src={staticFile("shadowtga26/vo_intro.wav")} />
      <Sequence from={f(CLIP_AT)} durationInFrames={f(CLIP_END - CLIP_AT)}><Audio src={staticFile("shadowtga26/clip.mp4")} volume={clipVol} /></Sequence>
      <Sequence from={f(32.2)}><Audio src={staticFile("shadowtga26/vo_outro.wav")} /></Sequence>
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
