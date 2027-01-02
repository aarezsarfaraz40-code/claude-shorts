/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): the Dog Island trick to improve your criminal profile in GTA 6.
 * Pictures = the owner's infographic, each step photo / mini-map / control prompt cropped on its own (no header/handles).
 * New bits: paw-print step tracker, pressing controller-button prompts, floating hearts while petting,
 * mini-map badge on the step card corner, red "PERMANENT" warning for Irredeemable.
 * Mike VO (sped 1.25x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DOG_WORDS } from "./shadowDogWords";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, Chip, CutFlash, F, Gameplay, IN, ImgCard, SHADOW, Stamp, Subscribe, T, TR, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const DOG_DURATION = 39.9;
const SRC: ["f" | "t", number][] = [["t", 18], ["f", 130.5], ["t", 42], ["f", 210.5], ["f", 250.5], ["f", 296.5], ["t", 92], ["f", 376.5], ["t", 124], ["f", 462.5], ["t", 138], ["f", 542.5]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.45, s));
const PAGES = makePages(DOG_WORDS);

type Btn = { glyph: string; label: string; col: string; at: number };
type Step = { n: number; title: string; hl: string; a: number; b: number; src: string; ratio: number; mode: CardMode; accent: string; map?: [string, number]; side?: [string, number]; btns?: Btn[]; tips: [string, number][] };
const STEPS: Step[] = [
  { n: 1, title: "SWIM INTO OPEN WATER", hl: "WATER", a: 5.25, b: 10.94, src: "shadowdog/d1.png", ratio: 1.928, mode: "flip", accent: C.blue, map: ["shadowdog/dm1.png", 3.487], tips: [["⛵ BOAT FROM KEY LENTO / GAMBIT BAY", 6.21], ["🏊 SWIM AWAY · LISTEN FOR BARKING", 8.06]] },
  { n: 2, title: "LET COOL DOG PICK YOU UP", hl: "COOL", a: 10.94, b: 17.22, src: "shadowdog/d2.png", ratio: 1.382, mode: "swing", accent: C.orange, btns: [{ glyph: "△", label: "OR", col: C.green, at: 13.06 }, { glyph: "Y", label: "", col: C.yellow, at: 13.6 }], tips: [["🚫 DON'T GET OFF AT THE FIRST STOP", 15.62]] },
  { n: 3, title: "REACH DOG ISLAND", hl: "DOG", a: 17.22, b: 21.82, src: "shadowdog/d3.png", ratio: 1.816, mode: "zoom", accent: C.green, map: ["shadowdog/dm3.png", 3.79], tips: [["🏖️ CORSAIR KEY · EAST BEACH", 19.01]] },
  { n: 4, title: "PET EVERY DOG", hl: "PET", a: 21.82, b: 29.41, src: "shadowdog/d4.png", ratio: 1.199, mode: "polaroid", accent: C.pink, btns: [{ glyph: "L2", label: "/", col: "#333", at: 24.16 }, { glyph: "LT", label: "", col: "#333", at: 24.6 }], tips: [["🧠 USE THE CHARACTER WITH PSYCHO", 23.55], ["➡️ HOLD D-PAD RIGHT = PROFILE", 27.39]] },
  { n: 5, title: "STUDY THE DOGS", hl: "STUDY", a: 29.41, b: 33.79, src: "shadowdog/d5.png", ratio: 2.624, mode: "drop", accent: C.purple2, side: ["shadowdog/d5b.png", 1.191], tips: [["🔭 EACH BREED → 100 ANIMALS", 31.78]] },
];
const WARN = 33.79;

/** 5 paw prints that fill in */
const Paws: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, STEPS[0].a, WARN);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", justifyContent: "center", alignItems: "center", gap: 26, opacity: v }}>
      {STEPS.map((s, i) => {
        const on = t >= s.a, cur = on && t < s.b;
        const k = on ? p(t, s.a, s.a + 0.45, BOUNCE) : 1;
        return (
          <div key={i} style={{ position: "relative", width: cur ? 96 : 70, height: cur ? 96 : 70, borderRadius: "50%", background: on ? s.accent : "rgba(0,0,0,.55)", border: "4px solid #fff", boxShadow: SHADOW, display: "flex", alignItems: "center", justifyContent: "center", transform: `rotate(${i % 2 ? 14 : -14}deg) scale(${0.5 + 0.5 * k}) translateY(${i % 2 ? 10 : -10}px)`, fontSize: cur ? 52 : 36, opacity: on ? 1 : 0.5 }}>
            🐾
            <div style={{ position: "absolute", right: -10, bottom: -10, width: 36, height: 36, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", ...T(22, { color: "#111" }) }}>{i + 1}</div>
          </div>
        );
      })}
    </div>
  );
};

/** controller button prompts that press down */
const Buttons: React.FC<{ t: number; btns: Btn[]; b: number; y: number }> = ({ t, btns, b, y }) => {
  const v = vis(t, btns[0].at, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, opacity: v }}>
      {btns.map((bt, i) => {
        if (t < bt.at) return null;
        const press = Math.sin((t - bt.at) * 9) > 0.6 ? 0.86 : 1;
        return (
          <React.Fragment key={i}>
            <div style={{ width: 130, height: 130, borderRadius: bt.glyph.length > 1 ? 30 : "50%", background: "radial-gradient(circle at 35% 30%, #4a4a52, #15151a)", border: `6px solid ${bt.col}`, boxShadow: `0 ${10 * press}px 0 #000, 0 0 30px ${bt.col}`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, bt.at) * press}) translateY(${(1 - press) * 40}px)`, ...T(64, { color: bt.col === "#333" ? "#fff" : bt.col }) }}>{bt.glyph}</div>
            {bt.label && <div style={T(48, { textShadow: "0 4px 0 #000" })}>{bt.label}</div>}
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** hearts floating up while petting */
const Hearts: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  if (t < a || t > b) return null;
  return (
    <>
      {[...Array(10)].map((_, i) => {
        const st = a + i * 0.35;
        const ph = (t - st) / 1.6;
        if (ph < 0 || ph > 1) return null;
        const x = 300 + ((i * 173) % 480) + Math.sin(ph * 6 + i) * 30;
        return <div key={i} style={{ position: "absolute", left: x, top: 1050 - ph * 520, fontSize: 56 + (i % 3) * 14, opacity: 1 - ph, transform: `scale(${0.5 + ph})` }}>{i % 3 ? "❤️" : "💖"}</div>;
      })}
    </>
  );
};

/** small side card that slaps onto the main card corner */
const Badge: React.FC<{ t: number; at: number; b: number; src: string; ratio: number; x: number; y: number; w: number; accent: string; label: string }> = ({ t, at, b, src, ratio, x, y, w, accent, label }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.45, BOUNCE);
  const out = p(t, b - 0.25, b, IN);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: v, transform: `rotate(${6 - 10 * (1 - k)}deg) scale(${1.8 - 0.8 * k}) translateX(${out * 700}px)` }}>
      <div style={{ width: w, height: w / ratio, borderRadius: 18, overflow: "hidden", boxShadow: `0 0 0 5px #fff, 0 0 26px ${accent}, ${SHADOW}` }}><Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
      <div style={{ position: "absolute", left: -14, top: -22, padding: "4px 14px 8px", borderRadius: 12, background: accent, ...T(26, { color: accent === C.yellow ? "#111" : "#fff" }) }}>{label}</div>
    </div>
  );
};

export const ShadowDog: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 37.0, subAt = 37.1, tapT = 38.4;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [3.4, "pop", 0.08],
    ...STEPS.map((s) => [s.a, "ding", 0.07] as [number, string, number]),
    ...STEPS.flatMap((s) => s.tips.map(([, at]) => [at, "pop", 0.07] as [number, string, number])),
    ...STEPS.flatMap((s) => (s.btns ?? []).map((bt) => [bt.at, "click", 0.12] as [number, string, number])),
    ...STEPS.filter((s) => s.map || s.side).map((s) => [s.a + 0.9, "tick", 0.1] as [number, string, number]),
    [26.37, "bell", 0.07], [WARN + 0.7, "impact", 0.1], [WARN + 0.75, "glitch", 0.06],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : DOG_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={STEPS[0].a} y={380} size={70} text="IMPROVE YOUR CRIMINAL PROFILE" hl={["CRIMINAL"]} />
      <ImgCard t={t} a={0.3} b={STEPS[0].a} src="shadowdog/hero.png" top={520} w={900} ratio={1.913} accent={C.orange} mode="zoom" />
      <Chip t={t} at={3.4} b={STEPS[0].a} y={1080} bg={C.pink} size={50} from="pop">🐶 THE DOG ISLAND TRICK</Chip>

      <Paws t={t} />
      {STEPS.map((s, i) => {
        const h = s.ratio < 1.5 ? 560 : s.ratio > 2.3 ? 340 : 440;
        const w = Math.min(920, h * s.ratio);
        const below = 480 + h + 50;
        return (
          <React.Fragment key={i}>
            <Title t={t} at={s.a} b={s.b} y={390} size={s.title.length > 18 ? 56 : 64} text={`${s.n}. ${s.title}`} hl={[s.hl]} />
            <ImgCard t={t} a={s.a + 0.1} b={s.b} src={s.src} top={480} w={w} ratio={s.ratio} accent={s.accent} mode={s.mode} />
            {s.map && <Badge t={t} at={s.a + 0.9} b={s.b} src={s.map[0]} ratio={s.map[1]} x={560} y={480 + h - 60} w={440} accent={s.accent} label="📍 MAP" />}
            {s.side && <Badge t={t} at={s.a + 0.9} b={s.b} src={s.side[0]} ratio={s.side[1]} x={640} y={480 + h - 30} w={320} accent={s.accent} label="🎮 CONTROLS" />}
            {s.btns && <Buttons t={t} btns={s.btns} b={s.b} y={below + 10} />}
            {s.tips.map(([tx, at], j) => <Chip key={j} t={t} at={at} b={s.b} y={(s.btns ? below + 230 : s.side ? below + 300 : s.map ? below + 180 : below + 40) + j * 105} bg={j ? "rgba(10,8,16,.92)" : s.accent} size={38} from={j ? "right" : "left"}>{tx}</Chip>)}
          </React.Fragment>
        );
      })}
      <Hearts t={t} a={26.3} b={29.2} />
      <Chip t={t} at={9.0} b={STEPS[0].b} y={1365} bg="rgba(10,8,16,.85)" size={30} from="pop">⚠️ SPAWN AREA MAY VARY</Chip>

      {/* warning */}
      <Title t={t} at={WARN} b={stop} y={600} size={66} text="JUST REMEMBER…" hl={["REMEMBER…"]} />
      <Stamp t={t} at={WARN + 0.7} b={stop} y={860} text="IRREDEEMABLE" color={C.red} size={88} />
      <Chip t={t} at={WARN + 1.4} b={stop} y={1040} bg={C.red} size={46} from="pop">🔒 CAN'T BE REVERSED</Chip>

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowdog/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx === "click" ? "click" : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
