/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): "Only 1 in 10 players finished Chapter 4" (trophy data).
 * Shadow reel edit style: colour-graded gameplay, small pop-ups, calm circle images, Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CH4_WORDS as PC_WORDS } from "./shadowCh4Words";

export const CH4_DURATION = 35.2;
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
const SHOTS: Shot[] = [F(0, 110), F(2.88, 270), F(6.4, 175), F(10.0, 15), F(13.48, 300), F(15.44, 1235), F(19.0, 615), F(22.0, 395), F(24.92, 950), TR(27.6, 9), F(32.0, 1185)];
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
  if (!pg || t > 31.95) return null;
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
/** horizontal progress bar with a counting % */
const Bar: React.FC<{ t: number; a: number; b: number; y: number; label: string; pct: number; color: string }> = ({ t, a, b, y, label, pct, color }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a + 0.2, a + 1.2);
  return (
    <div style={{ position: "absolute", left: 140, right: 140, top: y, opacity: v, transform: `translateX(${(1 - p(t, a, a + 0.35)) * -200}px)` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 10 }}>
        <div style={{ padding: "6px 20px", borderRadius: 14, background: color, ...T(42) }}>{label}</div>
        <div style={T(76, { color: C.yellow, textShadow: STROKE })}>{Math.round(pct * k)}%</div>
      </div>
      <div style={{ height: 46, borderRadius: 24, background: "rgba(10,8,16,.85)", border: "3px solid rgba(255,255,255,.25)", overflow: "hidden", boxShadow: SHADOW }}>
        <div style={{ width: `${pct * k}%`, height: "100%", borderRadius: 24, background: `linear-gradient(90deg, ${color}, #fff)` }} />
      </div>
    </div>
  );
};

export const ShadowCh4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 32.0, tapT = 33.5;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.2, "pop", 0.08], [1.7, "impact", 0.09], [3.0, "pop", 0.07], [4.0, "ding", 0.08], [5.2, "pop", 0.07],
    [6.5, "pop", 0.07], [8.5, "pop", 0.07], [10.4, "pop", 0.07], [13.6, "impact", 0.09], [15.6, "impact", 0.09],
    [19.3, "pop", 0.07], [20.96, "pop", 0.07], [22.0, "pop", 0.07], [23.5, "impact", 0.1], [25.1, "ding", 0.08],
    [27.7, "pop", 0.07], [28.7, "pop", 0.07], [30.1, "pop", 0.07], [31.3, "pop", 0.07],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : CH4_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}

      {/* 0-2.85 out for 2+ weeks */}
      <PopBox t={t} a={0.2} b={2.8} y={640} mode="up"><Pill bg="rgba(10,8,16,.9)" size={50}>🎮 GTA 6 OUT FOR</Pill></PopBox>
      <PopBox t={t} a={1.7} b={2.8} y={820} mode="zoom3d"><div style={T(120, { color: C.yellow, textShadow: "0 8px 0 #7A2A00, 0 16px 30px rgba(0,0,0,.6)" })}>2+ WEEKS</div></PopBox>
      {/* 2.88-6.3 only 1 in 10 */}
      <PopBox t={t} a={3.0} b={6.3} y={520} mode="flash"><Pill bg={C.red} size={56}>😱 ONLY</Pill></PopBox>
      <PopBox t={t} a={3.6} b={6.3} y={700} mode="zoom3d"><div style={T(150, { color: "#fff", textShadow: STROKE })}>1 IN 10</div></PopBox>
      {Array.from({ length: 10 }).map((_, i) => {
        const a = 4.0 + i * 0.05;
        if (t < a || t > 6.3) return null;
        const on = i === 0;
        return <div key={i} style={{ position: "absolute", top: 860, left: W / 2 - 440 + i * 88, width: 80, textAlign: "center", fontSize: 72, opacity: (on ? 1 : 0.35) * (1 - p(t, 6.0, 6.3, IN)), filter: on ? "drop-shadow(0 0 14px #22C55E)" : "grayscale(1)", transform: `scale(${pop(t, a)})` }}>{on ? "🏆" : "🧍"}</div>;
      })}
      <PopBox t={t} a={5.2} b={6.3} y={1080} mode="pop"><Pill bg={C.purple} size={52}>FINISHED CHAPTER 4</Pill></PopBox>
      {/* 6.4-13.4 trophy data */}
      <PopBox t={t} a={6.5} b={13.35} y={500} mode="up"><Pill bg="rgba(10,8,16,.9)" size={50}>🏆 TROPHY DATA</Pill></PopBox>
      <Bar t={t} a={8.5} b={13.35} y={640} label="PS5" pct={10} color="#0070D1" />
      <Bar t={t} a={10.4} b={13.35} y={850} label="XBOX" pct={8} color="#107C10" />
      <PopBox t={t} a={12.1} b={13.35} y={1120} mode="pop"><Pill bg={C.green} size={44}>✅ CHAPTER 4 COMPLETED</Pill></PopBox>
      {/* 13.48-15.4 where is everyone */}
      <PopBox t={t} a={13.6} b={15.4} y={820} mode="zoom3d"><div style={{ textAlign: "center" }}><div style={{ fontSize: 130 }}>🤔</div><div style={T(84, { color: "#fff", textShadow: STROKE })}>WHERE IS<br />EVERYONE?</div></div></PopBox>
      {/* 15.44-18.96 13 years */}
      <PopBox t={t} a={15.6} b={18.95} y={760} mode="zoom3d"><div style={{ textAlign: "center" }}><div style={{ fontSize: 110 }}>⏳</div><div style={T(120, { color: C.yellow, textShadow: "0 8px 0 #7A2A00, 0 16px 30px rgba(0,0,0,.6)" })}>13 YEARS</div></div></PopBox>
      <PopBox t={t} a={17.4} b={18.95} y={1040} mode="pop"><Pill bg="rgba(10,8,16,.9)" size={48}>🐢 TAKING THEIR TIME</Pill></PopBox>
      {/* 19-24.9 what they're doing instead */}
      {([["🗺️", "EXPLORING LEONIDA", 19.3, C.purple], ["🕵️", "HIDDEN MISSIONS", 20.96, "#B45309"], ["🚗", "CUSTOMIZING CARS", 22.0, "#0E7490"]] as [string, string, number, string][]).map(([e, l, a, bg], i) => {
        if (t < a || t > 24.85) return null;
        const k = pop(t, a);
        return <div key={l} style={{ position: "absolute", left: 0, right: 0, top: 520 + i * 150, display: "flex", justifyContent: "center", transform: `translateX(${(1 - p(t, a, a + 0.35)) * (i % 2 ? 300 : -300)}px) scale(${0.6 + 0.4 * k})`, opacity: Math.min(1, k * 1.5) * (1 - p(t, 24.5, 24.85, IN)) }}><Pill bg={bg} size={50}>{e} {l}</Pill></div>;
      })}
      <Stamp t={t} at={23.5} b={24.85} y={1060} text="NOT RUSHING THE STORY" size={58} />
      {/* 24.92-27.5 best way to play */}
      <PopBox t={t} a={25.1} b={27.5} y={800} mode="zoom3d"><div style={{ textAlign: "center" }}><div style={{ fontSize: 120 }}>✅</div><div style={T(88, { color: "#fff", textShadow: STROKE })}>BEST WAY<br />TO PLAY</div></div></PopBox>
      {/* 27.6-31.9 which chapter / hours */}
      <PopBox t={t} a={27.7} b={31.9} y={500} mode="flash"><Pill bg={C.purple} size={54}>📖 WHICH CHAPTER?</Pill></PopBox>
      {[1, 2, 3, 4, 5].map((n, i) => {
        const a = 28.7 + i * 0.12;
        if (t < a || t > 31.9) return null;
        return <div key={n} style={{ position: "absolute", top: 640, left: W / 2 - 400 + i * 165, width: 140, height: 140, borderRadius: 28, background: n === 4 ? C.yellow : "rgba(10,8,16,.9)", border: "4px solid rgba(255,255,255,.4)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: SHADOW, transform: `scale(${pop(t, a)})`, opacity: 1 - p(t, 31.6, 31.9, IN), ...T(70, { color: n === 4 ? "#111" : "#fff" }) }}>{n === 5 ? "?" : n}</div>;
      })}
      <PopBox t={t} a={30.1} b={31.9} y={900} mode="up"><Pill bg="rgba(10,8,16,.9)" size={48}>⏱️ HOURS PLAYED?</Pill></PopBox>
      <PopBox t={t} a={31.3} b={31.9} y={1030} mode="pop"><Pill bg={C.red} size={46}>💬 COMMENT BELOW</Pill></PopBox>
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
      <Audio src={staticFile("shadowch4/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
