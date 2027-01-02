/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): "Lucia's 15 magazine styles — where to find every one".
 * Style: "magazine" — every style is a regenerated portrait on a glossy magazine page; pages turn in 3D,
 * page counter, location pin drop. Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { LUCIA_WORDS } from "./shadowLuciaWords";

export const LUCIA_DURATION = 42.4;
const W = 1080, H = 1920;
const C = { purple: "#8B2CF5", purple2: "#B56CFF", pink: "#FF3EA5", red: "#E5243B", green: "#22C55E", yellow: "#FFD400", ink: "#0E0A16" };
const FONT = "'MontserratV', 'Montserrat', sans-serif";
const fontCSS = `@font-face { font-family: 'MontserratV'; src: url('${staticFile("fonts/Montserrat-Variable.ttf")}') format('truetype'); font-weight: 100 900; font-display: block; }`;
const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const OUT = Easing.bezier(0.22, 1, 0.36, 1);
const IN = Easing.bezier(0.64, 0, 0.78, 0);
const BOUNCE = Easing.bezier(0.34, 1.56, 0.64, 1);
const p = (t: number, a: number, b: number, e = OUT) => interpolate(t, [a, b], [0, 1], { ...CL, easing: e });
const pop = (t: number, a: number) => interpolate(t, [a, a + 0.4], [0, 1], { ...CL, easing: BOUNCE });
const vis = (t: number, a: number, b: number, d = 0.25) => Math.min(p(t, a, a + d), 1 - p(t, b - d, b, IN));
const T = (size: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.05, color: "#fff", ...extra });
const STROKE = "0 4px 0 #000, 0 0 3px #000, 0 6px 22px rgba(0,0,0,.85)";
const SHADOW = "0 24px 50px rgba(0,0,0,.55)";
const R = (x: number) => x / 1.1;

// [name, location, raw start of style word, raw start of location word, face x (0-1)]
const STYLES: [string, string, number, number, number][] = [
  ["EAR WEB BUZZ", "HAMLET", 6.72, 7.92, 0.47],
  ["PIXIE CUT", "WASHINGTON BEACH", 8.8, 9.68, 0.47],
  ["FLORAL BUN", "STOCKYARD", 11.04, 12.0, 0.47],
  ["HIGH BUN & CLIP", "CAPRI", 13.04, 14.16, 0.47],
  ["90s BEACHY WAVES", "STARLET MOTEL", 15.12, 16.56, 0.46],
  ["SPIKY BUN", "VICE BEACH", 17.92, 18.88, 0.47],
  ["ROSE TWIN BUNS", "LA PERLE", 20.0, 21.28, 0.48],
  ["POP STAR MAKEUP", "ABISMO KEY", 22.24, 23.36, 0.5],
  ["SUNSET BLUSH", "KEY LENTO", 24.72, 25.76, 0.48],
  ["GOTHIC GARNET", "HAMLET", 26.88, 27.92, 0.48],
  ["NEON CAT EYE", "OCEAN BEACH", 28.8, 29.92, 0.5],
  ["DIAMOND CAT EYE", "BELLVILLE", 31.12, 32.24, 0.5],
  ["SMOKY BLUE", "PORT GELLHORN", 33.2, 34.16, 0.48],
  ["TIGER EYES", "STOCKYARD", 35.36, 36.32, 0.49],
  ["80s POP SHIMMER", "VICE CITY", 37.44, 39.44, 0.49],
];
const ST = STYLES.map((s) => R(s[2]));
const LOC = STYLES.map((s) => R(s[3]));
const OUTRO = R(40.44);
const END_OF = (i: number) => (i + 1 < ST.length ? ST[i + 1] : OUTRO);
const ID = (i: number) => String(i + 1).padStart(2, "0");

// card geometry
const CW = 860, CH = 1000, CX = (W - CW) / 2, CY = 300;

const Page: React.FC<{ i: number; t: number }> = ({ i, t }) => {
  const a = ST[i], next = END_OF(i);
  if (t < a - 0.6 || t > next + 0.45) return null;
  const turn = p(t, next, next + 0.45, Easing.bezier(0.5, 0, 0.6, 1));
  const enter = i === 0 ? interpolate(t, [a - 0.1, a + 0.45], [0, 1], { ...CL, easing: Easing.bezier(0.3, 1.25, 0.5, 1) }) : 1;
  const iw = CH * (1280 / 720);
  const left = Math.min(0, Math.max(CW - iw, CW / 2 - STYLES[i][4] * iw));
  const zoom = 1.0 + 0.06 * p(t, a, next, Easing.linear);
  return (
    <div style={{ position: "absolute", left: CX, top: CY, width: CW, height: CH, zIndex: 100 - i, perspective: 2200, opacity: i === 0 ? Math.min(1, enter * 1.5) : 1 }}>
      <div style={{ width: CW, height: CH, transformOrigin: "left center", transform: `rotateY(${-turn * 115}deg) scale(${i === 0 ? 0.6 + 0.4 * enter : 1}) rotateZ(${i === 0 ? (1 - enter) * -8 : 0}deg)`, borderRadius: 30, overflow: "hidden", border: "10px solid #fff", boxShadow: `0 30px 60px rgba(0,0,0,.6), 0 0 ${60}px ${C.pink}55`, background: "#000", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: `${STYLES[i][4] * 100}% 30%` }}>
          <Img src={staticFile(`shadowlucia/s${ID(i)}.png`)} style={{ position: "absolute", left, top: 0, width: iw, height: CH, maxWidth: "none" }} />
        </div>
        {/* glossy sheen sweeping across */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(110deg, rgba(255,255,255,0) 35%, rgba(255,255,255,.28) 50%, rgba(255,255,255,0) 65%)", transform: `translateX(${interpolate(t, [a, a + 1.2], [-120, 120], CL)}%)` }} />
        {/* page counter in the top-right corner (background area) */}
        <div style={{ position: "absolute", right: 22, top: 22, padding: "6px 18px 9px", borderRadius: 14, background: "rgba(10,8,16,.8)", border: `3px solid ${C.pink}`, ...T(38) }}>{ID(i)}<span style={{ color: "#bbb", fontSize: 26 }}>/15</span></div>
        {/* shade while turning */}
        <div style={{ position: "absolute", inset: 0, background: "#000", opacity: turn * 0.6 }} />
      </div>
    </div>
  );
};

// ---------- captions (intro/outro only) ----------
type Pg = { words: [string, number, number][]; start: number; end: number };
const PAGES: Pg[] = (() => {
  const out: Pg[] = []; let cur: [string, number, number][] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, start: cur[0][1], end: cur[cur.length - 1][2] }); cur = []; };
  for (const w of LUCIA_WORDS) { if (cur.length && w[1] - cur[cur.length - 1][2] > 0.6) flush(); cur.push(w); if (/[.,!?]$/.test(w[0]) || cur.length >= 3) flush(); }
  flush();
  for (let i = 0; i < out.length - 1; i++) out[i].end = Math.min(out[i + 1].start, out[i].end + 0.4);
  return out;
})();
const Captions: React.FC<{ t: number }> = ({ t }) => {
  if (t > ST[0] - 0.1 && t < OUTRO - 0.05) return null;
  const pg = PAGES.find((x) => t >= x.start - 0.05 && t < x.end);
  if (!pg || t > 40.0) return null;
  const k = p(t, pg.start - 0.05, pg.start + 0.15, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 150, right: 150, top: 1505, transform: `translateY(-50%) scale(${0.85 + 0.15 * k})`, opacity: Math.min(1, k * 2), display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px 14px" }}>
      {pg.words.map(([w, s], i) => {
        const on = t >= s && t < (pg.words[i + 1]?.[1] ?? pg.end);
        return <span key={i} style={{ padding: "2px 14px 6px", borderRadius: 16, background: on ? C.pink : "transparent", boxShadow: on ? "0 6px 0 #8A0F55" : "none", transform: `scale(${on ? 1.08 : 1})`, ...T(66, { textTransform: "uppercase", textShadow: on ? "none" : STROKE }) }}>{w}</span>;
      })}
    </div>
  );
};
const PopBox: React.FC<{ t: number; a: number; b: number; y: number; children: React.ReactNode; mode?: "pop" | "up" | "zoom3d" }> = ({ t, a, b, y, children, mode = "pop" }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = pop(t, a);
  const tr = mode === "up" ? `translateY(${(1 - p(t, a, a + 0.35)) * 160}px)` : mode === "zoom3d" ? `perspective(900px) rotateY(${(1 - k) * 70}deg) scale(${0.3 + 0.7 * k})` : `scale(${0.6 + 0.4 * k})`;
  return <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v, transform: `translateY(-50%) ${tr}` }}>{children}</div>;
};
const Pill: React.FC<{ children: React.ReactNode; bg?: string; size?: number }> = ({ children, bg = C.purple, size = 50 }) => (
  <div style={{ padding: "12px 30px 16px", borderRadius: 22, background: bg, boxShadow: SHADOW, whiteSpace: "nowrap", textAlign: "center", ...T(size) }}>{children}</div>
);

export const ShadowLucia: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 30;
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const cur = Math.max(0, ST.filter((s) => t >= s).length - 1);
  const subAt = 40.0, tapT = 41.3;
  const inList = t >= ST[0] - 0.4 && t < OUTRO;
  const SFX: [number, string, number][] = [
    [0.3, "pop", 0.08], [R(0.88), "impact", 0.1], [R(4.08), "pop", 0.08],
    [ST[0] - 0.3, "whoosh", 0.08],
    ...ST.slice(1).map((s) => [s, "whoosh", 0.07] as [number, string, number]),
    ...LOC.map((s) => [s, "pop", 0.07] as [number, string, number]),
    [OUTRO, "whoosh", 0.08], [R(40.68), "impact", 0.1], [R(41.96), "ding", 0.09],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  // intro background pan
  const bw = 1280 * (H / 720) * (1.04 + 0.04 * p(t, 0, 6, Easing.linear));
  const bleft = Math.min(0, Math.max(W - bw, W / 2 - (0.42 + 0.06 * p(t, 0, 6)) * bw));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#2A0B3D,#12061C)" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {/* list background: blurred current page */}
      {inList && <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img src={staticFile(`shadowlucia/bg${ID(cur)}.jpg`)} style={{ position: "absolute", left: -700, top: 0, height: H, width: H * 16 / 9, maxWidth: "none", filter: "brightness(.55) saturate(1.3)" }} />
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(255,62,165,.18), rgba(0,0,0,.55) 80%)" }} />
      </AbsoluteFill>}
      {/* intro 0 – ST[0] */}
      {t < ST[0] + 0.2 && <AbsoluteFill style={{ overflow: "hidden", opacity: 1 - p(t, ST[0] - 0.4, ST[0] + 0.2) }}>
        <Img src={staticFile("shadowlucia/base.png")} style={{ position: "absolute", left: bleft, top: (H - 720 * bw / 1280) / 2, width: bw, maxWidth: "none", filter: "contrast(1.08) saturate(1.2)" }} />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(20,4,30,.75) 85%)" }} />
      </AbsoluteFill>}
      <PopBox t={t} a={0.25} b={ST[0] - 0.3} y={1130} mode="zoom3d"><div style={T(150, { color: "#fff", letterSpacing: 8, textShadow: `0 10px 0 ${C.pink}, 0 18px 34px rgba(0,0,0,.7)` })}>LUCIA</div></PopBox>
      <PopBox t={t} a={R(0.88)} b={ST[0] - 0.3} y={1272} mode="up"><Pill bg={C.pink} size={46}>💄 15 HIDDEN MAGAZINE STYLES</Pill></PopBox>
      <PopBox t={t} a={R(4.08)} b={ST[0] - 0.3} y={1372} mode="pop"><Pill bg="rgba(10,8,16,.9)" size={40}>📍 EVERY LOCATION</Pill></PopBox>

      {/* masthead above the page */}
      {inList && <div style={{ position: "absolute", left: 0, right: 0, top: 205, display: "flex", justifyContent: "center", opacity: p(t, ST[0] - 0.4, ST[0]) * (1 - p(t, OUTRO - 0.3, OUTRO)) }}>
        <div style={{ ...T(54, { letterSpacing: 10, color: "#fff", textShadow: `0 5px 0 ${C.pink}, 0 10px 24px rgba(0,0,0,.7)` }) }}>LUCIA'S LOOKBOOK</div>
      </div>}
      {STYLES.map((_, i) => <Page key={i} i={i} t={t} />)}

      {/* style name + location under the page */}
      {STYLES.map(([name, loc], i) => {
        const a = ST[i], b = END_OF(i);
        if (t < a - 0.05 || t > b + 0.05) return null;
        const k = pop(t, a + 0.05);
        const kl = interpolate(t, [LOC[i], LOC[i] + 0.45], [0, 1], { ...CL, easing: Easing.bezier(0.3, 1.6, 0.5, 1) });
        const out = 1 - p(t, b - 0.15, b, IN);
        return <React.Fragment key={i}>
          <div style={{ position: "absolute", left: 60, right: 60, top: 1385, display: "flex", justifyContent: "center", opacity: Math.min(1, k * 2) * out, transform: `translateY(-50%) scale(${0.7 + 0.3 * k})` }}>
            <div style={T(70, { color: C.yellow, whiteSpace: "nowrap", textShadow: "0 7px 0 #7A2A00, 0 14px 28px rgba(0,0,0,.7)" })}>{name}</div>
          </div>
          {t >= LOC[i] && <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center", opacity: Math.min(1, kl * 2) * out, transform: `translateY(-50%) translateY(${(1 - kl) * -80}px)` }}>
            <Pill bg={C.pink} size={46}>📍 {loc}</Pill>
          </div>}
        </React.Fragment>;
      })}

      {/* outro: all 15 looks */}
      {t >= OUTRO - 0.1 && t < subAt + 0.2 && <AbsoluteFill style={{ opacity: 1 - p(t, subAt - 0.2, subAt + 0.2) }}>
        <div style={{ position: "absolute", left: 90, width: 900, top: 330, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14 }}>
          {STYLES.map((s, i) => {
            const k = pop(t, OUTRO + i * 0.05);
            return <div key={i} style={{ width: 168, height: 200, borderRadius: 18, overflow: "hidden", border: "4px solid #fff", boxShadow: SHADOW, transform: `scale(${k}) rotate(${(1 - k) * 20}deg)` }}>
              <Img src={staticFile(`shadowlucia/s${ID(i)}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `${s[4] * 100}% 20%` }} />
            </div>;
          })}
        </div>
        <PopBox t={t} a={R(40.68)} b={subAt} y={1110} mode="zoom3d"><div style={{ transform: "rotate(-5deg)", border: `10px solid ${C.green}`, borderRadius: 20, padding: "4px 28px 10px", background: "rgba(0,0,0,.6)", ...T(80, { color: C.green, letterSpacing: 3 }) }}>COSMETIC ONLY</div></PopBox>
        <PopBox t={t} a={R(41.96)} b={subAt} y={1290} mode="up"><Pill bg={C.purple} size={50}>🔖 SAVE THIS & COLLECT ALL</Pill></PopBox>
      </AbsoluteFill>}

      {t > subAt - 0.1 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", flexDirection: "column", alignItems: "center", gap: 30, opacity: p(t, subAt - 0.1, subAt + 0.2) }}>
          <div style={{ width: 300, height: 300, borderRadius: 40, overflow: "hidden", border: `5px solid ${C.purple2}`, boxShadow: `0 0 ${40 + 20 * Math.sin(t * 4)}px rgba(181,108,255,.8), ${SHADOW}`, transform: `scale(${pop(t, subAt)}) rotate(${(1 - pop(t, subAt)) * -20}deg)` }}>
            <Img src={staticFile("shadow2/logo.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20, transform: `scale(${pop(t, subAt + 0.4)})` }}>
            <div style={{ padding: "22px 54px", borderRadius: 60, background: t >= tapT ? "#2A2A30" : "#FF0033", boxShadow: SHADOW, ...T(48) }}>{t >= tapT ? "Subscribed ✓" : "Subscribe"}</div>
            <div style={{ fontSize: 70, opacity: t >= tapT ? 1 : 0, transform: `rotate(${Math.sin(Math.max(0, t - tapT) * 22) * 18 * (1 - p(t, tapT, tapT + 0.8))}deg)` }}>🔔</div>
          </div>
          <div style={{ padding: "10px 26px", borderRadius: 18, background: "rgba(10,8,16,.85)", ...T(44) }}>Shadow GTA Plays</div>
        </div>
      )}
      <Captions t={t} />
      <Audio src={staticFile("shadowlucia/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
