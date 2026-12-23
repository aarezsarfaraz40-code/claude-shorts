/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): "L.A. Noire 2 — Rockstar's next game?" (unconfirmed leak).
 * Shadow reel edit style: colour-graded gameplay, small pop-ups, calm circle images, Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { LAN_WORDS as PC_WORDS } from "./shadowLanWords";

export const LAN_DURATION = 34.0;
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
const L = (at: number, src: number, fx = 0.5): Shot => ({ at, file: "shadowlan/lan.mp4", src, fx, srcW: 1280, srcH: 720 });
const F = (at: number, src: number, fx = 0.5): Shot => ({ at, file: "mapdoc/foot.mp4", src, fx, srcW: 1280, srcH: 720 });
const SHOTS: Shot[] = [F(0, 85), L(2.56, 27.6), L(4.52, 9.2), L(6.84, 193.2), L(9.44, 20.7), L(12.4, 184), L(13.92, 112.7), L(15.56, 75.9), L(18.24, 41.4), L(23.0, 172.5), L(28.08, 188.6), L(29.12, 190.9), L(30.8, 197.8)];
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
  if (!pg || t > 30.7) return null;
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
const LogoImg: React.FC<{ t: number; a: number; b: number; y: number; src: string; w: number; mode?: "pop" | "up" | "zoom3d" | "flash" }> = ({ t, a, b, y, src, w, mode = "zoom3d" }) => (
  <PopBox t={t} a={a} b={b} y={y} mode={mode}><Img src={staticFile(src)} style={{ width: w, filter: "drop-shadow(0 10px 18px rgba(0,0,0,.75))" }} /></PopBox>
);
/** Zodiac-style crosshair symbol */
const Crosshair: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => (
  <PopBox t={t} a={a} b={b} y={y} mode="zoom3d">
    <div style={{ width: 200, height: 200, borderRadius: "50%", border: "14px solid #fff", position: "relative", transform: `rotate(${(t - a) * 25}deg)`, filter: "drop-shadow(0 0 18px rgba(229,36,59,.9)) drop-shadow(0 10px 16px rgba(0,0,0,.7))" }}>
      <div style={{ position: "absolute", left: 79, top: -30, width: 14, height: 232, background: "#fff" }} />
      <div style={{ position: "absolute", top: 79, left: -30, height: 14, width: 232, background: "#fff" }} />
    </div>
  </PopBox>
);

export const ShadowLan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 30.8, tapT = 32.3;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.3, "pop", 0.08], [1.3, "ding", 0.07], [2.7, "pop", 0.08], [3.6, "impact", 0.09], [4.6, "glitch", 0.07], [5.5, "impact", 0.1], [6.0, "pop", 0.08],
    [7.0, "pop", 0.07], [8.4, "pop", 0.07], [9.7, "pop", 0.07], [12.5, "impact", 0.1], [13.0, "pop", 0.07],
    [14.1, "pop", 0.07], [16.0, "pop", 0.07], [17.5, "ding", 0.08], [19.1, "pop", 0.07], [20.9, "pop", 0.07], [21.4, "pop", 0.07], [22.3, "pop", 0.07],
    [23.1, "pop", 0.07], [25.4, "impact", 0.1], [28.1, "impact", 0.09], [29.2, "pop", 0.07], [29.9, "pop", 0.07],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : LAN_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}

      {/* 0-2.5 GTA 6 is here */}
      <PopBox t={t} a={0.3} b={2.5} y={720} mode="up"><Pill bg={C.purple} size={60}>🎮 GTA 6 IS HERE</Pill></PopBox>
      <PopBox t={t} a={1.3} b={2.5} y={860} mode="pop"><Pill bg={C.green} size={48}>✅ OUT NOW</Pill></PopBox>
      {/* 2.56-4.5 Rockstar's next game? */}
      <CircleLogo t={t} a={2.7} b={4.45} src="shadowrdr/rockstar.jpg" size={300} x={W / 2} y={700} bg="#000" ring="#fff" cover />
      <PopBox t={t} a={3.6} b={4.45} y={960} mode="zoom3d"><div style={T(96, { color: C.yellow, textShadow: "0 8px 0 #7A2A00, 0 16px 30px rgba(0,0,0,.6)" })}>NEXT GAME?</div></PopBox>
      {/* 4.52-6.8 leak: L.A. Noire 2 */}
      <PopBox t={t} a={4.6} b={6.78} y={470} mode="flash"><Pill bg={C.red} size={54}>🔓 LEAK</Pill></PopBox>
      <LogoImg t={t} a={5.5} b={6.78} y={720} src="shadowlan/logo.png" w={760} />
      <PopBox t={t} a={6.0} b={6.78} y={960} mode="zoom3d"><div style={T(190, { color: "#fff", textShadow: "0 10px 0 #B91C1C, 0 18px 34px rgba(0,0,0,.7)" })}>2</div></PopBox>
      {/* 6.84-9.4 San Francisco */}
      <PopBox t={t} a={7.0} b={9.38} y={640} mode="up"><Pill bg="rgba(10,8,16,.9)" size={46}>📍 NEW CITY</Pill></PopBox>
      <PopBox t={t} a={8.4} b={9.38} y={790} mode="zoom3d"><div style={{ textAlign: "center" }}><div style={{ fontSize: 120 }}>🌉</div><div style={T(96, { color: C.yellow, textShadow: "0 8px 0 #7A2A00, 0 16px 30px rgba(0,0,0,.6)" })}>SAN FRANCISCO</div></div></PopBox>
      {/* 9.44-13.9 detective vs Zodiac Killer */}
      <CircleLogo t={t} a={9.7} b={13.85} src="shadowlan/cole_c.jpg" size={300} x={W / 2 - 200} y={700} bg="#000" ring="#F59E0B" cover />
      <Label t={t} a={9.8} b={13.85} x={W / 2 - 200} y={890} bg="#B45309">🕵️ DETECTIVE</Label>
      <PopBox t={t} a={11.0} b={13.85} y={700} mode="pop"><div style={{ fontSize: 80, filter: "drop-shadow(0 6px 10px rgba(0,0,0,.7))" }}>➜</div></PopBox>
      <div style={{ position: "absolute", left: 200, right: -200, top: 0, bottom: 0 }}><Crosshair t={t} a={12.5} b={13.85} y={700} /></div>
      <Stamp t={t} at={13.0} b={13.85} y={1040} text="ZODIAC KILLER" size={76} />
      {/* 13.92-18.2 why fans believe it */}
      <PopBox t={t} a={14.1} b={18.18} y={480} mode="up"><Pill bg={C.purple} size={54}>🤔 WHY FANS BELIEVE IT</Pill></PopBox>
      <PopBox t={t} a={16.0} b={18.18} y={660} mode="pop"><Pill bg="rgba(10,8,16,.9)" size={46}>👤 SAME LEAKER</Pill></PopBox>
      <PopBox t={t} a={17.5} b={18.18} y={820} mode="zoom3d"><Pill bg={C.green} size={48}>✅ GOT GTA 6 ENDING RIGHT</Pill></PopBox>
      {/* 18.24-22.95 studio bought */}
      <PopBox t={t} a={19.1} b={22.9} y={560} mode="up"><Pill bg="rgba(10,8,16,.9)" size={46}>🏢 OLD L.A. NOIRE STUDIO</Pill></PopBox>
      <PopBox t={t} a={20.9} b={22.9} y={700} mode="pop"><div style={{ fontSize: 80, filter: "drop-shadow(0 6px 10px rgba(0,0,0,.7))" }}>⬇️</div></PopBox>
      <CircleLogo t={t} a={21.4} b={22.9} src="shadowrdr/rockstar.jpg" size={230} x={W / 2} y={880} bg="#000" ring="#fff" cover />
      <PopBox t={t} a={22.3} b={22.9} y={1070} mode="flash"><Pill bg={C.red} size={46}>🇦🇺 ROCKSTAR AUSTRALIA</Pill></PopBox>
      {/* 23.0-29.05 not confirmed, 2030 */}
      <PopBox t={t} a={23.1} b={29.0} y={480} mode="flash"><Pill bg="rgba(10,8,16,.92)" size={50}>⚠️ DON'T GET TOO EXCITED</Pill></PopBox>
      <Stamp t={t} at={25.4} b={29.0} y={760} text="NOT CONFIRMED" size={78} />
      <PopBox t={t} a={28.1} b={29.0} y={1000} mode="zoom3d"><div style={T(120, { color: C.yellow, textShadow: "0 8px 0 #7A2A00, 0 16px 30px rgba(0,0,0,.6)" })}>📅 2030?</div></PopBox>
      {/* 29.12-30.75 would you play? */}
      <LogoImg t={t} a={29.2} b={30.75} y={660} src="shadowlan/logo.png" w={600} mode="pop" />
      <PopBox t={t} a={29.5} b={30.75} y={880} mode="up"><Pill bg={C.purple} size={50}>🎮 WOULD YOU PLAY IT?</Pill></PopBox>
      <PopBox t={t} a={29.9} b={30.75} y={1010} mode="pop"><Pill bg="rgba(10,8,16,.9)" size={46}>💬 COMMENT BELOW</Pill></PopBox>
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
      <Audio src={staticFile("shadowlan/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
