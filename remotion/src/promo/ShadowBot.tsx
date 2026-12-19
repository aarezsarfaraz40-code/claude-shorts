/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): Hidden GTA 6 warehouse full of malfunctioning robots (Vice City, under the highway near MVP Parking). Horror glitch style.
 * Shadow reel edit style: colour-graded gameplay, small pop-ups, Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BOT_WORDS as PC_WORDS } from "./shadowBotWords";

export const BOT_DURATION = 31.4;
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
const SHOTS: Shot[] = [TR(0, 121), TR(2.96, 106), TR(5.6, 149), F(8.0, 150), TR(11.64, 62), TR(14.56, 50), F(17.12, 143), TR(21.04, 58), TR(24.8, 139.5), TR(27.76, 110), F(29.04, 156)];
const Gameplay: React.FC<{ s: Shot; dur: number }> = ({ s, dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = frame / fps;
  const sc = (H / s.srcH) * (1.03 + 0.05 * (k / dur)) * (1 + 0.14 * (1 - p(k, 0, 0.3)));
  const w = s.srcW * sc, h = s.srcH * sc;
  const left = Math.min(0, Math.max(W - w, W / 2 - s.fx * w));
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <OffthreadVideo src={staticFile(s.file)} startFrom={Math.round(s.src * fps)} muted
        style={{ position: "absolute", left, top: (H - h) / 2, width: w, height: h, maxWidth: "none", filter: `contrast(1.25) saturate(.45) brightness(${0.62 + 0.06 * Math.sin(frame * 1.7) * Math.sin(frame * 0.37)}) hue-rotate(-12deg)` }} />
      {/* subtle cinematic grade: warm highlights / cool shadows + light vignette (no blur, no colour wash) */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(255,170,90,.06), rgba(0,0,0,0) 40%, rgba(20,60,120,.08))", mixBlendMode: "soft-light" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,.35) 100%)" }} />
      {/* horror: green-cyan tint, heavy vignette, scanlines, grain, glitch slice on cut */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,80,70,.25), rgba(0,0,0,.1) 50%, rgba(60,0,0,.25))", mixBlendMode: "multiply" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 35%, rgba(0,0,0,.8) 100%)" }} />
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,.22) 0 2px, rgba(0,0,0,0) 2px 5px)", backgroundPositionY: frame * 2 }} />
      <AbsoluteFill style={{ backgroundImage: `repeating-radial-gradient(circle at ${(frame * 37) % 100}% ${(frame * 53) % 100}%, rgba(255,255,255,.07) 0 1px, rgba(0,0,0,0) 1px 3px)` }} />
      {k < 0.25 && <AbsoluteFill style={{ background: "rgba(255,0,40,.25)", transform: `translateX(${Math.sin(frame * 9) * 40}px)`, mixBlendMode: "screen", clipPath: `inset(${(frame * 97) % 70}% 0 ${(frame * 61) % 25}% 0)` }} />}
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

const RED = "#FF2B3D", ACID = "#C8FF3D";
/** RGB-split glitch text */
const Glitch: React.FC<{ t: number; size: number; children: string; color?: string }> = ({ t, size, children, color = "#fff" }) => {
  const fr = Math.floor(t * 30);
  const burst = (fr % 23) < 3 ? 1 : 0.25;
  const dx = Math.sin(fr * 12.9898) * 8 * burst, dy = Math.cos(fr * 78.233) * 3 * burst;
  const base = T(size, { letterSpacing: 4, whiteSpace: "nowrap" });
  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <div style={{ ...base, position: "absolute", left: dx, top: dy, color: "rgba(255,0,60,.85)", mixBlendMode: "screen" }}>{children}</div>
      <div style={{ ...base, position: "absolute", left: -dx, top: -dy, color: "rgba(0,255,230,.85)", mixBlendMode: "screen" }}>{children}</div>
      <div style={{ ...base, position: "relative", color, textShadow: "0 0 20px rgba(0,0,0,.9), 0 6px 0 #000" }}>{children}</div>
    </div>
  );
};
/** robot: boxy head, antenna, flickering red eyes; walks (bobs) */
const Robot: React.FC<{ t: number; size: number; seed: number }> = ({ t, size, seed }) => {
  const blink = Math.sin(t * 13 + seed * 3) > 0.85 ? 0.2 : 1;
  const bob = Math.abs(Math.sin(t * 5 + seed)) * 14;
  const tilt = Math.sin(t * 7 + seed * 2) * (Math.sin(t * 1.3 + seed) > 0.6 ? 14 : 3);
  const arm = Math.sin(t * 6 + seed) * 20;
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 100 130" style={{ transform: `translateY(${-bob}px) rotate(${tilt}deg)`, filter: "drop-shadow(0 14px 18px rgba(0,0,0,.8))" }}>
      <line x1="50" y1="4" x2="50" y2="18" stroke="#888" strokeWidth="3" /><circle cx="50" cy="4" r="4" fill={RED} opacity={blink} />
      <rect x="18" y="18" width="64" height="46" rx="10" fill="#4b5058" stroke="#22252a" strokeWidth="3" />
      <rect x="26" y="28" width="48" height="24" rx="6" fill="#121418" />
      <circle cx="39" cy="40" r="6" fill={RED} opacity={blink} /><circle cx="61" cy="40" r="6" fill={RED} opacity={blink} />
      <circle cx="39" cy="40" r="12" fill={RED} opacity={0.25 * blink} /><circle cx="61" cy="40" r="12" fill={RED} opacity={0.25 * blink} />
      <rect x="40" y="64" width="20" height="8" fill="#33373d" />
      <rect x="22" y="72" width="56" height="40" rx="8" fill="#5a6068" stroke="#22252a" strokeWidth="3" />
      <rect x="34" y="82" width="32" height="8" rx="3" fill={ACID} opacity={0.3 + 0.7 * blink} />
      <rect x="6" y="76" width="14" height="34" rx="6" fill="#4b5058" transform={`rotate(${arm} 13 78)`} />
      <rect x="80" y="76" width="14" height="34" rx="6" fill="#4b5058" transform={`rotate(${-arm} 87 78)`} />
      <rect x="30" y="112" width="14" height="16" rx="4" fill="#33373d" /><rect x="56" y="112" width="14" height="16" rx="4" fill="#33373d" />
    </svg>
  );
};
/** warning tape strip */
const Tape: React.FC<{ t: number; a: number; b: number; y: number; text: string; rot: number }> = ({ t, a, b, y, text, rot }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.35);
  return (
    <div style={{ position: "absolute", left: -100, right: -100, top: y, height: 96, opacity: v, transform: `rotate(${rot}deg) translateX(${(1 - k) * (rot > 0 ? -1400 : 1400)}px)`, background: "repeating-linear-gradient(45deg, #FFD400 0 50px, #111 50px 100px)", boxShadow: SHADOW, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ padding: "4px 30px 8px", background: "#111", ...T(52, { color: "#FFD400", letterSpacing: 6 }) }}>{text}</div>
    </div>
  );
};
/** roller shutter gate: half open, slams at `slam` */
const Shutter: React.FC<{ t: number; a: number; b: number; slam: number }> = ({ t, a, b, slam }) => {
  const v = vis(t, a, b, 0.2);
  if (v <= 0) return null;
  const open = t < slam ? 0.45 : 0.45 * (1 - interpolate(t, [slam, slam + 0.16], [0, 1], { ...CL, easing: Easing.bezier(0.6, 0, 1, 1) }));
  const shake = t > slam && t < slam + 0.4 ? Math.sin(t * 90) * 14 * (1 - (t - slam) / 0.4) : 0;
  const k = pop(t, a);
  const glow = t > slam ? 0.5 : 0.15;
  return (
    <div style={{ position: "absolute", left: (W - 620) / 2, top: 560, width: 620, height: 560, opacity: v, transform: `translateX(${shake}px) scale(${0.6 + 0.4 * k})` }}>
      <div style={{ position: "absolute", inset: 0, border: "18px solid #2b2e33", borderBottom: "none", borderRadius: "10px 10px 0 0", background: "#050505", boxShadow: `0 0 60px rgba(255,43,61,${glow}), ${SHADOW}` }} />
      <div style={{ position: "absolute", left: 18, right: 18, top: 18, height: (560 - 18) * (1 - open), backgroundImage: "repeating-linear-gradient(180deg, #7b828c 0 26px, #4a5058 26px 32px)", boxShadow: "0 10px 20px rgba(0,0,0,.7)" }} />
      {t < slam && <div style={{ position: "absolute", left: 0, right: 0, bottom: 40, textAlign: "center", fontSize: 70, opacity: 0.4 + 0.6 * Math.abs(Math.sin(t * 3)) }}>🚶</div>}
    </div>
  );
};
/** collectible card: flips in, glows */
const CardFlip: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.7, BOUNCE);
  const g = 40 + 20 * Math.sin(t * 6);
  return (
    <div style={{ position: "absolute", left: (W - 340) / 2, top: 540, width: 340, height: 480, perspective: 1200, opacity: v }}>
      <div style={{ width: "100%", height: "100%", transform: `rotateY(${(1 - k) * 540 + Math.sin(t * 2) * 10}deg) translateY(${Math.sin(t * 3) * 10}px)`, borderRadius: 28, background: "linear-gradient(145deg, #2a0a10, #6b0f1e 50%, #1a0508)", border: `6px solid ${ACID}`, boxShadow: `0 0 ${g}px rgba(200,255,61,.7), ${SHADOW}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
        <div style={{ fontSize: 150 }}>🃏</div>
        <div style={T(34, { color: ACID, letterSpacing: 2, textAlign: "center", whiteSpace: "nowrap" })}>HIDDEN CARD</div>
      </div>
    </div>
  );
};
const Box: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = RED, size = 50 }) => (
  <div style={{ padding: "12px 28px 16px", background: "rgba(0,0,0,.82)", borderLeft: `10px solid ${color}`, boxShadow: SHADOW, whiteSpace: "nowrap", ...T(size) }}>{children}</div>
);
/** typed line */
const Typed: React.FC<{ t: number; a: number; text: string; size: number; color?: string }> = ({ t, a, text, size, color = "#fff" }) => {
  if (t < a) return null;
  const chars = Array.from(text);
  const n = Math.max(0, Math.min(chars.length, Math.floor((t - a) * 26)));
  return <div style={{ padding: "10px 24px 14px", background: "rgba(0,0,0,.82)", borderLeft: `10px solid ${RED}`, boxShadow: SHADOW, whiteSpace: "nowrap", ...T(size, { color }) }}>{chars.slice(0, n).join("")}<span style={{ opacity: Math.floor(t * 4) % 2 ? 1 : 0, color: RED }}>▌</span></div>;
};

// ---------- captions: horror — white, active word red with shake ----------
type Page = { words: [string, number, number][]; start: number; end: number };
const PAGES: Page[] = (() => {
  const out: Page[] = []; let cur: [string, number, number][] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, start: cur[0][1], end: cur[cur.length - 1][2] }); cur = []; };
  for (const w of PC_WORDS) { if (cur.length && w[1] - cur[cur.length - 1][2] > 0.5) flush(); cur.push(w); if (/[.,!?]$/.test(w[0]) || cur.length >= 3) flush(); }
  flush();
  for (let i = 0; i < out.length - 1; i++) out[i].end = Math.min(out[i + 1].start, out[i].end + 0.4);
  return out;
})();
const Captions: React.FC<{ t: number }> = ({ t }) => {
  const pg = PAGES.find((x) => t >= x.start - 0.05 && t < x.end);
  if (!pg || t > 28.95) return null;
  const k = p(t, pg.start - 0.05, pg.start + 0.1);
  return (
    <div style={{ position: "absolute", left: 120, right: 120, top: 1490, transform: "translateY(-50%)", opacity: k, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px 30px" }}>
      {pg.words.map(([w, s], i) => {
        const on = t >= s && t < (pg.words[i + 1]?.[1] ?? pg.end);
        const j = on ? Math.sin(t * 60 + i) * 3 : 0;
        return <span key={i} style={{ transform: `translate(${j}px, ${-j}px) scale(${on ? 1.05 : 1})`, ...T(76, { textTransform: "uppercase", color: on ? RED : "#fff", textShadow: on ? "0 0 24px rgba(255,43,61,.9), 0 5px 0 #000" : STROKE }) }}>{w.replace("...", "")}</span>;
      })}
    </div>
  );
};

export const ShadowBot: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 29.04, tapT = 30.4;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.06, "glitch", 0.07] as [number, string, number]),
    [0.2, "glitch", 0.12], [1.92, "impact", 0.1], [3.56, "glitch", 0.1],
    [6.0, "tick", 0.08], [7.0, "tick", 0.08], [8.1, "tick", 0.08], [9.76, "pop", 0.07], [10.8, "pop", 0.07],
    [11.92, "pop", 0.07], [15.52, "impact", 0.16], [16.0, "glitch", 0.1],
    [17.44, "glitch", 0.1], [18.24, "impact", 0.09], [19.96, "glitch", 0.09],
    [21.8, "ding", 0.09], [23.96, "whoosh", 0.09], [25.28, "impact", 0.1], [27.76, "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const slamFlash = t >= 15.52 && t < 15.75 ? 0.45 * (1 - (t - 15.52) / 0.23) : 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : BOT_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}

      {/* 0-5.5 hook */}
      <PopBox t={t} a={0.2} b={5.5} y={430} mode="flash"><div style={{ textAlign: "center" }}><Glitch t={t} size={96}>HIDDEN</Glitch><br /><Glitch t={t} size={96} color={RED}>WAREHOUSE</Glitch></div></PopBox>
      {t > 3.5 && t < 5.5 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", gap: 30, opacity: vis(t, 3.56, 5.5) }}>
          {[0, 1, 2].map((i) => <div key={i} style={{ transform: `scale(${pop(t, 3.56 + i * 0.15)})` }}><Robot t={t} size={210} seed={i} /></div>)}
        </div>
      )}
      <PopBox t={t} a={4.08} b={5.5} y={1080} mode="pop"><Box size={52}>🚫 WON'T LET YOU LEAVE</Box></PopBox>

      {/* 5.6-9.4 location typed */}
      {t > 5.7 && t < 9.4 && (
        <div style={{ position: "absolute", left: 90, top: 400, display: "flex", flexDirection: "column", gap: 20, opacity: vis(t, 5.7, 9.4) }}>
          <Typed t={t} a={5.75} text="📍 VICE CITY" size={64} />
          <Typed t={t} a={6.9} text="UNDER THE HIGHWAY" size={54} />
          <Typed t={t} a={8.05} text="NEAR MVP PARKING" size={54} color="#FFD400" />
        </div>
      )}
      {/* 9.44-11.6 night + Jason */}
      <PopBox t={t} a={9.76} b={11.55} y={470} mode="zoom3d"><Box color="#6aa8ff" size={62}>🌙 NIGHT ONLY</Box></PopBox>
      <PopBox t={t} a={10.8} b={11.55} y={640} mode="up"><Box color={ACID} size={56}>🎮 PLAY AS JASON</Box></PopBox>
      {/* 11.64-17 gate */}
      <PopBox t={t} a={11.92} b={14.5} y={420} mode="pop"><Box color="#FFD400" size={54}>🚪 GATE PARTLY OPEN</Box></PopBox>
      <Shutter t={t} a={11.95} b={17.05} slam={15.52} />
      {t >= 15.52 && t < 17.05 && <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", opacity: vis(t, 15.52, 17.05, 0.1), transform: `scale(${pop(t, 15.52)})` }}><Glitch t={t} size={104} color={RED}>NO WAY OUT</Glitch></div>}
      {slamFlash > 0 && <AbsoluteFill style={{ background: "#FF2B3D", opacity: slamFlash }} />}
      {/* 17.12-21 robots approach */}
      <Tape t={t} a={17.3} b={21.0} y={470} text="⚠ MALFUNCTIONING" rot={-4} />
      {t > 17.4 && t < 21.0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 650, display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 10, opacity: vis(t, 17.44, 21.0) }}>
          {[0, 1, 2].map((i) => { const g = 0.55 + 0.45 * p(t, 19.5, 21.0, Easing.linear) + (i === 1 ? 0.1 : 0); return <div key={i} style={{ transform: `scale(${g * pop(t, 17.44 + i * 0.2)})`, transformOrigin: "bottom center" }}><Robot t={t} size={240} seed={i + 3} /></div>; })}
        </div>
      )}
      <PopBox t={t} a={19.96} b={21.0} y={1180} mode="flash"><Box size={56}>👣 THEY WALK TO YOU</Box></PopBox>
      {/* 21.04-24.7 card + back exit */}
      <CardFlip t={t} a={21.6} b={24.75} />
      <PopBox t={t} a={23.96} b={24.75} y={1120} mode="pop"><div style={{ display: "flex", alignItems: "center", gap: 16 }}><Box color={ACID} size={58}>🏃 BACK EXIT</Box><div style={{ fontSize: 80, transform: `translateX(${Math.sin(t * 12) * 16}px)` }}>➡️</div></div></PopBox>
      {/* 24.8-27.7 what's outside */}
      <PopBox t={t} a={25.28} b={27.7} y={420} mode="flash"><div style={{ textAlign: "center" }}><Glitch t={t} size={86}>WHAT'S</Glitch><br /><Glitch t={t} size={86} color={RED}>OUTSIDE?</Glitch></div></PopBox>
      <PopBox t={t} a={26.3} b={27.7} y={700} mode="zoom3d"><div style={{ fontSize: 200, filter: "drop-shadow(0 0 30px rgba(255,43,61,.9))" }}>❓</div></PopBox>
      {/* 27.76-29 would you go in */}
      <PopBox t={t} a={27.8} b={29.0} y={640} mode="zoom3d"><Box size={64}>WOULD YOU GO IN? 👇</Box></PopBox>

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
      <Audio src={staticFile("shadowbot/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
