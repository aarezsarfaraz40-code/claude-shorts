/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): all 7 special pets in GTA 6 + where to find them (player-reported).
 * Pictures = the owner's pets post: every pet picture and every mini-map cropped on their own (no title / handles).
 * New bits: paw-print trail transitions, map "sticker" that slaps onto the pet card with a pulsing pin,
 * perk tag pills, numbered 7-pet grid hook + outro.
 * Mike VO (1.15x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { PETS_WORDS } from "./shadowPetsWords";
import { BG_SOFT, BOUNCE, C, Captions, CardMode, Chip, CutFlash, Dots, F, Gameplay, ImgCard, ListItem, SHADOW, Subscribe, T, TR, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const PETS_DURATION = 41.1;
const SRC: ["f" | "t", number][] = [["f", 300.5], ["t", 18], ["f", 590.5], ["t", 124], ["f", 168.5], ["t", 42], ["f", 456.5], ["t", 138], ["f", 236.5], ["t", 92], ["f", 372.5], ["f", 110.5], ["f", 520.5]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.2, s));
const PAGES = makePages(PETS_WORDS);
const S = (x: number) => x / 1.15;

type Pet = { a: number; b: number; name: string; tag: string; place: string; ratio: number; mratio: number; col: string; mode: CardMode; tagAt: number; mapAt: number };
const PETS: Pet[] = [
  { a: S(5.24), b: S(11.36), name: "PATRIOT CAT", tag: "⚡ FOCUS BUFF", place: "FLAG HOUSE · TALLALOKO LAKE RD", ratio: 1.48, mratio: 0.81, col: C.blue, mode: "flip", tagAt: S(10.24), mapAt: S(7.44) },
  { a: S(11.4), b: S(17.16), name: "BABY BONNET CAT", tag: "🔒 LOCKED ROOM 14", place: "EL LADO SOLEADO · LITTLE CUBA", ratio: 1.48, mratio: 0.81, col: C.yellow, mode: "polaroid", tagAt: S(13.36), mapAt: S(14.64) },
  { a: S(17.2), b: S(22.12), name: "GERTRUDE", tag: "⚡ FOCUS BUFF", place: "MANSION · NORTH-WEST CAPRI", ratio: 1.48, mratio: 0.81, col: C.pink, mode: "swing", tagAt: S(20.64), mapAt: S(18.52) },
  { a: S(22.16), b: S(25.96), name: "POLICE POODLE", tag: "🎲 RANDOM EVENT", place: "OCEAN BEACH", ratio: 1.48, mratio: 0.81, col: C.purple2, mode: "drop", tagAt: S(23.88), mapAt: S(24.72) },
  { a: S(26.0), b: S(30.76), name: "RIDE 'EM CHIHUAHUA", tag: "⚡ FOCUS BUFF", place: "FRONTIER ADVENTURE GOLF · WANING SANDS", ratio: 1.62, mratio: 1.47, col: C.orange, mode: "zoom", tagAt: S(28.1), mapAt: S(28.24) },
  { a: S(30.8), b: S(36.6), name: "ALIEN FRENCHIE", tag: "📸 PET IT + SNAP A PHOTO", place: "SPACESHIP HOUSE · WEST AMBROSIA", ratio: 1.61, mratio: 1.46, col: C.green, mode: "glitch", tagAt: S(34.96), mapAt: S(32.76) },
  { a: S(36.64), b: S(42.12), name: "GOMEZ", tag: "👻 THE CAT THAT COMES BACK", place: "PET CEMETERY · SOUTH OF GRAYSON", ratio: 1.62, mratio: 1.47, col: "#9ca3af", mode: "unfold", tagAt: S(38.48), mapAt: S(40.08) },
];
const ITEMS: ListItem[] = PETS.map((x, i) => ({ a: x.a, b: x.b, src: `shadowpets/p${i + 1}.png`, accent: x.col }));
const ASK = S(42.16);

/** paw prints walking across between pets */
const Paws: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  if (t < at || t > at + 1.0) return null;
  return <>{[...Array(6)].map((_, i) => { const st = at + i * 0.07; const k = p(t, st, st + 0.15); const out = p(t, at + 0.6, at + 1.0); return <div key={i} style={{ position: "absolute", left: 80 + i * 170, top: 1420 + (i % 2 ? -30 : 20), fontSize: 64, opacity: k * (1 - out), transform: `rotate(${80 + (i % 2 ? -12 : 12)}deg) scale(${0.6 + 0.4 * k})` }}>🐾</div>; })}</>;
};

/** mini-map (pin pulses) + place text, side by side */
const MapRow: React.FC<{ t: number; at: number; b: number; src: string; col: string; top: number; place: string; i: number }> = ({ t, at, b, src, col, top, place, i }) => {
  const v = vis(t, at, b, 0.2);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.22);
  const k2 = p(t, at + 0.15, at + 0.5, BOUNCE);
  const pulse = ((t - at) * 1.4) % 1;
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top, display: "flex", alignItems: "center", justifyContent: "center", gap: 24, opacity: v }}>
      <div style={{ position: "relative", flex: "none", width: 300, height: 200, transform: `rotate(${(i % 2 ? 5 : -5) * (1 - k) + (i % 2 ? 2 : -2)}deg) scale(${2 - k})` }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 18, overflow: "hidden", border: "6px solid #fff", boxShadow: `0 0 26px ${col}, ${SHADOW}`, position: "relative" }}>
          <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", left: "50%", top: "50%", width: 30 + 110 * pulse, height: 30 + 110 * pulse, marginLeft: -(15 + 55 * pulse), marginTop: -(15 + 55 * pulse), borderRadius: "50%", border: `5px solid ${C.pink}`, opacity: 1 - pulse }} />
        </div>
        <div style={{ position: "absolute", left: -12, top: -20, padding: "4px 14px 8px", borderRadius: 12, background: C.pink, ...T(24) }}>📍 MAP</div>
      </div>
      <div style={{ maxWidth: 520, padding: "14px 20px 18px", borderRadius: 20, background: "rgba(10,8,16,.9)", borderLeft: `10px solid ${col}`, boxShadow: SHADOW, transform: `translateX(${(1 - k2) * 700}px)`, ...T(36, { lineHeight: 1.15 }) }}>{place}</div>
    </div>
  );
};

/** perk tag pill */
const Tag: React.FC<{ t: number; at: number; b: number; y: number; text: string; col: string }> = ({ t, at, b, y, text, col }) => {
  const v = vis(t, at, b, 0.15);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v }}>
      <div style={{ padding: "8px 26px 12px", borderRadius: 40, background: "#fff", border: `5px solid ${col}`, boxShadow: SHADOW, transform: `translateY(-50%) scale(${pop(t, at)}) rotate(-2deg)`, ...T(42, { color: "#111", whiteSpace: "nowrap" }) }}>{text}</div>
    </div>
  );
};

export const ShadowPets: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 38.3, subAt = 38.4, tapT = 39.7;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.06] as [number, string, number]),
    [0.2, "swish_long", 0.08], [0.5, "pop", 0.07], [2.4, "pop", 0.07],
    ...PETS.map((x) => [x.a, "whoosh", 0.07] as [number, string, number]),
    ...PETS.map((x) => [x.mapAt, "impact", 0.06] as [number, string, number]),
    ...PETS.map((x) => [x.tagAt, "ding", 0.06] as [number, string, number]),
    [ASK, "pop", 0.08], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : PETS_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={PETS[0].a} y={390} size={78} text="ALL 7 SPECIAL PETS 🐾" hl={["7", "PETS"]} />
      <Thumbs t={t} items={ITEMS} a={0.4} b={PETS[0].a} top={530} numbered />
      <Chip t={t} at={2.4} b={PETS[0].a} y={1010} bg={C.pink} size={44} from="pop">🤫 MOST PLAYERS NEVER FOUND THEM</Chip>
      <Chip t={t} at={3.2} b={PETS[0].a} y={1120} size={38} from="left">🧪 PLAYER-REPORTED SPOTS</Chip>

      {/* the 7 pets */}
      <Dots t={t} items={ITEMS} y={290} />
      {PETS.map((x, i) => {
        const w = 860, h = w / x.ratio, top = 400, below = top + h;
        return (
          <React.Fragment key={i}>
            <ImgCard t={t} a={x.a + 0.05} b={x.b} src={`shadowpets/p${i + 1}.png`} top={top} w={w} ratio={x.ratio} accent={x.col} mode={x.mode} />
            <MapRow t={t} at={x.mapAt} b={x.b} src={`shadowpets/m${i + 1}.png`} col={x.col} top={below + 265} place={x.place} i={i} />
            <Title t={t} at={x.a + 0.2} b={x.b} y={below + 95} size={x.name.length > 15 ? 62 : 72} text={x.name} hl={[x.name.split(" ").slice(-1)[0]]} />
            <Tag t={t} at={x.tagAt} b={x.b} y={below + 200} text={x.tag} col={x.col} />
            {i > 0 && <Paws t={t} at={x.a - 0.3} />}
          </React.Fragment>
        );
      })}

      {/* ask */}
      <Title t={t} at={ASK} b={stop} y={420} size={74} text="WHICH ONE FIRST? 👇" hl={["FIRST?"]} />
      <Thumbs t={t} items={ITEMS} a={ASK + 0.1} b={stop} top={560} numbered />
      <Chip t={t} at={ASK + 0.5} b={stop} y={1040} bg={C.purple} size={44} from="pop">💬 COMMENT 1–7</Chip>

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowpets/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
