/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): what players want Rockstar to add next to GTA 6 (4 wishes).
 * Pictures = the owner's post: header still and the four row pictures cropped on their own (no titles / logo / handles).
 * New bits: paper wishlist that writes itself and ticks each wish, giant outline number behind each card,
 * small live gags per wish (garage slots filling, floating Zzz, spinning replay arrow), pick-one board at the end.
 * Mike VO (1.05x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { WISH_WORDS } from "./shadowWishWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, ImgCard, CardMode, SHADOW, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const WISH_DURATION = 31.2;
const S = (x: number) => x / 1.05;
const SRC = [210, 40, 296, 150, 84, 230, 180, 10, 270, 140];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.2, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(WISH_WORDS);

type Wish = { n: number; a: number; b: number; title: string; sub: string; subAt: number; img: string; ratio: number; col: string; mode: CardMode; icon: string };
const WISHES: Wish[] = [
  { n: 1, a: S(5.04), b: S(11.5), title: "BUY OUR OWN HOUSES", sub: "🔑 A REAL HOME, NOT JUST A SAFEHOUSE", subAt: S(7.6), img: "w1", ratio: 2.442, col: C.yellow, mode: "flip", icon: "🏠" },
  { n: 2, a: S(11.56), b: S(17.42), title: "GARAGES FOR MORE THAN ONE CAR", sub: "🅿️ ONE SPOT IS NOT ENOUGH", subAt: S(14.8), img: "w2", ratio: 2.133, col: C.orange, mode: "drop", icon: "🚗" },
  { n: 3, a: S(17.48), b: S(22.45), title: "SLEEP IN OUR CARS", sub: "💾 PARK UP & SAVE ANYWHERE", subAt: S(20.52), img: "w3", ratio: 2.192, col: C.purple2, mode: "zoom", icon: "😴" },
  { n: 4, a: S(22.48), b: S(27.65), title: "REPLAY OUR FAVORITE MISSIONS", sub: "🔁 RUN THE BEST HEISTS AGAIN", subAt: S(25.4), img: "w4", ratio: 1.508, col: C.pink, mode: "swing", icon: "🔁" },
];
const ASK = S(27.68), END = S(30.16);

/** paper wishlist in the hook */
const Wishlist: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b, 0.2);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.4, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 150, top: 900, width: 780, padding: "26px 34px 30px", background: "#fffdf3", borderRadius: 10, boxShadow: SHADOW, opacity: v, transform: `rotate(-2deg) translateY(${(1 - k) * 500}px)`, backgroundImage: "repeating-linear-gradient(180deg, transparent 0 58px, #b8d4f0 58px 60px)" }}>
      <div style={{ ...T(40, { color: "#c0141e", textShadow: "none" }), marginBottom: 6 }}>📝 GTA 6 WISHLIST</div>
      {WISHES.map((w, i) => {
        const at = a + 0.4 + i * 0.3;
        const n = Math.round(w.title.length * p(t, at, at + 0.3));
        return <div key={i} style={{ height: 60, display: "flex", alignItems: "center", gap: 14, fontFamily: "'Comic Sans MS', 'Marker Felt', cursive", fontWeight: 700, fontSize: 34, color: "#1d3b8a" }}>
          <span style={{ width: 34, height: 34, border: "3px solid #1d3b8a", borderRadius: 6, display: "inline-flex", alignItems: "center", justifyContent: "center", color: C.green, fontSize: 30 }}>{t > at + 0.35 ? "✓" : ""}</span>
          {w.n}. {w.title.slice(0, n)}
        </div>;
      })}
    </div>
  );
};

/** small live gag per wish */
const Gag: React.FC<{ t: number; w: Wish; y: number }> = ({ t, w, y }) => {
  const at = w.a + 1.0;
  const v = vis(t, at, w.b, 0.2);
  if (v <= 0) return null;
  const box: React.CSSProperties = { position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: v };
  if (w.n === 1) {
    const k = p(t, at, at + 0.6, BOUNCE);
    return <div style={box}><div style={{ fontSize: 110, transform: `scale(${k})` }}>🏠</div><div style={{ padding: "8px 26px 12px", borderRadius: 16, background: C.green, transform: `scale(${pop(t, at + 0.5)}) rotate(-6deg)`, ...T(46) }}>SOLD ✓</div></div>;
  }
  if (w.n === 2) {
    return <div style={box}>{[0, 1, 2, 3].map((i) => {
      const on = t > at + 0.3 + i * 0.35;
      return <div key={i} style={{ width: 150, height: 110, borderRadius: 14, border: `5px dashed ${on ? C.orange : "#777"}`, background: "rgba(10,8,16,.85)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 70 }}><span style={{ transform: `scale(${on ? pop(t, at + 0.3 + i * 0.35) : 0})` }}>{["🚗", "🏎️", "🚙", "🛻"][i]}</span></div>;
    })}</div>;
  }
  if (w.n === 3) {
    return <div style={box}><div style={{ fontSize: 110 }}>🚗</div>{[0, 1, 2].map((i) => {
      const ph = ((t - at) * 0.8 + i / 3) % 1;
      return <div key={i} style={{ position: "absolute", left: 600 + i * 40 + ph * 60, top: 20 - ph * 120, opacity: 1 - ph, ...T(60 - i * 8, { color: C.purple2 }) }}>Z</div>;
    })}</div>;
  }
  return <div style={box}><div style={{ fontSize: 110, transform: `rotate(${(t - at) * 300}deg)` }}>🔁</div><div style={{ padding: "8px 26px 12px", borderRadius: 16, background: C.pink, transform: `scale(${pop(t, at + 0.3)})`, ...T(44) }}>REPLAY ▶</div></div>;
};

export const ShadowWish: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.05] as [number, string, number]),
    [0.1, "swish_long", 0.08], [S(2.24), "swish_short", 0.07], ...WISHES.map((_, i) => [S(2.24) + 0.4 + i * 0.3 + 0.35, "tick", 0.08] as [number, string, number]),
    ...WISHES.map((w) => [w.a, "impact", 0.06] as [number, string, number]), ...WISHES.map((w) => [w.subAt, "pop", 0.07] as [number, string, number]),
    ...WISHES.map((w) => [w.a + 1.0, "ding", 0.05] as [number, string, number]),
    [ASK, "whoosh", 0.07], ...WISHES.map((_, i) => [ASK + 0.2 + i * 0.12, "pop", 0.05] as [number, string, number]),
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : WISH_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.05} b={WISHES[0].a} y={300} size={76} text="WHAT WE WANT" hl={["WANT"]} />
      <Title t={t} at={0.3} b={WISHES[0].a} y={400} size={56} text="ROCKSTAR TO ADD NEXT" hl={["NEXT"]} />
      <ImgCard t={t} a={0.5} b={WISHES[0].a} src="shadowwish/hero.png" top={520} w={500} ratio={1.344} accent={C.yellow} mode="polaroid" />
      <Wishlist t={t} a={S(2.24)} b={WISHES[0].a} />

      {/* wishes */}
      {WISHES.map((w, i) => {
        const cw = w.ratio < 2 ? 760 : 940, top = 470, below = top + cw / w.ratio;
        const v = vis(t, w.a, w.b, 0.2);
        return (
          <React.Fragment key={i}>
            {v > 0 && <div style={{ position: "absolute", left: i % 2 ? 790 : 60, top: 200, opacity: v * 0.9, transform: `scale(${p(t, w.a, w.a + 0.4, BOUNCE)})`, ...T(250, { color: "transparent", WebkitTextStroke: `7px ${w.col}`, textShadow: "none" }) }}>{w.n}</div>}
            <ImgCard t={t} a={w.a + 0.1} b={w.b} src={`shadowwish/${w.img}.png`} top={top} w={cw} ratio={w.ratio} accent={w.col} mode={w.mode} />
            <Title t={t} at={w.a + 0.3} b={w.b} y={below + 60} size={w.title.length > 20 ? 62 : 76} text={`${w.icon} ${w.title}`} hl={[w.title.split(" ").slice(-1)[0]]} />
            <Chip t={t} at={w.subAt} b={w.b} y={below + 250} size={40} from={i % 2 ? "right" : "left"}>{w.sub}</Chip>
            <Gag t={t} w={w} y={below + 380} />
          </React.Fragment>
        );
      })}

      {/* outro vote */}
      <Title t={t} at={ASK} b={stop} y={360} size={72} text="WHICH ONE DO YOU WANT? 👇" hl={["WANT?"]} />
      {WISHES.map((w, i) => {
        const at = ASK + 0.2 + i * 0.12;
        const v = vis(t, at, stop, 0.2);
        if (v <= 0) return null;
        return (
          <div key={i} style={{ position: "absolute", left: 80, right: 80, top: 520 + i * 150, height: 124, borderRadius: 24, overflow: "hidden", background: "rgba(10,8,16,.9)", border: `4px solid ${w.col}`, boxShadow: SHADOW, opacity: v, transform: `scale(${pop(t, at)})` }}>
            <div style={{ position: "absolute", left: 24, top: 0, bottom: 0, display: "flex", alignItems: "center", gap: 18 }}>
              <div style={{ width: 70, height: 70, borderRadius: "50%", background: w.col, display: "flex", alignItems: "center", justifyContent: "center", ...T(40, { color: "#111", textShadow: "none" }) }}>{w.n}</div>
              <div style={{ ...T(36) }}>{w.icon} {w.title}</div>
            </div>
          </div>
        );
      })}
      <Chip t={t} at={S(29.28)} b={stop} y={1150} bg={C.pink} size={44} from="pop">💬 COMMENT 1, 2, 3 OR 4</Chip>

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowwish/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
