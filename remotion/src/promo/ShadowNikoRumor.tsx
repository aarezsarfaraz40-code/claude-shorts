/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps, ~38.4 s): "Niko Bellic in GTA 6? The 3-character episodes rumour".
 * Framed honestly as an UNCONFIRMED rumour + what is real (Rockstar's 3-protagonist comment, player_three files).
 * Shadow reel edit style (see ShadowPcCrack): clean colour-graded gameplay (incl. GTA IV footage for Niko),
 * small pop-ups on top, calm circular character images, Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { NIKO_WORDS as PC_WORDS } from "./shadowNikoWords";

export const NIKOR_DURATION = 38.4;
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
const G4 = (at: number, src: number, fx = 0.5): Shot => ({ at, file: "nikodoc/gta4.mp4", src, fx, srcW: 1280, srcH: 720 });
const SHOTS: Shot[] = [G4(0, 213, 0.5), F(2.85, 120, 0.5), F(5.1, 435, 0.5), G4(8.9, 36, 0.5), G4(11.7, 12, 0.5), F(14.55, 360, 0.5), G4(18.1, 100, 0.5), F(20.0, 840, 0.5), F(24.0, 960, 0.5), F(28.9, 1020, 0.5), G4(31.8, 228, 0.5), F(34.15, 720, 0.5)];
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
  if (!pg || t > 34.15) return null;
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

/** a name label under a circle at a given x */
const Label: React.FC<{ t: number; a: number; b: number; x: number; y: number; bg: string; children: React.ReactNode }> = ({ t, a, b, x, y, bg, children }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  return <div style={{ position: "absolute", left: x - 300, width: 600, top: y, display: "flex", justifyContent: "center", opacity: v, transform: `translateY(${-50 + (1 - p(t, a, a + 0.35)) * 60}%)` }}><Pill bg={bg} size={40}>{children}</Pill></div>;
};
/** dark file-browser window revealing "player_three" */
const FileWin: React.FC<{ t: number; a: number; hit: number; b: number; y: number }> = ({ t, a, hit, b, y }) => {
  const rows = ["player_one  (Jason)", "player_two  (Lucia)", "player_three  ???"];
  return (
    <PopBox t={t} a={a} b={b} y={y} mode="zoom3d">
      <div style={{ width: 700, borderRadius: 18, overflow: "hidden", background: "rgba(13,17,23,.95)", boxShadow: SHADOW, border: "3px solid #30363d" }}>
        <div style={{ background: "#161b22", padding: "12px 20px", ...T(26, { color: "#8b949e", fontWeight: 700 }) }}>📂 gta6 / characters /</div>
        {rows.map((r, i) => {
          const on = i === 2 && t >= hit;
          return <div key={r} style={{ padding: "16px 24px", borderTop: "2px solid #21262d", background: on ? `rgba(255,212,0,${0.25 + 0.1 * Math.sin(t * 8)})` : "transparent", opacity: p(t, a + 0.2 + i * 0.25, a + 0.45 + i * 0.25), ...T(36, { color: on ? C.yellow : "#e6edf3", fontWeight: 800, fontFamily: "monospace" }) }}>{on ? "🔓 " : "📄 "}{r}</div>;
        })}
      </div>
    </PopBox>
  );
};

export const ShadowNikoRumor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 34.2, tapT = 35.9;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.24, "pop", 0.08], [1.6, "pop", 0.07], [3.04, "glitch", 0.07], [4.12, "pop", 0.07], [5.12, "pop", 0.06], [5.36, "pop", 0.06], [5.6, "pop", 0.06], [6.8, "pop", 0.07], [7.72, "impact", 0.1],
    [10.4, "pop", 0.07], [11.76, "pop", 0.07], [13.04, "impact", 0.09], [13.44, "pop", 0.07],
    [15.56, "pop", 0.07], [16.8, "pop", 0.07], [18.24, "pop", 0.07], [18.72, "pop", 0.07],
    [20.32, "whoosh", 0.08], [21.44, "pop", 0.07], [22.32, "impact", 0.1], [24.24, "ding", 0.07], [25.3, "pop", 0.07], [27.64, "impact", 0.08],
    [28.96, "whoosh", 0.07], [30.0, "tick", 0.1], [30.35, "ding", 0.07], [31.9, "pop", 0.07], [32.44, "pop", 0.07], [33.36, "pop", 0.07],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const nikoRing = "#F59E0B";
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : NIKOR_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}

      {/* 0-2.85 hook: Niko in GTA 6? */}
      <CircleLogo t={t} a={0.24} b={2.8} src="nikodoc/niko6.jpg" size={420} x={W / 2} y={700} bg="#000" ring={nikoRing} cover />
      <PopBox t={t} a={0.7} b={2.8} y={990} mode="up"><Pill bg="#111" size={56}>NIKO BELLIC</Pill></PopBox>
      <PopBox t={t} a={1.6} b={2.8} y={1130} mode="zoom3d"><div style={T(90, { color: C.yellow, textShadow: STROKE })}>IN GTA 6?</div></PopBox>
      {/* 2.85-8.9 rumour: 3 new playable characters, story episodes, 2027 */}
      <PopBox t={t} a={3.04} b={8.85} y={430} mode="flash"><Pill bg={C.red} size={54}>⚠️ VIRAL RUMOR</Pill></PopBox>
      <CircleLogo t={t} a={4.12} b={5.05} src="shadow3/rockstar_yellow.png" size={220} x={W / 2} y={660} bg="#FCAF17" ring="#FFE680" pad={0.13} />
      {[-260, 0, 260].map((dx, i) => <EmojiCircle key={dx} t={t} a={5.12 + i * 0.24} b={8.85} size={210} x={W / 2 + dx} y={680} bg="rgba(15,10,25,.92)" ring={C.purple2}>❓</EmojiCircle>)}
      <PopBox t={t} a={5.6} b={8.85} y={880} mode="up"><Pill bg={C.purple} size={48}>3 NEW PLAYABLE CHARACTERS</Pill></PopBox>
      <PopBox t={t} a={6.8} b={8.85} y={1010} mode="pop"><Pill bg="rgba(10,8,16,.9)" size={46}>📺 STORY EPISODES</Pill></PopBox>
      <PopBox t={t} a={7.72} b={8.85} y={1170} mode="zoom3d"><div style={T(120, { color: C.yellow, textShadow: "0 8px 0 #7A2A00, 0 16px 30px rgba(0,0,0,.6)" })}>2027</div></PopBox>
      {/* 8.9-14.55 episode 1: Niko, Albanian mob, hit on Giorgio Gallo */}
      <PopBox t={t} a={9.1} b={14.5} y={430} mode="up"><Pill bg="rgba(10,8,16,.9)" size={44}>EPISODE 1 (rumored)</Pill></PopBox>
      <CircleLogo t={t} a={10.4} b={14.5} src="nikodoc/niko4.jpg" size={300} x={W / 2 - 200} y={720} bg="#000" ring={nikoRing} cover />
      <Label t={t} a={10.5} b={14.5} x={W / 2 - 200} y={930} bg="#B45309">NIKO</Label>
      <PopBox t={t} a={11.76} b={14.5} y={1070} mode="pop"><Pill bg={C.red} size={46}>🦅 ALBANIAN MOB ORDERED THE HIT</Pill></PopBox>
      <PopBox t={t} a={12.9} b={14.5} y={720} mode="zoom3d"><div style={{ fontSize: 100, filter: "drop-shadow(0 8px 14px rgba(0,0,0,.7))" }}>🎯</div></PopBox>
      <CircleLogo t={t} a={13.44} b={14.5} src="nikodoc/giorgio.jpg" size={300} x={W / 2 + 200} y={720} bg="#000" ring={C.red} cover />
      <Label t={t} a={13.5} b={14.5} x={W / 2 + 200} y={930} bg="#991B1B">GIORGIO GALLO</Label>
      {/* 14.55-20 each episode */}
      {([["🎮", "15 MISSIONS", 15.56], ["🏠", "NEW SAFEHOUSES", 16.8], ["🔗", "TIES TO JASON & LUCIA", 18.24]] as [string, string, number][]).map(([e, l, a], i) => {
        if (t < a || t > 19.95) return null;
        const k = pop(t, a);
        return <div key={l} style={{ position: "absolute", left: 0, right: 0, top: 500 + i * 150, display: "flex", justifyContent: "center", transform: `translateX(${(1 - p(t, a, a + 0.35)) * (i % 2 ? 300 : -300)}px) scale(${0.6 + 0.4 * k})`, opacity: Math.min(1, k * 1.5) * (1 - p(t, 19.6, 19.95, IN)) }}><Pill bg="rgba(10,8,16,.9)" size={46}>{e} {l}</Pill></div>;
      })}
      <CircleLogo t={t} a={18.3} b={19.95} src="shadowupd/jason_c.jpg" size={190} x={W / 2 - 120} y={1030} bg="#000" ring="#FFD400" cover />
      <CircleLogo t={t} a={18.72} b={19.95} src="shadowupd/lucia_c.jpg" size={190} x={W / 2 + 120} y={1030} bg="#000" ring="#FF3D8B" cover />
      {/* 20-24 the truth: not confirmed */}
      <PopBox t={t} a={20.32} b={23.9} y={480} mode="flash"><Pill bg={C.purple} size={60}>🤔 THE TRUTH</Pill></PopBox>
      <CircleLogo t={t} a={21.44} b={23.9} src="shadow3/rockstar_yellow.png" size={280} x={W / 2} y={760} bg="#FCAF17" ring="#FFE680" pad={0.13} />
      <Stamp t={t} at={22.32} b={23.9} y={1040} text="NOT CONFIRMED" size={70} />
      {/* 24-31.8 what is real */}
      <PopBox t={t} a={24.24} b={28.85} y={460} mode="up"><Pill bg={C.green} size={54}>✅ WHAT'S REAL</Pill></PopBox>
      <PopBox t={t} a={25.3} b={28.85} y={620} mode="pop"><Pill bg="rgba(10,8,16,.9)" size={42}>Rockstar: GTA 6 first started with</Pill></PopBox>
      <PopBox t={t} a={27.64} b={28.85} y={800} mode="zoom3d"><div style={{ textAlign: "center" }}><div style={{ fontSize: 110, letterSpacing: 6, filter: "drop-shadow(0 10px 16px rgba(0,0,0,.7))" }}>🧍🧍‍♀️🧍</div><div style={T(80, { color: C.yellow, textShadow: STROKE })}>3 PROTAGONISTS</div></div></PopBox>
      <PopBox t={t} a={28.96} b={31.75} y={460} mode="up"><Pill bg="rgba(10,8,16,.9)" size={44}>⛏️ DATAMINERS FOUND</Pill></PopBox>
      <FileWin t={t} a={29.1} hit={30.0} b={31.75} y={760} />
      {/* 31.8-34.15 would you play as Niko again? */}
      <CircleLogo t={t} a={32.0} b={34.1} src="nikodoc/niko_art.jpg" size={320} x={W / 2} y={640} bg="#fff" ring={nikoRing} cover />
      <PopBox t={t} a={31.9} b={34.1} y={900} mode="up"><Pill bg={C.purple} size={50}>🎮 PLAY AS NIKO AGAIN?</Pill></PopBox>
      <PopBox t={t} a={33.36} b={34.1} y={1030} mode="pop"><Pill bg="rgba(10,8,16,.9)" size={46}>💬 COMMENT BELOW</Pill></PopBox>
      {/* 34.2+ subscribe */}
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
      <Audio src={staticFile("shadowniko/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
