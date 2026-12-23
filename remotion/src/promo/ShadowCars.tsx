/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 3 'bulletproof' hidden cars in GTA 6 + locations. Showroom style: car cards, bullet holes, price stickers, location pins.
 * Shadow reel edit style: colour-graded gameplay, small pop-ups, Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CARS_WORDS as PC_WORDS } from "./shadowCarsWords";

export const CARS_DURATION = 38.2;
const W = 1080, H = 1920;
const C = { purple: "#8B2CF5", purple2: "#B56CFF", red: "#E5243B", green: "#22C55E", yellow: "#FFD400", ink: "#0E0A16" };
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

// ---------- gameplay: full screen, colour graded only ----------
type Shot = { at: number; file: string; src: number; fx: number; srcW: number; srcH: number };
const F = (at: number, src: number, fx = 0.5): Shot => ({ at, file: "mapdoc/foot.mp4", src, fx, srcW: 1280, srcH: 720 });
const TR = (at: number, src: number, fx = 0.5): Shot => ({ at, file: "shadow6/trailer.mp4", src, fx, srcW: 1280, srcH: 576 });
const SHOTS: Shot[] = [F(0, 520), F(4.27, 120), F(7.43, 190), F(10.97, 280), F(13.14, 210), F(16.5, 310), F(19.5, 430), F(22.97, 540), F(26.0, 440), TR(29.26, 34), F(32.08, 130), F(34.51, 225)];
const Gameplay: React.FC<{ s: Shot; dur: number }> = ({ s, dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = frame / fps;
  const sc = (H / s.srcH) * (1.03 + 0.04 * (k / dur)) * (1 + 0.04 * (1 - p(k, 0, 0.25)));
  const w = s.srcW * sc, h = s.srcH * sc;
  const left = Math.min(0, Math.max(W - w, W / 2 - s.fx * w));
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <OffthreadVideo src={staticFile(s.file)} startFrom={Math.round(s.src * fps)} muted
        style={{ position: "absolute", left, top: (H - h) / 2, width: w, height: h, maxWidth: "none", filter: "contrast(1.14) saturate(1.32) brightness(1.04) sepia(.06)" }} />
      {/* subtle cinematic grade: warm highlights / cool shadows + light vignette (no blur, no colour wash) */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(255,170,90,.06), rgba(0,0,0,0) 40%, rgba(20,60,120,.08))", mixBlendMode: "soft-light" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,.35) 100%)" }} />
    </AbsoluteFill>
  );
};

// ---------- pop-up pieces ----------
const PopBox: React.FC<{ t: number; a: number; b: number; y: number; children: React.ReactNode; mode?: "pop" | "up" | "zoom3d" | "flash" }> = ({ t, a, b, y, children, mode = "pop" }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = pop(t, a);
  const tr = mode === "up" ? `translateY(${(1 - p(t, a, a + 0.35)) * 160}px)` : mode === "zoom3d" ? `perspective(900px) rotateY(${(1 - k) * 70 + Math.sin((t - a) * 2) * 8}deg) scale(${0.3 + 0.7 * k})` : mode === "flash" ? `scale(${1.25 - 0.25 * p(t, a, a + 0.2)})` : `scale(${0.6 + 0.4 * k})`;
  const flash = mode === "flash" ? 1 - p(t, a, a + 0.25) : 0;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v, transform: `translateY(-50%) ${tr}`, filter: flash ? `brightness(${1 + flash * 1.5})` : undefined }}>{children}</div>
  );
};
const Pill: React.FC<{ children: React.ReactNode; bg?: string; color?: string; size?: number }> = ({ children, bg = C.purple, color = "#fff", size = 54 }) => (
  <div style={{ padding: "12px 30px 16px", borderRadius: 22, background: bg, boxShadow: SHADOW, whiteSpace: "nowrap", textAlign: "center", ...T(size, { color }) }}>{children}</div>
);
const Stamp: React.FC<{ t: number; at: number; b: number; y: number; text: string; color?: string; size?: number }> = ({ t, at, b, y, text, color = C.red, size = 96 }) => {
  if (t < at || t > b + 0.2) return null;
  const k = interpolate(t, [at, at + 0.18], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.75, 0) });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: Math.min(1, k * 2) * (1 - p(t, b - 0.2, b, IN)) }}>
      <div style={{ transform: `translateY(-50%) rotate(-7deg) scale(${2.1 - 1.1 * k})`, border: `10px solid ${color}`, borderRadius: 20, padding: "4px 28px 10px", color, background: "rgba(0,0,0,.55)", whiteSpace: "nowrap", ...T(size, { color, letterSpacing: 3 }) }}>{text}</div>
    </div>
  );
};
/** circular logo: soft pop in, hold, gentle tilt left then right, slide down */
const CircleLogo: React.FC<{ t: number; a: number; b: number; src: string; size: number; x: number; y: number; bg?: string; ring?: string; pad?: number; cover?: boolean }> = ({ t, a, b, src, size, x, y, bg = "#fff", ring = "#fff", pad = 0.16, cover = false }) => {
  if (t < a - 0.05 || t > b + 0.05) return null;
  // calm: soft pop in, hold, gently tilt left then right, then slide down
  const k = interpolate(t, [a, a + 0.5], [0, 1], { ...CL, easing: Easing.bezier(0.3, 1.25, 0.5, 1) });
  const outK = p(t, b - 0.5, b, IN);
  const holdA = a + 0.5, holdB = b - 0.5;
  const tilt = holdB - holdA > 0.3 ? interpolate(t, [holdA, holdA + (holdB - holdA) * 0.45, holdB], [0, -7, 6], { ...CL, easing: Easing.bezier(0.45, 0, 0.55, 1) }) : 0;
  const spin = 0;
  const wob = tilt;
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, perspective: 900, opacity: Math.min(1, k * 1.4) * (1 - outK) }}>
      <div style={{ width: size, height: size, transform: `translateY(${outK * 380}px) scale(${0.5 + 0.5 * k}) rotateY(${spin}deg) rotateZ(${wob}deg)` }}>
        <div style={{ width: size, height: size, borderRadius: "50%", overflow: "hidden", background: bg, boxShadow: `0 0 0 ${Math.round(size * 0.035)}px ${ring}, 0 0 ${size * 0.25}px ${ring}aa, ${SHADOW}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Img src={staticFile(src)} style={cover ? { width: "100%", height: "100%", objectFit: "cover" } : { width: `${100 - pad * 200}%`, height: `${100 - pad * 200}%`, objectFit: "contain" }} />
        </div>
      </div>
    </div>
  );
};


// ---------- captions: 3 words, active word in a yellow highlighter box ----------
type Page = { words: [string, number, number][]; start: number; end: number };
const PAGES: Page[] = (() => {
  const out: Page[] = []; let cur: [string, number, number][] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, start: cur[0][1], end: cur[cur.length - 1][2] }); cur = []; };
  for (const w of PC_WORDS) { if (cur.length && w[1] - cur[cur.length - 1][2] > 0.5) flush(); cur.push(w); if (/[.!?:]$/.test(w[0]) || /,$/.test(w[0]) || cur.length >= 3) flush(); }
  flush();
  for (let i = 0; i < out.length - 1; i++) out[i].end = Math.min(out[i + 1].start, out[i].end + 0.4);
  return out;
})();
const Captions: React.FC<{ t: number }> = ({ t }) => {
  const pg = PAGES.find((x) => t >= x.start - 0.05 && t < x.end);
  if (!pg || t > 35.85) return null;
  const k = p(t, pg.start - 0.05, pg.start + 0.15, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 110, right: 110, top: 1590, transform: `translateY(-50%) scale(${0.88 + 0.12 * k})`, opacity: Math.min(1, k * 2), display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px 18px" }}>
      {pg.words.map(([w, s], i) => {
        const on = t >= s && t < (pg.words[i + 1]?.[1] ?? pg.end);
        return <span key={i} style={{ padding: "0 14px 6px", borderRadius: 10, background: on ? "#FFD400" : "transparent", transform: `rotate(${on ? -2 : 0}deg) scale(${on ? 1.06 : 1})`, ...T(68, { textTransform: "uppercase", color: on ? "#111" : "#fff", textShadow: on ? "none" : STROKE }) }}>{w}</span>;
      })}
    </div>
  );
};

const PINK = "#FF2E88";
/** bullet hole with radial cracks */
const Hole: React.FC<{ t: number; at: number; x: number; y: number; s?: number; seed?: number; b?: number }> = ({ t, at, x, y, s = 1, seed = 0, b = 999 }) => {
  if (t < at || t > b) return null;
  const k = interpolate(t, [at, at + 0.08], [0, 1], CL);
  const r = (i: number) => 40 + ((Math.sin(i * 12.9 + seed * 7.1) + 1) / 2) * 70;
  return (
    <svg style={{ position: "absolute", left: x - 120 * s, top: y - 120 * s, overflow: "visible" }} width={240 * s} height={240 * s} viewBox="-120 -120 240 240">
      {Array.from({ length: 9 }).map((_, i) => {
        const a = (i / 9) * Math.PI * 2 + seed;
        return <line key={i} x1={0} y1={0} x2={Math.cos(a) * r(i) * k} y2={Math.sin(a) * r(i) * k} stroke="rgba(255,255,255,.9)" strokeWidth={2.5} />;
      })}
      <circle r={34 * k} fill="none" stroke="rgba(255,255,255,.55)" strokeWidth={2} />
      <circle r={13} fill="#1a1a1a" stroke="#cfcfcf" strokeWidth={4} />
      <circle r={22} fill="rgba(255,255,255,.18)" />
    </svg>
  );
};
/** car showroom card: 3D swing in, slow turntable sway, light sweep */
const CarCard: React.FC<{ t: number; a: number; b: number; src: string; ratio: number; children?: React.ReactNode }> = ({ t, a, b, src, ratio, children }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.6, BOUNCE);
  const w = 900, h = w / ratio;
  const sweep = ((t - a) * 60) % 260 - 80;
  return (
    <div style={{ position: "absolute", left: (W - w) / 2, top: 380, width: w, height: h, opacity: v, perspective: 1400 }}>
      <div style={{ width: w, height: h, transform: `rotateY(${(1 - k) * -80 + Math.sin((t - a) * 1.2) * 6}deg) translateX(${(1 - k) * 400}px)`, borderRadius: 34, overflow: "hidden", position: "relative", boxShadow: `0 0 0 6px #fff, 0 0 50px rgba(255,46,136,.55), ${SHADOW}` }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.02 + 0.04 * p(t, a, b, Easing.linear)})` }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(100deg, rgba(255,255,255,0) ${sweep}%, rgba(255,255,255,.35) ${sweep + 8}%, rgba(255,255,255,0) ${sweep + 16}%)` }} />
        {children}
      </div>
    </div>
  );
};
/** price sticker with counting number */
const Price: React.FC<{ t: number; at: number; b: number; amount: number; color: string; top: number }> = ({ t, at, b, amount, color, top }) => {
  if (t < at || t > b) return null;
  const n = Math.round(amount * p(t, at, at + 0.8));
  return (
    <div style={{ position: "absolute", right: 70, top, transform: `rotate(8deg) scale(${pop(t, at)})`, opacity: 1 - p(t, b - 0.25, b, IN), padding: "12px 26px 14px", borderRadius: 20, background: color, boxShadow: `0 0 0 5px #fff, ${SHADOW}`, textAlign: "center" }}>
      <div style={T(64)}>${n.toLocaleString("en-US")}</div>
      <div style={T(24, { letterSpacing: 3, opacity: 0.9 })}>TO REGISTER</div>
    </div>
  );
};
const Header: React.FC<{ t: number; a: number; b: number; n: number; brand: string; color: string }> = ({ t, a, b, n, brand, color }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: v }}>
      <div style={{ transform: `scale(${pop(t, a)}) rotate(${(1 - pop(t, a)) * -90}deg)`, width: 104, height: 104, borderRadius: "50%", background: "#111", border: `6px solid ${color}`, display: "flex", alignItems: "center", justifyContent: "center", ...T(56, { color }) }}>#{n}</div>
      <div style={{ transform: `translateX(${(1 - p(t, a + 0.1, a + 0.4)) * 300}px)`, opacity: p(t, a + 0.1, a + 0.3), padding: "10px 26px 14px", borderRadius: 16, background: color, boxShadow: SHADOW, ...T(46, { letterSpacing: 4 }) }}>{brand}</div>
    </div>
  );
};
const Line: React.FC<{ t: number; at: number; b: number; y: number; children: React.ReactNode; bg?: string; size?: number }> = ({ t, at, b, y, children, bg = "rgba(10,8,16,.92)", size = 46 }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  return <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v, transform: `translateX(${(1 - p(t, at, at + 0.35, BOUNCE)) * -600}px)` }}><div style={{ padding: "12px 28px 16px", borderRadius: 20, background: bg, boxShadow: SHADOW, whiteSpace: "nowrap", ...T(size) }}>{children}</div></div>;
};
const Name: React.FC<{ t: number; at: number; b: number; y: number; text: string }> = ({ t, at, b, y, text }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const chars = Array.from(text);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", whiteSpace: "nowrap", opacity: v }}>
      {chars.map((c, i) => { const kk = p(t, at + i * 0.025, at + i * 0.025 + 0.25, BOUNCE); return <span key={i} style={{ display: "inline-block", whiteSpace: "pre", transform: `translateY(${(1 - kk) * 60}px)`, opacity: kk, ...T(text.length > 18 ? 62 : 74, { textShadow: STROKE }) }}>{c}</span>; })}
    </div>
  );
};

const CARS = [
  { a: 4.27, b: 13.03, src: "shadowcars/gauntlet.jpg", ratio: 617 / 346, brand: "BRAVADO", name: "DEVIL'S ROPE GAUNTLET", color: PINK },
  { a: 13.14, b: 22.86, src: "shadowcars/windsor.jpg", ratio: 422 / 208, brand: "BUCKINGHAM", name: "BOURBON WINDSOR", color: "#F2731D" },
  { a: 22.97, b: 34.43, src: "shadowcars/zorrusso.jpg", ratio: 438 / 174, brand: "GRANFORMA", name: "TSUNAMI ZORRUSSO", color: "#8B2CF5" },
];

export const ShadowCars: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 35.92, tapT = 37.2;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.2, "pop", 0.08], [0.5, "pop", 0.07], [0.7, "pop", 0.07], [0.9, "pop", 0.07],
    [3.05, "impact", 0.13], [3.3, "impact", 0.11], [3.55, "impact", 0.11],
    // car 1
    [4.27, "whoosh", 0.1], [5.18, "pop", 0.08], [7.43, "pop", 0.07], [9.41, "impact", 0.12], [9.6, "impact", 0.1], [9.8, "impact", 0.1], [10.97, "ding", 0.09],
    // car 2
    [13.14, "whoosh", 0.1], [14.1, "pop", 0.08], [15.73, "pop", 0.07], [18.25, "ding", 0.08], [19.5, "impact", 0.12], [19.7, "impact", 0.1], [20.88, "ding", 0.09],
    // car 3
    [22.97, "whoosh", 0.1], [23.85, "pop", 0.08], [25.98, "pop", 0.07], [28.27, "ding", 0.08], [30.78, "pop", 0.08], [32.08, "ding", 0.09],
    [34.51, "pop", 0.08], [34.8, "pop", 0.07], [35.0, "pop", 0.07],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const dim = Math.max(vis(t, 4.27, 34.43), 0);
  const glassFlash = [3.05, 3.3, 3.55, 9.41, 19.5].reduce((m, s) => Math.max(m, t >= s && t < s + 0.15 ? 0.5 * (1 - (t - s) / 0.15) : 0), 0);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : CARS_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.55), rgba(0,0,0,.25) 60%, rgba(0,0,0,.5))", opacity: dim }} />

      {/* 0-4.2 hook */}
      <PopBox t={t} a={0.2} b={4.2} y={330} mode="zoom3d"><div style={{ display: "flex", alignItems: "center", gap: 20 }}><div style={T(170, { color: C.yellow, textShadow: "0 10px 0 #7A2A00, 0 18px 34px rgba(0,0,0,.6)" })}>3</div><div style={T(76, { textShadow: STROKE, lineHeight: 1 })}>HIDDEN<br />CARS</div></div></PopBox>
      {t > 0.4 && t < 4.2 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", gap: 22, opacity: vis(t, 0.45, 4.2) }}>
          {CARS.map((c, i) => { const kk = p(t, 0.5 + i * 0.2, 0.9 + i * 0.2, BOUNCE); return <div key={i} style={{ width: 320, height: 200, borderRadius: 22, overflow: "hidden", boxShadow: `0 0 0 5px #fff, ${SHADOW}`, transform: `translateY(${(1 - kk) * 500}px) rotate(${(i - 1) * 4}deg)` }}><Img src={staticFile(c.src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>; })}
        </div>
      )}
      <Stamp t={t} at={3.05} b={4.2} y={930} text="BULLETPROOF" color={C.red} size={110} />
      <Hole t={t} at={3.05} b={4.2} x={250} y={760} seed={1} /><Hole t={t} at={3.3} b={4.2} x={820} y={640} seed={2} s={0.8} /><Hole t={t} at={3.55} b={4.2} x={600} y={1150} seed={3} s={1.1} />

      {/* cars */}
      {CARS.map((c, i) => <React.Fragment key={i}><Header t={t} a={c.a} b={c.b} n={i + 1} brand={c.brand} color={c.color} /></React.Fragment>)}
      <CarCard t={t} a={4.27} b={13.03} src={CARS[0].src} ratio={CARS[0].ratio}><Hole t={t - 0} at={9.41} x={560} y={150} seed={4} s={0.6} /><Hole t={t} at={9.6} x={330} y={170} seed={5} s={0.55} /><Hole t={t} at={9.8} x={720} y={210} seed={6} s={0.5} /></CarCard>
      <Name t={t} at={5.18} b={13.03} y={930} text="DEVIL'S ROPE GAUNTLET" />
      <Line t={t} at={7.43} b={13.03} y={1050}>📍 HOG STARS GARAGE · AMBROSIA</Line>
      <Line t={t} at={9.41} b={13.03} y={1160} bg="#16A34A">🛡️ BULLET-RESISTANT WINDOWS</Line>
      <Price t={t} at={10.97} b={13.03} amount={8500} color={PINK} top={330} />

      <CarCard t={t} a={13.14} b={22.86} src={CARS[1].src} ratio={CARS[1].ratio}><Hole t={t} at={19.5} x={380} y={45} seed={7} s={0.55} /><Hole t={t} at={19.7} x={600} y={40} seed={8} s={0.5} /></CarCard>
      <Name t={t} at={14.1} b={22.86} y={880} text="BOURBON WINDSOR" />
      <Line t={t} at={15.73} b={22.86} y={1000}>📍 SOUND4SOUND STUDIO · STOCKYARD</Line>
      <Line t={t} at={18.25} b={22.86} y={1110} bg="#16A34A">🛡️ PROTECTED BODY</Line>
      <Line t={t} at={19.5} b={22.86} y={1220} bg={C.red}>⚠️ SOFT TOP = WEAK SPOT</Line>
      <Price t={t} at={20.88} b={22.86} amount={9500} color="#F2731D" top={330} />

      <CarCard t={t} a={22.97} b={34.43} src={CARS[2].src} ratio={CARS[2].ratio} />
      <Name t={t} at={23.85} b={34.43} y={800} text="TSUNAMI ZORRUSSO" />
      <Line t={t} at={25.98} b={34.43} y={920}>📍 MANSION GARAGE · PEACOCK ESTATES</Line>
      <Line t={t} at={28.27} b={34.43} y={1030} bg="#16A34A">🛞 TIRES SURVIVE SPIKE STRIPS</Line>
      <Line t={t} at={30.78} b={34.43} y={1140} bg="#8B2CF5">🔑 KEY CLONER REQUIRED</Line>
      <Price t={t} at={32.08} b={34.43} amount={87400} color="#8B2CF5" top={300} />

      {/* 34.51 which one */}
      <PopBox t={t} a={34.51} b={35.85} y={430} mode="zoom3d"><Pill bg={PINK} size={70}>WHICH ONE? 👇</Pill></PopBox>
      {t > 34.6 && t < 35.85 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 600, display: "flex", justifyContent: "center", gap: 20, opacity: vis(t, 34.6, 35.85) }}>
          {CARS.map((c, i) => <div key={i} style={{ position: "relative", width: 320, height: 200, borderRadius: 22, overflow: "hidden", boxShadow: `0 0 0 5px ${c.color}, ${SHADOW}`, transform: `scale(${pop(t, 34.8 + i * 0.2)})` }}><Img src={staticFile(c.src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /><div style={{ position: "absolute", left: 10, top: 8, width: 64, height: 64, borderRadius: "50%", background: c.color, display: "flex", alignItems: "center", justifyContent: "center", ...T(38) }}>{i + 1}</div></div>)}
        </div>
      )}
      {glassFlash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: glassFlash }} />}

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
      <Audio src={staticFile("shadowcars/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
