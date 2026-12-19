/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 15 things GTA 6 never tells you — Part 2 (tips 9-15).
 * Shadow reel edit style: colour-graded gameplay, small pop-ups, Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TIPS2_WORDS as PC_WORDS } from "./shadowTipsWords";

export const TIPS2_DURATION = 37.2;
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
const SHOTS: Shot[] = [F(0, 1090), F(4.48, 1254), F(8.44, 800), F(13.16, 460), TR(15.1, 117.9), F(16.5, 466), F(17.12, 25), F(20.36, 20), F(24.64, 1340), F(28.68, 900), F(33.28, 1320), F(34.88, 1080)];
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

// ---------- captions (purple/white, ~75 %) ----------
type Page = { words: [string, number, number][]; start: number; end: number };
const PAGES: Page[] = (() => {
  const out: Page[] = []; let cur: [string, number, number][] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, start: cur[0][1], end: cur[cur.length - 1][2] }); cur = []; };
  for (const w of PC_WORDS) { if (cur.length && w[1] - cur[cur.length - 1][2] > 0.6) flush(); cur.push(w); if (/[.,!?]$/.test(w[0]) || cur.length >= 3) flush(); }
  flush();
  for (let i = 0; i < out.length - 1; i++) out[i].end = Math.min(out[i + 1].start, out[i].end + 0.4);
  return out;
})();
const Captions: React.FC<{ t: number }> = ({ t }) => {
  const pg = PAGES.find((x) => t >= x.start - 0.05 && t < x.end);
  if (!pg || t > 34.8) return null;
  const k = p(t, pg.start - 0.05, pg.start + 0.15, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 150, right: 150, top: 1480, transform: `translateY(-50%) scale(${0.85 + 0.15 * k})`, opacity: Math.min(1, k * 2), display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px 14px" }}>
      {pg.words.map(([w, s], i) => {
        const on = t >= s && t < (pg.words[i + 1]?.[1] ?? pg.end);
        return <span key={i} style={{ padding: "2px 14px 6px", borderRadius: 16, background: on ? C.purple : "transparent", boxShadow: on ? "0 6px 0 #4A0F99" : "none", transform: `scale(${on ? 1.08 : 1})`, ...T(70, { textTransform: "uppercase", textShadow: on ? "none" : STROKE }) }}>{w.replace("...", "")}</span>;
      })}
    </div>
  );
};


/** same calm circle motion as CircleLogo, but with an emoji / text inside */
const EmojiCircle: React.FC<{ t: number; a: number; b: number; size: number; x: number; y: number; bg: string; ring: string; children: React.ReactNode }> = ({ t, a, b, size, x, y, bg, ring, children }) => {
  if (t < a - 0.05 || t > b + 0.05) return null;
  const k = interpolate(t, [a, a + 0.5], [0, 1], { ...CL, easing: Easing.bezier(0.3, 1.25, 0.5, 1) });
  const outK = p(t, b - 0.5, b, IN);
  const holdA = a + 0.5, holdB = b - 0.5;
  const tilt = holdB - holdA > 0.3 ? interpolate(t, [holdA, holdA + (holdB - holdA) * 0.45, holdB], [0, -7, 6], { ...CL, easing: Easing.bezier(0.45, 0, 0.55, 1) }) : 0;
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, opacity: Math.min(1, k * 1.4) * (1 - outK) }}>
      <div style={{ width: size, height: size, borderRadius: "50%", background: bg, boxShadow: `0 0 0 ${Math.round(size * 0.035)}px ${ring}, 0 0 ${size * 0.25}px ${ring}aa, ${SHADOW}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.5, transform: `translateY(${outK * 380}px) scale(${0.5 + 0.5 * k}) rotateZ(${tilt}deg)` }}>{children}</div>
    </div>
  );
};


const PINK = "#FF2E88";
// ---------- PS5 button graphics ----------
const Btn: React.FC<{ kind: "square" | "triangle" | "L3" | "R3" | "left" | "right"; label?: string; t: number; at: number; press?: boolean }> = ({ kind, label, t, at, press }) => {
  const k = pop(t, at);
  const tap = press ? Math.max(0, Math.sin(Math.max(0, t - at - 0.4) * 9)) : 0;
  const sz = 150;
  let inner: React.ReactNode;
  if (kind === "square") inner = <div style={{ width: 62, height: 62, border: "9px solid #F28AC0", borderRadius: 6 }} />;
  else if (kind === "triangle") inner = <svg width="84" height="76" viewBox="0 0 84 76"><polygon points="42,6 79,70 5,70" fill="none" stroke="#3DDBB4" strokeWidth="9" strokeLinejoin="round" /></svg>;
  else if (kind === "L3" || kind === "R3") inner = <div style={{ width: 104, height: 104, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #4a4a55, #18181d)", boxShadow: "inset 0 0 0 6px #2c2c33", display: "flex", alignItems: "center", justifyContent: "center", ...T(40) }}>{kind}</div>;
  else inner = (
    <div style={{ position: "relative", width: 120, height: 120 }}>
      {["up", "down", "left", "right"].map((d) => {
        const on = d === kind;
        const pos: React.CSSProperties = d === "up" ? { left: 40, top: 0 } : d === "down" ? { left: 40, top: 80 } : d === "left" ? { left: 0, top: 40 } : { left: 80, top: 40 };
        return <div key={d} style={{ position: "absolute", width: 40, height: 40, borderRadius: 6, background: on ? PINK : "#3a3a44", boxShadow: on ? `0 0 18px ${PINK}` : "none", ...pos }} />;
      })}
      <div style={{ position: "absolute", left: 40, top: 40, width: 40, height: 40, background: "#3a3a44" }} />
    </div>
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: t > at ? 1 : 0, transform: `scale(${(0.4 + 0.6 * k) * (1 - 0.1 * tap)})` }}>
      <div style={{ width: sz, height: sz, borderRadius: "50%", background: "radial-gradient(circle at 40% 30%, #2e2e36, #0b0b0f)", boxShadow: `0 0 0 5px rgba(255,255,255,.85), ${SHADOW}`, display: "flex", alignItems: "center", justifyContent: "center" }}>{inner}</div>
      {label && <div style={{ padding: "4px 16px 8px", borderRadius: 12, background: PINK, ...T(34) }}>{label}</div>}
    </div>
  );
};
const Plus: React.FC<{ t: number; at: number; txt?: string }> = ({ t, at, txt = "+" }) => <div style={{ opacity: t > at ? 1 : 0, transform: `scale(${pop(t, at)})`, alignSelf: "center", marginBottom: 40, ...T(txt === "+" ? 80 : 44, { textShadow: STROKE }) }}>{txt}</div>;

/** numbered tip header: big number badge + title */
const TipHead: React.FC<{ t: number; a: number; b: number; n: number; icon: string; title: string }> = ({ t, a, b, n, icon, title }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = pop(t, a);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: v }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, transform: `perspective(900px) rotateY(${(1 - k) * 70}deg) scale(${0.4 + 0.6 * k})` }}>
        <div style={{ width: 120, height: 120, borderRadius: "50%", background: PINK, boxShadow: `0 0 0 6px #fff, 0 0 40px ${PINK}, ${SHADOW}`, display: "flex", alignItems: "center", justifyContent: "center", ...T(76) }}>{n}</div>
        <div style={{ fontSize: 96, filter: "drop-shadow(0 8px 14px rgba(0,0,0,.7))" }}>{icon}</div>
      </div>
      <div style={{ transform: `translateY(${(1 - p(t, a + 0.1, a + 0.45)) * 120}px)`, opacity: p(t, a + 0.1, a + 0.3) }}><Pill bg="rgba(10,8,16,.92)" size={58}>{title}</Pill></div>
    </div>
  );
};
const Row: React.FC<{ t: number; a: number; b: number; y?: number; children: React.ReactNode }> = ({ t, a, b, y = 720, children }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  return <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "flex-start", gap: 26, opacity: v }}>{children}</div>;
};
/** 7-dot progress bar (tips 9-15) */
const STARTS = [4.48, 8.44, 13.16, 17.12, 20.36, 24.64, 28.68];
const Progress: React.FC<{ t: number }> = ({ t }) => {
  if (t < 4.4 || t > 33.2) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", justifyContent: "center", gap: 14, opacity: p(t, 4.4, 4.7) * (1 - p(t, 32.9, 33.2)) }}>
      {STARTS.map((s, i) => <div key={i} style={{ width: t >= s ? 58 : 34, height: 14, borderRadius: 7, background: t >= s ? PINK : "rgba(255,255,255,.45)", boxShadow: t >= s ? `0 0 10px ${PINK}` : "none" }} />)}
    </div>
  );
};
/** dark rounded chip that pops in */
const Chip: React.FC<{ t: number; at: number; children: React.ReactNode; glow?: string }> = ({ t, at, children, glow }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "18px 30px", borderRadius: 24, background: "rgba(10,8,16,.9)", boxShadow: glow ? `0 0 ${26 + 16 * Math.abs(Math.sin(t * 5))}px ${glow}, ${SHADOW}` : SHADOW, opacity: t > at ? 1 : 0, transform: `scale(${pop(t, at)})`, whiteSpace: "nowrap", ...T(50) }}>{children}</div>
);
/** settings toggle row */
const Toggle: React.FC<{ t: number; at: number; label: string }> = ({ t, at, label }) => {
  const on = p(t, at, at + 0.25);
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 30, width: 760, padding: "20px 30px", borderRadius: 22, background: "rgba(10,8,16,.9)", boxShadow: SHADOW, opacity: p(t, at - 0.5, at - 0.3), transform: `translateX(${(1 - p(t, at - 0.5, at - 0.2)) * 300}px)` }}>
      <div style={T(44)}>{label}</div>
      <div style={{ width: 120, height: 64, borderRadius: 32, background: on > 0.5 ? "#22C55E" : "#555", position: "relative", boxShadow: on > 0.5 ? "0 0 20px #22C55E" : "none" }}>
        <div style={{ position: "absolute", top: 6, left: 6 + on * 56, width: 52, height: 52, borderRadius: "50%", background: "#fff" }} />
      </div>
    </div>
  );
};

export const ShadowTips2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 34.88, tapT = 36.2;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.15, "impact", 0.11], [3.52, "ding", 0.08],
    [4.48, "pop", 0.08], [5.6, "tick", 0.1], [5.8, "tick", 0.1],
    [8.44, "pop", 0.08], [10.08, "pop", 0.07], [11.04, "ding", 0.08],
    [13.16, "pop", 0.08], [14.16, "pop", 0.07], [15.12, "impact", 0.12], [16.12, "ding", 0.08],
    [17.12, "pop", 0.08], [18.6, "pop", 0.07], [19.6, "pop", 0.07],
    [20.36, "pop", 0.08], [21.6, "pop", 0.07], [22.48, "pop", 0.07], [23.6, "ding", 0.08],
    [24.64, "pop", 0.08], [25.7, "ding", 0.08], [27.0, "impact", 0.09],
    [28.68, "pop", 0.08], [30.3, "tick", 0.1], [31.9, "tick", 0.1],
    [33.3, "impact", 0.1],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const stars = 5 - Math.floor(p(t, 22.5, 24.2, Easing.linear) * 5);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : TIPS2_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}
      <Progress t={t} />

      {/* 0-4.4 title */}
      <PopBox t={t} a={0.15} b={4.35} y={520} mode="zoom3d"><div style={{ textAlign: "center" }}>
        <div style={T(112, { color: "#fff", textShadow: STROKE })}>7 MORE THINGS</div>
        <div style={{ display: "inline-block", marginTop: 10, padding: "6px 26px 12px", borderRadius: 18, background: PINK, boxShadow: SHADOW, ...T(100) }}>GTA 6</div>
        <div style={{ marginTop: 10, ...T(70, { color: C.yellow, textShadow: STROKE }) }}>NEVER TELLS YOU</div>
      </div></PopBox>
      <Stamp t={t} at={3.52} b={4.35} y={940} text="PART 2" color={C.yellow} size={84} />

      {/* 9 swim faster */}
      <TipHead t={t} a={4.48} b={8.35} n={9} icon="🏊" title="SWIM FASTER" />
      <Row t={t} a={5.6} b={8.35}><Btn kind="L3" label="CLICK" t={t} at={5.6} press /><Plus t={t} at={6.5} txt="WHILE SWIMMING" /></Row>
      {/* 10 headphones */}
      <TipHead t={t} a={8.44} b={13.05} n={10} icon="🎧" title="PLAY MUSIC ON FOOT" />
      <Row t={t} a={10.08} b={13.05}><Chip t={t} at={10.08}>🛒 ZEKE'S GADGETS</Chip></Row>
      <Row t={t} a={11.04} b={13.05} y={880}><Chip t={t} at={11.04} glow="rgba(255,46,136,.7)"><span style={{ display: "inline-block", transform: `translateY(${Math.sin(t * 10) * 6}px)` }}>🎵</span> MUSIC ANYWHERE</Chip></Row>
      {/* 11 safes */}
      <TipHead t={t} a={13.16} b={17.0} n={11} icon="💣" title="OPEN SAFES" />
      <Row t={t} a={14.16} b={17.0}><Chip t={t} at={14.16}>🔐 NO CODE?</Chip></Row>
      <Row t={t} a={15.12} b={17.0} y={880}><Chip t={t} at={15.12} glow="rgba(255,160,40,.8)">💣 GRENADE = 🔓 OPEN</Chip></Row>
      {/* 12 spare outfit */}
      <TipHead t={t} a={17.12} b={20.25} n={12} icon="👕" title="KEEP A SPARE OUTFIT" />
      <Row t={t} a={18.6} b={20.25}><Chip t={t} at={18.6}>👕 <span style={{ color: PINK }}>➜</span> 🚗 TRUNK</Chip></Row>
      {/* 13 police heat */}
      <TipHead t={t} a={20.36} b={24.55} n={13} icon="🚨" title="LOSE POLICE HEAT" />
      <Row t={t} a={21.6} b={24.55}><Chip t={t} at={21.6}>👕 CHANGE</Chip><Chip t={t} at={22.48}>🚗 CHANGE</Chip></Row>
      <Row t={t} a={22.4} b={24.55} y={880}><div style={{ display: "flex", gap: 10, padding: "14px 26px", borderRadius: 22, background: "rgba(10,8,16,.85)", boxShadow: SHADOW }}>
        {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ fontSize: 72, opacity: i < stars ? 1 : 0.18, filter: i < stars ? "drop-shadow(0 0 10px #FFD400)" : "grayscale(1)", transform: `scale(${i < stars ? 1 : 0.8})` }}>⭐</span>)}
      </div></Row>
      {/* 14 backup saves */}
      <TipHead t={t} a={24.64} b={28.55} n={14} icon="💾" title="MAKE BACKUP SAVES" />
      <Row t={t} a={25.7} b={28.55}><Chip t={t} at={25.7}>💾 SAVE 1 · SAVE 2</Chip></Row>
      <Row t={t} a={27.0} b={28.55} y={880}><Chip t={t} at={27.0} glow="rgba(229,36,59,.8)"><span style={{ color: "#FF4D5E" }}>⚠ SOME MISSIONS = NO REPLAY</span></Chip></Row>
      {/* 15 easy mode */}
      <TipHead t={t} a={28.68} b={33.2} n={15} icon="⚙️" title="EASY MODE OPTIONS" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 720, display: "flex", flexDirection: "column", alignItems: "center", gap: 20, opacity: vis(t, 29.6, 33.2) }}>
        <Toggle t={t} at={30.3} label="Accessible Combat" />
        <Toggle t={t} at={31.9} label="Reduced Vehicle Damage" />
      </div>
      {/* 33.28 all 15 */}
      <PopBox t={t} a={33.3} b={34.85} y={600} mode="zoom3d"><Pill bg={PINK} size={70}>KNEW ALL 15? 🤔</Pill></PopBox>
      <PopBox t={t} a={33.7} b={34.85} y={760} mode="up"><Pill bg="rgba(10,8,16,.9)" size={44}>COMMENT YOUR SCORE 👇</Pill></PopBox>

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
      <Audio src={staticFile("shadowtips/vo2.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
