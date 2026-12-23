/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): "11 mythical creatures & rare animals in GTA 6 + locations".
 * Style: "wildlife scanner" — regenerated paintings, scanner brackets lock onto each animal, per-animal icon badge,
 * rarity chip, pin drop with ripple, dot progress. Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ANIMAL_WORDS } from "./shadowAnimalsWords";

export const ANIMALS_DURATION = 38.6;
const W = 1080, H = 1920;
const C = { purple: "#8B2CF5", purple2: "#B56CFF", red: "#E5243B", green: "#22C55E", yellow: "#FFD400", cyan: "#22D3EE", orange: "#F97316", ink: "#0E0A16" };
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

type A = { name: string; icon: string; tag: string; tagC: string; loc: string; s: number; l: number; fa: number; fb: number; ring: string };
const AN: A[] = [
  { name: "GIANT BUCK", icon: "🦌", tag: "RARE", tagC: C.yellow, loc: "GRAYSON", s: 6.8, l: 8.4, fa: 0.5, fb: 0.56, ring: "#F59E0B" },
  { name: "WILD BOAR", icon: "🐗", tag: "RARE", tagC: C.yellow, loc: "COUNTRYSIDE", s: 9.28, l: 10.56, fa: 0.47, fb: 0.52, ring: "#A16207" },
  { name: "WHITE FOX", icon: "🦊", tag: "SUPER RARE", tagC: C.cyan, loc: "RARE SPAWN", s: 12.16, l: 12.48, fa: 0.56, fb: 0.62, ring: "#E5E7EB" },
  { name: "KARKINOS", icon: "🦀", tag: "SECRET", tagC: C.purple2, loc: "WETMAN BAY", s: 14.64, l: 17.12, fa: 0.36, fb: 0.6, ring: "#EF4444" },
  { name: "GANG PANTHER", icon: "🐆", tag: "SECRET", tagC: C.purple2, loc: "FRAMPTON", s: 18.24, l: 20.56, fa: 0.46, fb: 0.5, ring: "#DC2626" },
  { name: "CROCODILE", icon: "🐊", tag: "RARE", tagC: C.yellow, loc: "COTTONMOUTH LAKE", s: 21.44, l: 22.48, fa: 0.4, fb: 0.58, ring: "#65A30D" },
  { name: "BLACK BEAR", icon: "🐻", tag: "RARE", tagC: C.yellow, loc: "HAMLET", s: 23.76, l: 24.88, fa: 0.54, fb: 0.56, ring: "#78350F" },
  { name: "SWAMP ALLIGATOR", icon: "🐊", tag: "RARE", tagC: C.yellow, loc: "BUCKSKIN SWAMP", s: 25.68, l: 27.12, fa: 0.36, fb: 0.5, ring: "#15803D" },
  { name: "COYOTE", icon: "🐺", tag: "RARE", tagC: C.yellow, loc: "BELLVILLE", s: 28.4, l: 29.28, fa: 0.42, fb: 0.48, ring: "#D97706" },
  { name: "GOLF COURSE GATOR", icon: "⛳", tag: "FAMOUS", tagC: C.green, loc: "GOLF COURSE", s: 30.16, l: 30.96, fa: 0.36, fb: 0.6, ring: "#F8FAFC" },
  { name: "PANTHER", icon: "🐾", tag: "MYTHICAL", tagC: C.orange, loc: "NEAR CAPRI", s: 32.48, l: 34.2, fa: 0.57, fb: 0.6, ring: "#F97316" },
].map((a) => ({ ...a, s: R(a.s), l: R(a.l) }));
const OUTRO = R(35.12);
const END = (i: number) => (i + 1 < AN.length ? AN[i + 1].s : OUTRO);
const ID = (i: number) => String(i + 1).padStart(2, "0");

const Still: React.FC<{ file: string; a: number; b: number; fa: number; fb: number; t: number }> = ({ file, a, b, fa, fb, t }) => {
  if (t < a - 0.35 || t > b + 0.05) return null;
  const dur = b - a;
  const k = p(t, a, b, Easing.bezier(0.45, 0, 0.55, 1));
  const inK = p(t, a - 0.35, a + 0.15, Easing.bezier(0.6, 0, 0.3, 1));
  const sc = (H / 720) * (1.04 + 0.06 * k) * (1 + 0.25 * (1 - inK));
  const w = 1280 * sc, h = 720 * sc;
  const fx = fa + (fb - fa) * k;
  const left = Math.min(0, Math.max(W - w, W / 2 - fx * w));
  // iris-wipe entrance (circle reveal)
  const r = interpolate(inK, [0, 1], [0, 1500]);
  return (
    <AbsoluteFill style={{ overflow: "hidden", clipPath: `circle(${r}px at 50% 50%)` }}>
      <Img src={staticFile(`shadowanimals/${file}.png`)} style={{ position: "absolute", left, top: (H - h) / 2, width: w, height: h, maxWidth: "none", filter: "contrast(1.08) saturate(1.2)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.35), rgba(0,0,0,0) 20%, rgba(0,0,0,0) 55%, rgba(0,0,0,.65) 85%)" }} />
      {dur > 0 && null}
    </AbsoluteFill>
  );
};

/** scanner brackets that lock onto the animal + sweeping scan line */
const Scanner: React.FC<{ t: number; a: number; b: number; ring: string }> = ({ t, a, b, ring }) => {
  const v = vis(t, a + 0.1, b - 0.1, 0.2);
  if (v <= 0) return null;
  const lock = p(t, a + 0.1, a + 0.7, SPRING);
  const size = interpolate(lock, [0, 1], [900, 620]);
  const cx = W / 2, cy = 880;
  const scanY = ((t - a) * 900) % size;
  const locked = t > a + 0.75;
  const L = 90, th = 10;
  const corner = (x: number, y: number, rx: number, ry: number) => (
    <div style={{ position: "absolute", left: x, top: y, width: L, height: L, borderColor: locked ? ring : "#fff", borderStyle: "solid", borderWidth: `${ry < 0 ? th : 0}px ${rx > 0 ? th : 0}px ${ry > 0 ? th : 0}px ${rx < 0 ? th : 0}px`, borderRadius: 10, filter: `drop-shadow(0 0 10px ${locked ? ring : "#fff"})` }} />
  );
  const x0 = cx - size / 2, y0 = cy - size / 2;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: v * 0.95 }}>
      {corner(x0, y0, -1, -1)}{corner(x0 + size - L, y0, 1, -1)}{corner(x0, y0 + size - L, -1, 1)}{corner(x0 + size - L, y0 + size - L, 1, 1)}
      {!locked && <div style={{ position: "absolute", left: x0 + 10, width: size - 20, top: y0 + scanY, height: 6, background: `linear-gradient(90deg, transparent, ${C.cyan}, transparent)`, boxShadow: `0 0 24px ${C.cyan}` }} />}
      <div style={{ position: "absolute", left: 0, right: 0, top: y0 - 70, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "6px 20px 9px", borderRadius: 12, background: "rgba(0,0,0,.65)", border: `3px solid ${locked ? ring : C.cyan}`, ...T(32, { letterSpacing: 3, color: locked ? "#fff" : C.cyan }) }}>{locked ? "✔ IDENTIFIED" : "SCANNING" + ".".repeat(1 + (Math.floor(t * 6) % 3))}</div>
      </div>
    </div>
  );
};

/** name panel: icon badge + name + rarity, then pin drop */
const Panel: React.FC<{ t: number; i: number }> = ({ t, i }) => {
  const a = AN[i], b = END(i);
  if (t < a.s || t > b + 0.05) return null;
  const out = 1 - p(t, b - 0.2, b, IN);
  const kI = interpolate(t, [a.s + 0.15, a.s + 0.65], [0, 1], { ...CL, easing: SPRING });
  const kN = p(t, a.s + 0.3, a.s + 0.7);
  const kT = pop(t, a.s + 0.55);
  const kP = interpolate(t, [a.l, a.l + 0.5], [0, 1], { ...CL, easing: Easing.bezier(0.3, 1.5, 0.5, 1) });
  const rip = p(t, a.l + 0.2, a.l + 1.1, Easing.linear);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1235, opacity: out }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24 }}>
        <div style={{ width: 150, height: 150, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #2A2140, #0B0812)", boxShadow: `0 0 0 7px ${a.ring}, 0 0 40px ${a.ring}aa, ${SHADOW}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 90, transform: `scale(${kI}) rotate(${(1 - kI) * -180}deg)` }}>
          <span style={{ transform: `rotate(${Math.sin((t - a.s) * 3) * 6}deg)` }}>{a.icon}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 10, maxWidth: 760 }}>
          <div style={{ clipPath: `inset(0 ${(1 - kN) * 100}% 0 0)`, ...T(a.name.length > 14 ? 58 : 70, { whiteSpace: "nowrap", textShadow: STROKE }) }}>{a.name}</div>
          <div style={{ transform: `scale(${kT})`, transformOrigin: "left center", padding: "5px 18px 8px", borderRadius: 12, background: a.tagC, ...T(32, { color: C.ink, letterSpacing: 2 }) }}>{"★".repeat(a.tag === "RARE" || a.tag === "FAMOUS" ? 2 : 3)} {a.tag}</div>
        </div>
      </div>
      {t >= a.l && <div style={{ position: "absolute", left: 0, right: 0, top: 215, display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 14, padding: "12px 30px 14px 22px", borderRadius: 22, background: "linear-gradient(135deg, #0EA5E9, #16A34A)", boxShadow: SHADOW, opacity: Math.min(1, kP * 2), transform: `scale(${0.7 + 0.3 * kP})` }}>
          <div style={{ position: "relative", width: 56, height: 56 }}>
            <div style={{ position: "absolute", left: 28 - 40 * rip, top: 44 - 16 * rip, width: 80 * rip, height: 32 * rip, borderRadius: "50%", border: `4px solid rgba(255,255,255,${1 - rip})` }} />
            <div style={{ position: "absolute", left: 4, top: (1 - kP) * -120, fontSize: 48 }}>📍</div>
          </div>
          <div style={T(46, { textShadow: "0 3px 0 rgba(0,0,0,.35)" })}>{a.loc}</div>
        </div>
      </div>}
    </div>
  );
};

/** dot progress + counter at the top */
const Progress: React.FC<{ t: number }> = ({ t }) => {
  const v = p(t, AN[0].s - 0.2, AN[0].s + 0.3) * (1 - p(t, OUTRO - 0.2, OUTRO, IN));
  if (v <= 0) return null;
  const cur = AN.filter((a) => t >= a.s).length - 1;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: v }}>
      <div style={{ padding: "6px 22px 9px", borderRadius: 14, background: "rgba(10,8,16,.8)", border: `3px solid ${C.purple2}`, ...T(34, { letterSpacing: 2 }) }}>🔎 CREATURE <span style={{ color: C.yellow }}>{ID(cur)}</span>/11</div>
      <div style={{ display: "flex", gap: 10 }}>
        {AN.map((a, i) => <div key={i} style={{ width: i === cur ? 40 : 16, height: 16, borderRadius: 8, background: i <= cur ? a.ring : "rgba(255,255,255,.35)", boxShadow: i === cur ? `0 0 14px ${a.ring}` : "none" }} />)}
      </div>
    </div>
  );
};

// ---------- captions (intro/outro only) ----------
type Pg = { words: [string, number, number][]; start: number; end: number };
const PAGES: Pg[] = (() => {
  const out: Pg[] = []; let cur: [string, number, number][] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, start: cur[0][1], end: cur[cur.length - 1][2] }); cur = []; };
  for (const w of ANIMAL_WORDS) { if (cur.length && w[1] - cur[cur.length - 1][2] > 0.6) flush(); cur.push(w); if (/[.,!?]$/.test(w[0]) || cur.length >= 3) flush(); }
  flush();
  for (let i = 0; i < out.length - 1; i++) out[i].end = Math.min(out[i + 1].start, out[i].end + 0.4);
  return out;
})();
const Captions: React.FC<{ t: number }> = ({ t }) => {
  if (t > AN[0].s - 0.1 && t < OUTRO - 0.05) return null;
  const pg = PAGES.find((x) => t >= x.start - 0.05 && t < x.end);
  if (!pg || t > 36.0) return null;
  const k = p(t, pg.start - 0.05, pg.start + 0.15, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 150, right: 150, top: 1490, transform: `translateY(-50%) scale(${0.85 + 0.15 * k})`, opacity: Math.min(1, k * 2), display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px 14px" }}>
      {pg.words.map(([w, s], i) => {
        const on = t >= s && t < (pg.words[i + 1]?.[1] ?? pg.end);
        return <span key={i} style={{ padding: "2px 14px 6px", borderRadius: 16, background: on ? C.green : "transparent", boxShadow: on ? "0 6px 0 #14532D" : "none", transform: `scale(${on ? 1.08 : 1})`, ...T(66, { textTransform: "uppercase", textShadow: on ? "none" : STROKE }) }}>{w}</span>;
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

export const ShadowAnimals: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 30;
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 36.1, tapT = 37.4;
  const SFX: [number, string, number][] = [
    [0.3, "riser", 0.06], [R(1.6), "impact", 0.1], [R(3.12), "pop", 0.08], [R(4.96), "pop", 0.07],
    ...AN.flatMap((a) => [[a.s - 0.3, "whoosh", 0.07], [a.s + 0.2, "tick", 0.06], [a.s + 0.75, "ding", 0.07], [a.l, "pop", 0.07]] as [number, string, number][]),
    [OUTRO, "whoosh", 0.08], [R(35.88), "impact", 0.09], [R(37.68), "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#05070A" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      <Still file="hook" a={-1} b={AN[0].s + 0.3} fa={0.45} fb={0.55} t={t} />
      {AN.map((a, i) => <Still key={i} file={`a${ID(i)}`} a={a.s} b={END(i) + 0.3} fa={a.fa} fb={a.fb} t={t} />)}
      {t > OUTRO - 0.35 && <Still file="hook" a={OUTRO} b={ANIMALS_DURATION} fa={0.55} fb={0.45} t={t} />}

      {/* intro */}
      <PopBox t={t} a={R(1.6)} b={AN[0].s - 0.15} y={880} mode="zoom3d"><div style={T(200, { color: C.yellow, textShadow: "0 10px 0 #7A2A00, 0 18px 34px rgba(0,0,0,.7)" })}>11</div></PopBox>
      <PopBox t={t} a={R(2.08)} b={AN[0].s - 0.15} y={1060} mode="up"><Pill bg={C.green} size={50}>🐾 RARE ANIMALS</Pill></PopBox>
      <PopBox t={t} a={R(3.12)} b={AN[0].s - 0.15} y={1175} mode="up"><Pill bg={C.purple} size={50}>🦀 MYTHICAL CREATURES</Pill></PopBox>
      <PopBox t={t} a={R(4.96)} b={AN[0].s - 0.15} y={1290} mode="pop"><Pill bg="rgba(10,8,16,.9)" size={40}>📍 PLAYER-REPORTED LOCATIONS</Pill></PopBox>

      <Progress t={t} />
      {AN.map((a, i) => <Scanner key={i} t={t} a={a.s} b={END(i)} ring={a.ring} />)}
      {AN.map((_, i) => <Panel key={i} t={t} i={i} />)}

      {/* outro: icon grid + honesty note */}
      {t >= OUTRO - 0.05 && t < subAt + 0.2 && <AbsoluteFill style={{ opacity: 1 - p(t, subAt - 0.2, subAt + 0.2) }}>
        <AbsoluteFill style={{ background: "rgba(0,0,0,.45)" }} />
        <div style={{ position: "absolute", left: 110, width: 860, top: 330, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 22 }}>
          {AN.map((a, i) => {
            const k = interpolate(t, [OUTRO + i * 0.06, OUTRO + i * 0.06 + 0.45], [0, 1], { ...CL, easing: SPRING });
            return <div key={i} style={{ width: 150, height: 150, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #2A2140, #0B0812)", boxShadow: `0 0 0 6px ${a.ring}, 0 0 26px ${a.ring}99`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 84, transform: `scale(${k}) translateY(${Math.sin(t * 3 + i) * 6}px)` }}>{a.icon}</div>;
          })}
        </div>
        <PopBox t={t} a={R(35.88)} b={subAt} y={1080} mode="zoom3d"><Pill bg={C.orange} size={46}>⚠️ STILL BEING TESTED</Pill></PopBox>
        <PopBox t={t} a={R(37.68)} b={subAt} y={1200} mode="up"><Pill bg={C.purple} size={46}>💬 WHICH ONE HAVE YOU SEEN?</Pill></PopBox>
      </AbsoluteFill>}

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
      <Audio src={staticFile("shadowanimals/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
