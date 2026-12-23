/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 15 things GTA 6 never tells you — Part 1 (tips 1-8).
 * Shadow reel edit style: colour-graded gameplay, small pop-ups, Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TIPS1_WORDS as PC_WORDS } from "./shadowTipsWords";

export const TIPS1_DURATION = 39.9;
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
const SHOTS: Shot[] = [F(0, 330), F(3.92, 490), F(9.36, 50), F(13.21, 200), F(17.13, 420), F(20.6, 450), F(24.3, 1050), F(29.21, 40), F(32.75, 400), F(35.96, 1200), F(37.58, 140)];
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
  if (!pg || t > 37.5) return null;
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
/** 8-dot progress bar */
const Progress: React.FC<{ t: number }> = ({ t }) => {
  const starts = [3.92, 9.36, 13.21, 17.13, 20.6, 24.3, 29.21, 32.75];
  if (t < 3.9 || t > 35.9) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", justifyContent: "center", gap: 14, opacity: p(t, 3.9, 4.2) * (1 - p(t, 35.6, 35.9)) }}>
      {starts.map((s, i) => <div key={i} style={{ width: t >= s ? 58 : 34, height: 14, borderRadius: 7, background: t >= s ? PINK : "rgba(255,255,255,.45)", boxShadow: t >= s ? `0 0 10px ${PINK}` : "none" }} />)}
    </div>
  );
};

export const ShadowTips1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 37.58, tapT = 38.9;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.11], [2.72, "ding", 0.08],
    [3.92, "pop", 0.08], [6.7, "tick", 0.1], [7.7, "tick", 0.1],
    [9.36, "pop", 0.08], [10.5, "tick", 0.1], [10.7, "tick", 0.1],
    [13.21, "pop", 0.08], [14.2, "tick", 0.1],
    [17.13, "pop", 0.08], [17.7, "tick", 0.1], [17.9, "tick", 0.1],
    [20.6, "pop", 0.08], [21.6, "tick", 0.1], [21.95, "tick", 0.1],
    [24.3, "pop", 0.08], [25.2, "tick", 0.1], [26.0, "ding", 0.08],
    [29.21, "pop", 0.08], [31.4, "ding", 0.08],
    [32.75, "pop", 0.08], [34.1, "impact", 0.09],
    [36.0, "impact", 0.1],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : TIPS1_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}
      <Progress t={t} />

      {/* 0-3.8 title */}
      <PopBox t={t} a={0.1} b={3.8} y={520} mode="zoom3d"><div style={{ textAlign: "center" }}>
        <div style={T(118, { color: "#fff", textShadow: STROKE })}>8 THINGS</div>
        <div style={{ display: "inline-block", marginTop: 10, padding: "6px 26px 12px", borderRadius: 18, background: PINK, boxShadow: SHADOW, ...T(100) }}>GTA 6</div>
        <div style={{ marginTop: 10, ...T(70, { color: C.yellow, textShadow: STROKE }) }}>NEVER TELLS YOU</div>
      </div></PopBox>
      <Stamp t={t} at={2.72} b={3.8} y={940} text="PART 1" color={C.yellow} size={84} />

      {/* 1 push flipped cars */}
      <TipHead t={t} a={3.92} b={9.25} n={1} icon="🚗" title="PUSH FLIPPED CARS" />
      <Row t={t} a={6.7} b={9.25}><Btn kind="L3" t={t} at={6.7} /><Plus t={t} at={7.6} /><Btn kind="square" label="HOLD" t={t} at={7.7} press /></Row>
      {/* 2 keep engine running */}
      <TipHead t={t} a={9.36} b={13.1} n={2} icon="🔑" title="KEEP ENGINE RUNNING" />
      <Row t={t} a={10.5} b={13.1}><Btn kind="triangle" label="TAP x2" t={t} at={10.5} press /><Plus t={t} at={11.6} txt="ON EXIT" /></Row>
      {/* 3 vehicle menu */}
      <TipHead t={t} a={13.21} b={17.02} n={3} icon="🎛️" title="VEHICLE CONTROL MENU" />
      <Row t={t} a={14.2} b={17.02}><Btn kind="left" label="HOLD" t={t} at={14.2} press /></Row>
      {/* 4 radio */}
      <TipHead t={t} a={17.13} b={20.5} n={4} icon="📻" title="QUICK RADIO TOGGLE" />
      <Row t={t} a={17.7} b={20.5}><Btn kind="left" label="TAP x2" t={t} at={17.7} press /><Plus t={t} at={19.2} txt="ON / OFF" /></Row>
      {/* 5 indicators */}
      <TipHead t={t} a={20.6} b={24.2} n={5} icon="🚦" title="USE INDICATORS" />
      <Row t={t} a={21.6} b={24.2}><Btn kind="left" label="LEFT" t={t} at={21.6} press /><Plus t={t} at={21.8} txt="OR" /><Btn kind="right" label="RIGHT" t={t} at={21.95} press /></Row>
      {/* 6 focus */}
      <TipHead t={t} a={24.3} b={29.1} n={6} icon="🔭" title="FOCUS FINDS ACTIVITIES" />
      <Row t={t} a={25.2} b={29.1}><Btn kind="L3" t={t} at={25.2} /><Plus t={t} at={25.8} /><Btn kind="R3" t={t} at={26.0} /></Row>
      {/* 7 enterable buildings */}
      <TipHead t={t} a={29.21} b={32.65} n={7} icon="🏢" title="ENTERABLE BUILDINGS" />
      <Row t={t} a={30.1} b={32.65}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "18px 30px", borderRadius: 24, background: "rgba(10,8,16,.9)", boxShadow: SHADOW, transform: `scale(${pop(t, 30.1)})` }}>
          <div style={{ width: 90, height: 90, borderRadius: 10, background: "#1F3A8A", border: "5px solid #fff", boxShadow: `0 0 ${20 + 12 * Math.sin(t * 6)}px #3B82F6` }} />
          <div style={T(52)}>= GO INSIDE</div>
        </div>
      </Row>
      {/* 8 alarmed doors */}
      <TipHead t={t} a={32.75} b={35.85} n={8} icon="🚪" title="SPOT ALARMED DOORS" />
      <Row t={t} a={33.5} b={35.85}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "18px 30px", borderRadius: 24, background: "rgba(10,8,16,.9)", boxShadow: `0 0 ${30 + 25 * Math.abs(Math.sin(t * 7))}px rgba(229,36,59,.9), ${SHADOW}`, transform: `scale(${pop(t, 33.5)})` }}>
          <div style={{ fontSize: 70 }}>🚨</div><div style={T(52, { color: "#FF4D5E" })}>RED = ALARM</div>
        </div>
      </Row>
      {/* part 2 teaser */}
      <PopBox t={t} a={36.0} b={37.5} y={470} mode="zoom3d"><Pill bg={PINK} size={74}>PART 2 SOON 🔜</Pill></PopBox>
      <PopBox t={t} a={36.4} b={37.5} y={610} mode="up"><Pill bg="rgba(10,8,16,.9)" size={44}>TIPS 9-15 👀</Pill></PopBox>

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
      <Audio src={staticFile("shadowtips/vo1.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
