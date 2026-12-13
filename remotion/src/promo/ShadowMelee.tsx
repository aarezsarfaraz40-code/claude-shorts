/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 8 standout GTA 6 melee weapons and exactly where to pick them up.
 * Soft-blurred mixed gameplay/trailer background; every location photo, mini-map and weapon icon is cropped on
 * its own from the reference (no infographic/header/watermark).
 * New bits: blade-slash wipe hook, "picked up" weapon tile with spin-in + shine sweep, mini-map with radar
 * sweep + ping, location panel, numbered weapon-rack grid outro.
 * Mike VO (sped 1.06x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { MELEE_WORDS } from "./shadowMeleeWords";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, Chip, CutFlash, Dots, F, Gameplay, ImgCard, ListItem, SHADOW, STROKE, Subscribe, T, TR, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const MELEE_DURATION = 39.6;
export const MELEE_SRC: ["f" | "t", number][] = [["t", 46], ["f", 68], ["t", 86], ["f", 140], ["t", 106], ["f", 213.5], ["t", 130], ["f", 335], ["t", 150], ["f", 759.5], ["f", 1010.5]];
const SHOTS = MELEE_SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.6, s));
const PAGES = makePages(MELEE_WORDS);
const s = (x: number) => x / 1.06;

type Wpn = { name: string; size: number; place: string; area: string; ratio: number; accent: string; mode: CardMode };
const WPN: Wpn[] = [
  { name: "BUNTOSAURUS BAT", size: 60, place: "FENCED STORAGE", area: "NORTH OF RACE TRACK", ratio: 2.09, accent: C.green, mode: "flip" },
  { name: "CANDY SUXXX BAT", size: 60, place: "POOL HALL", area: "MARINA · VICE BEACH", ratio: 2.09, accent: C.pink, mode: "swing" },
  { name: "BRASS KNUCKLES", size: 62, place: "SAFEHOUSE TABLE", area: "NORTH OF THE CITY", ratio: 2.29, accent: C.yellow, mode: "zoom" },
  { name: "DONNIE'S KNIFE", size: 62, place: "DONNIE'S CAMP", area: "THE WETLANDS", ratio: 2.29, accent: C.orange, mode: "drop" },
  { name: "HAMMER", size: 70, place: "ON A BARREL", area: "DOCKSIDE WORKYARD", ratio: 2.29, accent: C.blue, mode: "unfold" },
  { name: "TALLALOKO KNIFE", size: 60, place: "TALLALOKO HIDEOUT", area: "NORTHEAST HILLS", ratio: 2.29, accent: C.purple2, mode: "glitch" },
  { name: "EXPLORER'S KNIFE", size: 58, place: "CAVE · EXPLORER'S SITE", area: "CENTRAL WETLANDS", ratio: 2.25, accent: C.green, mode: "flip" },
  { name: "POOL CUE", size: 70, place: "BAR RACK", area: "VICE BEACH", ratio: 2.25, accent: C.red, mode: "swing" },
];

/** diagonal blade slash across the screen */
const Slash: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const k = p(t, at, at + 0.25);
  const o = 1 - p(t, at + 0.25, at + 0.6);
  if (t < at || o <= 0) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: -200, top: 940, width: 1500 * k, height: 18, background: "linear-gradient(90deg, transparent, #fff 40%, #fff)", boxShadow: `0 0 40px #fff, 0 0 80px ${C.red}`, transform: "rotate(-28deg)", transformOrigin: "left center", opacity: o }} />
    </AbsoluteFill>
  );
};

/** weapon tile: spin-in from the side, shine sweep, "PICKED UP" tag */
const Pickup: React.FC<{ t: number; a: number; b: number; y: number; src: string; ratio: number; accent: string; dir: number }> = ({ t, a, b, y, src, ratio, accent, dir }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.55, BOUNCE);
  const shine = p(t, a + 0.5, a + 1.1);
  const h = 150, w = Math.min(820, Math.max(420, h * ratio * 0.95));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v }}>
      <div style={{ position: "relative", width: w, height: h, borderRadius: 26, background: "#fff", boxShadow: `0 0 0 6px ${accent}, 0 0 40px ${accent}, ${SHADOW}`, overflow: "hidden", transform: `translateX(${(1 - k) * dir * 900}px) rotate(${(1 - k) * dir * 40}deg)` }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "contain", padding: 12, boxSizing: "border-box" }} />
        <div style={{ position: "absolute", top: -40, bottom: -40, width: 90, left: `${-20 + shine * 130}%`, background: "linear-gradient(90deg, transparent, rgba(255,255,255,.85), transparent)", transform: "skewX(-20deg)" }} />
      </div>
      {t >= a + 0.6 && <div style={{ position: "absolute", top: -30, left: "50%", marginLeft: w / 2 - 120, padding: "6px 16px 9px", borderRadius: 14, background: C.green, ...T(28), transform: `scale(${pop(t, a + 0.6)}) rotate(6deg)`, boxShadow: SHADOW }}>+ PICKED UP</div>}
    </div>
  );
};

/** mini-map with radar sweep + location panel */
const MapLoc: React.FC<{ t: number; a: number; b: number; y: number; src: string; place: string; area: string; accent: string }> = ({ t, a, b, y, src, place, area, accent }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = pop(t, a);
  const ping = ((t - a) % 1.1) / 1.1;
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: y, display: "flex", gap: 22, alignItems: "stretch", opacity: v }}>
      <div style={{ position: "relative", width: 450, height: 236, borderRadius: 24, overflow: "hidden", boxShadow: `0 0 0 5px #fff, ${SHADOW}`, transform: `scale(${k}) rotate(${(1 - k) * -10}deg)` }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: "50%", top: "50%", width: 600, height: 600, marginLeft: -300, marginTop: -300, background: `conic-gradient(from ${(t - a) * 240}deg, rgba(255,255,255,.35), transparent 60deg)`, borderRadius: "50%" }} />
        <div style={{ position: "absolute", left: "50%", top: "50%", width: 260 * ping, height: 260 * ping, marginLeft: -130 * ping, marginTop: -130 * ping, borderRadius: "50%", border: `5px solid ${C.yellow}`, opacity: 1 - ping }} />
      </div>
      <div style={{ flex: 1, borderRadius: 24, background: "rgba(12,9,22,.88)", border: `5px solid ${accent}`, padding: "18px 20px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 10, boxShadow: SHADOW, transform: `translateX(${(1 - pop(t, a + 0.15)) * 600}px)` }}>
        <div style={T(46)}>📍</div>
        <div style={T(34, { color: C.yellow })}>{place}</div>
        <div style={T(28, { color: "#ddd" })}>{area}</div>
      </div>
    </div>
  );
};

/** outro: weapon rack grid */
const Rack: React.FC<{ t: number; a: number; b: number; top: number }> = ({ t, a, b, top }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, opacity: v }}>
      {WPN.map((w, i) => {
        const k = p(t, a + 0.05 + i * 0.07, a + 0.4 + i * 0.07, BOUNCE);
        return (
          <div key={i} style={{ position: "relative", height: 112, borderRadius: 20, background: "#fff", boxShadow: `0 0 0 4px ${w.accent}, ${SHADOW}`, overflow: "hidden", transform: `translateY(${(1 - k) * 500}px) rotate(${Math.sin(t * 2 + i) * 1.5}deg)` }}>
            <Img src={staticFile(`shadowmelee/w${i + 1}.png`)} style={{ width: "100%", height: "100%", objectFit: "contain", padding: "10px 10px 10px 60px", boxSizing: "border-box" }} />
            <div style={{ position: "absolute", left: 8, top: 31, width: 50, height: 50, borderRadius: "50%", background: C.yellow, display: "flex", alignItems: "center", justifyContent: "center", ...T(30, { color: "#111" }) }}>{i + 1}</div>
          </div>
        );
      })}
    </div>
  );
};

export const ShadowMelee: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 36.95, subAt = 37.05, tapT = 38.25;
  const SEC = [4.88, 9.04, 13.44, 17.36, 20.96, 23.96, 28.44, 33.0, 36.4].map(s);
  const ITEMS: ListItem[] = WPN.map((w, i) => ({ a: SEC[i], b: SEC[i + 1], src: `shadowmelee/p${i + 1}.png`, accent: w.accent }));
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.35, "whoosh", 0.1], [0.5, "pop", 0.08], [s(2.88), "boom", 0.08],
    ...SEC.slice(0, 8).flatMap((x) => [[x, "ding", 0.07], [x + 0.35, "whoosh", 0.06], [x + 0.95, "pop", 0.07], [x + 1.25, "tick", 0.09]] as [number, string, number][]),
    [SEC[8], "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : MELEE_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={SEC[0]} y={350} size={76} text="8 MELEE WEAPONS" hl={["MELEE"]} />
      <ImgCard t={t} a={0.45} b={SEC[0]} src="shadowmelee/hero.png" top={470} w={680} ratio={1.4} accent={C.red} mode="unfold" />
      <Slash t={t} at={0.3} />
      <Chip t={t} at={s(2.88)} b={SEC[0]} y={1030} bg={C.red} size={50} from="pop">📍 + EXACTLY WHERE TO GET THEM</Chip>

      <Dots t={t} items={ITEMS} y={255} />

      {WPN.map((w, i) => {
        const a = SEC[i], b = SEC[i + 1];
        return (
          <React.Fragment key={i}>
            <Title t={t} at={a} b={b} y={410} size={w.size} text={`${i + 1}. ${w.name}`} hl={[w.name.split(" ")[0]]} />
            <ImgCard t={t} a={a} b={b} src={`shadowmelee/p${i + 1}.png`} top={470} w={880} ratio={w.ratio} accent={w.accent} mode={w.mode} />
            <Pickup t={t} a={a + 0.35} b={b} y={900} src={`shadowmelee/w${i + 1}.png`} ratio={[11.08, 10.1, 2.11, 5, 3.96, 5.21, 4.22, 10.07][i]} accent={w.accent} dir={i % 2 ? -1 : 1} />
            <MapLoc t={t} a={a + 0.95} b={b} y={1100} src={`shadowmelee/m${i + 1}.png`} place={w.place} area={w.area} accent={w.accent} />
          </React.Fragment>
        );
      })}

      {/* outro */}
      <Title t={t} at={SEC[8]} b={stop} y={540} size={70} text="WHICH ONE FIRST? 👇" hl={["FIRST?"]} />
      <Rack t={t} a={SEC[8]} b={stop} top={660} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowmelee/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
