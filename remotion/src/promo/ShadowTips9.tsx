/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 9 GTA 6 tips that change how you play.
 * Pictures = the owner's "9 expert tips" post: each tip picture cropped on its own (no header / handles).
 * New bits: 3x3 "tip board" hook that flips each tile, step chips that tick in on cue words,
 * PlayStation-style button keys that press down, money counters for the cash tips.
 * Mike VO (1.2x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TIPS9_WORDS } from "./shadowTips9Words";
import { BG_SOFT, BOUNCE, C, Captions, CardMode, Chip, CutFlash, Dots, F, Gameplay, ImgCard, ListItem, SHADOW, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const TIPS9_DURATION = 53.6;
const SRC = [20, 64, 150, 196, 88, 232, 30, 176, 286, 210, 72, 300, 140, 240, 96, 186, 276];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.3, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(TIPS9_WORDS);

type Step = { at: number; text: string };
type Tip = { a: number; b: number; name: string; ratio: number; col: string; mode: CardMode; steps: Step[]; keys?: { at: number; k: string }[]; money?: { at: number; v: number; pre?: string }; stamp?: number };
const TIPS: Tip[] = [
  { a: 3.18, b: 7.75, name: "SPOT ENTERABLE BUILDINGS", ratio: 1.823, col: C.blue, mode: "flip", steps: [{ at: 4.62, text: "🟦 DARK BLUE = YOU CAN ENTER" }, { at: 6.27, text: "🩵 LIGHT BLUE = JUST SCENERY" }] },
  { a: 7.78, b: 10.97, name: "SCOUT IN 3D", ratio: 1.823, col: C.green, mode: "swing", steps: [{ at: 9.07, text: "🗺️ SWITCH TO 3D MAP VIEW" }, { at: 9.9, text: "👀 LOOK INSIDE ROOMS" }] },
  { a: 11.0, b: 16.64, name: "DELIVER TWO CARS", ratio: 1.829, col: C.red, mode: "drop", steps: [{ at: 13.53, text: "1️⃣ LEAVE PARTNER IN CAR 1" }, { at: 14.7, text: "2️⃣ TAKE ANOTHER CAR" }, { at: 15.58, text: "3️⃣ CHOOSE \"FOLLOW ME\"" }] },
  { a: 16.67, b: 23.22, name: "SCOOTER BROS PREMIUM", ratio: 1.844, col: C.orange, mode: "zoom", money: { at: 18.88, v: 12500 }, stamp: 21.6, steps: [{ at: 20.55, text: "🛵 3 FREE DELIVERIES A DAY" }, { at: 22.3, text: "🚗 FREE IMPOUND" }] },
  { a: 23.25, b: 28.0, name: "QUICK ATM LOOT", ratio: 1.844, col: C.yellow, mode: "polaroid", stamp: 26.9, steps: [{ at: 25.53, text: "🪝 USE THE WINCH" }, { at: 26.25, text: "💣 THEN A STICKY BOMB" }, { at: 27.3, text: "💵 CASH DROPS" }] },
  { a: 28.03, b: 34.1, name: "SAHARA TRUCK CRASH", ratio: 1.849, col: C.pink, mode: "glitch", money: { at: 33.12, v: 18750, pre: "≈ " }, stamp: 33.6, steps: [{ at: 30.12, text: "🚑 RESCUE THE DRIVER" }, { at: 31.33, text: "🗣️ AGREE TO WITNESS" }, { at: 32.18, text: "🤑 PICK \"BLACKMAIL\"" }] },
  { a: 34.12, b: 39.17, name: "HIDDEN TAKEDOWNS", ratio: 1.897, col: C.purple2, mode: "unfold", keys: [{ at: 35.97, k: "R2" }, { at: 37.07, k: "◯" }, { at: 37.9, k: "🕹️" }], steps: [{ at: 35.97, text: "✊ GRAB, THEN SPECIAL MOVE" }] },
  { a: 39.2, b: 42.87, name: "INSTANT WEAPON SWAP", ratio: 1.897, col: C.orange, mode: "flip", keys: [{ at: 40.03, k: "L2" }, { at: 40.88, k: "△" }], steps: [{ at: 40.4, text: "🔫 HOLD L2 + PRESS TRIANGLE" }] },
  { a: 42.9, b: 46.45, name: "PARTNER PICKUP", ratio: 1.902, col: C.green, mode: "swing", keys: [{ at: 44.92, k: "▶" }], steps: [{ at: 43.87, text: "🚗 LEAVE PARTNER IN THE CAR" }, { at: 46.0, text: "📣 D-PAD RIGHT → \"COME HERE\"" }] },
];
const ITEMS: ListItem[] = TIPS.map((x, i) => ({ a: x.a, b: x.b, src: `shadowtips9/t${i + 1}.png`, accent: x.col }));
const TEST = 46.48, ASK = 49.13;

/** 3x3 board of the 9 tip pictures, tiles flip in one by one */
const Board: React.FC<{ t: number; a: number; b: number; top: number }> = ({ t, a, b, top }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "grid", gridTemplateColumns: "repeat(3, 300px)", justifyContent: "center", gap: 20, opacity: v, perspective: 1400 }}>
      {ITEMS.map((it, i) => {
        const k = p(t, a + 0.08 + i * 0.09, a + 0.5 + i * 0.09, BOUNCE);
        return (
          <div key={i} style={{ position: "relative", width: 300, height: 166, borderRadius: 18, overflow: "hidden", boxShadow: `0 0 0 5px ${it.accent}, ${SHADOW}`, transform: `rotateY(${(1 - k) * 180}deg) scale(${0.5 + 0.5 * k}) rotate(${Math.sin(t * 2 + i) * 1.5}deg)`, opacity: k > 0.02 ? 1 : 0 }}>
            <Img src={staticFile(it.src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", left: 8, top: 8, width: 50, height: 50, borderRadius: "50%", background: C.yellow, border: "3px solid #111", display: "flex", alignItems: "center", justifyContent: "center", ...T(30, { color: "#111" }) }}>{i + 1}</div>
          </div>
        );
      })}
    </div>
  );
};

/** step chip: slides in, gets a ✓ tick a moment later */
const Step: React.FC<{ t: number; at: number; b: number; y: number; text: string; col: string; i: number }> = ({ t, at, b, y, text, col, i }) => {
  const v = vis(t, at, b, 0.18);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.35, BOUNCE);
  const tick = pop(t, at + 0.45);
  const dir = i % 2 ? 1 : -1;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 26px 16px", borderRadius: 22, background: "rgba(10,8,16,.9)", borderLeft: `10px solid ${col}`, boxShadow: SHADOW, transform: `translateX(${dir * (1 - k) * 900}px)`, ...T(40, { whiteSpace: "nowrap" }) }}>
        <span>{text}</span>
        <span style={{ display: "inline-flex", width: 44, height: 44, borderRadius: "50%", background: C.green, alignItems: "center", justifyContent: "center", transform: `scale(${tick})`, ...T(28) }}>✓</span>
      </div>
    </div>
  );
};

/** controller button keys that press down when said */
const Keys: React.FC<{ t: number; keys: { at: number; k: string }[]; b: number; y: number }> = ({ t, keys, b, y }) => {
  const v = vis(t, keys[0].at - 0.1, b, 0.18);
  if (v <= 0) return null;
  const glyphCol: Record<string, string> = { "◯": "#ff5a6e", "△": "#3ee6b0", "▶": "#ffffff" };
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 26, opacity: v }}>
      {keys.map((x, i) => {
        const k = pop(t, x.at);
        const press = Math.max(0, 1 - Math.abs(t - x.at - 0.25) / 0.15);
        return (
          <React.Fragment key={i}>
            {i > 0 && <div style={{ ...T(56), opacity: k }}>+</div>}
            <div style={{ width: 130, height: 130, borderRadius: x.k.length > 1 && !/[^\x00-\x7F]/.test(x.k) ? 30 : "50%", background: "linear-gradient(180deg,#2b2738,#111)", border: "5px solid #fff", boxShadow: `0 ${10 - 8 * press}px 0 #000, 0 0 ${20 + 30 * press}px ${C.purple2}`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k}) translateY(${press * 8}px)`, ...T(x.k.length > 1 ? 52 : 64, { color: glyphCol[x.k] ?? "#fff" }) }}>{x.k}</div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** cash counter that rolls up */
const Money: React.FC<{ t: number; at: number; b: number; y: number; v: number; pre?: string }> = ({ t, at, b, y, v: val, pre = "" }) => {
  const v = vis(t, at, b, 0.18);
  if (v <= 0) return null;
  const n = Math.round(val * p(t, at, at + 0.9));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v }}>
      <div style={{ padding: "6px 30px 12px", borderRadius: 24, background: C.green, boxShadow: `0 0 0 5px #fff, 0 0 40px ${C.green}, ${SHADOW}`, transform: `scale(${pop(t, at)}) rotate(-3deg)`, ...T(70) }}>{pre}${n.toLocaleString("en-US")}</div>
    </div>
  );
};

export const ShadowTips9: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 50.9, subAt = 51.0, tapT = 52.3;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.05] as [number, string, number]),
    [0.15, "swish_long", 0.08], ...[...Array(9)].map((_, i) => [0.5 + i * 0.09, "tick", 0.05] as [number, string, number]),
    ...TIPS.map((x) => [x.a, "whoosh", 0.07] as [number, string, number]),
    ...TIPS.flatMap((x) => x.steps.map((s) => [s.at + 0.45, "ding", 0.05] as [number, string, number])),
    ...TIPS.flatMap((x) => (x.keys ?? []).map((k) => [k.at + 0.2, "tick", 0.12] as [number, string, number])),
    ...TIPS.filter((x) => x.money).map((x) => [x.money!.at, "riser", 0.05] as [number, string, number]),
    ...TIPS.filter((x) => x.stamp).map((x) => [x.stamp!, "impact", 0.06] as [number, string, number]),
    [TEST, "pop", 0.07], [ASK, "pop", 0.08], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : TIPS9_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.05} b={TIPS[0].a} y={380} size={84} text="9 GTA 6 TIPS 🎮" hl={["9", "TIPS"]} />
      <Board t={t} a={0.3} b={TIPS[0].a} top={500} />
      <Chip t={t} at={1.7} b={TIPS[0].a} y={1120} bg={C.pink} size={46} from="pop">⚡ THAT CHANGE HOW YOU PLAY</Chip>

      {/* the 9 tips */}
      <Dots t={t} items={ITEMS} y={290} />
      {TIPS.map((x, i) => {
        const w = 880, h = w / x.ratio, top = 400, below = top + h;
        return (
          <React.Fragment key={i}>
            <ImgCard t={t} a={x.a + 0.05} b={x.b} src={`shadowtips9/t${i + 1}.png`} top={top} w={w} ratio={x.ratio} accent={x.col} mode={x.mode} />
            <Title t={t} at={x.a + 0.2} b={x.b} y={below + 90} size={x.name.length > 18 ? 60 : 72} text={x.name} hl={[x.name.split(" ").slice(-1)[0]]} />
            {x.money && <Money t={t} at={x.money.at} b={x.b} y={below + 175} v={x.money.v} pre={x.money.pre} />}
            {x.keys && <Keys t={t} keys={x.keys} b={x.b} y={below + 185} />}
            {x.steps.map((s, j) => <Step key={j} t={t} at={s.at} b={x.b} y={below + (x.money || x.keys ? 340 : 190) + j * 100} text={s.text} col={x.col} i={j} />)}
            {x.stamp && <Stamp t={t} at={x.stamp} b={x.b} y={top + 70} text="PLAYER-REPORTED" color={C.orange} size={54} rot={-6} />}
          </React.Fragment>
        );
      })}

      {/* test + ask */}
      <Chip t={t} at={TEST} b={ASK} y={760} bg={C.orange} size={48} from="pop">🧪 SOME ARE PLAYER-REPORTED</Chip>
      <Chip t={t} at={TEST + 0.6} b={ASK} y={880} size={42} from="left">TEST THEM IN YOUR GAME ✅</Chip>
      <Title t={t} at={ASK} b={stop} y={380} size={70} text="WHICH ONE DIDN'T YOU KNOW? 👇" hl={["DIDN'T"]} />
      <Board t={t} a={ASK + 0.1} b={stop} top={560} />
      <Chip t={t} at={ASK + 0.5} b={stop} y={1180} bg={C.purple} size={44} from="pop">💬 COMMENT 1–9</Chip>

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowtips9/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
