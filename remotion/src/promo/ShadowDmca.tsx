/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps, ~36.6 s): "Rockstar/Take-Two DMCA wipes ~7,800 fake GTA 6 PC ports".
 * Shadow reel edit style (see ShadowPcCrack): clean colour-graded gameplay, small pop-ups on top,
 * calm circular logos, Mike VO, NO music, quiet SFX. Website names stay out of the video (sources in SEO only).
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DMCA_WORDS as PC_WORDS } from "./shadowDmcaWords";

export const DMCA_DURATION = 36.6;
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
const SHOTS: Shot[] = [TR(0, 83.6, 0.5), TR(2.0, 12.2, 0.55), F(4.0, 75, 0.5), F(7.5, 225, 0.5), F(11.3, 345, 0.5), F(16.2, 630, 0.5), F(18.85, 465, 0.5), F(24.85, 540, 0.5), F(29.1, 705, 0.5), F(32.2, 1062, 0.4)];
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
  if (!pg || t > 32.2) return null;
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
/** 0 → 7,800 counter */
const Counter: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const n = Math.round(interpolate(t, [a, a + 1.2], [0, 7800], { ...CL, easing: OUT }) / 10) * 10;
  return <PopBox t={t} a={a - 0.1} b={b} y={y} mode="zoom3d"><div style={T(190, { color: C.yellow, textShadow: "0 10px 0 #7A2A00, 0 0 40px rgba(255,212,0,.55), 0 20px 40px rgba(0,0,0,.6)" })}>{n.toLocaleString("en-US")}</div></PopBox>;
};
/** grid of repo folders that pop in, then vanish one by one */
const FolderGrid: React.FC<{ t: number; a: number; gone: number; b: number; y: number }> = ({ t, a, gone, b, y }) => {
  if (t < a || t > b) return null;
  return (
    <div style={{ position: "absolute", left: W / 2 - 300, top: y, width: 600, display: "flex", flexWrap: "wrap", gap: 20, justifyContent: "center", opacity: 1 - p(t, b - 0.2, b, IN) }}>
      {Array.from({ length: 12 }, (_, i) => {
        const k = pop(t, a + i * 0.04);
        const g = p(t, gone + ((i * 7) % 12) * 0.06, gone + ((i * 7) % 12) * 0.06 + 0.2, IN);
        return <div key={i} style={{ width: 130, height: 100, borderRadius: 14, background: "rgba(13,17,23,.92)", border: "3px solid #30363d", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 54, transform: `scale(${(0.5 + 0.5 * k) * (1 - g)})`, opacity: Math.min(1, k * 1.5) * (1 - g), filter: g > 0 ? `brightness(${1 + g * 3})` : undefined }}>📁</div>;
      })}
    </div>
  );
};
/** takedown notice paper with a highlight sweep over "planned PC release" */
const Notice: React.FC<{ t: number; a: number; b: number; hl: number; y: number }> = ({ t, a, b, hl, y }) => (
  <PopBox t={t} a={a} b={b} y={y} mode="zoom3d">
    <div style={{ width: 720, borderRadius: 18, background: "#fbfaf6", boxShadow: SHADOW, padding: "30px 36px", transform: "rotate(-2deg)" }}>
      <div style={T(40, { color: "#111", letterSpacing: 2 })}>⚖️ DMCA NOTICE</div>
      {[0.95, 0.8, 0.9].map((w, i) => <div key={i} style={{ marginTop: 18, height: 16, width: `${w * 100}%`, borderRadius: 8, background: "#d4d4d8" }} />)}
      <div style={{ position: "relative", marginTop: 22, display: "inline-block", ...T(42, { color: "#111" }) }}>
        <div style={{ position: "absolute", left: -8, right: -8, top: 2, bottom: -2, background: C.yellow, borderRadius: 8, transformOrigin: "left", transform: `scaleX(${p(t, hl, hl + 0.5)})` }} />
        <span style={{ position: "relative" }}>"...a planned PC release..."</span>
      </div>
      {[0.85, 0.6].map((w, i) => <div key={i} style={{ marginTop: 18, height: 16, width: `${w * 100}%`, borderRadius: 8, background: "#d4d4d8" }} />)}
    </div>
  </PopBox>
);

export const ShadowDmca: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 32.3, tapT = 33.9;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.16, "pop", 0.08], [1.28, "impact", 0.08], [1.9, "pop", 0.07], [4.16, "pop", 0.07], [5.2, "pop", 0.07], [6.52, "impact", 0.1],
    [7.9, "riser", 0.05], [9.2, "ding", 0.07], [9.36, "pop", 0.07], [10.32, "glitch", 0.08],
    [12.32, "pop", 0.07], [12.64, "pop", 0.07], [14.12, "whoosh", 0.07], [15.04, "pop", 0.07],
    [16.24, "pop", 0.07], [17.36, "impact", 0.1], [19.36, "pop", 0.07], [20.4, "whoosh", 0.08], [21.52, "tick", 0.08], [23.2, "impact", 0.09],
    [25.04, "pop", 0.07], [26.76, "glitch", 0.07], [28.32, "impact", 0.1], [29.2, "pop", 0.07], [31.12, "ding", 0.07],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : DMCA_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}

      {/* 0-4 hook: Rockstar went to war with fake PC ports */}
      <CircleLogo t={t} a={0.16} b={1.95} src="shadow3/rockstar_yellow.png" size={280} x={W / 2} y={760} bg="#FCAF17" ring="#FFE680" pad={0.13} />
      <PopBox t={t} a={1.28} b={1.95} y={1000} mode="flash"><Pill bg={C.red} size={56}>⚔️ WAR!</Pill></PopBox>
      <PopBox t={t} a={1.95} b={3.95} y={820} mode="zoom3d"><div style={{ display: "flex", alignItems: "center", gap: 22 }}><div style={{ fontSize: 130, filter: "drop-shadow(0 12px 20px rgba(0,0,0,.6))" }}>💻</div><div style={T(96, { textShadow: STROKE })}>FAKE<br /><span style={{ color: C.yellow }}>PC PORTS</span></div></div></PopBox>
      <PopBox t={t} a={2.2} b={3.95} y={1060} mode="up"><Pill bg="rgba(10,8,16,.9)" size={46}>🎮 GTA 6</Pill></PopBox>
      {/* 4-7.5 Dec 1, Take-Two, biggest takedown */}
      <PopBox t={t} a={4.16} b={7.45} y={560} mode="pop"><Pill bg="#fff" color="#111" size={56}>📅 DEC 1</Pill></PopBox>
      <PopBox t={t} a={5.2} b={7.45} y={730} mode="up"><Pill bg="#111" size={64}>TAKE-TWO</Pill></PopBox>
      <Stamp t={t} at={6.52} b={7.45} y={940} text="BIGGEST TAKEDOWN" size={56} />
      {/* 7.5-11.3 7,800 repos vanished */}
      <Counter t={t} a={8.0} b={11.25} y={520} />
      <PopBox t={t} a={9.36} b={11.25} y={700} mode="up"><Pill bg="#24292f" size={50}>🐙 GitHub projects</Pill></PopBox>
      <FolderGrid t={t} a={9.4} gone={10.32} b={11.25} y={800} />
      <Stamp t={t} at={10.4} b={11.25} y={1000} text="VANISHED" size={84} />
      {/* 11.3-16.2 leaked Xbox files -> PC */}
      <PopBox t={t} a={12.32} b={16.15} y={500} mode="up"><Pill bg={C.red} size={50}>📂 LEAKED FILES</Pill></PopBox>
      <CircleLogo t={t} a={12.64} b={16.15} src="pccrack/xbox.png" size={250} x={W / 2 - 200} y={760} bg="#107C10" ring="#7CFC8A" pad={0} cover />
      <PopBox t={t} a={14.12} b={16.15} y={760} mode="pop"><div style={{ fontSize: 90, transform: `translateX(${Math.sin(t * 6) * 10}px)`, filter: "drop-shadow(0 8px 14px rgba(0,0,0,.7))" }}>➡️</div></PopBox>
      <EmojiCircle t={t} a={15.04} b={16.15} size={250} x={W / 2 + 200} y={760} bg="#fff" ring={C.purple2}>💻</EmojiCircle>
      <PopBox t={t} a={14.2} b={16.15} y={1010} mode="up"><Pill bg="rgba(10,8,16,.9)" size={44}>CONSOLE CODE ➜ PC</Pill></PopBox>
      {/* 16.2-18.85 breaks Rockstar's rules */}
      <PopBox t={t} a={16.24} b={18.8} y={480} mode="up"><Pill bg="#111" size={50}>TAKE-TWO SAYS</Pill></PopBox>
      <CircleLogo t={t} a={17.6} b={18.8} src="shadow3/rockstar_yellow.png" size={260} x={W / 2} y={720} bg="#FCAF17" ring="#FFE680" pad={0.13} />
      <Stamp t={t} at={17.36} b={18.8} y={980} text="❌ RULES BROKEN" size={70} />
      {/* 18.85-24.85 notice mentions a planned PC release, no date */}
      <PopBox t={t} a={19.3} b={20.35} y={620} mode="flash"><Pill bg={C.purple} size={64}>🤯 CRAZY PART</Pill></PopBox>
      <Notice t={t} a={20.4} b={24.8} hl={21.52} y={700} />
      <Stamp t={t} at={23.2} b={24.8} y={1060} text="NO DATE YET" color={C.yellow} size={74} />
      {/* 24.85-29.1 ports still online -> hacked */}
      <PopBox t={t} a={25.04} b={29.05} y={480} mode="up"><Pill bg="rgba(10,8,16,.9)" size={46}>⚠️ SOME PORTS STILL ONLINE</Pill></PopBox>
      <PopBox t={t} a={26.76} b={29.05} y={720} mode="zoom3d"><div style={{ fontSize: 190, filter: "drop-shadow(0 14px 24px rgba(0,0,0,.6))", transform: `rotate(${Math.sin(t * 6) * 6}deg)` }}>🦹</div></PopBox>
      <Stamp t={t} at={28.32} b={29.05} y={960} text="PC HACKED" size={84} />
      {/* 29.1-32.2 comment */}
      <PopBox t={t} a={29.2} b={32.15} y={600} mode="up"><Pill bg={C.green} size={52}>⏳ WAIT FOR THE<br />REAL PC VERSION?</Pill></PopBox>
      <PopBox t={t} a={31.12} b={32.15} y={830} mode="pop"><Pill bg="rgba(10,8,16,.9)" size={46}>💬 COMMENT BELOW</Pill></PopBox>
      {/* 32.3+ subscribe (small card on top of gameplay) */}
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
      <Audio src={staticFile("shadowdmca/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
