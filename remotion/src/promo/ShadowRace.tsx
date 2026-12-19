/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): how to win (almost) any race in GTA 6 — 3 steps.
 * Pictures = the owner's infographic, each step screenshot + the "1ST" result shot cropped on its own (no header/logo).
 * New bits: race progress track with a car that slides to 32 / 71 / 91 / 100 %, live position badge P5→P3→P1,
 * checkered-flag wipe between steps, nitrous speed lines, $10,000 rolling counter.
 * Mike VO (1.0x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RACE_WORDS } from "./shadowRaceWords";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, Chip, CutFlash, F, Gameplay, IN, ImgCard, SHADOW, Stamp, Subscribe, T, TR, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const RACE_DURATION = 35.5;
const SRC: ["f" | "t", number][] = [["t", 10], ["f", 258.5], ["t", 34], ["f", 338.5], ["t", 58], ["f", 422.5], ["t", 82], ["f", 502.5], ["t", 110], ["f", 582.5]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.55, s));
const PAGES = makePages(RACE_WORDS);

type Step = { n: number; title: string; hl: string; a: number; b: number; src: string; ratio: number; mode: CardMode; accent: string; prog: number; pos: number; tips: [string, number][] };
const STEPS: Step[] = [
  { n: 1, title: "SIT IN 4TH OR 5TH", hl: "5TH", a: 3.6, b: 10.96, src: "shadowrace/s1.png", ratio: 2.343, mode: "flip", accent: C.blue, prog: 0.32, pos: 5, tips: [["🚫 DON'T FIGHT FOR 1ST EARLY", 6.48], ["🧱 LET RIVALS BLOCK EACH OTHER", 8.19]] },
  { n: 2, title: "PUSH AT 70%", hl: "70%", a: 10.96, b: 17.4, src: "shadowrace/s2.png", ratio: 2.471, mode: "swing", accent: C.orange, prog: 0.71, pos: 3, tips: [["📈 BUILD MOMENTUM", 13.6], ["🏎️ PASS THE PACK → 1ST", 14.64]] },
  { n: 3, title: "GO ALL OUT AT 90%", hl: "90%", a: 17.4, b: 23.32, src: "shadowrace/s3.png", ratio: 2.505, mode: "zoom", accent: C.pink, prog: 0.91, pos: 1, tips: [["💨 HIT YOUR NITROUS", 20.64], ["⏱️ NO TIME TO CATCH YOU", 21.6]] },
];
const RES = 23.32, OUT = 29.92;

/** race progress track + position badge */
const Track: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, STEPS[0].a, OUT);
  if (v <= 0) return null;
  let prog = 0, pos = 6;
  for (const s of STEPS) if (t >= s.a) { const k = p(t, s.a + 0.2, s.a + 1.2); prog = prog + (s.prog - prog) * k; pos = k > 0.5 ? s.pos : pos; }
  if (t >= RES) { const k = p(t, RES, RES + 0.8); prog = prog + (1 - prog) * k; pos = 1; }
  const L = 150, R = 860, x = L + (R - L) * prog;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 230, height: 90, opacity: v }}>
      <div style={{ position: "absolute", left: L, width: R - L, top: 38, height: 16, borderRadius: 8, background: "rgba(0,0,0,.6)", border: "3px solid #fff" }} />
      <div style={{ position: "absolute", left: L, width: x - L, top: 38, height: 16, borderRadius: 8, background: `linear-gradient(90deg, ${C.blue}, ${C.orange}, ${C.pink})` }} />
      {[0.7, 0.9].map((m) => <div key={m} style={{ position: "absolute", left: L + (R - L) * m - 2, top: 22, width: 4, height: 48, background: C.yellow }}><div style={{ position: "absolute", top: -34, left: -30, width: 60, textAlign: "center", ...T(22, { color: C.yellow })} }>{m * 100}%</div></div>)}
      <div style={{ position: "absolute", left: R + 6, top: 18, width: 44, height: 52, background: "repeating-conic-gradient(#000 0 25%, #fff 0 50%) 0 0 / 22px 22px", border: "3px solid #fff" }} />
      <div style={{ position: "absolute", left: x - 34, top: 10, fontSize: 58, transform: "scaleX(-1)" }}>🏎️</div>
      <div style={{ position: "absolute", left: 30, top: 8, width: 96, height: 76, borderRadius: 16, background: pos === 1 ? C.yellow : "rgba(10,8,16,.9)", border: "4px solid #fff", boxShadow: SHADOW, display: "flex", alignItems: "center", justifyContent: "center", ...T(44, { color: pos === 1 ? "#111" : "#fff" }) }}>P{pos}</div>
    </div>
  );
};

/** checkered wipe at each step change */
const Wipe: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const k = p(t, at - 0.25, at + 0.25, Easing.inOut(Easing.quad));
  if (k <= 0 || k >= 1) return null;
  return <div style={{ position: "absolute", top: 0, bottom: 0, left: -1300 + k * 2700, width: 600, background: "repeating-conic-gradient(rgba(0,0,0,.85) 0 25%, rgba(255,255,255,.85) 0 50%) 0 0 / 120px 120px", transform: "skewX(-12deg)", zIndex: 50 }} />;
};

/** nitrous speed lines */
const Nitro: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b, 0.15);
  if (v <= 0) return null;
  return (
    <AbsoluteFill style={{ opacity: v * 0.85, pointerEvents: "none" }}>
      {[...Array(22)].map((_, i) => {
        const r = (Math.sin(i * 47.3) + 1) / 2, r2 = (Math.sin(i * 19.7 + 2) + 1) / 2;
        const ph = ((t * (2.2 + r2 * 2) + r) % 1);
        return <div key={i} style={{ position: "absolute", top: 380 + r * 1100, left: 1080 - ph * 1500, width: 180 + r2 * 260, height: 6 + r2 * 6, borderRadius: 6, background: i % 3 ? "rgba(120,200,255,.9)" : "rgba(255,255,255,.95)", boxShadow: "0 0 18px rgba(120,200,255,.9)" }} />;
      })}
    </AbsoluteFill>
  );
};

const Money: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const n = Math.round(10000 * p(t, at, at + 1.0, Easing.out(Easing.cubic)));
  const done = t > at + 1.0;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v }}>
      <div style={{ transform: `translateY(-50%) scale(${pop(t, at) * (done ? 1 + 0.12 * Math.max(0, 1 - (t - at - 1) * 4) : 1)})`, padding: "14px 40px 20px", borderRadius: 26, background: C.green, border: "6px solid #fff", boxShadow: `0 0 40px rgba(22,163,74,.8), ${SHADOW}`, ...T(96, { fontVariantNumeric: "tabular-nums" }) }}>💵 ${n.toLocaleString("en-US")}</div>
    </div>
  );
};

export const ShadowRace: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 32.6, subAt = 32.7, tapT = 34.0;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [1.6, "riser", 0.05],
    ...STEPS.map((s) => [s.a - 0.2, "swish_long", 0.06] as [number, string, number]),
    ...STEPS.map((s) => [s.a + 0.3, "ding", 0.07] as [number, string, number]),
    ...STEPS.flatMap((s) => s.tips.map(([, at]) => [at, "pop", 0.07] as [number, string, number])),
    [20.64, "whoosh", 0.12], [RES, "impact", 0.1], [25.32, "tick", 0.1], [26.35, "bell", 0.1], [27.39, "pop", 0.07],
    [OUT, "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : RACE_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />
      <Nitro t={t} a={20.6} b={23.3} />

      {/* hook */}
      <Title t={t} at={0.1} b={STEPS[0].a} y={420} size={80} text="HOW TO WIN ANY RACE" hl={["ANY"]} />
      <ImgCard t={t} a={0.4} b={STEPS[0].a} src="shadowrace/win.png" top={560} w={900} ratio={2.835} accent={C.yellow} mode="polaroid" />
      <Chip t={t} at={1.7} b={STEPS[0].a} y={1020} bg={C.red} size={50} from="pop">🏁 3 SIMPLE STEPS</Chip>

      <Track t={t} />
      {STEPS.map((s, i) => (
        <React.Fragment key={i}>
          <Wipe t={t} at={s.a} />
          <Chip t={t} at={s.a} b={s.b} y={390} bg={s.accent} size={40} from="pop">STEP {s.n}</Chip>
          <Title t={t} at={s.a + 0.1} b={s.b} y={480} size={66} text={s.title} hl={[s.hl]} />
          <ImgCard t={t} a={s.a + 0.15} b={s.b} src={s.src} top={570} w={940} ratio={s.ratio} accent={s.accent} mode={s.mode} />
          {s.tips.map(([tx, at], j) => <Chip key={j} t={t} at={at} b={s.b} y={1060 + j * 110} bg={j ? "rgba(10,8,16,.92)" : s.accent} size={42} from={j ? "right" : "left"}>{tx}</Chip>)}
        </React.Fragment>
      ))}

      {/* result */}
      <Wipe t={t} at={RES} />
      <Title t={t} at={RES} b={OUT} y={420} size={72} text="THE RESULT" hl={["RESULT"]} />
      <ImgCard t={t} a={RES + 0.1} b={OUT} src="shadowrace/win.png" top={520} w={900} ratio={2.835} accent={C.yellow} mode="drop" />
      <Stamp t={t} at={24.36} b={OUT} y={990} text="🏆 1ST PLACE" color={C.yellow} size={80} />
      <Money t={t} at={25.32} b={OUT} y={1160} />
      <Chip t={t} at={27.39} b={OUT} y={1320} bg={C.purple} size={42} from="left">🔁 REPEAT FOR EASY WINS</Chip>

      {/* outro */}
      <Title t={t} at={OUT} b={stop} y={760} size={72} text="TRY IT & TELL ME IF IT WORKED" hl={["WORKED"]} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowrace/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
