/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 4 free cars in GTA 6 with no trackers (player-reported).
 * Pictures = the owner's post: each car and each mini-map cropped on their own (no header / number badges / handles).
 * New bits: "NO TRACKER" scanner sweep, garage-door roll-up reveal for each car, mini-map card with pulsing target,
 * registration price tag that counts up, "how to get it" step chip, side-by-side cost board at the end.
 * Mike VO (1.1x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FREE4_WORDS } from "./shadowFree4Words";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, SHADOW, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const FREE4_DURATION = 40.7;
const S = (x: number) => x / 1.1;
const SRC = [140, 36, 222, 300, 88, 178, 262, 60, 312, 196, 10, 236, 150];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.15, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(FREE4_WORDS);

type Car = { n: number; a: number; b: number; name: string; area: string; how: string; howAt: number; price: number; priceAt: number; col: string; ratio: number; mratio: number; code?: [string, number[]] };
const CARS: Car[] = [
  { n: 1, a: S(4.64), b: S(16.1), name: "STALLION", area: "WEST OF AMBROSIA", how: "🔢 FARM GARAGE KEYPAD", howAt: S(7.52), price: 10650, priceAt: S(13.44), col: C.blue, ratio: 2.015, mratio: 1.276, code: ["120113", [9.76, 10.36, 10.96, 11.6, 12.08, 12.6].map(S)] },
  { n: 2, a: S(16.16), b: S(23.05), name: "SKYLINE", area: "CAPRI PIER", how: "✂️ CUT THE YELLOW CONTAINER'S LOCK", howAt: S(18.56), price: 4250, priceAt: S(20.56), col: "#22d3ee", ratio: 2.015, mratio: 1.276 },
  { n: 3, a: S(23.12), b: S(30.75), name: "PINK MAYBACH", area: "STOCKYARD", how: "↩️ ALLEY BY PAY 'N' SPRAY → LEFT AT END", howAt: S(25.68), price: 9500, priceAt: S(28.72), col: C.pink, ratio: 2.067, mratio: 1.309 },
  { n: 4, a: S(30.8), b: S(37.72), name: "ORANGE AMG", area: "LITTLE CUBA", how: "🧗 CLIMB THE WALL BEHIND CASA GUARDIA", howAt: S(33.6), price: 3650, priceAt: S(35.68), col: C.orange, ratio: 2.005, mratio: 1.27 },
];
const REP = S(37.76), ASK = S(40.08), END = S(41.6);

/** car photo revealed by a rolling garage door */
const Garage: React.FC<{ t: number; c: Car; top: number }> = ({ t, c, top }) => {
  const v = vis(t, c.a, c.b, 0.2);
  if (v <= 0) return null;
  const w = 940, h = w / c.ratio;
  const k = p(t, c.a + 0.15, c.a + 0.85);
  const s = pop(t, c.a);
  return (
    <div style={{ position: "absolute", left: (1080 - w) / 2, top, width: w, height: h, opacity: v, transform: `scale(${s})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 26, overflow: "hidden", boxShadow: `0 0 0 6px #fff, 0 0 34px ${c.col}, ${SHADOW}` }}>
        <Img src={staticFile(`shadowfree4/c${c.n}.png`)} style={{ width: "100%", height: "100%", transform: `scale(${1.12 - 0.08 * k})` }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h * (1 - k), background: "repeating-linear-gradient(180deg,#9aa3ad 0 34px,#6b737c 34px 40px)", boxShadow: "0 10px 20px rgba(0,0,0,.6)" }} />
      </div>
      <div style={{ position: "absolute", left: -16, top: -30, width: 84, height: 84, borderRadius: "50%", background: C.yellow, border: "5px solid #111", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, c.a + 0.2)})`, ...T(48, { color: "#111" }) }}>{c.n}</div>
      <div style={{ position: "absolute", right: -10, top: -26, padding: "4px 16px 8px", borderRadius: 12, background: C.green, transform: `scale(${pop(t, c.a + 0.6)}) rotate(4deg)`, ...T(28) }}>FREE · NO TRACKER</div>
    </div>
  );
};

/** mini-map with pulsing target */
const MiniMap: React.FC<{ t: number; c: Car; at: number; x: number; y: number }> = ({ t, c, at, x, y }) => {
  const v = vis(t, at, c.b, 0.2);
  if (v <= 0) return null;
  const w = 420, h = w / c.mratio;
  const ring = ((t - at) * 1.2) % 1;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity: v, transform: `scale(${pop(t, at)}) rotate(-2.5deg)` }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 24, overflow: "hidden", border: "6px solid #fff", boxShadow: `0 0 24px ${c.col}, ${SHADOW}`, position: "relative" }}>
        <Img src={staticFile(`shadowfree4/m${c.n}.png`)} style={{ width: "100%", height: "100%" }} />
        <div style={{ position: "absolute", left: w * 0.405 - 60 * ring - 20, top: h * 0.56 - 60 * ring - 20, width: 40 + 120 * ring, height: 40 + 120 * ring, borderRadius: "50%", border: `5px solid ${C.yellow}`, opacity: 1 - ring }} />
      </div>
      <div style={{ position: "absolute", left: -12, top: -26, padding: "4px 14px 8px", borderRadius: 12, background: C.pink, ...T(26) }}>📍 {c.area}</div>
    </div>
  );
};

/** registration price tag counting up */
const Price: React.FC<{ t: number; c: Car; x: number; y: number }> = ({ t, c, x, y }) => {
  const v = vis(t, c.priceAt - 0.1, c.b, 0.2);
  if (v <= 0) return null;
  const val = Math.round(c.price * p(t, c.priceAt, c.priceAt + 0.8));
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 400, opacity: v, transform: `scale(${pop(t, c.priceAt - 0.1)}) rotate(3deg)` }}>
      <div style={{ padding: "16px 20px 20px", borderRadius: 22, background: "linear-gradient(180deg,#fff,#e9ecef)", border: "5px solid #111", boxShadow: SHADOW, textAlign: "center" }}>
        <div style={{ ...T(26, { color: "#555", textShadow: "none", letterSpacing: 2 }) }}>🏷️ REGISTRATION</div>
        <div style={{ ...T(70, { color: "#0a7d32", textShadow: "none", fontVariantNumeric: "tabular-nums" }) }}>${val.toLocaleString("en-US")}</div>
      </div>
    </div>
  );
};

/** keypad code chips for car 1 */
const Code: React.FC<{ t: number; c: Car; y: number; b: number }> = ({ t, c, y, b }) => {
  if (!c.code) return null;
  const [code, at] = c.code;
  const v = vis(t, at[0] - 0.3, b, 0.15);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 520, width: 500, top: y, display: "flex", justifyContent: "center", gap: 8, opacity: v, padding: "14px 0", borderRadius: 20, background: "rgba(10,8,16,.9)", boxShadow: SHADOW }}>
      {code.split("").map((d, i) => {
        const on = t >= at[i];
        return <div key={i} style={{ width: 70, height: 92, borderRadius: 12, background: "#0d1a12", border: `4px solid ${on ? "#5cff8d" : "#444"}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: on ? "0 0 18px #5cff8d" : SHADOW, ...T(62, { color: "#5cff8d" }) }}><span style={{ transform: `scale(${on ? pop(t, at[i]) : 0})` }}>{d}</span></div>;
      })}
    </div>
  );
};

export const ShadowFree4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.05] as [number, string, number]),
    [0.1, "swish_long", 0.08], ...[0, 1, 2, 3].map((i) => [0.5 + i * 0.14, "pop", 0.05] as [number, string, number]), [S(3.2), "riser", 0.05], [S(4.2), "ding", 0.07],
    ...CARS.map((c) => [c.a, "impact", 0.06] as [number, string, number]), ...CARS.map((c) => [c.a + 0.15, "swish_short", 0.06] as [number, string, number]),
    ...CARS.map((c) => [c.howAt, "pop", 0.07] as [number, string, number]), ...CARS.map((c) => [c.priceAt + 0.8, "ding", 0.06] as [number, string, number]),
    ...(CARS[0].code ? CARS[0].code[1].map((x) => [x, "tick", 0.1] as [number, string, number]) : []),
    [REP, "impact", 0.06], [ASK, "pop", 0.08], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const scan = p(t, S(2.96), S(4.4));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : FREE4_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook: 2x2 car grid + tracker scan */}
      <Title t={t} at={0.05} b={CARS[0].a} y={330} size={84} text="4 FREE CARS 🚗" hl={["FREE"]} />
      {CARS.map((c, i) => {
        const v = vis(t, 0.4 + i * 0.14, CARS[0].a, 0.2);
        if (v <= 0) return null;
        return <div key={i} style={{ position: "absolute", left: i % 2 ? 550 : 70, top: 470 + Math.floor(i / 2) * 260, width: 460, height: 228, borderRadius: 20, overflow: "hidden", border: `5px solid ${c.col}`, boxShadow: SHADOW, opacity: v, transform: `scale(${pop(t, 0.4 + i * 0.14)}) rotate(${i % 2 ? 2 : -2}deg)` }}>
          <Img src={staticFile(`shadowfree4/c${c.n}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>;
      })}
      {scan > 0 && t < CARS[0].a && <div style={{ position: "absolute", left: 50, right: 50, top: 460 + scan * 520, height: 8, background: C.green, boxShadow: `0 0 30px ${C.green}` }} />}
      <Stamp t={t} at={S(4.2)} b={CARS[0].a} y={1020} text="NO TRACKERS ✓" color={C.green} size={78} rot={-5} />

      {CARS.map((c, i) => {
        const top = 400, below = top + 940 / c.ratio;
        return (
          <React.Fragment key={i}>
            <Garage t={t} c={c} top={top} />
            <Title t={t} at={c.a + 0.3} b={c.b} y={below + 50} size={78} text={c.name} hl={[c.name.split(" ").slice(-1)[0]]} />
            <MiniMap t={t} c={c} at={c.a + 0.7} x={70} y={below + 200} />
            <Price t={t} c={c} x={560} y={below + 260} />
            {c.code
              ? <><Chip t={t} at={c.howAt} b={c.b} y={below + 590} size={38} from="pop">{c.how}</Chip><Code t={t} c={c} y={below + 270} b={c.priceAt - 0.1} /></>
              : <Chip t={t} at={c.howAt} b={c.b} y={below + 620} size={36} from="pop">{c.how}</Chip>}
          </React.Fragment>
        );
      })}

      {/* outro: cost board */}
      <Title t={t} at={REP} b={stop} y={340} size={70} text="WHICH ONE FIRST? 👇" hl={["FIRST?"]} />
      {CARS.map((c, i) => {
        const at = REP + 0.1 + i * 0.08;
        const v = vis(t, at, stop, 0.2);
        if (v <= 0) return null;
        return (
          <div key={i} style={{ position: "absolute", left: 70, right: 70, top: 460 + i * 150, height: 132, display: "flex", alignItems: "center", gap: 20, padding: "0 20px", borderRadius: 22, background: "rgba(10,8,16,.9)", borderLeft: `10px solid ${c.col}`, boxShadow: SHADOW, opacity: v, transform: `translateX(${(1 - p(t, at, at + 0.35, BOUNCE)) * (i % 2 ? 1100 : -1100)}px)` }}>
            <div style={{ width: 190, height: 100, borderRadius: 14, overflow: "hidden", flex: "none" }}><Img src={staticFile(`shadowfree4/c${c.n}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ ...T(40) }}>{c.n}. {c.name}</div>
              <div style={{ ...T(24, { color: "#ccc" }) }}>📍 {c.area}</div>
            </div>
            <div style={{ ...T(40, { color: "#5cff8d" }) }}>${c.price.toLocaleString("en-US")}</div>
          </div>
        );
      })}
      <Stamp t={t} at={REP + 0.5} b={ASK} y={1080} text="PLAYER-REPORTED" color={C.orange} size={60} rot={-5} />
      <Chip t={t} at={ASK} b={stop} y={1100} bg={C.pink} size={44} from="pop">💬 COMMENT 1, 2, 3 OR 4</Chip>

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowfree4/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
