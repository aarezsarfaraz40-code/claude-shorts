/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 7 GTA 6 locations most players missed.
 * Pictures = the owner's location photos + their map crops, each cropped on its own (no header / handles).
 * New bits: radar ripples pulsing on the map pin card, typewriter area label,
 * 7-pin "found" tracker, photo + map split layout.
 * Mike VO (sped 1.12x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { LOC_WORDS } from "./shadowLocWords";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, Chip, CutFlash, F, Gameplay, IN, ImgCard, ListItem, SHADOW, Subscribe, T, TR, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const LOC_DURATION = 42.7;
const SRC: ["f" | "t", number][] = [["t", 8], ["f", 252.5], ["t", 31], ["f", 333.5], ["t", 55], ["f", 418.5], ["t", 79], ["f", 497.5], ["t", 108], ["f", 578.5], ["t", 145], ["f", 655.5]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.55, s));
const PAGES = makePages(LOC_WORDS);

type Loc = { name: string; n: number; ratio: number; mr: number; accent: string; mode: CardMode; area: string; tag: string; tagAt: number };
const LOCS: Loc[] = [
  { name: "SELKIE HOLE", n: 1, ratio: 2.6, mr: 1.04, accent: C.blue, mode: "unfold", area: "EMERALD SPRINGS\nKELLY COUNTY", tag: "🕳️ HIDDEN CAVE POOL", tagAt: 5.93 },
  { name: "ANTI SUGAR RESIDENCE", n: 2, ratio: 2.6, mr: 1.04, accent: C.orange, mode: "flip", area: "AMBROSIA\nKELLY COUNTY", tag: "🪧 STRANGE SIGN OUT FRONT", tagAt: 12.71 },
  { name: "BELVILLE TOPIARY", n: 3, ratio: 2.72, mr: 1.11, accent: C.green, mode: "swing", area: "HARMONY DRIVE\nBELVILLE", tag: "🌳 GIANT HEDGE ART", tagAt: 16.86 },
  { name: "DESERTED HOME", n: 4, ratio: 2.68, mr: 1.12, accent: C.purple2, mode: "glitch", area: "EMERALD SPRINGS\nKELLY COUNTY", tag: "🌙 EXPLORE AT NIGHT", tagAt: 22.64 },
  { name: "UNIDENTIFIED ANIMAL PEN", n: 5, ratio: 3.04, mr: 1.25, accent: C.green, mode: "zoom", area: "KINGSTON ROAD\nWATSON BAY", tag: "🛸 UFO-LIKE PEN", tagAt: 27.21 },
  { name: "VIBRANT POND", n: 6, ratio: 3.01, mr: 1.26, accent: C.pink, mode: "drop", area: "GULLET MARSH\nGRASSRIVERS", tag: "🦩 FULL OF WILDLIFE", tagAt: 31.88 },
  { name: "LOVERS LOOKOUT", n: 7, ratio: 3.71, mr: 0.92, accent: C.yellow, mode: "polaroid", area: "MOUNT KALAGA\nLUMMOX COUNTY", tag: "🌄 BEST VIEW IN LEONIDA", tagAt: 35.71 },
];
const SEC = [4.21, 9.07, 14.43, 19.29, 24.14, 29.36, 33.0, 37.57];

/** 7 pins: found ones go solid */
const Found: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, SEC[0], SEC[7]);
  if (v <= 0) return null;
  const n = SEC.filter((s, i) => i < 7 && t >= s).length;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 255, display: "flex", justifyContent: "center", alignItems: "center", gap: 10, opacity: v }}>
      {LOCS.map((l, i) => {
        const on = i < n, cur = i === n - 1;
        const k = cur ? p(t, SEC[i], SEC[i] + 0.45, BOUNCE) : 1;
        return (
          <div key={i} style={{ fontSize: cur ? 70 : 46, opacity: on ? 1 : 0.3, filter: on ? "none" : "grayscale(1)", transform: `translateY(${(1 - k) * -120}px)` }}>📍</div>
        );
      })}
      <div style={{ marginLeft: 16, padding: "6px 18px 10px", borderRadius: 16, background: C.yellow, boxShadow: SHADOW, ...T(38, { color: "#111" }) }}>{n}/7</div>
    </div>
  );
};

/** map card with a dropping GPS pin + radar ripples */
const MapPin: React.FC<{ t: number; a: number; b: number; src: string; ratio: number; accent: string; top: number }> = ({ t, a, b, src, ratio, accent, top }) => {
  const v = vis(t, a + 0.2, b);
  if (v <= 0) return null;
  const w = Math.min(400, 420 * ratio), h = w / ratio;
  const k = p(t, a + 0.2, a + 0.7, BOUNCE);
  const out = p(t, b - 0.25, b, IN);
  return (
    <div style={{ position: "absolute", left: 70, top, width: w, height: h, opacity: v, transform: `scale(${0.5 + 0.5 * k}) rotate(${(1 - k) * -10 - out * 10}deg) translateX(${-out * 600}px)` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50% 50% 26px 26px / 18% 18% 26px 26px", overflow: "hidden", boxShadow: `0 0 0 6px #fff, 0 0 30px ${accent}, ${SHADOW}` }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        {[0, 1, 2].map((r) => {
          const ph = ((t - a - 1.0 - r * 0.5) % 1.5) / 1.5;
          if (t < a + 1.0 + r * 0.5) return null;
          return <div key={r} style={{ position: "absolute", left: "50%", top: "50%", width: 40 + ph * 300, height: 40 + ph * 300, marginLeft: -(20 + ph * 150), marginTop: -(20 + ph * 150), borderRadius: "50%", border: `5px solid ${accent}`, opacity: 1 - ph }} />;
        })}
      </div>
    </div>
  );
};

/** typewriter area label */
const Area: React.FC<{ t: number; at: number; b: number; top: number; text: string; accent: string; n: number }> = ({ t, at, b, top, text, accent, n }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const chars = Math.floor((t - at) * 30);
  let left = chars;
  return (
    <div style={{ position: "absolute", left: 520, right: 50, top, opacity: v }}>
      <div style={{ display: "inline-block", padding: "4px 18px 8px", borderRadius: 14, background: accent, transform: `scale(${pop(t, at)})`, ...T(36, { color: accent === C.yellow ? "#111" : "#fff" }) }}>📍 SPOT #{n}</div>
      {text.split("\n").map((ln, i) => {
        const s = ln.slice(0, Math.max(0, left));
        left -= ln.length;
        return <div key={i} style={{ marginTop: 14, ...T(i === 0 ? 50 : 38, { color: i === 0 ? "#fff" : "#ddd", textShadow: "0 4px 0 #000, 0 0 3px #000, 0 6px 22px rgba(0,0,0,.85)" }) }}>{s}{i === 0 && left < 0 && Math.floor(t * 3) % 2 ? "▌" : ""}</div>;
      })}
    </div>
  );
};

export const ShadowLoc: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 39.7, subAt = 39.8, tapT = 41.0;
  const LIST: ListItem[] = LOCS.map((l, i) => ({ a: SEC[i], b: SEC[i + 1], src: `shadowloc/l${l.n}.png`, accent: l.accent }));
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [1.4, "boom", 0.08],
    ...SEC.slice(0, 7).map((x) => [x, "ding", 0.07] as [number, string, number]),
    ...SEC.slice(0, 7).map((x) => [x + 1.0, "tick", 0.12] as [number, string, number]),
    ...LOCS.map((l) => [l.tagAt, "pop", 0.07] as [number, string, number]),
    [SEC[7], "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : LOC_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.15} b={SEC[0]} y={330} size={72} text="7 LOCATIONS YOU MISSED" hl={["MISSED"]} />
      <ImgCard t={t} a={0.3} b={SEC[0]} src="shadowloc/hero.png" top={560} w={920} ratio={2.26} accent={C.yellow} mode="zoom" />
      <Chip t={t} at={2.57} b={SEC[0]} y={1080} bg={C.red} size={48} from="pop">MOST PLAYERS DROVE PAST 🚗💨</Chip>

      <Found t={t} />
      {LOCS.map((l, i) => {
        const a = SEC[i], b = SEC[i + 1];
        const ph = 920 / l.ratio;
        const mt = 480 + ph + 60;
        return (
          <React.Fragment key={i}>
            <Title t={t} at={a} b={b} y={400} size={l.name.length > 20 ? 46 : l.name.length > 15 ? 54 : 62} text={`${l.n}. ${l.name}`} hl={[l.name.split(" ").slice(-1)[0]]} />
            <ImgCard t={t} a={a} b={b} src={`shadowloc/l${l.n}.png`} top={480} w={920} ratio={l.ratio} accent={l.accent} mode={l.mode} />
            <MapPin t={t} a={a} b={b} src={`shadowloc/m${l.n}.png`} ratio={l.mr} accent={l.accent} top={mt} />
            <Area t={t} at={a + 0.5} b={b} top={mt + 10} text={l.area} accent={l.accent} n={l.n} />
            <Chip t={t} at={l.tagAt} b={b} y={1440} bg={l.accent === C.yellow ? C.orange : l.accent} size={42} from={i % 2 ? "right" : "left"}>{l.tag}</Chip>
          </React.Fragment>
        );
      })}

      {/* outro */}
      <Title t={t} at={SEC[7]} b={stop} y={540} size={60} text="HOW MANY HAVE YOU FOUND?" hl={["FOUND?"]} />
      <Thumbs t={t} items={LIST} a={SEC[7]} b={stop} top={700} numbered />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowloc/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
