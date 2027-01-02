/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 8 hidden GTA 6 controls (new ones, no repeats of earlier tips reels).
 * Soft-blurred mixed gameplay/trailer background; every control picture cropped on its own from the owner's
 * reference (no infographic/header/handles).
 * New bits: animated controller-button combo panel (keys pop in and get "pressed" on the word, HOLD rings fill),
 * context tag, big 8-counter hook, numbered thumb outro.
 * Mike VO (sped 1.22x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { HC_WORDS } from "./shadowHcWords";
import { BG_SOFT, C, CardMode, Captions, Chip, CutFlash, Dots, F, Gameplay, ImgCard, ListItem, SHADOW, STROKE, Subscribe, T, TR, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const HC_DURATION = 42.3;
const SRC: ["f" | "t", number][] = [["f", 759.5], ["t", 10], ["f", 842.5], ["t", 28], ["f", 914.5], ["t", 50], ["f", 986.5], ["t", 84], ["f", 1034.5], ["t", 120], ["f", 165.5], ["t", 140]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.55, s));
const PAGES = makePages(HC_WORDS);

type Key = { k: string; at: number; kind: "face" | "pill" | "op" | "hold"; col?: string };
type Item = { name: string; src: string; ratio: number; ctx: string; ctxAt: number; keys: Key[]; accent: string; mode: CardMode; size: number };
const O = (at: number): Key => ({ k: "○", at, kind: "face", col: "#FF4D5E" });
const ITEMS: Item[] = [
  { name: "1. TILT YOUR HAT", src: "hat", ratio: 1.6, ctx: "🚶 ON FOOT", ctxAt: 4.0, accent: C.yellow, mode: "drop", size: 66,
    keys: [{ k: "HOLD", at: 4.26, kind: "hold" }, { k: "L1", at: 4.52, kind: "pill" }, { k: "→", at: 5.6, kind: "op" }, { k: "D-PAD", at: 6.62, kind: "pill" }] },
  { name: "2. HEADLIGHTS", src: "lights", ratio: 1.67, ctx: "🚗 WHILE DRIVING", ctxAt: 9.51, accent: C.orange, mode: "flip", size: 70,
    keys: [{ k: "TAP", at: 8.72, kind: "op" }, O(8.98)] },
  { name: "3. TRASH TALK", src: "trash", ratio: 1.72, ctx: "🚙 NEAR OTHER CARS", ctxAt: 14.16, accent: C.red, mode: "glitch", size: 70,
    keys: [{ k: "R3", at: 13.31, kind: "pill" }, { k: "×2", at: 12.79, kind: "op" }] },
  { name: "4. REST ON RAILINGS", src: "rail", ratio: 1.76, ctx: "🌇 NEAR A RAILING", ctxAt: 19.34, accent: C.pink, mode: "swing", size: 62,
    keys: [{ k: "CLICK", at: 18.36, kind: "op" }, { k: "L3", at: 18.75, kind: "pill" }] },
  { name: "5. LEAN ON WALLS", src: "lean", ratio: 1.81, ctx: "🧱 NEXT TO A WALL", ctxAt: 23.28, accent: C.purple2, mode: "polaroid", size: 66,
    keys: [{ k: "HOLD", at: 22.3, kind: "hold" }, O(22.56)] },
  { name: "6. DOOR ATTACK", src: "door", ratio: 1.7, ctx: "🏍️ KNOCK BIKERS OFF", ctxAt: 27.8, accent: C.blue, mode: "zoom", size: 70,
    keys: [{ k: "PRESS", at: 25.31, kind: "op" }, { k: "□", at: 25.67, kind: "face", col: "#FF7EC8" }] },
  { name: "7. DUCK WHILE DRIVING", src: "duck", ratio: 1.7, ctx: "🔫 IN A SHOOTOUT", ctxAt: 31.8, accent: C.green, mode: "unfold", size: 58,
    keys: [{ k: "HOLD", at: 30.49, kind: "hold" }, O(30.75)] },
  { name: "8. AUTO DRIVE", src: "auto", ratio: 1.59, ctx: "🤖 THE CAR DRIVES ITSELF", ctxAt: 36.26, accent: C.pink, mode: "flip", size: 70,
    keys: [{ k: "HOLD", at: 34.0, kind: "hold" }, { k: "D-PAD ↓", at: 34.49, kind: "pill" }, { k: "+", at: 35.0, kind: "op" }, { k: "OPTIONS", at: 35.34, kind: "pill" }] },
];
const SEC = [2.95, 7.41, 11.41, 16.72, 20.66, 23.93, 28.92, 32.46, 37.18];

/** controller combo panel: keys pop in, get pressed on their word */
const Combo: React.FC<{ t: number; a: number; b: number; y: number; keys: Key[]; accent: string }> = ({ t, a, b, y, keys, accent }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: y, display: "flex", justifyContent: "center", opacity: v }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "22px 34px", borderRadius: 34, background: "rgba(12,9,22,.9)", border: `5px solid ${accent}`, boxShadow: `0 0 30px ${accent}, ${SHADOW}`, transform: `translateY(${(1 - pop(t, a)) * 200}px)` }}>
        <div style={{ fontSize: 64 }}>🎮</div>
        {keys.map((key, i) => {
          const on = t >= key.at - 0.15;
          const k = on ? pop(t, key.at - 0.15) : 0;
          const press = t >= key.at && t < key.at + 0.25 ? 0.86 : 1;
          const base: React.CSSProperties = { opacity: on ? 1 : 0.15, transform: `scale(${(0.4 + 0.6 * k) * press})` };
          if (key.kind === "face") return (
            <div key={i} style={{ ...base, width: 104, height: 104, borderRadius: "50%", background: "#1d1a26", border: "5px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: on ? `0 0 26px ${key.col}` : undefined }}><div style={{ width: 50, height: 50, border: `9px solid ${key.col}`, borderRadius: key.k === "○" ? "50%" : 6 }} /></div>
          );
          if (key.kind === "pill") return (
            <div key={i} style={{ ...base, padding: "16px 26px", borderRadius: 22, background: "#fff", color: "#111", boxShadow: on ? `0 0 26px ${accent}` : undefined, ...T(46, { color: "#111" }) }}>{key.k}</div>
          );
          if (key.kind === "hold") {
            const fill = p(t, key.at, key.at + 1.2);
            return (
              <div key={i} style={{ ...base, position: "relative", width: 112, height: 112, borderRadius: "50%", background: `conic-gradient(${accent} ${fill * 360}deg, rgba(255,255,255,.15) 0)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: 88, height: 88, borderRadius: "50%", background: "#1d1a26", display: "flex", alignItems: "center", justifyContent: "center", ...T(26) }}>{key.k}</div>
              </div>
            );
          }
          return <div key={i} style={{ ...base, ...T(44, { color: C.yellow, textShadow: STROKE }) }}>{key.k}</div>;
        })}
      </div>
    </div>
  );
};

/** big counting-up 8 */
const Count: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const n = Math.max(1, Math.round(8 * p(t, a, a + 0.9)));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 26, opacity: v, transform: `scale(${pop(t, a)})` }}>
      <div style={{ width: 210, height: 210, borderRadius: 40, background: C.pink, boxShadow: `0 0 50px ${C.pink}, ${SHADOW}`, display: "flex", alignItems: "center", justifyContent: "center", ...T(170) }}>{n}</div>
      <div style={T(64, { textShadow: STROKE, lineHeight: 1.1 })}>HIDDEN<br />CONTROLS 🎮</div>
    </div>
  );
};

export const ShadowHc: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 39.2, subAt = 39.3, tapT = 40.5;
  const LIST: ListItem[] = ITEMS.map((it, i) => ({ a: SEC[i], b: SEC[i + 1], src: `shadowhc/${it.src}.png`, accent: it.accent }));
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.4, "pop", 0.08], [1.3, "boom", 0.08],
    ...SEC.slice(0, 8).map((x) => [x, "ding", 0.07] as [number, string, number]),
    ...ITEMS.flatMap((it) => [...it.keys.filter((k) => k.kind !== "op").map((k) => [k.at, "tick", 0.11] as [number, string, number]), [it.ctxAt, "pop", 0.07] as [number, string, number]]),
    [SEC[8], "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : HC_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <ImgCard t={t} a={0.2} b={SEC[0]} src="shadowhc/hero.png" top={430} w={920} ratio={2.91} accent={C.pink} mode="unfold" />
      <Count t={t} a={0.6} b={SEC[0]} y={820} />
      <Chip t={t} at={2.0} b={SEC[0]} y={1110} bg={C.red} size={48} from="pop">YOU DIDN'T KNOW ABOUT 👀</Chip>

      <Dots t={t} items={LIST} y={255} />
      {ITEMS.map((it, i) => {
        const a = SEC[i], b = SEC[i + 1];
        return (
          <React.Fragment key={i}>
            <Title t={t} at={a} b={b} y={400} size={it.size} text={it.name} hl={[it.name.split(" ").slice(-1)[0]]} />
            <ImgCard t={t} a={a} b={b} src={`shadowhc/${it.src}.png`} top={470} w={820} ratio={it.ratio} accent={it.accent} mode={it.mode} />
            <Combo t={t} a={a + 0.25} b={b} y={1000} keys={it.keys} accent={it.accent} />
            <Chip t={t} at={it.ctxAt} b={b} y={1225} bg={it.accent === C.yellow ? C.orange : it.accent} size={44} from={i % 2 ? "right" : "left"}>{it.ctx}</Chip>
          </React.Fragment>
        );
      })}

      {/* outro */}
      <Title t={t} at={SEC[8]} b={stop} y={540} size={60} text="WHICH DIDN'T YOU KNOW?" hl={["KNOW?"]} />
      <Thumbs t={t} items={LIST} a={SEC[8]} b={stop} top={680} numbered />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowhc/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
