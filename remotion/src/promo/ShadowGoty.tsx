/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): GTA VI wins Game of the Year at The Game Awards 2026.
 * Owner's source clip: only the sharp award-show panel is cropped and shown FULL SCREEN (blurred frame,
 * title bar, handle tag and burnt-in subtitles removed). Intro + outro over our GTA 6 gameplay with the
 * official GTA VI / Rockstar logos and the GOTY stage as pop cards, award counter, Mike VO with pauses,
 * our own captions. No music.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CLIP_WORDS, INTRO_WORDS, OUTRO_WORDS } from "./shadowGotyWords";
import { BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, ImgCard, Poll, SHADOW, Shot, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const GOTY_DURATION = 39.6;
const CLIP_AT = 11.4, CLIP_END = 11.4 + 21.68;
const CL = (at: number, fx: number): Shot => ({ at: CLIP_AT + at, file: "shadowgoty/clip.mp4", src: at, fx, srcW: 1440, srcH: 1286 });
const SHOTS: Shot[] = [
  F(0, 168.4, 0.5), F(2.4, 388.3, 0.5), F(4.0, 484.1, 0.45), F(6.0, 512.3, 0.5), F(9.4, 535.7, 0.5),
  CL(0, 0.5), CL(2.3, 0.5), CL(7.5, 0.5), CL(10.0, 0.45), CL(13.2, 0.58), CL(16.2, 0.45), CL(19.5, 0.5),
  F(CLIP_END, 733.4, 0.5),
];
const P_INTRO = makePages(INTRO_WORDS), P_CLIP = makePages(CLIP_WORDS), P_OUTRO = makePages(OUTRO_WORDS);
const isClip = (s: Shot) => s.file.includes("shadowgoty");

/** official GTA VI logo popping in with a neon glow and float */
const Logo: React.FC<{ t: number; a: number; b: number; y: number; w: number; spin?: boolean }> = ({ t, a, b, y, w, spin }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.6, BOUNCE);
  const glow = 30 + 14 * Math.sin((t - a) * 4);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v }}>
      <Img src={staticFile("shadowgoty/logo.png")} style={{ width: w, transform: `scale(${0.3 + 0.7 * k}) rotate(${spin ? (1 - k) * -25 : 0}deg) translateY(${Math.sin((t - a) * 2) * 8}px)`, filter: `drop-shadow(0 0 ${glow}px rgba(255,80,190,.85)) drop-shadow(0 18px 30px rgba(0,0,0,.6))` }} />
    </div>
  );
};

/** trophy counter 1 → 8 */
const Counter: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const n = Math.max(1, Math.round(8 * p(t, at, at + 1.0)));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v }}>
      <div style={{ transform: `translateY(-50%) scale(${pop(t, at)})`, display: "flex", alignItems: "center", gap: 18, padding: "10px 36px 14px", borderRadius: 26, background: "rgba(10,8,16,.93)", border: `5px solid ${C.yellow}`, boxShadow: `0 0 34px ${C.yellow}, ${SHADOW}` }}>
        <div style={{ fontSize: 86 }}>🏆</div>
        <div style={T(110, { color: C.yellow })}>{n}</div>
        <div style={T(52)}>AWARDS</div>
      </div>
    </div>
  );
};

export const ShadowGoty: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 37.0, tapT = 38.3;
  const inClip = t >= CLIP_AT && t < CLIP_END;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).filter((s) => !isClip(s) || s.at === CLIP_AT).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.3, "riser", 0.04], [2.5, "ding", 0.09], [4.1, "whoosh", 0.1], [4.2, "pop", 0.08],
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => [7.3 + i * 0.12, "tick", 0.07] as [number, string, number]), [8.4, "ding", 0.1], [8.5, "impact", 0.09],
    [10.3, "pop", 0.08], [CLIP_AT, "boom", 0.07], [CLIP_AT + 6.3, "impact", 0.08], [CLIP_AT + 7.6, "pop", 0.07],
    [CLIP_END, "whoosh", 0.09], [CLIP_END + 0.1, "pop", 0.08], [35.76, "pop", 0.08], [35.9, "pop", 0.07],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const clipVol = (fr: number) => {
    const s = fr / fps;
    if (s < 7.0) return 1;
    if (s > 30.4 - CLIP_AT) return 0.22;
    return 0.6;
  };
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : GOTY_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}>
          <Gameplay s={s} dur={e - s.at} grade={isClip(s) ? "contrast(1.06) saturate(1.06) brightness(1.02)" : undefined} />
        </Sequence>;
      })}
      <AbsoluteFill style={{ background: inClip ? "linear-gradient(180deg, rgba(0,0,0,.3), rgba(0,0,0,0) 30%, rgba(0,0,0,0) 65%, rgba(0,0,0,.4))" : "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((s) => s.at)} />

      {/* ---------- intro ---------- */}
      <Logo t={t} a={0.1} b={4.0} y={330} w={640} spin />
      <Title t={t} at={1.24} b={4.0} y={860} size={80} text="GAME OF THE YEAR" hl={["YEAR"]} />
      {t > 2.5 && t < 4.0 && <div style={{ position: "absolute", left: 0, right: 0, top: 1030, textAlign: "center", fontSize: 130, opacity: vis(t, 2.5, 4.0), transform: `translateY(-50%) scale(${pop(t, 2.5)}) rotate(${Math.sin(t * 6) * 6}deg)` }}>🏆</div>}

      <ImgCard t={t} a={4.1} b={10.0} src="shadowgoty/stage.png" top={400} w={860} ratio={1080 / 840} mode="unfold" accent={C.purple} />
      <Chip t={t} at={4.14} b={10.0} y={1150} bg={C.purple} size={50} from="pop">THE GAME AWARDS 2026</Chip>
      <Counter t={t} at={7.3} b={10.0} y={1290} />
      <Stamp t={t} at={8.5} b={10.0} y={1405} text="MOST IN TGA HISTORY" color={C.red} size={64} />

      {t > 10.2 && t < CLIP_AT && <>
        <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", opacity: vis(t, 10.25, CLIP_AT) }}>
          <Img src={staticFile("shadowgoty/rstar.png")} style={{ width: 240, transform: `scale(${pop(t, 10.25)})`, filter: "drop-shadow(0 0 30px rgba(255,80,190,.9))" }} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1050, display: "flex", justifyContent: "center", opacity: vis(t, 10.28, CLIP_AT) }}>
          <div style={{ transform: `translateY(-50%) scale(${pop(t, 10.28)}) rotate(-3deg)`, padding: "14px 40px 20px", borderRadius: 26, background: C.red, border: "6px solid #fff", boxShadow: SHADOW, ...T(66) }}>▶ WATCH THE MOMENT</div>
        </div>
      </>}

      {/* ---------- the award clip, full screen ---------- */}
      {inClip && <div style={{ position: "absolute", left: 40, top: 250, display: "flex", alignItems: "center", gap: 12, padding: "8px 18px 10px", borderRadius: 14, background: "rgba(0,0,0,.6)", opacity: vis(t, CLIP_AT, CLIP_END) }}>
        <div style={{ width: 18, height: 18, borderRadius: 9, background: C.red, opacity: Math.floor(t * 2) % 2 ? 1 : 0.35 }} />
        <div style={T(28, { letterSpacing: 2 })}>THE GAME AWARDS 2026 · GOTY</div>
      </div>}
      <Captions t={t} pages={P_CLIP} stop={CLIP_AT + 6.6} y={1520} />
      <Logo t={t} a={CLIP_AT + 6.3} b={CLIP_AT + 9.8} y={1120} w={420} />
      <Chip t={t} at={CLIP_AT + 9.9} b={CLIP_AT + 18.9} y={1300} bg={C.pink} size={52}>🎉 THE ROCKSTAR TEAM</Chip>
      <Chip t={t} at={CLIP_AT + 12.0} b={CLIP_AT + 18.9} y={1410} size={44} from="right">🏆 GAME OF THE YEAR 2026</Chip>

      {/* ---------- outro ---------- */}
      <Logo t={t} a={CLIP_END + 0.05} b={36.9} y={420} w={520} />
      <Title t={t} at={35.76} b={36.9} y={960} size={70} text="DID IT DESERVE IT? 👇" hl={["DESERVE"]} />
      <Poll t={t} at={35.9} b={36.9} y={1130} />
      <Subscribe t={t} at={subAt} tap={tapT} />

      <Captions t={t} pages={P_INTRO} stop={CLIP_AT - 0.1} />
      <Captions t={t} pages={P_OUTRO} stop={36.95} />

      <Audio src={staticFile("shadowgoty/vo_intro.wav")} />
      <Sequence from={f(CLIP_AT)} durationInFrames={f(CLIP_END - CLIP_AT)}><Audio src={staticFile("shadowgoty/clip.mp4")} volume={clipVol} /></Sequence>
      <Sequence from={f(30.6)}><Audio src={staticFile("shadowgoty/vo_outro.wav")} /></Sequence>
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
