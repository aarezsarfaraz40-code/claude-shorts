/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 10 secret loot spots in GTA 6 (part 3).
 * Pictures = the owner's infographic, each item photo + its map strip cropped on its own (no header/handles/map credit).
 * New bits: card-fan hook, flip-digit "LOOT 03/10" counter with progress bar, map strip that scans in,
 * category badge, rubber-stamp tag per item (NO TRACKER / RARE WATCH / CODE 0212…).
 * Mike VO (sped 1.3x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { LOOT_WORDS } from "./shadowLootWords";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, Chip, CutFlash, F, Gameplay, IN, ImgCard, SHADOW, Stamp, Subscribe, T, TR, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const LOOT_DURATION = 42.1;
const SRC: ["f" | "t", number][] = [["t", 92], ["f", 160.5], ["t", 18], ["f", 244.5], ["t", 124], ["f", 330.5], ["t", 42], ["f", 418.5], ["t", 138], ["f", 505.5], ["f", 120.5], ["f", 560.5]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.5, s));
const PAGES = makePages(LOOT_WORDS);

type Item = { name: string; hl: string; icon: string; spot: string; how: string; tag: string; ratio: number; mratio: number; accent: string; a: number };
const AT = [3.26, 6.95, 10.71, 14.74, 18.0, 21.48, 25.2, 28.06, 32.34, 35.02];
const RAW: Omit<Item, "a" | "accent">[] = [
  { name: "PURPLE DRANK EMERUS", hl: "EMERUS", icon: "🚗", spot: "WAXMAN ISLAND", how: "📦 OPEN WATERFRONT CONTAINER", tag: "NO TRACKER", ratio: 2.953, mratio: 4.536 },
  { name: "MERCENARY LMG 6", hl: "LMG", icon: "🔫", spot: "PORT VICE CITY", how: "🪜 NORTH DOCK LADDER → YELLOW SCOOP", tag: "CUT-OFF TOOL", ratio: 2.977, mratio: 4.571 },
  { name: "OCTANE \"KALEIDOSCOPE\"", hl: "\"KALEIDOSCOPE\"", icon: "⌚", spot: "CASANOVA ISLAND", how: "🪑 VILLA BEDROOM · BY THE RED CHAIR", tag: "RARE WATCH", ratio: 2.592, mratio: 5.292 },
  { name: "MURICA DOMINATOR", hl: "DOMINATOR", icon: "🚗", spot: "PORT VICE CITY", how: "🏗️ FREIGHT YARD BESIDE LANDO-CORP", tag: "CUT-OFF TOOL", ratio: 2.612, mratio: 5.333 },
  { name: "DRIVESHAFT GAUNTLET", hl: "GAUNTLET", icon: "🚗", spot: "GRAYSON", how: "🏚️ LEAN-TO BEHIND SID THOMPSON'S", tag: "NO TRACKER", ratio: 2.854, mratio: 5.292 },
  { name: "SMOKESCREEN CARBON RS", hl: "CARBON", icon: "🏍️", spot: "PORT GELLHORN", how: "🚜 BULLDOZER MOVES THE PIPES", tag: "CUT-OFF TOOL", ratio: 2.876, mratio: 5.333 },
  { name: "OCTANE \"MIDAS\"", hl: "\"MIDAS\"", icon: "⌚", spot: "BALSERO", how: "🏢 ROOF ENTRY → OFFICE DESK", tag: "RARE WATCH", ratio: 3.175, mratio: 5.404 },
  { name: "CRABSHACK VF5", hl: "VF5", icon: "🔫", spot: "PELICAN VALLEY", how: "🚤 BOATHOUSE BY THE JET SKI", tag: "CODE 0212", ratio: 3.2, mratio: 5.447 },
  { name: "SANDBLASTED CLIFFHANGER", hl: "CLIFFHANGER", icon: "🏍️", spot: "BREAKWATER QUARRY", how: "🧗 CLIMB LOW STACK → TOP SCOOP", tag: "CUT-OFF TOOL", ratio: 2.731, mratio: 6.048 },
  { name: "DRIVESHAFT DEVANITY", hl: "DEVANITY", icon: "🚗", spot: "NORTH LEONARD", how: "🚪 RED GARAGE · BUTLER COLLINS' FARM", tag: "NO TRACKER", ratio: 2.753, mratio: 6.095 },
];
const ACC = [C.purple2, C.orange, C.pink, C.blue, C.orange, C.green, C.yellow, C.red, C.orange, C.pink];
const MODES: CardMode[] = ["flip", "glitch", "zoom", "swing", "polaroid", "drop", "unfold", "glitch", "swing", "zoom"];
const ITEMS: Item[] = RAW.map((r, i) => ({ ...r, a: AT[i], accent: ACC[i] }));
const END = 38.31;
const bOf = (i: number) => (i + 1 < ITEMS.length ? ITEMS[i + 1].a : END);

/** hook: 5 item photos fan out like a hand of cards */
const Fan: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const pick = [0, 2, 5, 7, 9];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 900, height: 0, opacity: v }}>
      {pick.map((n, j) => {
        const k = p(t, a + j * 0.12, a + j * 0.12 + 0.55, BOUNCE);
        const ang = (j - 2) * 13 * k;
        return (
          <div key={j} style={{ position: "absolute", left: 540 - 230, top: -150, width: 460, height: 460 / ITEMS[n].ratio + 30, transformOrigin: "50% 260%", transform: `translateY(${(1 - k) * 900}px) rotate(${ang + Math.sin(t * 2 + j) * 1.5}deg)` }}>
            <div style={{ width: 460, height: 460 / ITEMS[n].ratio, borderRadius: 18, overflow: "hidden", boxShadow: `0 0 0 5px #fff, 0 0 22px ${ITEMS[n].accent}, ${SHADOW}` }}><Img src={staticFile(`shadowloot/p${n + 1}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
          </div>
        );
      })}
    </div>
  );
};

/** flip-digit counter + progress bar */
const Counter: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, ITEMS[0].a, END);
  if (v <= 0) return null;
  let i = 0;
  ITEMS.forEach((it, j) => { if (t >= it.a) i = j; });
  const k = p(t, ITEMS[i].a, ITEMS[i].a + 0.3);
  const prog = (i + p(t, ITEMS[i].a, bOf(i), (x) => x)) / ITEMS.length;
  const num = String(i + 1).padStart(2, "0");
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 205, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: v }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ padding: "6px 18px 10px", borderRadius: 14, background: "rgba(10,8,16,.9)", ...T(36, { color: C.yellow, letterSpacing: 2 }) }}>LOOT</div>
        {num.split("").map((d, j) => (
          <div key={j} style={{ width: 66, height: 86, borderRadius: 12, background: "linear-gradient(#26222e 50%, #15121b 50%)", border: "3px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", perspective: 400, boxShadow: SHADOW }}>
            <div style={{ transform: `rotateX(${(1 - k) * (j === 1 || num[1] === "0" ? 90 : 0)}deg)`, ...T(64, { color: ITEMS[i].accent }) }}>{d}</div>
          </div>
        ))}
        <div style={T(52, { textShadow: "0 4px 0 #000" })}>/10</div>
        <div style={{ marginLeft: 6, width: 70, height: 70, borderRadius: "50%", background: ITEMS[i].accent, border: "4px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38, transform: `scale(${pop(t, ITEMS[i].a)}) rotate(${(1 - pop(t, ITEMS[i].a)) * 180}deg)` }}>{ITEMS[i].icon}</div>
      </div>
      <div style={{ width: 620, height: 14, borderRadius: 7, background: "rgba(0,0,0,.6)", border: "2px solid rgba(255,255,255,.7)", overflow: "hidden" }}>
        <div style={{ width: `${prog * 100}%`, height: "100%", background: `linear-gradient(90deg, ${C.purple}, ${C.pink}, ${C.yellow})` }} />
      </div>
    </div>
  );
};

/** map strip that scans in from the left */
const MapStrip: React.FC<{ t: number; a: number; b: number; src: string; ratio: number; top: number; accent: string }> = ({ t, a, b, src, ratio, top, accent }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const w = 820, h = w / ratio;
  const k = p(t, a, a + 0.5);
  return (
    <div style={{ position: "absolute", left: (1080 - w) / 2, top, width: w, height: h, opacity: v, transform: `translateX(${-p(t, b - 0.25, b, IN) * 900}px)` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 18, overflow: "hidden", boxShadow: `0 0 0 4px #fff, 0 0 18px ${accent}, ${SHADOW}`, clipPath: `inset(0 ${100 - k * 100}% 0 0 round 18px)` }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      {k < 1 && <div style={{ position: "absolute", top: -8, bottom: -8, left: `${k * 100}%`, width: 6, background: accent, boxShadow: `0 0 20px ${accent}` }} />}
      <div style={{ position: "absolute", left: -12, top: -22, padding: "4px 14px 8px", borderRadius: 12, background: accent, transform: `scale(${pop(t, a + 0.3)})`, ...T(26, { color: accent === C.yellow ? "#111" : "#fff" }) }}>📍 MAP</div>
    </div>
  );
};

export const ShadowLoot: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 39.2, subAt = 39.3, tapT = 40.6;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.06] as [number, string, number]),
    [0.1, "impact", 0.1], [0.5, "swish_short", 0.08], [1.9, "pop", 0.08],
    ...ITEMS.map((it) => [it.a, "tick", 0.1] as [number, string, number]),
    ...ITEMS.map((it) => [it.a + 0.45, "pop", 0.06] as [number, string, number]),
    ...ITEMS.map((it, i) => [Math.min(it.a + 1.7, bOf(i) - 0.5), "impact", 0.06] as [number, string, number]),
    [END, "ding", 0.08], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : LOOT_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={ITEMS[0].a} y={420} size={78} text="10 SECRET LOOT SPOTS" hl={["SECRET", "LOOT"]} />
      <Stamp t={t} at={1.9} b={ITEMS[0].a} y={560} text="PART 3" color={C.yellow} size={60} rot={-5} />
      <Fan t={t} a={0.4} b={ITEMS[0].a} />
      <Chip t={t} at={2.4} b={ITEMS[0].a} y={1290} bg={C.pink} size={44} from="pop">👀 YOU PROBABLY MISSED</Chip>

      <Counter t={t} />
      {ITEMS.map((it, i) => {
        const b = bOf(i);
        const w = 880, h = w / it.ratio;
        const mTop = 505 + h + 44;
        const mH = 820 / it.mratio;
        const y1 = mTop + mH + 70;
        return (
          <React.Fragment key={i}>
            <Title t={t} at={it.a} b={b} y={398} size={it.name.length > 17 ? 52 : 62} text={it.name} hl={[it.hl]} />
            <ImgCard t={t} a={it.a + 0.05} b={b} src={`shadowloot/p${i + 1}.png`} top={505} w={w} ratio={it.ratio} accent={it.accent} mode={MODES[i]} />
            <MapStrip t={t} a={it.a + 0.45} b={b} src={`shadowloot/m${i + 1}.png`} ratio={it.mratio} top={mTop} accent={it.accent} />
            <Chip t={t} at={it.a + 0.6} b={b} y={y1} bg={it.accent === C.yellow ? "#B8860B" : it.accent} size={50} from={i % 2 ? "right" : "left"}>📍 {it.spot}</Chip>
            <Chip t={t} at={it.a + 1.0} b={b} y={y1 + 100} size={34} from={i % 2 ? "left" : "right"}>{it.how}</Chip>
            <Stamp t={t} at={Math.min(it.a + 1.7, b - 0.5)} b={b} y={y1 + 225} text={it.tag} color={it.tag === "RARE WATCH" ? C.yellow : it.tag.startsWith("CODE") ? C.green : C.red} size={48} rot={i % 2 ? 5 : -5} />
          </React.Fragment>
        );
      })}

      {/* outro */}
      <Title t={t} at={END} b={stop} y={700} size={80} text="PART 4 NEXT 👀" hl={["4"]} />
      <Chip t={t} at={END + 0.3} b={stop} y={880} bg={C.purple} size={46} from="pop">🔔 FOLLOW SO YOU DON'T MISS IT</Chip>

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowloot/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
