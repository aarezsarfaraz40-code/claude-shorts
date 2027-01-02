/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 6 best matching Jason & Lucia outfits + where to buy.
 * Pictures = the owner's outfit shots, each cropped on its own (no header / handles / store icons).
 * New bits: clothes-rail progress with swinging hangers, swinging price tags on strings,
 * store pin chip, fanned outfit deck hook.
 * Mike VO (sped 1.25x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FIT_WORDS } from "./shadowOutfitWords";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, Chip, CutFlash, F, Gameplay, ImgCard, ListItem, SHADOW, STROKE, Subscribe, T, TR, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const FIT_DURATION = 42.6;
const SRC: ["f" | "t", number][] = [["t", 22], ["f", 1102.5], ["t", 47], ["f", 1180.5], ["t", 72], ["f", 1262.5], ["t", 98], ["f", 1340.5], ["t", 133], ["f", 1418.5], ["t", 155], ["f", 1490.5]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.55, s));
const PAGES = makePages(FIT_WORDS);

type Tag = [string, string, number];
type Fit = { name: string; src: string; ratio: number; accent: string; mode: CardMode; tags: Tag[]; store: string; storeAt: number };
const FITS: Fit[] = [
  { name: "1. VICE CITY JERSEY", src: "o1", ratio: 0.99, accent: C.blue, mode: "drop", tags: [["NARCOS SHORTS", "$65", 6.78]], store: "📍 ERIS · DOWNTOWN", storeAt: 7.55 },
  { name: "2. NAVY & CREAM", src: "o2", ratio: 0.87, accent: C.yellow, mode: "swing", tags: [["ADORN SWEATER", "$189", 11.58], ["STRIFE TOP", "ERIS", 12.35]], store: "📍 SUBURBAN · DOWNTOWN", storeAt: 13.44 },
  { name: "3. BLACK & WHITE", src: "o3", ratio: 0.8, accent: C.purple2, mode: "flip", tags: [["AHOL SWEATER", "$385", 16.7], ["DUMP HIM TEE", "MID", 19.0]], store: "📍 STOCK 305 · MID", storeAt: 17.47 },
  { name: "4. FULL ERIS DRIP", src: "o4", ratio: 0.72, accent: C.orange, mode: "zoom", tags: [["F.C. MID POLO", "$82", 23.42], ["SHORTS + SLIDES", "BASICS", 24.45]], store: "🛍️ HEAD-TO-TOE ERIS", storeAt: 22.46 },
  { name: "5. BEACH DAY CROCHET", src: "o5", ratio: 0.84, accent: C.pink, mode: "polaroid", tags: [["TIE FRONT SHRUG", "$310", 28.45], ["DENIM CUTOFFS", "$385", 29.25]], store: "📍 DE'LUGE · OCEAN BEACH", storeAt: 30.14 },
  { name: "6. ALL BLACK NIGHT OUT", src: "o6", ratio: 0.98, accent: C.red, mode: "unfold", tags: [["RIB KNIT POLO", "$75+", 33.92]], store: "📍 NOLA · THIS/THAT · F. TUCCI", storeAt: 35.65 },
];
const SEC = [4.74, 9.98, 14.91, 21.38, 26.3, 31.55, 37.63];

/** clothes rail: 6 hangers, current one swings + glows */
const Rail: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, SEC[0], SEC[6]);
  if (v <= 0) return null;
  const cur = SEC.findIndex((s, i) => i < 6 && t >= s && t < SEC[i + 1]);
  return (
    <div style={{ position: "absolute", left: 150, right: 150, top: 250, height: 110, opacity: v }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 10, height: 10, borderRadius: 5, background: "linear-gradient(90deg,#bbb,#fff,#bbb)", boxShadow: SHADOW }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, display: "flex", justifyContent: "space-around" }}>
        {FITS.map((fi, i) => {
          const on = i === cur, done = t >= SEC[i + 1];
          const sw = on ? Math.sin((t - SEC[i]) * 7) * 22 * Math.exp(-(t - SEC[i]) * 1.4) : 0;
          return (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", transformOrigin: "50% 14px", transform: `rotate(${sw}deg) scale(${on ? 1.25 : 1})` }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", border: "5px solid #fff", borderBottomColor: "transparent", borderLeftColor: "transparent", transform: "rotate(-45deg)" }} />
              <div style={{ width: 0, height: 0, borderLeft: "38px solid transparent", borderRight: "38px solid transparent", borderBottom: `22px solid ${on ? fi.accent : done ? "#ddd" : "rgba(255,255,255,.35)"}`, marginTop: -2 }} />
              <div style={{ marginTop: 4, width: 46, height: 46, borderRadius: "50%", background: on ? fi.accent : done ? C.green : "rgba(0,0,0,.6)", border: "3px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", ...T(24) }}>{i + 1}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** price tag hanging on a string, swings in on its word */
const PriceTag: React.FC<{ t: number; at: number; b: number; x: number; y: number; name: string; price: string; accent: string }> = ({ t, at, b, x, y, name, price, accent }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.35, BOUNCE);
  const sw = Math.sin((t - at) * 6) * 26 * Math.exp(-(t - at) * 1.8) + Math.sin(t * 1.7) * 2;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, opacity: v, transform: `translateY(${(1 - k) * -260}px)` }}>
      <div style={{ position: "absolute", left: -2, top: 0, transformOrigin: "50% 0", transform: `rotate(${sw}deg)`, display: "flex", flexDirection: "column", alignItems: "center", width: 4 }}>
        <div style={{ width: 4, height: 70, background: "#eee" }} />
        <div style={{ position: "relative", padding: "26px 26px 16px", borderRadius: "16px 16px 22px 22px", background: "#FFF8E8", boxShadow: `0 0 0 5px ${accent}, ${SHADOW}`, whiteSpace: "nowrap", textAlign: "center" }}>
          <div style={{ position: "absolute", left: "50%", top: 8, width: 14, height: 14, marginLeft: -7, borderRadius: "50%", background: "#333" }} />
          <div style={T(30, { color: "#333" })}>{name}</div>
          <div style={T(58, { color: accent === C.yellow ? C.orange : accent })}>{price}</div>
        </div>
      </div>
    </div>
  );
};

/** hook: 6 outfits fan out like a card hand */
const Deck: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const v = vis(t, 0.1, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 560, opacity: v }}>
      {FITS.map((fi, i) => {
        const k = p(t, 0.2 + i * 0.1, 0.7 + i * 0.1, BOUNCE);
        const ang = (i - 2.5) * 12 * k;
        const w = 300, h = 380;
        return (
          <div key={i} style={{ position: "absolute", left: "50%", marginLeft: -w / 2, width: w, height: h, borderRadius: 22, overflow: "hidden", boxShadow: `0 0 0 5px #fff, 0 0 24px ${fi.accent}, ${SHADOW}`, transformOrigin: "50% 190%", transform: `translateY(${(1 - k) * 1000}px) rotate(${ang}deg)` }}>
            <Img src={staticFile(`shadowoutfit/${fi.src}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }} />
          </div>
        );
      })}
    </div>
  );
};

export const ShadowOutfit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 39.6, subAt = 39.7, tapT = 40.9;
  const LIST: ListItem[] = FITS.map((fi, i) => ({ a: SEC[i], b: SEC[i + 1], src: `shadowoutfit/${fi.src}.png`, accent: fi.accent }));
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], ...FITS.map((_, i) => [0.2 + i * 0.1, "pop", 0.05] as [number, string, number]),
    ...SEC.slice(0, 6).map((x) => [x, "ding", 0.07] as [number, string, number]),
    ...FITS.flatMap((fi) => [...fi.tags.map((tg) => [tg[2], "tick", 0.12] as [number, string, number]), [fi.storeAt, "pop", 0.07] as [number, string, number]]),
    [SEC[6], "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : FIT_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.15} b={SEC[0]} y={330} size={70} text="BEST JASON & LUCIA OUTFITS" hl={["JASON", "LUCIA"]} />
      <Deck t={t} b={SEC[0]} />
      <Chip t={t} at={3.71} b={SEC[0]} y={1180} bg={C.pink} size={50} from="pop">+ WHERE TO BUY 🛍️</Chip>

      <Rail t={t} />
      {FITS.map((fi, i) => {
        const a = SEC[i], b = SEC[i + 1];
        const w = Math.min(600, 620 * fi.ratio);
        const left = fi.tags.length > 1;
        return (
          <React.Fragment key={i}>
            <Title t={t} at={a} b={b} y={410} size={fi.name.length > 18 ? 50 : 60} text={fi.name} hl={[fi.name.split(" ").slice(-1)[0]]} />
            <ImgCard t={t} a={a} b={b} src={`shadowoutfit/${fi.src}.png`} top={480} w={w} ratio={fi.ratio} accent={fi.accent} mode={fi.mode} />
            {fi.tags.map(([n, pr, at], j) => (
              <PriceTag key={j} t={t} at={at} b={b} x={left ? (j === 0 ? 290 : 790) : 540} y={1085} name={n} price={pr} accent={fi.accent} />
            ))}
            <Chip t={t} at={fi.storeAt} b={b} y={1400} bg="rgba(10,8,16,.92)" size={42} from={i % 2 ? "right" : "left"}>{fi.store}</Chip>
          </React.Fragment>
        );
      })}

      {/* outro */}
      <Title t={t} at={SEC[6]} b={stop} y={540} size={60} text="WHICH FIT ARE YOU WEARING?" hl={["WEARING?"]} />
      <Thumbs t={t} items={LIST} a={SEC[6]} b={stop} top={700} numbered />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowoutfit/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
