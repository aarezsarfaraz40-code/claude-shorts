/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): Jason's top 5 GTA 6 outfits & where to buy them.
 * Soft-blurred mixed gameplay/trailer background; each outfit's OWN picture cropped separately from the
 * owner's reference (no header, no #-badges, no text panels). New bits: countdown rank stamp, price tags that
 * flip in like shop labels, store pin chip, runway spotlight sweep.
 * Mike VO (sped 1.15x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FITS_WORDS } from "./shadowFitsWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, ImgCard, SHADOW, STROKE, Subscribe, T, TR, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const FITS_DURATION = 42.7;
export const FITS_SRC: ["f" | "t", number][] = [["t", 14], ["f", 1034.5], ["t", 96], ["f", 44], ["t", 118], ["f", 412.5], ["t", 88], ["f", 608.5], ["t", 146], ["f", 1086], ["t", 8], ["f", 140]];
const SHOTS = FITS_SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.56, s));
const PAGES = makePages(FITS_WORDS);
const s = (x: number) => x / 1.15;

type Fit = { a: number; b: number; src: string; accent: string; rank: number; name: string; hl: string; r: number; tags: [number, string, string][]; store?: [number, string] };
const FITS: Fit[] = [
  { a: s(4.4), b: s(12.8), src: "shadowfits/f5.png", accent: C.purple, rank: 5, name: "BLACK HARRINGTON", hl: "HARRINGTON", r: 0.98,
    tags: [[s(7.68), "🧥 HARRINGTON JACKET", "$105"], [s(8.88), "👕 MUSCLE TANK", "$40"], [s(9.92), "⛓️ ROPE CHAIN", "$2,100"]], store: [s(11.28), "📍 MID · DE'LUGE"] },
  { a: s(12.8), b: s(19.68), src: "shadowfits/f4.png", accent: C.blue, rank: 4, name: "DOUBLE DENIM", hl: "DENIM", r: 0.94,
    tags: [[s(14.88), "🧥 TRUCKER JACKET", "$44"], [s(15.76), "👕 COMBAT TEE", "$12"], [s(16.72), "🥾 LOGGER BOOTS", "$85"]], store: [s(17.76), "📍 ALINE'S · NIFTY THREADS"] },
  { a: s(19.68), b: s(28.72), src: "shadowfits/f3.png", accent: C.pink, rank: 3, name: "BLACK POLO", hl: "POLO", r: 0.96,
    tags: [[s(21.92), "👔 RIB KNIT POLO", "$75–189"], [s(23.12), "👖 CREASE PANTS", "MISSION"], [s(24.88), "🕶️ SQUARE SHADES", "FREE"]], store: [s(27.68), "📍 F. TUCCI"] },
  { a: s(28.72), b: s(37.12), src: "shadowfits/f2.png", accent: C.orange, rank: 2, name: "LEONIDA COWBOY", hl: "COWBOY", r: 1.0,
    tags: [[s(31.28), "🤠 COWBOY HAT", "$5–35"], [s(33.36), "🧥 CHORE JACKET", "FREE"], [s(34.56), "👖 LEATHER JEANS", "$79"]], store: [s(36.12), "📍 YARD SALES"] },
  { a: s(37.12), b: s(43.56), src: "shadowfits/f1.png", accent: C.yellow, rank: 1, name: "SUMMER LINEN", hl: "LINEN", r: 0.88,
    tags: [[s(39.44), "👔 RIBBED SHIRT", "$145"], [s(40.64), "👕 RINGER TANK", "$70"], [s(41.52), "⛓️ ROPE CHAIN", "$2,100"], [s(42.4), "⌚ TAKIO WATCH", "$60"]] },
];

/** shop price tags flip in on their word */
const Tags: React.FC<{ t: number; b: number; y: number; tags: [number, string, string][]; accent: string }> = ({ t, b, y, tags, accent }) => {
  const v = vis(t, tags[0][0], b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: v }}>
      {tags.map(([at, label, price], i) => {
        const k = p(t, at, at + 0.45, BOUNCE);
        const free = price === "FREE" || price === "MISSION";
        return (
          <div key={i} style={{ display: "flex", alignItems: "stretch", borderRadius: 20, overflow: "hidden", boxShadow: SHADOW, opacity: t >= at - 0.05 ? 1 : 0, transform: `perspective(900px) rotateX(${(1 - k) * -90}deg)`, transformOrigin: "50% 0%" }}>
            <div style={{ padding: "10px 22px 14px", background: "rgba(10,8,16,.92)", ...T(40) }}>{label}</div>
            <div style={{ padding: "10px 22px 14px", background: free ? C.green : accent, minWidth: 150, textAlign: "center", ...T(42, { color: accent === C.yellow && !free ? "#111" : "#fff" }) }}>{price}</div>
          </div>
        );
      })}
    </div>
  );
};

/** big rank stamp beside the card */
const Rank: React.FC<{ t: number; a: number; b: number; n: number; color: string }> = ({ t, a, b, n, color }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a + 0.1, a + 0.5, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 90, top: 470, width: 170, height: 170, borderRadius: "50%", background: color, border: "7px solid #fff", boxShadow: `0 0 34px ${color}, ${SHADOW}`, opacity: v,
      display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k}) rotate(${(1 - k) * -200 - 10}deg)`, ...T(84, { color: color === C.yellow ? "#111" : "#fff" }) }}>#{n}</div>
  );
};

/** spotlight sweep for the #1 reveal */
const Spot: React.FC<{ t: number; at: number; b: number }> = ({ t, at, b }) => {
  const v = vis(t, at, b, 0.4);
  if (v <= 0) return null;
  const x = 540 + Math.sin((t - at) * 1.6) * 220;
  return <AbsoluteFill style={{ opacity: v * 0.7, background: `radial-gradient(ellipse 380px 900px at ${x}px 700px, rgba(255,240,180,.35), rgba(0,0,0,0) 70%)`, mixBlendMode: "screen" }} />;
};

export const ShadowFits: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const subAt = 40.0, tapT = 41.2;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.4, "pop", 0.08], [2.4, "pop", 0.08],
    ...FITS.map((x) => [x.a + 0.1, "boom", 0.08] as [number, string, number]),
    ...FITS.flatMap((x) => x.tags.map(([at]) => [at, "tick", 0.11] as [number, string, number])),
    ...FITS.filter((x) => x.store).map((x) => [x.store![0], "ding", 0.08] as [number, string, number]),
    [s(37.3), "riser", 0.05], [s(43.6), "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : FITS_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={s(4.3)} y={340} size={66} text="JASON'S TOP 5 FITS" hl={["TOP", "5"]} />
      <ImgCard t={t} a={0.3} b={s(4.3)} src="shadowfits/jason.png" top={420} w={330} ratio={0.47} accent={C.pink} mode="unfold" />
      <Chip t={t} at={s(2.88)} b={s(4.3)} y={1210} bg={C.pink} size={52} from="pop">🛍️ & WHERE TO BUY THEM</Chip>

      {/* countdown */}
      <Spot t={t} at={FITS[4].a} b={FITS[4].b} />
      {FITS.map((x, i) => (
        <React.Fragment key={i}>
          <Title t={t} at={x.a + 0.05} b={x.b} y={390} size={70} text={x.name} hl={[x.hl]} />
          <ImgCard t={t} a={x.a} b={x.b} src={x.src} top={460} w={440} ratio={x.r} accent={x.accent}
            mode={(["flip", "swing", "zoom", "drop", "polaroid"] as const)[i]} />
          <Rank t={t} a={x.a} b={x.b} n={x.rank} color={x.accent} />
          <Tags t={t} b={x.b} y={1000} tags={x.tags} accent={x.accent} />
          {x.store && <Chip t={t} at={x.store[0]} b={x.b} y={1330} bg="#fff" size={44} from="pop"><span style={{ color: "#111" }}>{x.store[1]}</span></Chip>}
        </React.Fragment>
      ))}

      {/* outro */}
      <Title t={t} at={s(43.6)} b={39.9} y={580} size={68} text="WHICH FIT IS YOUR FAVORITE? 👇" hl={["FAVORITE?"]} />
      <Thumbs t={t} items={FITS} a={s(43.62)} b={39.9} top={740} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={39.9} />
      <Audio src={staticFile("shadowfits/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
