/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): viral "Ultimate vs Standard Edition" list (NOT confirmed by Rockstar).
 * Pictures = the owner's screenshot, the two box images cropped on their own (no header / handle / page logo).
 * New bits: VS face-off hook with a lightning badge, live checklist that adds a row per spoken item and scrolls,
 * "+N EXTRAS" counter, section chips, both boxes + "BOTH ✓" pre-order stamps, YES/NO poll outro.
 * Mike VO (sped 1.3x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ED_WORDS } from "./shadowEdWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, IN, Poll, SHADOW, Stamp, Subscribe, T, TR, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const ED_DURATION = 41.4;
const SRC: ["f" | "t", number][] = [["t", 16], ["f", 140.5], ["t", 40], ["f", 222.5], ["t", 66], ["f", 302.5], ["t", 90], ["f", 384.5], ["t", 120], ["f", 468.5], ["t", 140], ["f", 548.5]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.45, s));
const PAGES = makePages(ED_WORDS);

const STD_AT = 5.66, ULT_AT = 7.2, BIZ_AT = 13.78, VEH_AT = 26.83, PRE_AT = 30.4, OUT_AT = 36.25;
type Item = { text: string; at: number };
const ITEMS: Item[] = [
  { text: "'95 GROTTI CHEETAH", at: 8.46 }, { text: "HAWK & LITTLE MORGAN REVOLVERS", at: 9.85 }, { text: "PERSONALIZED WEAPON VARIANTS", at: 11.29 }, { text: "VICE CITY STYLE", at: 12.68 },
  { text: "JASON'S SAFEHOUSE VEHICLES", at: 15.26 }, { text: "GANADO RETRO BUILD", at: 16.52 }, { text: "RIDEOUT CUSTOMS MOD SHOP", at: 17.6 }, { text: "SARA'S UNISEX SALON", at: 18.52 }, { text: "SHITZU SQUALO", at: 19.78 },
  { text: "STOCK 305 CLOTHING STORE", at: 20.8 }, { text: "ESTUDIO ELECTRIC FANG TATTOO", at: 21.82 }, { text: "ONE-EYED WILLIE'S MOD SHOP", at: 23.45 }, { text: "GOODTIME GEAR", at: 24.25 }, { text: "PTT YOUNGIN$ COMPOUND", at: 25.29 },
  { text: "'67 VAPID DOMINATOR BUGGY", at: 27.29 }, { text: "CLASSIC CAR COLLECTION", at: 29.17 },
];
const SECTIONS = [
  { at: ULT_AT, b: BIZ_AT, title: "ULTIMATE ADDS…", hl: "ULTIMATE", chip: "🔫 WEAPONS & STYLE", col: C.purple },
  { at: BIZ_AT, b: VEH_AT, title: "A STACK OF BUSINESSES", hl: "BUSINESSES", chip: "🏪 10 BUSINESSES", col: C.pink },
  { at: VEH_AT, b: PRE_AT, title: "PLUS MORE CARS", hl: "CARS", chip: "🚗 VEHICLES", col: C.orange },
];
const BOX_R = 0.755;

/** small floating box image */
const Box: React.FC<{ t: number; a: number; b: number; src: string; x: number; y: number; w: number; col: string; from?: number; rot?: number }> = ({ t, a, b, src, x, y, w, col, from = -1, rot = 0 }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.6, BOUNCE);
  const out = p(t, b - 0.3, b, IN);
  const h = w / BOX_R;
  return (
    <div style={{ position: "absolute", left: x, top: y + Math.sin((t - a) * 2) * 8, width: w, height: h, opacity: v, transform: `translateX(${(1 - k) * from * 700 + out * from * 700}px) rotate(${rot + (1 - k) * from * 20 + Math.sin((t - a) * 1.4) * 2}deg)`, filter: `drop-shadow(0 0 30px ${col}) drop-shadow(0 20px 30px rgba(0,0,0,.6))` }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", borderRadius: 14 }} />
    </div>
  );
};

/** VS badge with lightning flicker */
const Vs: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.35, BOUNCE);
  const fl = Math.floor(t * 12) % 5 === 0 ? 1.15 : 1;
  return (
    <div style={{ position: "absolute", left: 540 - 95, top: y - 95, width: 190, height: 190, borderRadius: "50%", background: `radial-gradient(circle, ${C.yellow}, ${C.orange})`, border: "8px solid #fff", boxShadow: `0 0 ${60 * fl}px ${C.yellow}, ${SHADOW}`, display: "flex", alignItems: "center", justifyContent: "center", opacity: v, transform: `scale(${k * fl}) rotate(${(1 - k) * 180 - 8}deg)`, ...T(96, { color: "#111" }) }}>VS</div>
  );
};

/** live checklist: one row per spoken item, scrolls up, max 8 rows */
const List: React.FC<{ t: number; a: number; b: number; top: number }> = ({ t, a, b, top }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const shown = ITEMS.filter((it) => t >= it.at);
  const MAX = 8, RH = 72;
  const scroll = Math.max(0, shown.length - MAX);
  const lastAt = shown.length ? shown[shown.length - 1].at : 0;
  const sm = shown.length > MAX ? p(t, lastAt, lastAt + 0.3) : 1;
  const off = (scroll - 1 + sm) * RH * (shown.length > MAX ? 1 : 0);
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top, height: MAX * RH + 24, overflow: "hidden", borderRadius: 26, background: "rgba(10,8,16,.82)", border: `4px solid ${C.purple2}`, boxShadow: SHADOW, opacity: v, transform: `scale(${0.85 + 0.15 * p(t, a, a + 0.4, BOUNCE)})` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 12 - off }}>
        {shown.map((it, i) => {
          const k = p(t, it.at, it.at + 0.35, BOUNCE);
          const fresh = t - it.at < 0.8;
          return (
            <div key={i} style={{ height: RH, display: "flex", alignItems: "center", gap: 18, padding: "0 24px", transform: `translateX(${(1 - k) * 500}px)`, opacity: Math.min(1, k * 2), background: fresh ? "rgba(255,212,0,.14)" : "transparent" }}>
              <div style={{ width: 46, height: 46, borderRadius: 12, background: C.green, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, it.at + 0.1)})`, ...T(34) }}>✓</div>
              <div style={{ whiteSpace: "nowrap", ...T(it.text.length > 26 ? 34 : 38, { color: fresh ? C.yellow : "#fff" }) }}>{it.text}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Extras: React.FC<{ t: number; a: number; b: number; x: number; y: number }> = ({ t, a, b, x, y }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const n = ITEMS.filter((it) => t >= it.at).length;
  const last = [...ITEMS].reverse().find((it) => t >= it.at);
  const bump = last ? 1 + 0.25 * Math.max(0, 1 - (t - last.at) * 4) : 1;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: v, textAlign: "center", transform: `scale(${pop(t, a)})` }}>
      <div style={{ display: "inline-block", transform: `scale(${bump})`, ...T(150, { color: C.yellow, textShadow: "0 6px 0 #000, 0 0 30px rgba(255,212,0,.6)", lineHeight: 1 }) }}>+{n}</div>
      <div style={T(44, { textShadow: "0 4px 0 #000" })}>EXTRAS</div>
      <div style={{ marginTop: 10, display: "inline-block", padding: "6px 16px 10px", borderRadius: 14, background: C.red, ...T(28) }}>VS STANDARD</div>
    </div>
  );
};

/** pre-order bonus rows shown under both boxes */
const PRE = [{ text: "'55 VAPID STANIER + GARAGE", at: 32.83 }, { text: "OUTFITS & HAIRSTYLES", at: 34.8 }, { text: "EXCLUSIVE WEAPON PATTERN", at: 35.38 }];

export const ShadowEd: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 38.5, subAt = 38.6, tapT = 39.9;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.9, "boom", 0.08], [3.9, "impact", 0.1], [STD_AT, "ding", 0.07], [ULT_AT, "ding", 0.07],
    ...ITEMS.map((it) => [it.at, "pop", 0.06] as [number, string, number]),
    ...SECTIONS.map((s) => [s.at + 0.05, "whoosh", 0.06] as [number, string, number]),
    [PRE_AT, "ding", 0.07], [31.2, "impact", 0.08], ...PRE.map((it) => [it.at, "tick", 0.1] as [number, string, number]),
    [OUT_AT, "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : ED_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook: VS face-off */}
      <Title t={t} at={0.1} b={STD_AT} y={340} size={68} text="ULTIMATE VS STANDARD EDITION" hl={["ULTIMATE"]} />
      <Box t={t} a={0.3} b={STD_AT} src="shadowed/ult.png" x={70} y={470} w={420} col={C.purple2} from={-1} rot={-4} />
      <Box t={t} a={0.5} b={STD_AT} src="shadowed/std.png" x={590} y={470} w={420} col={C.blue} from={1} rot={4} />
      <Vs t={t} a={0.85} b={STD_AT} y={750} />
      <Stamp t={t} at={3.9} b={STD_AT} y={1130} text="NOT CONFIRMED" color={C.red} size={80} />
      <Chip t={t} at={4.4} b={STD_AT} y={1280} bg="rgba(10,8,16,.92)" size={40} from="pop">📋 JUST A VIRAL LIST</Chip>

      {/* standard */}
      <Title t={t} at={STD_AT} b={ULT_AT} y={400} size={64} text="STANDARD EDITION" hl={["STANDARD"]} />
      <Box t={t} a={STD_AT} b={ULT_AT} src="shadowed/std.png" x={330} y={490} w={420} col={C.blue} from={1} />
      <Chip t={t} at={STD_AT + 0.4} b={ULT_AT} y={1150} bg={C.green} size={52} from="pop">✓ JUST THE GAME</Chip>

      {/* ultimate sections */}
      {SECTIONS.map((s, i) => <Title key={i} t={t} at={s.at} b={s.b} y={330} size={s.title.length > 16 ? 58 : 64} text={s.title} hl={[s.hl]} />)}
      {SECTIONS.map((s, i) => <Chip key={`c${i}`} t={t} at={s.at + 0.3} b={s.b} y={430} bg={s.col} size={38} from={i % 2 ? "right" : "left"}>{s.chip}</Chip>)}
      <Box t={t} a={ULT_AT} b={PRE_AT} src="shadowed/ult.png" x={110} y={500} w={250} col={C.purple2} from={-1} rot={-5} />
      <Extras t={t} a={ULT_AT + 0.3} b={PRE_AT} x={520} y={520} />
      <List t={t} a={ULT_AT + 0.6} b={PRE_AT} top={860} />

      {/* pre-order: both */}
      <Title t={t} at={PRE_AT} b={OUT_AT} y={340} size={60} text="BOTH GET THE PRE-ORDER PACK" hl={["BOTH"]} />
      <Box t={t} a={PRE_AT} b={OUT_AT} src="shadowed/ult.png" x={170} y={450} w={300} col={C.purple2} from={-1} rot={-4} />
      <Box t={t} a={PRE_AT + 0.15} b={OUT_AT} src="shadowed/std.png" x={610} y={450} w={300} col={C.blue} from={1} rot={4} />
      <Stamp t={t} at={31.2} b={OUT_AT} y={960} text="BOTH ✓" color={C.green} size={84} rot={-5} />
      {PRE.map((it, i) => <Chip key={i} t={t} at={it.at} b={OUT_AT} y={1100 + i * 105} bg={[C.orange, C.pink, C.purple][i]} size={40} from={i % 2 ? "right" : "left"}>🎁 {it.text}</Chip>)}

      {/* outro */}
      <Title t={t} at={OUT_AT} b={stop} y={600} size={66} text="WOULD YOU PAY EXTRA FOR ULTIMATE?" hl={["EXTRA"]} />
      <Poll t={t} at={OUT_AT + 0.3} b={stop} y={900} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowed/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
