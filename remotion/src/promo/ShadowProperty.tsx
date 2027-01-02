/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): "GTA 6 Online property system (rumor)".
 * Style: "real-estate app" — regenerated paintings with zoom-through cuts, listing cards that slide in with a 3D tilt,
 * swinging FOR SALE → SOLD sign, cash counter draining 15 % under a red alarm, shield chips, furniture tiles, poll.
 * Mike VO, NO music, quiet SFX. Framed honestly as rumor.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { PROP_WORDS } from "./shadowPropWords";

export const PROP_DURATION = 33.0;
const W = 1080, H = 1920;
const C = { purple: "#8B2CF5", purple2: "#B56CFF", red: "#E5243B", green: "#22C55E", yellow: "#FFD400", blue: "#2563EB", orange: "#F97316", ink: "#0E0A16" };
const FONT = "'MontserratV', 'Montserrat', sans-serif";
const fontCSS = `@font-face { font-family: 'MontserratV'; src: url('${staticFile("fonts/Montserrat-Variable.ttf")}') format('truetype'); font-weight: 100 900; font-display: block; }`;
const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const OUT = Easing.bezier(0.22, 1, 0.36, 1);
const IN = Easing.bezier(0.64, 0, 0.78, 0);
const BOUNCE = Easing.bezier(0.34, 1.56, 0.64, 1);
const SPRING = Easing.bezier(0.3, 1.6, 0.5, 1);
const p = (t: number, a: number, b: number, e = OUT) => interpolate(t, [a, b], [0, 1], { ...CL, easing: e });
const pop = (t: number, a: number) => interpolate(t, [a, a + 0.4], [0, 1], { ...CL, easing: BOUNCE });
const vis = (t: number, a: number, b: number, d = 0.25) => Math.min(p(t, a, a + d), 1 - p(t, b - d, b, IN));
const T = (size: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.05, color: "#fff", ...extra });
const STROKE = "0 4px 0 #000, 0 0 3px #000, 0 6px 22px rgba(0,0,0,.85)";
const SHADOW = "0 24px 50px rgba(0,0,0,.55)";
const R = (x: number) => x / 1.1;

const S1 = R(5.52), S2 = R(10.24), S2b = R(14.8), S3 = R(18.56), S4 = R(22.64), S5 = R(27.88), POLL = R(30.84);
const subAt = 30.45, tapT = 31.75;
type Shot = { a: number; b: number; file: string; fa: number; fb: number };
const SHOTS: Shot[] = [
  { a: -1, b: S1, file: "house", fa: 0.5, fb: 0.58 },
  { a: S1, b: S2, file: "towers", fa: 0.7, fb: 0.8 },
  { a: S2, b: S2b, file: "raid", fa: 0.36, fb: 0.44 },
  { a: S2b, b: S3, file: "safe", fa: 0.46, fb: 0.54 },
  { a: S3, b: S4, file: "guards", fa: 0.47, fb: 0.53 },
  { a: S4, b: S5, file: "room", fa: 0.42, fb: 0.6 },
  { a: S5, b: PROP_DURATION, file: "house", fa: 0.6, fb: 0.56 },
];
const Still: React.FC<{ s: Shot; t: number }> = ({ s, t }) => {
  if (t < s.a - 0.3 || t > s.b + 0.05) return null;
  const k = p(t, s.a, s.b, Easing.bezier(0.45, 0, 0.55, 1));
  const inK = p(t, s.a - 0.3, s.a + 0.2, Easing.bezier(0.6, 0, 0.3, 1)); // zoom-through entry
  const sc = (H / 720) * (1.03 + 0.06 * k) * (1 + 0.35 * (1 - inK));
  const w = 1280 * sc, h = 720 * sc;
  const fx = s.fa + (s.fb - s.fa) * k;
  const left = Math.min(0, Math.max(W - w, W / 2 - fx * w));
  return (
    <AbsoluteFill style={{ overflow: "hidden", opacity: inK, filter: `blur(${(1 - inK) * 14}px)` }}>
      <Img src={staticFile(`shadowprop/${s.file}.png`)} style={{ position: "absolute", left, top: (H - h) / 2, width: w, height: h, maxWidth: "none", filter: "contrast(1.08) saturate(1.2)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.3), rgba(0,0,0,0) 18%, rgba(0,0,0,0) 50%, rgba(0,0,0,.6) 85%)" }} />
    </AbsoluteFill>
  );
};

const PopBox: React.FC<{ t: number; a: number; b: number; y: number; children: React.ReactNode; mode?: "pop" | "up" | "zoom3d" | "flash" }> = ({ t, a, b, y, children, mode = "pop" }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = pop(t, a);
  const tr = mode === "up" ? `translateY(${(1 - p(t, a, a + 0.35)) * 160}px)` : mode === "zoom3d" ? `perspective(900px) rotateY(${(1 - k) * 70}deg) scale(${0.3 + 0.7 * k})` : mode === "flash" ? `scale(${1.25 - 0.25 * p(t, a, a + 0.2)})` : `scale(${0.6 + 0.4 * k})`;
  return <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v, transform: `translateY(-50%) ${tr}` }}>{children}</div>;
};
const Pill: React.FC<{ children: React.ReactNode; bg?: string; size?: number; color?: string }> = ({ children, bg = C.purple, size = 50, color = "#fff" }) => (
  <div style={{ padding: "12px 30px 16px", borderRadius: 22, background: bg, boxShadow: SHADOW, whiteSpace: "nowrap", textAlign: "center", ...T(size, { color }) }}>{children}</div>
);
const Stamp: React.FC<{ t: number; at: number; b: number; y: number; text: string; color?: string; size?: number }> = ({ t, at, b, y, text, color = C.red, size = 92 }) => {
  if (t < at || t > b + 0.2) return null;
  const k = interpolate(t, [at, at + 0.18], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.75, 0) });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: Math.min(1, k * 2) * (1 - p(t, b - 0.2, b, IN)) }}>
      <div style={{ transform: `translateY(-50%) rotate(-7deg) scale(${2.1 - 1.1 * k})`, border: `10px solid ${color}`, borderRadius: 20, padding: "4px 28px 10px", background: "rgba(0,0,0,.6)", whiteSpace: "nowrap", ...T(size, { color, letterSpacing: 3 }) }}>{text}</div>
    </div>
  );
};

/** listing card: icon tile + number + title, slides in from the right with a 3D tilt */
const Listing: React.FC<{ t: number; a: number; b: number; n: number; icon: string; tile: string; title: string; sub: string }> = ({ t, a, b, n, icon, tile, title, sub }) => {
  const v = vis(t, a, b, 0.2);
  if (v <= 0) return null;
  const k = interpolate(t, [a, a + 0.6], [0, 1], { ...CL, easing: SPRING });
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: 1080, opacity: v, perspective: 1200 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 26, padding: "22px 26px", borderRadius: 34, background: "rgba(14,10,22,.78)", border: "2px solid rgba(255,255,255,.18)", boxShadow: SHADOW, transform: `translateX(${(1 - k) * 900}px) rotateY(${(1 - k) * -35}deg)` }}>
        <div style={{ width: 130, height: 130, flexShrink: 0, borderRadius: 30, background: tile, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 78, boxShadow: "inset 0 -8px 0 rgba(0,0,0,.25)", transform: `rotate(${(1 - pop(t, a + 0.25)) * -30}deg) scale(${pop(t, a + 0.25)})` }}>{icon}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={T(30, { color: C.yellow, letterSpacing: 3 })}>#{n} · {sub}</div>
          <div style={T(54, { lineHeight: 1.08 })}>{title}</div>
        </div>
      </div>
    </div>
  );
};

/** swinging FOR SALE sign that gets a SOLD band */
const SaleSign: React.FC<{ t: number; a: number; b: number; sold: number }> = ({ t, a, b, sold }) => {
  const v = vis(t, a, b, 0.2);
  if (v <= 0) return null;
  const drop = interpolate(t, [a, a + 0.5], [-500, 0], { ...CL, easing: SPRING });
  const swing = Math.sin((t - a) * 5) * 14 * Math.exp(-(t - a) * 1.2);
  const ks = interpolate(t, [sold, sold + 0.2], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.75, 0) });
  return (
    <div style={{ position: "absolute", left: W / 2 - 230, top: 620 + drop, width: 460, opacity: v, transformOrigin: "50% -60px", transform: `rotate(${swing}deg)` }}>
      <div style={{ position: "absolute", left: 90, top: -60, width: 8, height: 60, background: "#d4d4d8" }} />
      <div style={{ position: "absolute", right: 90, top: -60, width: 8, height: 60, background: "#d4d4d8" }} />
      <div style={{ padding: "22px 0 26px", borderRadius: 18, background: "#fff", border: `10px solid ${C.red}`, boxShadow: SHADOW, textAlign: "center", ...T(76, { color: C.red, letterSpacing: 2 }) }}>FOR SALE</div>
      {t >= sold && <div style={{ position: "absolute", left: -30, right: -30, top: 40, padding: "6px 0 10px", background: C.green, transform: `rotate(-12deg) scale(${2 - ks})`, opacity: ks, boxShadow: SHADOW, textAlign: "center", ...T(64, { letterSpacing: 6 }) }}>SOLD ✔</div>}
    </div>
  );
};

/** cash counter draining 15 % */
const Cash: React.FC<{ t: number; a: number; b: number; drain: number; badge: number }> = ({ t, a, b, drain, badge }) => {
  const v = vis(t, a, b, 0.2);
  if (v <= 0) return null;
  const k = p(t, drain, drain + 1.0, Easing.bezier(0.4, 0, 0.2, 1));
  const val = Math.round(1000000 - 150000 * k);
  const shake = t > drain && t < drain + 1.0 ? Math.sin(t * 80) * 6 : 0;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: v, transform: `scale(${0.6 + 0.4 * pop(t, a)}) translateX(${shake}px)` }}>
      <div style={{ padding: "8px 30px 14px", borderRadius: 22, background: "rgba(0,0,0,.72)", border: `5px solid ${k > 0 ? C.red : C.green}`, ...T(100, { color: k > 0 ? "#FF6B6B" : "#4ADE80", fontVariantNumeric: "tabular-nums" }) }}>${val.toLocaleString("en-US")}</div>
      {t >= badge && <div style={{ transform: `scale(${pop(t, badge)}) rotate(-6deg)`, padding: "6px 26px 10px", borderRadius: 16, background: C.red, boxShadow: SHADOW, ...T(64) }}>-15% 💸</div>}
    </div>
  );
};

// ---------- captions ----------
type Pg = { words: [string, number, number][]; start: number; end: number };
const PAGES: Pg[] = (() => {
  const out: Pg[] = []; let cur: [string, number, number][] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, start: cur[0][1], end: cur[cur.length - 1][2] }); cur = []; };
  for (const w of PROP_WORDS) { if (cur.length && w[1] - cur[cur.length - 1][2] > 0.6) flush(); cur.push(w); if (/[.,!?:]$/.test(w[0]) || cur.length >= 3) flush(); }
  flush();
  for (let i = 0; i < out.length - 1; i++) out[i].end = Math.min(out[i + 1].start, out[i].end + 0.4);
  return out;
})();
const Captions: React.FC<{ t: number }> = ({ t }) => {
  const pg = PAGES.find((x) => t >= x.start - 0.05 && t < x.end);
  if (!pg || t > subAt - 0.1) return null;
  const k = p(t, pg.start - 0.05, pg.start + 0.15, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 150, right: 150, top: 1490, transform: `translateY(-50%) scale(${0.85 + 0.15 * k})`, opacity: Math.min(1, k * 2), display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px 14px" }}>
      {pg.words.map(([w, s], i) => {
        const on = t >= s && t < (pg.words[i + 1]?.[1] ?? pg.end);
        return <span key={i} style={{ padding: "2px 14px 6px", borderRadius: 16, background: on ? C.purple : "transparent", boxShadow: on ? "0 6px 0 #4A0F99" : "none", transform: `scale(${on ? 1.08 : 1})`, ...T(64, { textTransform: "uppercase", textShadow: on ? "none" : STROKE }) }}>{w.replace(/:$/, "")}</span>;
      })}
    </div>
  );
};

export const ShadowProperty: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 30;
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const at = { rumor: R(4.32), houses: R(7.04), apts: R(7.6), vice: R(8.96), raid: R(11.68), steal: R(12.56), fifteen: R(12.96), half: R(17.4), alarms: R(20.24), armed: R(20.88), furn: R(25.04), post: R(25.84), plant: R(26.6), more: R(27.04), conf: R(29.28), house: R(31.84), apt: R(32.56) };
  const alarm = t > at.raid && t < S2b + 0.3 ? 0.35 + 0.35 * Math.max(0, Math.sin(t * 10)) : 0;
  const police = t > at.alarms && t < S4;
  const SFX: [number, string, number][] = [
    [0.3, "pop", 0.08], [1.0, "pop", 0.07], [at.rumor, "impact", 0.1],
    ...[S1, S2, S2b, S3, S4, S5].map((s) => [s - 0.2, "whoosh", 0.08] as [number, string, number]),
    [S1 + 0.2, "pop", 0.07], [at.vice, "impact", 0.1], [at.raid, "glitch", 0.08], [at.steal, "riser", 0.06], [at.fifteen, "impact", 0.11], [at.half, "boom", 0.08],
    [at.alarms, "ding", 0.08], [at.armed, "pop", 0.08], [at.furn, "pop", 0.07], [at.post, "pop", 0.07], [at.plant, "pop", 0.07], [at.more, "pop", 0.07],
    [at.conf, "impact", 0.11], [at.house, "tick", 0.1], [at.apt, "tick", 0.1],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const ITEMS: [string, string, number][] = [["🛋️", "FURNITURE", at.furn], ["🖼️", "POSTERS", at.post], ["🪴", "PLANTS", at.plant], ["✨", "& MORE", at.more]];
  return (
    <AbsoluteFill style={{ background: "#07050C" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => <Still key={i} s={s} t={t} />)}
      {/* red alarm pulse + police light sweep */}
      {alarm > 0 && <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, rgba(255,0,0,0) 40%, rgba(255,0,30,${alarm}) 100%)` }} />}
      {police && <AbsoluteFill style={{ background: `linear-gradient(90deg, rgba(37,99,235,${0.28 * Math.max(0, Math.sin(t * 8))}), rgba(0,0,0,0) 40%, rgba(0,0,0,0) 60%, rgba(229,36,59,${0.28 * Math.max(0, -Math.sin(t * 8))}))` }} />}

      {/* top bar (hidden on the house shots, where a face is at the top) */}
      {t > S1 && t < S5 && <div style={{ position: "absolute", left: 0, right: 0, top: 225, display: "flex", justifyContent: "center", opacity: p(t, S1, S1 + 0.3) * (1 - p(t, S5 - 0.25, S5)) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "8px 24px 11px", borderRadius: 18, background: "rgba(10,8,16,.82)", border: `3px solid ${C.purple2}`, ...T(34, { letterSpacing: 1 }) }}>
          🏠 GTA 6 ONLINE · PROPERTY
          <span style={{ display: "flex", alignItems: "center", gap: 8, padding: "3px 12px 6px", borderRadius: 10, background: C.red, ...T(28) }}><span style={{ width: 14, height: 14, borderRadius: 7, background: "#fff", opacity: 0.4 + 0.6 * Math.abs(Math.sin(t * 4)) }} />RUMOR</span>
        </div>
      </div>}

      {/* intro (face at top: text kept low) */}
      <PopBox t={t} a={0.3} b={S1 - 0.1} y={820} mode="up"><Pill bg="rgba(10,8,16,.9)" size={54}>🎮 GTA 6 ONLINE</Pill></PopBox>
      <PopBox t={t} a={1.0} b={S1 - 0.1} y={960} mode="zoom3d"><div style={T(104, { color: C.yellow, textShadow: "0 8px 0 #7A2A00, 0 16px 30px rgba(0,0,0,.7)" })}>OWN A HOME? 🏠</div></PopBox>
      <Stamp t={t} at={at.rumor} b={S1 - 0.1} y={1150} text="RUMOR" color={C.red} size={90} />

      {/* 1 buy */}
      <SaleSign t={t} a={S1 + 0.1} b={S2 - 0.05} sold={at.vice} />
      <Listing t={t} a={S1} b={S2 - 0.05} n={1} icon="🏢" tile="linear-gradient(135deg,#38BDF8,#2563EB)" sub="BUY PROPERTY" title="HOUSES & APARTMENTS" />
      {/* 2 raid */}
      <Cash t={t} a={at.raid} b={S2b - 0.05} drain={at.steal} badge={at.fifteen} />
      <Listing t={t} a={S2} b={S2b - 0.05} n={2} icon="🦹" tile="linear-gradient(135deg,#F87171,#B91C1C)" sub="HOME RAIDS" title="PLAYERS CAN ROB YOU" />
      <PopBox t={t} a={at.half} b={S3 - 0.05} y={820} mode="flash"><Pill bg={C.red} size={56}>😱 SAFE HALF EMPTY</Pill></PopBox>
      <Listing t={t} a={S2b} b={S3 - 0.05} n={2} icon="💰" tile="linear-gradient(135deg,#FBBF24,#B45309)" sub="HOME RAIDS" title="THEY TAKE 15% OF YOUR CASH" />
      {/* 3 protect */}
      <PopBox t={t} a={at.alarms} b={S4 - 0.05} y={760} mode="zoom3d"><Pill bg={C.blue} size={50}>🚨 ALARMS</Pill></PopBox>
      <PopBox t={t} a={at.armed} b={S4 - 0.05} y={880} mode="zoom3d"><Pill bg={C.blue} size={50}>💂 ARMED GUARDS</Pill></PopBox>
      <Listing t={t} a={S3} b={S4 - 0.05} n={3} icon="🛡️" tile="linear-gradient(135deg,#60A5FA,#1E3A8A)" sub="SECURITY" title="PROTECT YOUR HOME" />
      {/* 4 customize */}
      <div style={{ position: "absolute", left: 160, width: 760, top: 600, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
        {ITEMS.map(([ic, lb, a0], i) => {
          if (t < a0 || t > S5) return null;
          const k = interpolate(t, [a0, a0 + 0.5], [0, 1], { ...CL, easing: SPRING });
          return <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 20px", borderRadius: 24, background: "rgba(14,10,22,.82)", border: `3px solid ${C.purple2}`, boxShadow: SHADOW, opacity: (1 - p(t, S5 - 0.25, S5)) * Math.min(1, k * 2), transform: `translateY(${(1 - k) * -260}px) rotate(${(1 - k) * (i % 2 ? 12 : -12)}deg)` }}>
            <span style={{ fontSize: 64 }}>{ic}</span><span style={T(40)}>{lb}</span>
          </div>;
        })}
      </div>
      <Listing t={t} a={S4} b={S5 - 0.05} n={4} icon="🎨" tile="linear-gradient(135deg,#F472B6,#9333EA)" sub="INTERIORS" title="CUSTOMIZE EVERYTHING" />
      {/* not confirmed + poll */}
      <PopBox t={t} a={S5 + 0.1} b={POLL - 0.05} y={800} mode="up"><Pill bg="rgba(10,8,16,.9)" size={46}>⚠️ REMEMBER</Pill></PopBox>
      <Stamp t={t} at={at.conf} b={POLL - 0.05} y={980} text="NOT CONFIRMED" color={C.orange} size={78} />
      {t > POLL - 0.05 && t < subAt + 0.1 && <div style={{ position: "absolute", left: 0, right: 0, top: 860, display: "flex", flexDirection: "column", alignItems: "center", gap: 30, opacity: 1 - p(t, subAt - 0.2, subAt) }}>
        <div style={{ transform: `scale(${pop(t, POLL)})`, ...T(60, { textShadow: STROKE }) }}>WHICH ONE? 🤔</div>
        <div style={{ display: "flex", gap: 26 }}>
          {([["🏠 HOUSE", at.house, C.green], ["🏢 APARTMENT", at.apt, C.blue]] as [string, number, string][]).map(([lb, a0, col], i) => {
            const on = t >= a0 && (i === 1 || t < at.apt);
            return <div key={i} style={{ padding: "22px 34px 26px", borderRadius: 26, background: on ? col : "rgba(14,10,22,.85)", border: `4px solid ${col}`, boxShadow: on ? `0 0 40px ${col}` : SHADOW, transform: `scale(${pop(t, POLL + 0.15 + i * 0.12) * (on ? 1.08 : 1)})`, ...T(48) }}>{lb}</div>;
          })}
        </div>
      </div>}

      {t > subAt - 0.1 && <AbsoluteFill style={{ background: "rgba(0,0,0,.6)", opacity: p(t, subAt - 0.1, subAt + 0.2) }} />}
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
      <Audio src={staticFile("shadowprop/vo.wav")} />
      {SFX.map(([a0, s, v], i) => <Sequence key={i} from={Math.max(0, f(a0))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
