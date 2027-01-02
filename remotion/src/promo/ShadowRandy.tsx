/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): all 6 cars on Randy's wish list in GTA 6 + where to steal them.
 * Pictures = the owner's infographic, every car photo + its map crop cut out on its own (no header / handles).
 * New bits: paper "wish list" notepad that gets red STOLEN ticks, circular radar map with a sweeping beam,
 * info column (typewriter spot + requirement pill + payout pill), hero card hook.
 * Mike VO (sped 1.45x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RANDY_WORDS } from "./shadowRandyWords";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, Chip, CutFlash, F, Gameplay, IN, ImgCard, ListItem, SHADOW, Subscribe, T, TR, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const RANDY_DURATION = 42.1;
const SRC: ["f" | "t", number][] = [["t", 14], ["f", 266.5], ["t", 38], ["f", 346.5], ["t", 62], ["f", 430.5], ["t", 86], ["f", 510.5], ["t", 114], ["f", 590.5], ["t", 146], ["f", 660.5]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.55, s));
const PAGES = makePages(RANDY_WORDS);

type Car = { name: string; short: string; n: number; ratio: number; mr: number; accent: string; mode: CardMode; spot: string; spotAt: number; tag?: [string, number]; cash?: [string, number] };
const CARS: Car[] = [
  { name: "GRANFORMA ZORRUSSO", short: "ZORRUSSO", n: 1, ratio: 1.848, mr: 1.124, accent: C.red, mode: "flip", spot: "HATHAWAY APTS\nOCEAN BEACH", spotAt: 5.68, tag: ["🔓 AFTER CROSSTOWN TRAFFIC (CH.3)", 7.72], cash: ["💵 $21,250 + $10K BONUS", 9.38] },
  { name: "'96 PEGASSI INFERNUS", short: "INFERNUS", n: 2, ratio: 1.684, mr: 1.311, accent: C.orange, mode: "swing", spot: "CROSSTOWN POLICE STN\nGARAGE LEVEL 7", spotAt: 14.07, tag: ["🚀 EXIT: ROOF STUNT JUMP", 16.17] },
  { name: "BUCKINGHAM WINDSOR DROP", short: "WINDSOR", n: 3, ratio: 2.101, mr: 1.284, accent: C.green, mode: "glitch", spot: "GATED MANSION GARAGE\nSTARFISH ISLAND", spotAt: 19.6, tag: ["👮 WATCH THE GUARD", 21.49] },
  { name: "BUCKINGHAM JUBILEE", short: "JUBILEE", n: 4, ratio: 1.887, mr: 1.476, accent: C.blue, mode: "zoom", spot: "OPEN DRIVEWAY\nNW STARFISH ISLAND", spotAt: 24.3, tag: ["🔑 CLONE THE KEY", 25.8] },
  { name: "OCELOT BLOODLESS JUGULAR", short: "JUGULAR", n: 5, ratio: 2.179, mr: 1.321, accent: C.purple2, mode: "drop", spot: "NORTH EDGE\nOF BELVILLE", spotAt: 28.9, cash: ["💵 $10,615 + $5K PRISTINE", 30.01] },
  { name: "'64 DECLASSE MAMBA GT", short: "MAMBA GT", n: 6, ratio: 2.558, mr: 1.972, accent: C.yellow, mode: "polaroid", spot: "LEAF LINKS\nMANSION", spotAt: 35.31, tag: ["🔑 FIND THE KEY INSIDE", 36.25] },
];
const SEC = [3.86, 11.92, 17.68, 22.59, 26.95, 32.61, 37.3];

/** paper wish-list notepad with STOLEN ticks */
const Notepad: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, SEC[0], SEC[6]);
  if (v <= 0) return null;
  const cur = SEC.findIndex((s, i) => i < 6 && t >= s && t < SEC[i + 1]);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 222, height: 96, borderRadius: 14, background: "#F6F0DC", boxShadow: SHADOW, opacity: v, transform: `rotate(-1deg) scale(${0.9 + 0.1 * p(t, SEC[0], SEC[0] + 0.4, BOUNCE)})`, display: "flex", alignItems: "center", padding: "0 14px", gap: 8, backgroundImage: "repeating-linear-gradient(180deg, transparent 0 30px, rgba(80,120,200,.25) 30px 32px)" }}>
      <div style={{ ...T(26, { color: C.red, transform: "rotate(-8deg)", width: 92, lineHeight: 1.0 }) }}>RANDY'S LIST</div>
      {CARS.map((c, i) => {
        const done = t >= SEC[i + 1] - 0.15;
        const on = i === cur;
        const k = done ? p(t, SEC[i + 1] - 0.15, SEC[i + 1] + 0.15) : 0;
        return (
          <div key={i} style={{ position: "relative", flex: 1, height: 70, borderRadius: 10, border: on ? `4px solid ${c.accent}` : "2px dashed rgba(0,0,0,.25)", background: on ? "rgba(255,255,255,.75)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${on ? 1.06 : 1})` }}>
            <span style={T(18, { color: "#222", textAlign: "center", lineHeight: 1.05, opacity: t >= SEC[i] ? 1 : 0.35 })}>{t >= SEC[i] ? c.short : `#${i + 1}`}</span>
            {done && <div style={{ position: "absolute", inset: -4, display: "flex", alignItems: "center", justifyContent: "center", transform: `rotate(-12deg) scale(${2 - k})`, opacity: k }}><span style={{ border: `3px solid ${C.red}`, borderRadius: 6, padding: "0 6px", background: "rgba(246,240,220,.85)", ...T(17, { color: C.red, letterSpacing: 1 }) }}>STOLEN ✓</span></div>}
          </div>
        );
      })}
    </div>
  );
};

/** circular radar map with a sweeping beam */
const Radar: React.FC<{ t: number; a: number; b: number; n: number; accent: string; x: number; y: number; d: number }> = ({ t, a, b, n, accent, x, y, d }) => {
  const v = vis(t, a + 0.3, b);
  if (v <= 0) return null;
  const k = p(t, a + 0.3, a + 0.8, BOUNCE);
  const out = p(t, b - 0.25, b, IN);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: d, height: d, opacity: v, transform: `scale(${0.3 + 0.7 * k}) rotate(${(1 - k) * -90 - out * 40}deg) translateX(${-out * 500}px)` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden", boxShadow: `0 0 0 7px #fff, 0 0 0 13px ${accent}, 0 0 40px ${accent}, ${SHADOW}` }}>
        <Img src={staticFile(`shadowrandy/m${n}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.05 + 0.1 * p(t, a, b)})` }} />
        <div style={{ position: "absolute", inset: 0, background: `conic-gradient(from ${(t - a) * 220}deg, rgba(0,255,140,.0) 0deg, rgba(0,255,140,.0) 290deg, rgba(0,255,140,.45) 360deg)` }} />
        {[0.33, 0.66].map((r) => <div key={r} style={{ position: "absolute", left: `${50 - r * 50}%`, top: `${50 - r * 50}%`, width: `${r * 100}%`, height: `${r * 100}%`, borderRadius: "50%", border: "2px solid rgba(255,255,255,.45)" }} />)}
      </div>
    </div>
  );
};

/** right-hand info column: typewriter spot + pills */
const Info: React.FC<{ t: number; a: number; b: number; car: Car; x: number; y: number }> = ({ t, a, b, car, x, y }) => {
  const v = vis(t, a + 0.4, b);
  if (v <= 0) return null;
  const out = p(t, b - 0.25, b, IN);
  const chars = Math.max(0, Math.floor((t - car.spotAt) * 30));
  let left = chars;
  const lines = car.spot.split("\n");
  const pill = (txt: string, at: number, bg: string) => {
    const k = p(t, at, at + 0.4, BOUNCE);
    if (t < at) return null;
    return <div style={{ marginTop: 18, display: "inline-block", padding: "10px 20px 14px", borderRadius: 16, background: bg, boxShadow: SHADOW, transform: `translateX(${(1 - k) * 400}px)`, opacity: Math.min(1, k * 2), ...T(txt.length > 24 ? 29 : 33, { color: bg === C.yellow ? "#111" : "#fff", lineHeight: 1.15 }) }}>{txt}</div>;
  };
  return (
    <div style={{ position: "absolute", left: x, right: 50, top: y, opacity: v, transform: `translateX(${-out * 600}px)` }}>
      <div style={{ display: "inline-block", padding: "4px 16px 8px", borderRadius: 12, background: car.accent, transform: `scale(${pop(t, a + 0.4)})`, ...T(30, { color: car.accent === C.yellow ? "#111" : "#fff" }) }}>📍 WHERE</div>
      {lines.map((ln, i) => {
        const s = ln.slice(0, Math.max(0, left));
        left -= ln.length;
        return <div key={i} style={{ marginTop: 8, ...T(i === 0 ? (ln.length > 16 ? 34 : 42) : 32, { color: i === 0 ? "#fff" : "#ddd", textShadow: "0 4px 0 #000, 0 0 3px #000, 0 6px 22px rgba(0,0,0,.85)" }) }}>{s}</div>;
      })}
      <div>{car.tag && pill(car.tag[0], car.tag[1], "rgba(10,8,16,.92)")}</div>
      <div>{car.cash && pill(car.cash[0], car.cash[1], C.green)}</div>
    </div>
  );
};

export const ShadowRandy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 39.2, subAt = 39.3, tapT = 40.6;
  const LIST: ListItem[] = CARS.map((c, i) => ({ a: SEC[i], b: SEC[i + 1], src: `shadowrandy/c${c.n}.png`, accent: c.accent }));
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [2.4, "pop", 0.08],
    ...SEC.slice(0, 6).map((x) => [x, "ding", 0.07] as [number, string, number]),
    ...SEC.slice(1, 7).map((x) => [x - 0.15, "impact", 0.06] as [number, string, number]),
    ...CARS.map((c) => [c.spotAt, "tick", 0.1] as [number, string, number]),
    ...CARS.filter((c) => c.tag).map((c) => [c.tag![1], "pop", 0.07] as [number, string, number]),
    ...CARS.filter((c) => c.cash).map((c) => [c.cash![1], "bell", 0.08] as [number, string, number]),
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : RANDY_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={SEC[0]} y={380} size={74} text="RANDY'S WISH LIST CARS" hl={["WISH"]} />
      <ImgCard t={t} a={0.3} b={SEC[0]} src="shadowrandy/hero.png" top={500} w={860} ratio={1.616} accent={C.pink} mode="unfold" />
      <Chip t={t} at={2.4} b={SEC[0]} y={1110} bg={C.red} size={48} from="pop">6 CARS + WHERE TO STEAL THEM 🚗</Chip>

      <Notepad t={t} />
      {CARS.map((c, i) => {
        const a = SEC[i], b = SEC[i + 1];
        const cw = Math.min(900, 430 * c.ratio), chh = cw / c.ratio;
        const below = 470 + chh + 70;
        return (
          <React.Fragment key={i}>
            <Title t={t} at={a} b={b} y={400} size={c.name.length > 20 ? 52 : 60} text={`${c.n}. ${c.name}`} hl={[c.name.split(" ").slice(-1)[0]]} />
            <ImgCard t={t} a={a} b={b} src={`shadowrandy/c${c.n}.png`} top={470} w={cw} ratio={c.ratio} accent={c.accent} mode={c.mode} />
            <Radar t={t} a={a} b={b} n={c.n} accent={c.accent} x={60} y={below} d={300} />
            <Info t={t} a={a} b={b} car={c} x={410} y={below} />
          </React.Fragment>
        );
      })}

      {/* outro */}
      <Title t={t} at={SEC[6]} b={stop} y={540} size={62} text="WHICH ONE ARE YOU STEALING FIRST?" hl={["FIRST?"]} />
      <Thumbs t={t} items={LIST} a={SEC[6]} b={stop} top={720} numbered />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowrandy/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
