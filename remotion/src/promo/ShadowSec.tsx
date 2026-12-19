/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 5 GTA 6 secrets most people won't tell you (player-reported, try it yourself).
 * Pictures = the owner's post, each secret's picture cropped on its own (no header, no account name).
 * New bits: "SECRET FILE" tab that flips number, mission-objective checklist that ticks with the VO,
 * classified stripe hook, 1-5 vote row outro.
 * Mike VO (sped 1.2x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SEC_WORDS } from "./shadowSecWords";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, Chip, CutFlash, Dots, F, Gameplay, ImgCard, ListItem, SHADOW, Stamp, Subscribe, T, TR, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const SEC_DURATION = 40.8;
const SRC: ["f" | "t", number][] = [["t", 42], ["f", 204.5], ["t", 124], ["f", 318.5], ["t", 92], ["f", 486.5], ["t", 18], ["f", 262.5], ["t", 138], ["f", 574.5], ["f", 128.5], ["f", 412.5]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.4, s));
const PAGES = makePages(SEC_WORDS);

type Sec = { a: number; b: number; title: string; hl: string; src: string; ratio: number; col: string; mode: CardMode; steps: [string, number][] };
const SECS: Sec[] = [
  { a: 3.53, b: 11.27, title: "GET ARRESTED ON PURPOSE", hl: "PURPOSE", src: "shadowsec/s1.png", ratio: 1.615, col: C.orange, mode: "drop", steps: [["🚓 GET BUSTED AT BEACON CIRCLE", 4.2], ["🔒 WAKE UP IN A CAGE", 6.27], ["🔓 BREAK OUT · FREE THE PRISONERS", 7.63], ["🔫 SHOTGUN IN THE COP CAR TRUNK", 9.07]] },
  { a: 11.27, b: 18.7, title: "3 SECRET SNIPER RIFLES", hl: "SNIPER", src: "shadowsec/s2.png", ratio: 2.228, col: C.blue, mode: "glitch", steps: [["🅿️ AICHI CONDOS CAR PARK · NIGHT", 13.53], ["🎯 WATCH THE DRIVER GET SHOT", 15.67], ["🏢 CHECK THE 3 ROOFTOPS", 16.9]] },
  { a: 18.7, b: 26.1, title: "GHOST SHIP + CURSED KNIFE", hl: "GHOST", src: "shadowsec/s3.png", ratio: 2.394, col: C.green, mode: "zoom", steps: [["🗼 ST. LUCIA LIGHTHOUSE · 1:30 AM", 20.13], ["⛵ SAIL EAST TILL FOG KILLS ENGINE", 22.2], ["🤿 DIVE FOR THE CURSED KNIFE", 24.2]] },
  { a: 26.1, b: 31.2, title: "THE GIANT PYTHON", hl: "PYTHON", src: "shadowsec/s4.png", ratio: 2.803, col: C.yellow, mode: "swing", steps: [["🌿 PELICAN RIVER · GULLET MARSH", 27.47], ["💀 A BODY IN ITS MOUTH", 28.37], ["📱 FIND HER PHONE IN THE GRASS", 29.6]] },
  { a: 31.2, b: 36.53, title: "A PREPPER'S FREE CAR", hl: "FREE", src: "shadowsec/s5.png", ratio: 2.381, col: C.pink, mode: "unfold", steps: [["🏚️ FREDDIE'S BUNKER · N. LAKE LEONIDA", 32.6], ["💣 BEAT MINES + DRONES TWICE", 33.6], ["💰 CASH + A GOLD DUBSTA", 34.87]] },
];
const ASK = 36.53;
const DOTS: ListItem[] = SECS.map((s) => ({ a: s.a, b: s.b, src: s.src, accent: s.col }));

/** hook: classified stripe that slides across */
const Classified: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.5, BOUNCE);
  return (
    <div style={{ position: "absolute", left: -60, right: -60, top: 1090, height: 110, background: `repeating-linear-gradient(135deg, ${C.yellow} 0 50px, #111 50px 100px)`, transform: `translateX(${(1 - k) * -1300}px) rotate(-4deg)`, opacity: v, boxShadow: SHADOW, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ padding: "6px 30px 10px", background: "#111", ...T(52, { color: C.yellow, letterSpacing: 6 }) }}>CLASSIFIED</div>
    </div>
  );
};

/** folder tab with the secret number */
const FileTab: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, SECS[0].a, SECS[4].b);
  if (v <= 0) return null;
  let i = 0;
  SECS.forEach((s, j) => { if (t >= s.a) i = j; });
  const k = p(t, SECS[i].a, SECS[i].a + 0.35);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 205, display: "flex", justifyContent: "center", opacity: v }}>
      <div style={{ padding: "8px 26px 12px", borderRadius: "18px 18px 6px 6px", background: "#EFE6CF", boxShadow: SHADOW, display: "flex", alignItems: "center", gap: 14, perspective: 400 }}>
        <div style={T(30, { color: "#6d5a35", letterSpacing: 4 })}>📁 SECRET FILE</div>
        <div style={{ padding: "2px 16px 6px", borderRadius: 10, background: SECS[i].col, transform: `rotateX(${(1 - k) * 90}deg)`, ...T(40, { color: SECS[i].col === C.yellow ? "#111" : "#fff" }) }}>#{i + 1}</div>
      </div>
    </div>
  );
};

/** mission objectives that tick */
const Objectives: React.FC<{ t: number; s: Sec; top: number }> = ({ t, s, top }) => {
  const v = vis(t, s.steps[0][1], s.b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top, padding: "18px 26px 22px", borderRadius: 24, background: "rgba(10,8,16,.88)", border: `3px solid ${s.col}`, boxShadow: SHADOW, opacity: v }}>
      <div style={T(26, { color: s.col === C.blue ? "#8fb5ff" : s.col, letterSpacing: 4, marginBottom: 8 })}>OBJECTIVES</div>
      {s.steps.map(([txt, at], i) => {
        if (t < at) return null;
        const k = p(t, at, at + 0.35, BOUNCE);
        const done = i < s.steps.length - 1 ? t >= s.steps[i + 1][1] : t >= at + 1.2;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, height: 74, transform: `translateX(${(1 - k) * 60}px)`, opacity: k }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, border: "4px solid #fff", background: done ? C.green : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, ...T(30) }}>{done ? "✓" : ""}</div>
            <div style={T(34, { whiteSpace: "nowrap", color: done ? "rgba(255,255,255,.7)" : "#fff", textDecoration: done ? "line-through" : "none", textDecorationThickness: 3 })}>{txt}</div>
          </div>
        );
      })}
    </div>
  );
};

/** 1-5 vote row */
const VoteRow: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", gap: 20, opacity: v }}>
      {SECS.map((s, i) => <div key={i} style={{ width: 150, height: 150, borderRadius: 30, background: s.col, border: "6px solid #fff", boxShadow: SHADOW, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, at + i * 0.08)}) translateY(${Math.sin(t * 4 + i) * 8}px)`, ...T(80, { color: s.col === C.yellow ? "#111" : "#fff" }) }}>{i + 1}</div>)}
    </div>
  );
};

export const ShadowSec: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 37.75, subAt = 37.85, tapT = 39.1;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.06] as [number, string, number]),
    [0.1, "impact", 0.1], [1.0, "swish_long", 0.07], [2.0, "glitch", 0.06],
    ...SECS.map((s) => [s.a, "riser", 0.04] as [number, string, number]),
    ...SECS.map((s) => [s.a + 0.1, "pop", 0.08] as [number, string, number]),
    ...SECS.flatMap((s) => s.steps.map(([, at]) => [at, "tick", 0.1] as [number, string, number])),
    [ASK, "ding", 0.08], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : SEC_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={SECS[0].a} y={420} size={72} text="5 SECRETS MOST PEOPLE WON'T TELL YOU" hl={["5", "SECRETS"]} />
      <Thumbs t={t} items={DOTS} a={0.6} b={SECS[0].a} top={640} numbered />
      <Classified t={t} a={1.0} b={SECS[0].a} />
      <Chip t={t} at={2.0} b={SECS[0].a} y={1290} bg="rgba(10,8,16,.88)" size={34} from="pop">🧪 PLAYER-REPORTED · TRY IT YOURSELF</Chip>

      <FileTab t={t} />
      <Dots t={t} items={DOTS} y={1395} />
      {SECS.map((s, i) => {
        const w = Math.min(880, 420 * s.ratio), h = w / s.ratio;
        return (
          <React.Fragment key={i}>
            <Title t={t} at={s.a} b={s.b} y={360} size={s.title.length > 20 ? 56 : 64} text={s.title} hl={[s.hl]} />
            <ImgCard t={t} a={s.a + 0.1} b={s.b} src={s.src} top={450} w={w} ratio={s.ratio} accent={s.col} mode={s.mode} />
            <Objectives t={t} s={s} top={450 + h + 50} />
          </React.Fragment>
        );
      })}

      {/* ask */}
      <Title t={t} at={ASK} b={stop} y={620} size={74} text="WHICH ONE FIRST?" hl={["FIRST?"]} />
      <VoteRow t={t} at={ASK + 0.3} b={stop} y={760} />
      <Stamp t={t} at={ASK + 0.6} b={stop} y={1060} text="COMMENT 1-5" color={C.yellow} size={64} rot={-5} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowsec/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
