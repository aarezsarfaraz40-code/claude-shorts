/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): Every GTA reference in GTA 6 so far (7 easter eggs).
 * Classic Shadow edit: full-screen GTA 6 gameplay, small AI image cards pop over it with number badges,
 * "reference to" stickers, chips; Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { REFS_WORDS } from "./shadowRefsWords";
import { BOUNCE, C, CardMode, Captions, Chip, CutFlash, F, Gameplay, ImgCard, Origin, SHADOW, STROKE, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const REFS_DURATION = 42.0;
const SHOTS = [F(0, 256), F(4.36, 566), F(7.5, 642), F(10.73, 500), F(13.5, 880), F(15.78, 1210), F(19.0, 652), F(21.89, 1326), F(24.3, 1110), F(26.18, 1313), F(29.0, 1344), F(31.6, 508), F(33.6, 675), F(35.13, 885), F(38.29, 1232), F(39.56, 1350)];
const PAGES = makePages(REFS_WORDS);

type Chp = { at: number; text: string; bg?: string };
type Item = { a: number; b: number; src: string; title: string; hl: string[]; tAt: number; origin: string; oAt: number; oColor: string; mode: CardMode; accent: string; chips: Chp[] };
const ITEMS: Item[] = [
  { a: 4.36, b: 10.7, src: "shadowrefs/r1.png", title: "THE OLD PEOPLE MASKS", hl: ["MASKS"], tAt: 4.6, origin: "GTA 5", oAt: 9.4, oColor: C.green, mode: "flip", accent: C.green,
    chips: [{ at: 5.75, text: "🎭 MISSION: CREDIT CHECK" }, { at: 8.0, text: "👴👵 NIGEL & MRS. THORNHILL", bg: C.green }] },
  { a: 10.73, b: 15.75, src: "shadowrefs/r2.png", title: "THE ROAD THAT PLAYS MUSIC", hl: ["MUSIC"], tAt: 11.0, origin: "GTA 3", oAt: 13.82, oColor: C.orange, mode: "drop", accent: C.orange,
    chips: [{ at: 12.4, text: "📍 MILLPORT HIGHWAY GROOVES" }, { at: 14.55, text: "🎵 THE OLD PAGER JINGLE", bg: C.orange }] },
  { a: 15.78, b: 21.86, src: "shadowrefs/r3.png", title: "A PORTAL TO OLD VICE CITY", hl: ["PORTAL"], tAt: 16.05, origin: "VICE CITY", oAt: 20.0, oColor: C.pink, mode: "zoom", accent: C.purple2,
    chips: [{ at: 17.38, text: "⚡ POWER UP THE SUBSTATIONS" }, { at: 18.15, text: "🔢 IN THE RIGHT ORDER", bg: C.purple }, { at: 20.69, text: "🌴 BACK TO 2002", bg: C.pink }] },
  { a: 21.89, b: 26.15, src: "shadowrefs/r4.png", title: "TOY CARS FROM OLD GTA CITIES", hl: ["TOY", "CARS"], tAt: 22.1, origin: "GTA 4 · SA · VC", oAt: 24.58, oColor: C.blue, mode: "polaroid", accent: C.yellow,
    chips: [{ at: 22.73, text: "📍 BEACH PLEASE · OCEAN BEACH" }, { at: 23.82, text: "🚕 TAXI · 🚗 LOWRIDER · 🍦 MR. WHOOPEE", bg: C.blue }] },
  { a: 26.18, b: 31.55, src: "shadowrefs/r5.png", title: "MICHAEL'S BOAT", hl: ["MICHAEL'S"], tAt: 26.84, origin: "GTA 5", oAt: 30.4, oColor: C.green, mode: "swing", accent: "#22D3EE",
    chips: [{ at: 27.93, text: "📍 JASON'S STILT HOUSE · KEY LENTO" }, { at: 29.24, text: "🗺️ GPS STILL SHOWS LOS SANTOS", bg: C.green }] },
  { a: 31.6, b: 35.1, src: "shadowrefs/r6.png", title: "THE SIMPLY SOUND PIANO", hl: ["PIANO"], tAt: 31.85, origin: "GTA 4", oAt: 33.82, oColor: C.blue, mode: "glitch", accent: C.blue,
    chips: [{ at: 32.8, text: "📍 SIMPLY SOUND · DOWNTOWN" }, { at: 34.47, text: "🎹 PLAYS THE GTA 4 THEME", bg: C.blue }] },
  { a: 35.13, b: 38.25, src: "shadowrefs/r7.png", title: "THE VERCETTI ESTATE", hl: ["VERCETTI"], tAt: 36.12, origin: "VICE CITY", oAt: 36.7, oColor: C.pink, mode: "unfold", accent: C.pink,
    chips: [{ at: 37.16, text: "📍 STARFISH ISLAND", bg: C.pink }] },
];

const Dots: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, 4.36, 38.25);
  if (v <= 0) return null;
  const cur = ITEMS.findIndex((it) => t >= it.a && t < it.b + 0.03);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 285, display: "flex", justifyContent: "center", alignItems: "center", gap: 16, opacity: v }}>
      {ITEMS.map((it, i) => {
        const on = i === cur, done = t >= it.b;
        const k = on ? pop(t, it.a) : 1;
        return <div key={i} style={{ width: on ? 84 : 40, height: on ? 84 : 40, borderRadius: "50%", background: on ? C.yellow : done ? C.purple : "rgba(0,0,0,.6)", border: "4px solid #fff", boxShadow: SHADOW, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${0.6 + 0.4 * k})`, ...T(on ? 48 : 22, { color: on ? "#111" : "#fff" }) }}>{on || done ? i + 1 : ""}</div>;
      })}
    </div>
  );
};
const Thumbs: React.FC<{ t: number; a: number; b: number; top: number; numbered?: boolean }> = ({ t, a, b, top, numbered }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const rows = [ITEMS.slice(0, 4), ITEMS.slice(4)];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, opacity: v }}>
      {rows.map((row, r) => (
        <div key={r} style={{ display: "flex", gap: 18 }}>
          {row.map((it, j) => {
            const i = r * 4 + j;
            const k = p(t, a + 0.1 + i * 0.09, a + 0.5 + i * 0.09, BOUNCE);
            return (
              <div key={i} style={{ position: "relative", width: 206, height: 130, borderRadius: 18, overflow: "hidden", boxShadow: `0 0 0 4px ${it.accent}, ${SHADOW}`, transform: `translateY(${(1 - k) * 600}px) rotate(${((i % 3) - 1) * 5 + Math.sin(t * 2 + i) * 2}deg)` }}>
                <Img src={staticFile(it.src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                {numbered && <div style={{ position: "absolute", left: 6, top: 6, width: 46, height: 46, borderRadius: "50%", background: C.yellow, display: "flex", alignItems: "center", justifyContent: "center", ...T(28, { color: "#111" }) }}>{i + 1}</div>}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export const ShadowRefs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 39.56, tapT = 40.9;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "pop", 0.08], [1.2, "riser", 0.05], ...[0, 1, 2, 3, 4, 5, 6].map((i) => [1.4 + i * 0.09, "pop", 0.05] as [number, string, number]), [3.92, "impact", 0.11],
    ...ITEMS.flatMap((it) => [[it.a, "whoosh", 0.1], [it.tAt, "pop", 0.08], [it.oAt, "impact", 0.12], ...it.chips.map((c) => [c.at, "pop", 0.07])] as [number, string, number][]),
    [38.29, "whoosh", 0.09], [38.5, "pop", 0.07],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : REFS_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((s) => s.at)} />

      {/* 0-4.3 hook */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, opacity: vis(t, 0.1, 4.3), transform: `translateY(-50%) scale(${pop(t, 0.1)})` }}>
        <div style={T(190, { color: C.yellow, textShadow: "0 10px 0 #7A2A00, 0 18px 34px rgba(0,0,0,.6)" })}>7</div>
        <div style={T(70, { textShadow: STROKE, lineHeight: 1 })}>SECRET GTA<br />REFERENCES</div>
      </div>
      <Thumbs t={t} a={1.3} b={4.3} top={520} />
      <Chip t={t} at={2.32} b={4.3} y={930} bg={C.pink} size={52}>HIDDEN IN GTA 6 👀</Chip>
      <Chip t={t} at={3.12} b={4.3} y={1050} size={42}>CLASSIC CALLBACKS · EASTER EGGS</Chip>

      {/* 7 items */}
      <Dots t={t} />
      {ITEMS.map((it, i) => (
        <React.Fragment key={i}>
          <ImgCard t={t} a={it.a} b={it.b} src={it.src} top={370} w={it.mode === "polaroid" ? 800 : 880} mode={it.mode} accent={it.accent}
            badge={<div style={{ position: "absolute", left: 14, top: -34, width: 110, height: 110, borderRadius: "50%", background: C.yellow, border: "6px solid #fff", boxShadow: SHADOW, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, it.a + 0.25)}) rotate(${(1 - pop(t, it.a + 0.25)) * -180}deg)`, ...T(64, { color: "#111" }) }}>{i + 1}</div>} />
          <Origin t={t} at={it.oAt} b={it.b} x={800} y={850} text={it.origin} color={it.oColor} />
          <Title t={t} at={it.tAt} b={it.b} y={985} size={it.title.length > 22 ? 60 : 70} text={it.title} hl={it.hl} />
          {it.chips.map((c, j) => <Chip key={j} t={t} at={c.at} b={it.b} y={1135 + j * 105} bg={c.bg} size={c.text.length > 30 ? 38 : 44} from={j % 2 ? "right" : "left"}>{c.text}</Chip>)}
        </React.Fragment>
      ))}

      {/* 38.29 which one */}
      <Title t={t} at={38.29} b={39.5} y={360} size={66} text="WHICH ONE DID YOU FIND? 👇" hl={["YOU"]} />
      <Thumbs t={t} a={38.35} b={39.5} top={520} numbered />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={39.5} />
      <Audio src={staticFile("shadowrefs/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
