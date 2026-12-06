/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps, ~36.4 s): "New GTA 6 first-person glitch (garage method) after the patch".
 * Step-by-step how-to on matching owner gameplay (car into garage, save/load blur, car out of garage).
 * Shadow reel edit style (see ShadowPcCrack): clean colour-graded gameplay, small pop-ups on top,
 * calm circular badges, Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FP_WORDS as PC_WORDS } from "./shadowFpWords";

export const FP_DURATION = 36.4;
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
const SHOTS: Shot[] = [F(0, 126, 0.5), F(5.6, 154, 0.5), F(9.8, 471.5, 0.5), F(14.0, 132, 0.5), F(17.5, 142, 0.5), F(21.0, 137, 0.5), F(24.0, 477, 0.5), F(26.9, 205, 0.5), F(30.0, 315, 0.5), F(32.1, 1440, 0.5)];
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
  if (!pg || t > 32.0) return null;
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

/** "STEP n" badge: calm circle with a big number + label */
const StepBadge: React.FC<{ t: number; a: number; b: number; n: number }> = ({ t, a, b, n }) => (
  <>
    <EmojiCircle t={t} a={a} b={b} size={220} x={W / 2} y={560} bg={C.purple} ring={C.purple2}><span style={T(150, { lineHeight: 1 })}>{n}</span></EmojiCircle>
    <PopBox t={t} a={a + 0.1} b={b} y={720} mode="up"><Pill bg="#111" size={44}>STEP {n}</Pill></PopBox>
  </>
);
/** checklist card */
const Checklist: React.FC<{ t: number; a: number; b: number; y: number; rows: [string, number][] }> = ({ t, a, b, y, rows }) => (
  <PopBox t={t} a={a} b={b} y={y} mode="zoom3d">
    <div style={{ width: 800, borderRadius: 26, background: "rgba(12,9,20,.92)", border: `4px solid ${C.purple2}`, boxShadow: SHADOW, padding: "26px 34px" }}>
      <div style={T(46, { color: C.yellow, marginBottom: 12 })}>📋 WHAT YOU NEED</div>
      {rows.map(([l, at]) => {
        const k = pop(t, at);
        return (
          <div key={l} style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 14, opacity: Math.min(1, k * 1.5) }}>
            <div style={{ width: 56, height: 56, borderRadius: 14, background: k > 0.5 ? C.green : "#2a2438", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${0.6 + 0.4 * k})`, ...T(40) }}>{k > 0.5 ? "✓" : ""}</div>
            <div style={T(40, { whiteSpace: "nowrap" })}>{l}</div>
          </div>
        );
      })}
    </div>
  </PopBox>
);
/** first-person camera frame overlay (corner brackets + REC) */
const FpFrame: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b, 0.2);
  if (v <= 0) return null;
  const s = 1.08 - 0.08 * p(t, a, a + 0.35);
  const corner = (st: React.CSSProperties) => <div style={{ position: "absolute", width: 120, height: 120, borderColor: "#fff", borderStyle: "solid", borderWidth: 0, ...st }} />;
  return (
    <div style={{ position: "absolute", left: 150, right: 150, top: 330, height: 1060, opacity: v, transform: `scale(${s})` }}>
      {corner({ left: 0, top: 0, borderLeftWidth: 10, borderTopWidth: 10, borderTopLeftRadius: 24 })}
      {corner({ right: 0, top: 0, borderRightWidth: 10, borderTopWidth: 10, borderTopRightRadius: 24 })}
      {corner({ left: 0, bottom: 0, borderLeftWidth: 10, borderBottomWidth: 10, borderBottomLeftRadius: 24 })}
      {corner({ right: 0, bottom: 0, borderRightWidth: 10, borderBottomWidth: 10, borderBottomRightRadius: 24 })}
      <div style={{ position: "absolute", left: 40, top: 36, display: "flex", alignItems: "center", gap: 12, ...T(36, { textShadow: STROKE }) }}><div style={{ width: 26, height: 26, borderRadius: 13, background: C.red, opacity: Math.floor(t * 2.5) % 2 ? 1 : 0.3 }} />FPV</div>
      <div style={{ position: "absolute", left: "50%", top: "50%", width: 44, height: 44, marginLeft: -22, marginTop: -22, border: "4px solid rgba(255,255,255,.9)", borderRadius: 22 }} />
    </div>
  );
};
/** "saving" spinner card */
const SaveCard: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => (
  <PopBox t={t} a={a} b={b} y={y} mode="pop">
    <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "18px 34px", borderRadius: 22, background: "rgba(12,9,20,.92)", boxShadow: SHADOW }}>
      <div style={{ width: 54, height: 54, borderRadius: 27, border: "8px solid rgba(255,255,255,.25)", borderTopColor: C.yellow, transform: `rotate(${(t - a) * 540}deg)` }} />
      <div style={T(52)}>💾 QUICK SAVE...</div>
    </div>
  </PopBox>
);

export const ShadowFpGlitch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 32.1, tapT = 33.7;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.16, "pop", 0.08], [0.72, "impact", 0.09], [1.85, "whoosh", 0.07], [3.44, "ding", 0.08], [4.0, "pop", 0.07],
    [5.9, "pop", 0.07], [6.24, "tick", 0.08], [7.96, "tick", 0.08],
    [9.84, "pop", 0.08], [10.88, "pop", 0.07], [13.16, "pop", 0.07], [14.04, "pop", 0.08], [14.96, "pop", 0.07], [15.76, "pop", 0.07],
    [17.52, "pop", 0.08], [18.56, "pop", 0.07], [19.68, "whoosh", 0.07], [21.72, "tick", 0.08], [22.48, "glitch", 0.08],
    [24.0, "boom", 0.08], [24.6, "ding", 0.07], [27.0, "pop", 0.07], [28.2, "pop", 0.07], [29.0, "impact", 0.09], [30.0, "pop", 0.07], [31.28, "pop", 0.07],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : FP_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}

      {/* 0-5.6 hook: patched... but a new one */}
      <CircleLogo t={t} a={0.16} b={1.8} src="shadow3/rockstar_yellow.png" size={260} x={W / 2} y={700} bg="#FCAF17" ring="#FFE680" pad={0.13} />
      <Stamp t={t} at={0.72} b={1.8} y={960} text="PATCHED ❌" size={74} />
      <PopBox t={t} a={1.85} b={3.4} y={760} mode="zoom3d"><div style={{ display: "flex", alignItems: "center", gap: 22 }}><div style={{ fontSize: 130, filter: "drop-shadow(0 12px 20px rgba(0,0,0,.6))" }}>🎥</div><div style={T(92, { textShadow: STROKE })}>FIRST-PERSON<br /><span style={{ color: C.yellow }}>GLITCH</span></div></div></PopBox>
      <PopBox t={t} a={3.44} b={5.55} y={700} mode="flash"><Pill bg={C.green} size={64}>🆕 NEW METHOD!</Pill></PopBox>
      <PopBox t={t} a={4.0} b={5.55} y={860} mode="up"><Pill bg="rgba(10,8,16,.9)" size={44}>📅 WORKS AFTER THE PATCH</Pill></PopBox>
      {/* 5.6-9.8 what you need */}
      <Checklist t={t} a={5.7} b={9.75} y={760} rows={[["🚗🚙 2 personal cars", 6.24], ["🏠 1 parked in your garage", 7.96]]} />
      {/* 9.8-14 step 1 */}
      <StepBadge t={t} a={9.84} b={13.95} n={1} />
      <PopBox t={t} a={10.88} b={13.95} y={880} mode="up"><Pill bg="rgba(10,8,16,.9)" size={46}>🚗 Drive car #2 to the garage</Pill></PopBox>
      <PopBox t={t} a={13.16} b={13.95} y={1020} mode="pop"><Pill bg="#1d4ed8" size={52}>🅿️ PARK IT OUTSIDE</Pill></PopBox>
      {/* 14-17.5 step 2 */}
      <StepBadge t={t} a={14.04} b={17.45} n={2} />
      <PopBox t={t} a={14.96} b={17.45} y={880} mode="up"><Pill bg="rgba(10,8,16,.9)" size={46}>🚶 Walk into the garage</Pill></PopBox>
      <PopBox t={t} a={15.76} b={17.45} y={1020} mode="pop"><Pill bg="#1d4ed8" size={48}>🚙 Get in the car inside</Pill></PopBox>
      {/* 17.5-21 step 3 */}
      <StepBadge t={t} a={17.52} b={20.95} n={3} />
      <PopBox t={t} a={18.56} b={20.95} y={880} mode="zoom3d"><Pill bg={C.red} size={52}>📱 PHONE OUT</Pill></PopBox>
      <PopBox t={t} a={19.68} b={20.95} y={1020} mode="up"><Pill bg="rgba(10,8,16,.9)" size={46}>💨 Drive out of the garage</Pill></PopBox>
      {/* 21-24 quick save + swap */}
      <SaveCard t={t} a={21.6} b={23.95} y={640} />
      <PopBox t={t} a={22.48} b={23.95} y={820} mode="pop"><Pill bg={C.purple} size={52}>🔄 CARS SWAPPED</Pill></PopBox>
      {/* 24-26.9 boom: first person */}
      <PopBox t={t} a={24.0} b={24.9} y={700} mode="flash"><div style={T(150, { color: C.yellow, textShadow: "0 10px 0 #7A2A00, 0 20px 40px rgba(0,0,0,.6)" })}>BOOM!</div></PopBox>
      <FpFrame t={t} a={24.6} b={26.85} />
      <PopBox t={t} a={25.0} b={26.85} y={1180} mode="up"><Pill bg={C.green} size={46}>🎥 FIRST PERSON, EVEN ON FOOT</Pill></PopBox>
      {/* 26.9-30 do it fast */}
      <PopBox t={t} a={27.0} b={29.95} y={480} mode="flash"><Pill bg={C.red} size={58}>⚡ DO IT FAST</Pill></PopBox>
      <CircleLogo t={t} a={28.2} b={29.95} src="shadow3/rockstar_yellow.png" size={240} x={W / 2} y={720} bg="#FCAF17" ring="#FFE680" pad={0.13} />
      <Stamp t={t} at={29.0} b={29.95} y={960} text="PATCH INCOMING?" color={C.yellow} size={66} />
      {/* 30-32 did it work */}
      <PopBox t={t} a={30.0} b={32.0} y={600} mode="up"><Pill bg={C.purple} size={56}>✅ DID IT WORK?</Pill></PopBox>
      <PopBox t={t} a={31.28} b={32.0} y={760} mode="pop"><Pill bg="rgba(10,8,16,.9)" size={46}>💬 COMMENT BELOW</Pill></PopBox>
      {/* 32.1+ subscribe */}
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
      <Audio src={staticFile("shadowfp/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
