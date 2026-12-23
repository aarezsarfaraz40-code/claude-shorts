/**
 * Shared pieces for the classic Shadow GTA Plays edit style:
 * full-screen colour-graded gameplay, small image cards that pop in over it,
 * chips/stamps/captions on top. Used by ShadowG4 + ShadowRefs.
 */
import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const W = 1080, H = 1920;
export const C = { purple: "#8B2CF5", purple2: "#B56CFF", pink: "#FF2E88", red: "#E5243B", green: "#16A34A", yellow: "#FFD400", orange: "#F2731D", blue: "#2563EB", ink: "#0E0A16" };
export const FONT = "'MontserratV', 'Montserrat', sans-serif";
export const fontCSS = `@font-face { font-family: 'MontserratV'; src: url('${staticFile("fonts/Montserrat-Variable.ttf")}') format('truetype'); font-weight: 100 900; font-display: block; }`;
export const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
export const OUT = Easing.bezier(0.22, 1, 0.36, 1);
export const IN = Easing.bezier(0.64, 0, 0.78, 0);
export const BOUNCE = Easing.bezier(0.34, 1.56, 0.64, 1);
export const p = (t: number, a: number, b: number, e = OUT) => interpolate(t, [a, b], [0, 1], { ...CL, easing: e });
export const pop = (t: number, a: number) => interpolate(t, [a, a + 0.4], [0, 1], { ...CL, easing: BOUNCE });
export const vis = (t: number, a: number, b: number, d = 0.25) => Math.min(p(t, a, a + d), 1 - p(t, b - d, b, IN));
export const T = (size: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.05, color: "#fff", ...extra });
export const STROKE = "0 4px 0 #000, 0 0 3px #000, 0 6px 22px rgba(0,0,0,.85)";
export const SHADOW = "0 24px 50px rgba(0,0,0,.55)";

// ---------- gameplay ----------
export type Shot = { at: number; file: string; src: number; fx: number; srcW: number; srcH: number };
export const F = (at: number, src: number, fx = 0.5): Shot => ({ at, file: "mapdoc/foot.mp4", src, fx, srcW: 1280, srcH: 720 });
export const TR = (at: number, src: number, fx = 0.5): Shot => ({ at, file: "shadow6/trailer.mp4", src, fx, srcW: 1280, srcH: 576 });
/** soft blur + dim so overlays read clearly over (re-used) background footage */
export const BG_SOFT = "contrast(1.12) saturate(1.28) brightness(.8) sepia(.06) blur(5px)";
export const G4 = (at: number, src: number, fx = 0.5): Shot => ({ at, file: "nikodoc/gta4.mp4", src, fx, srcW: 1280, srcH: 720 });
export const Gameplay: React.FC<{ s: Shot; dur: number; grade?: string }> = ({ s, dur, grade = "contrast(1.14) saturate(1.32) brightness(1.04) sepia(.06)" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = frame / fps;
  // GTA IV footage: zoom a bit more and push down so its mission subtitles fall off the bottom
  const lift = s.file.includes("gta4");
  const sc = (H / s.srcH) * (lift ? 1.18 : 1) * (1.03 + 0.04 * (k / dur)) * (1 + 0.05 * (1 - p(k, 0, 0.3)));
  const w = s.srcW * sc, h = s.srcH * sc;
  const top = lift ? -(h - H) * 0.1 : (H - h) / 2;
  const left = Math.min(0, Math.max(W - w, W / 2 - s.fx * w));
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <OffthreadVideo src={staticFile(s.file)} startFrom={Math.round(s.src * fps)} muted
        style={{ position: "absolute", left, top, width: w, height: h, maxWidth: "none", filter: grade }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(255,170,90,.06), rgba(0,0,0,0) 40%, rgba(20,60,120,.08))", mixBlendMode: "soft-light" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,.35) 100%)" }} />
    </AbsoluteFill>
  );
};
/** white flash + RGB split at every cut (very short) */
export const CutFlash: React.FC<{ t: number; cuts: number[] }> = ({ t, cuts }) => {
  const o = cuts.reduce((m, c) => Math.max(m, t >= c && t < c + 0.12 ? 0.35 * (1 - (t - c) / 0.12) : 0), 0);
  return o > 0 ? <AbsoluteFill style={{ background: "#fff", opacity: o, mixBlendMode: "screen" }} /> : null;
};

// ---------- image card: the AI picture popping over the gameplay ----------
export type CardMode = "flip" | "drop" | "swing" | "zoom" | "glitch" | "polaroid" | "unfold";
export const ImgCard: React.FC<{
  t: number; a: number; b: number; src: string; top: number; w?: number; ratio?: number; mode?: CardMode; accent?: string;
  zoomTo?: { at: number; x: number; y: number; s: number }; badge?: React.ReactNode; children?: React.ReactNode;
}> = ({ t, a, b, src, top, w = 880, ratio = 16 / 9, mode = "flip", accent = C.pink, zoomTo, badge, children }) => {
  if (t < a - 0.02 || t > b + 0.02) return null;
  const h = w / ratio;
  const k = p(t, a, a + 0.6, BOUNCE);
  const k2 = p(t, a, a + 0.45);
  const out = p(t, b - 0.3, b, IN);
  const bob = Math.sin((t - a) * 2.1) * 6;
  const tiltIdle = Math.sin((t - a) * 1.3) * 2.2;
  let tr = "", op = 1, clip: string | undefined;
  if (mode === "flip") tr = `rotateX(${(1 - k) * 85}deg) scale(${0.7 + 0.3 * k2})`;
  else if (mode === "drop") tr = `translateY(${(1 - k) * -700}px) rotate(${(1 - k) * -14}deg)`;
  else if (mode === "swing") tr = `rotateY(${(1 - k) * -80}deg) translateX(${(1 - k) * 420}px)`;
  else if (mode === "zoom") { tr = `scale(${0.15 + 0.85 * k})`; clip = `circle(${8 + 92 * k2}% at 50% 50%)`; }
  else if (mode === "glitch") { const j = t - a < 0.35 ? Math.sin((t - a) * 90) * 30 * (1 - k2) : 0; tr = `translateX(${j}px) skewX(${j * 0.3}deg)`; op = t - a < 0.35 ? (Math.floor((t - a) * 30) % 2 ? 0.4 : 1) : 1; }
  else if (mode === "polaroid") tr = `translateY(${(1 - k) * 500}px) rotate(${(1 - k) * 25 - 3}deg)`;
  else if (mode === "unfold") clip = `inset(0 ${50 * (1 - k2)}% 0 ${50 * (1 - k2)}% round 30px)`;
  const exitTr = `translateX(${-out * 900}px) rotate(${-out * 18}deg)`;
  const z = zoomTo ? p(t, zoomTo.at, zoomTo.at + 0.9) : 0;
  const zs = 1 + (zoomTo ? (zoomTo.s - 1) * z : 0);
  const kb = 1.03 + 0.05 * p(t, a, b, Easing.linear);
  const sweep = ((t - a) * 70) % 300 - 90;
  const pad = mode === "polaroid" ? 18 : 0;
  return (
    <div style={{ position: "absolute", left: (W - w) / 2 - pad, top, width: w + pad * 2, perspective: 1500, opacity: op * (1 - out * 0.6) }}>
      <div style={{ transform: `${exitTr} translateY(${bob}px) rotate(${tiltIdle}deg) ${tr}`, transformOrigin: "50% 50%" }}>
        <div style={{ position: "relative", padding: pad, paddingBottom: pad * 4, background: mode === "polaroid" ? "#F7F3EA" : "transparent", borderRadius: mode === "polaroid" ? 10 : 30, boxShadow: mode === "polaroid" ? SHADOW : undefined, clipPath: clip }}>
          {mode === "polaroid" && <div style={{ position: "absolute", left: "50%", top: -26, width: 200, height: 52, marginLeft: -100, background: "rgba(255,230,140,.75)", transform: "rotate(-4deg)", zIndex: 3 }} />}
          <div style={{ width: w, height: h, borderRadius: mode === "polaroid" ? 4 : 30, overflow: "hidden", position: "relative", boxShadow: mode === "polaroid" ? undefined : `0 0 0 6px #fff, 0 0 ${40 + 18 * Math.sin((t - a) * 4)}px ${accent}, ${SHADOW}` }}>
            <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", transformOrigin: zoomTo ? `${zoomTo.x * 100}% ${zoomTo.y * 100}%` : "50% 50%", transform: `scale(${kb * zs})` }} />
            <div style={{ position: "absolute", inset: 0, background: `linear-gradient(100deg, rgba(255,255,255,0) ${sweep}%, rgba(255,255,255,.32) ${sweep + 7}%, rgba(255,255,255,0) ${sweep + 14}%)` }} />
            {children}
          </div>
        </div>
        {badge}
      </div>
    </div>
  );
};

// ---------- text pieces ----------
export const Chip: React.FC<{ t: number; at: number; b: number; y: number; children: React.ReactNode; bg?: string; size?: number; from?: "left" | "right" | "pop" }> = ({ t, at, b, y, children, bg = "rgba(10,8,16,.92)", size = 46, from = "left" }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const kk = p(t, at, at + 0.4, BOUNCE);
  const tr = from === "pop" ? `scale(${0.4 + 0.6 * pop(t, at)})` : `translateX(${(1 - kk) * (from === "left" ? -700 : 700)}px) rotate(${(1 - kk) * (from === "left" ? -6 : 6)}deg)`;
  return <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v, transform: `translateY(-50%) ${tr}` }}><div style={{ padding: "12px 28px 16px", borderRadius: 20, background: bg, boxShadow: SHADOW, whiteSpace: "nowrap", ...T(size) }}>{children}</div></div>;
};
/** title: words rise one by one, wraps inside the safe width */
export const Title: React.FC<{ t: number; at: number; b: number; y: number; text: string; size?: number; color?: string; hl?: string[] }> = ({ t, at, b, y, text, size = 70, color = "#fff", hl = [] }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const words = text.split(" ");
  return (
    <div style={{ position: "absolute", left: 140, right: 140, top: y, transform: "translateY(-50%)", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px 18px", opacity: v }}>
      {words.map((w, i) => { const kk = p(t, at + i * 0.07, at + i * 0.07 + 0.35, BOUNCE); const on = hl.includes(w); return <span key={i} style={{ display: "inline-block", transform: `translateY(${(1 - kk) * 70}px) scale(${0.6 + 0.4 * kk})`, opacity: kk, ...T(size, { color: on ? C.yellow : color, textShadow: STROKE, textAlign: "center" }) }}>{w}</span>; })}
    </div>
  );
};
export const Stamp: React.FC<{ t: number; at: number; b: number; y: number; text: string; color?: string; size?: number; rot?: number }> = ({ t, at, b, y, text, color = C.red, size = 92, rot = -7 }) => {
  if (t < at || t > b + 0.2) return null;
  const k = interpolate(t, [at, at + 0.18], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.75, 0) });
  const shake = t - at < 0.3 ? Math.sin((t - at) * 80) * 8 * (1 - (t - at) / 0.3) : 0;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: Math.min(1, k * 2) * (1 - p(t, b - 0.2, b, IN)) }}>
      <div style={{ transform: `translateY(-50%) translateX(${shake}px) rotate(${rot}deg) scale(${2.1 - 1.1 * k})`, border: `10px solid ${color}`, borderRadius: 20, padding: "4px 28px 10px", background: "rgba(0,0,0,.6)", whiteSpace: "nowrap", ...T(size, { color, letterSpacing: 3 }) }}>{text}</div>
    </div>
  );
};
/** "FROM GTA 5" sticker that slaps onto a card corner */
export const Origin: React.FC<{ t: number; at: number; b: number; x: number; y: number; text: string; color: string }> = ({ t, at, b, x, y, text, color }) => {
  const v = vis(t, at, b, 0.2);
  if (v <= 0) return null;
  const k = interpolate(t, [at, at + 0.22], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.75, 0) });
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: v, transform: `translate(-50%,-50%) rotate(${8 - 4 * k}deg) scale(${2 - k})` }}>
      <div style={{ padding: "10px 24px 14px", borderRadius: 18, background: color, border: "5px solid #fff", boxShadow: SHADOW, textAlign: "center", whiteSpace: "nowrap" }}>
        <div style={T(22, { letterSpacing: 4, opacity: 0.9 })}>REFERENCE TO</div>
        <div style={T(52)}>{text}</div>
      </div>
    </div>
  );
};

// ---------- captions (3 words, yellow active word) ----------
type Page = { words: [string, number, number][]; start: number; end: number };
export const makePages = (WORDS: [string, number, number][]): Page[] => {
  const out: Page[] = []; let cur: [string, number, number][] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, start: cur[0][1], end: cur[cur.length - 1][2] }); cur = []; };
  for (const w of WORDS) { if (cur.length && w[1] - cur[cur.length - 1][2] > 0.5) flush(); cur.push(w); if (/[.!?:,]$/.test(w[0]) || cur.length >= 3) flush(); }
  flush();
  for (let i = 0; i < out.length - 1; i++) out[i].end = Math.min(out[i + 1].start, out[i].end + 0.4);
  return out;
};
export const Captions: React.FC<{ t: number; pages: Page[]; stop: number; y?: number }> = ({ t, pages, stop, y = 1590 }) => {
  const pg = pages.find((x) => t >= x.start - 0.05 && t < x.end);
  if (!pg || t > stop) return null;
  const k = p(t, pg.start - 0.05, pg.start + 0.15, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 110, right: 110, top: y, transform: `translateY(-50%) scale(${0.88 + 0.12 * k})`, opacity: Math.min(1, k * 2), display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px 18px" }}>
      {pg.words.map(([w, s], i) => {
        const on = t >= s && t < (pg.words[i + 1]?.[1] ?? pg.end);
        return <span key={i} style={{ padding: "0 14px 6px", borderRadius: 10, background: on ? C.yellow : "transparent", transform: `rotate(${on ? -2 : 0}deg) scale(${on ? 1.06 : 1})`, ...T(68, { textTransform: "uppercase", color: on ? "#111" : "#fff", textShadow: on ? "none" : STROKE }) }}>{w}</span>;
      })}
    </div>
  );
};

// ---------- subscribe end card ----------
export const Subscribe: React.FC<{ t: number; at: number; tap: number }> = ({ t, at, tap }) => {
  if (t < at - 0.1) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", flexDirection: "column", alignItems: "center", gap: 30, opacity: p(t, at - 0.1, at + 0.2) }}>
      <div style={{ width: 300, height: 300, borderRadius: 40, overflow: "hidden", border: `5px solid ${C.purple2}`, boxShadow: `0 0 ${40 + 20 * Math.sin(t * 4)}px rgba(181,108,255,.8), ${SHADOW}`, transform: `scale(${pop(t, at)}) rotate(${(1 - pop(t, at)) * -20}deg)` }}>
        <Img src={staticFile("shadow2/logo.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 20, transform: `scale(${pop(t, at + 0.4)})` }}>
        <div style={{ padding: "22px 54px", borderRadius: 60, background: t >= tap ? "#2A2A30" : "#FF0033", boxShadow: SHADOW, ...T(48) }}>{t >= tap ? "Subscribed ✓" : "Subscribe"}</div>
        <div style={{ fontSize: 70, opacity: t >= tap ? 1 : 0, transform: `rotate(${Math.sin(Math.max(0, t - tap) * 22) * 18 * (1 - p(t, tap, tap + 0.8))}deg)` }}>🔔</div>
      </div>
      <div style={{ padding: "10px 26px", borderRadius: 18, background: "rgba(10,8,16,.85)", ...T(44) }}>Shadow GTA Plays</div>
    </div>
  );
};

// ---------- list helpers (numbered items) ----------
export type ListItem = { a: number; b: number; src: string; accent: string };
export const Dots: React.FC<{ t: number; items: ListItem[]; y?: number }> = ({ t, items, y = 285 }) => {
  const v = vis(t, items[0].a, items[items.length - 1].b);
  if (v <= 0) return null;
  const cur = items.findIndex((it) => t >= it.a && t < it.b + 0.03);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 16, opacity: v }}>
      {items.map((it, i) => {
        const on = i === cur, done = t >= it.b;
        const k = on ? pop(t, it.a) : 1;
        return <div key={i} style={{ width: on ? 84 : 40, height: on ? 84 : 40, borderRadius: "50%", background: on ? C.yellow : done ? C.purple : "rgba(0,0,0,.6)", border: "4px solid #fff", boxShadow: SHADOW, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${0.6 + 0.4 * k})`, ...T(on ? 48 : 22, { color: on ? "#111" : "#fff" }) }}>{on || done ? i + 1 : ""}</div>;
      })}
    </div>
  );
};
export const Thumbs: React.FC<{ t: number; items: ListItem[]; a: number; b: number; top: number; numbered?: boolean }> = ({ t, items, a, b, top, numbered }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const rows = [items.slice(0, 4), items.slice(4)];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, opacity: v }}>
      {rows.map((row, r) => (
        <div key={r} style={{ display: "flex", gap: 18 }}>
          {row.map((it, j) => {
            const i = r * 4 + j;
            const k = p(t, a + 0.05 + i * 0.05, a + 0.35 + i * 0.05, BOUNCE);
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
export const Poll: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", gap: 30, opacity: v }}>
      {[["👍 YES", C.green], ["👎 NO", C.red]].map(([s, c], i) => <div key={i} style={{ padding: "16px 40px 20px", borderRadius: 26, background: c, boxShadow: `0 0 0 5px #fff, ${SHADOW}`, transform: `translateY(-50%) scale(${pop(t, at + 0.1 + i * 0.12)}) rotate(${(i ? 4 : -4) * Math.sin((t - at) * 3)}deg)`, ...T(60) }}>{s}</div>)}
    </div>
  );
};
