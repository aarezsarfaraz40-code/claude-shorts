/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps, ~38 s): "GTA 6 Update 1.003 fixes 100+ bugs".
 * Same topic as the GTA HIGHEST Update 1.003 long-form, in the Shadow reel edit style (see ShadowPcCrack):
 * clean colour-graded gameplay, small pop-ups on top, calm circular logos, Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { UPD_WORDS as PC_WORDS } from "./shadowUpdWords";

export const UPD_DURATION = 38.4;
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
const SHOTS: Shot[] = [TR(0, 5.6, 0.5), TR(3.9, 35.4, 0.5), F(6.5, 285, 0.5), TR(9.3, 137.6, 0.5), F(11.6, 896, 0.5), F(13.9, 420, 0.5), F(18.0, 553, 0.5), F(22.6, 943, 0.5), F(26.3, 990, 0.5), F(29.8, 1503, 0.5), F(31.9, 62, 0.5), F(34.4, 1512, 0.5)];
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
  if (!pg || t > 34.35) return null;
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

/** big "0 → 100+" counter */
const Counter: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const n = Math.round(interpolate(t, [a, a + 1.1], [0, 100], { ...CL, easing: OUT }));
  return <PopBox t={t} a={a - 0.1} b={b} y={y} mode="zoom3d"><div style={T(230, { color: C.yellow, textShadow: "0 10px 0 #7A2A00, 0 0 40px rgba(255,212,0,.55), 0 20px 40px rgba(0,0,0,.6)" })}>{n}{n >= 100 ? "+" : ""}</div></PopBox>;
};
/** 5 wanted stars that pop in one by one, then get crossed out */
const Stars: React.FC<{ t: number; a: number; b: number; y: number; cross: number }> = ({ t, a, b, y, cross }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", gap: 14, opacity: v, transform: "translateY(-50%)" }}>
      {Array.from({ length: 5 }, (_, i) => {
        const k = pop(t, a + i * 0.12);
        const blink = t < cross && Math.floor((t - a) * 6) % 2 === 0;
        const fill = t >= cross ? "#6b7280" : blink ? "#FFE680" : C.yellow;
        return <svg key={i} width={120} height={120} viewBox="0 0 24 24" style={{ transform: `scale(${k}) rotate(${(1 - k) * -90}deg)`, filter: "drop-shadow(0 8px 12px rgba(0,0,0,.7))", overflow: "visible" }}><path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z" fill={fill} stroke="#000" strokeWidth={1.2} strokeLinejoin="round" /></svg>;
      })}
      {t >= cross && <div style={{ position: "absolute", left: 140, right: 140, top: "50%", height: 24, marginTop: -12, background: C.red, borderRadius: 12, boxShadow: "0 0 0 6px #fff", transform: `rotate(-8deg) scaleX(${p(t, cross, cross + 0.25)})` }} />}
    </div>
  );
};

export const ShadowUpdate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 34.44, tapT = 36.0;
  const BUGS: [string, string, number][] = [["🌀", "Warped across the map", 24.48], ["💦", "Permanently sweaty", 26.32], ["🕳️", "Sinking into the ground", 27.0], ["🛗", "Trapped in elevators", 28.48]];
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "pop", 0.08], [2.4, "whoosh", 0.08], [4.9, "riser", 0.05], [6.1, "ding", 0.08], [7.28, "pop", 0.07], [8.48, "pop", 0.07],
    [9.4, "glitch", 0.06], [10.32, "impact", 0.1], [11.2, "pop", 0.07], [11.5, "pop", 0.07], [13.04, "pop", 0.07],
    [14.32, "tick", 0.08], [16.24, "pop", 0.07], [17.2, "impact", 0.1], [18.7, "pop", 0.07], [20.48, "pop", 0.07], [21.0, "pop", 0.07], [21.92, "impact", 0.1],
    [22.7, "whoosh", 0.08], ...BUGS.map(([, , a]) => [a, "pop", 0.07] as [number, string, number]), [31.04, "impact", 0.1], [32.0, "ding", 0.07],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : UPD_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}

      {/* 0-3.9 hook: Rockstar dropped Update 1.003 */}
      <CircleLogo t={t} a={0.1} b={2.4} src="shadow3/rockstar_yellow.png" size={300} x={W / 2} y={820} bg="#FCAF17" ring="#FFE680" pad={0.13} />
      <PopBox t={t} a={1.2} b={2.4} y={1090} mode="up"><Pill bg="rgba(10,8,16,.9)" size={50}>🎮 GTA 6</Pill></PopBox>
      <PopBox t={t} a={2.4} b={3.9} y={860} mode="zoom3d"><div style={{ textAlign: "center", ...T(104, { textShadow: STROKE }) }}>UPDATE<br /><span style={{ color: C.yellow }}>1.003</span></div></PopBox>
      <PopBox t={t} a={2.9} b={3.9} y={1110} mode="up"><Pill bg={C.green} size={50}>⬇️ OUT NOW</Pill></PopBox>
      {/* 3.9-6.5 100+ fixes */}
      <Counter t={t} a={4.95} b={6.45} y={700} />
      <PopBox t={t} a={4.2} b={6.45} y={960} mode="up"><Pill bg={C.purple} size={56}>🐛 BUGS FIXED</Pill></PopBox>
      {/* 6.5-9.3 PS5 & Xbox */}
      <CircleLogo t={t} a={7.28} b={9.25} src="pccrack/ps.png" size={280} x={W / 2 - 170} y={760} bg="#fff" ring="#2563eb" pad={0.14} />
      <CircleLogo t={t} a={8.48} b={9.25} src="pccrack/xbox.png" size={280} x={W / 2 + 170} y={760} bg="#107C10" ring="#7CFC8A" pad={0} cover />
      <PopBox t={t} a={6.6} b={9.25} y={1000} mode="up"><Pill bg="rgba(10,8,16,.9)" size={46}>✅ PS5 + XBOX SERIES X|S</Pill></PopBox>
      {/* 9.3-13.9 weather */}
      <PopBox t={t} a={9.4} b={11.1} y={620} mode="flash"><div style={{ fontSize: 190, filter: "drop-shadow(0 14px 24px rgba(0,0,0,.6))", transform: `rotate(${Math.sin(t * 9) * 5}deg)` }}>⛈️</div></PopBox>
      <PopBox t={t} a={9.5} b={11.1} y={830} mode="up"><Pill bg={C.red} size={52}>BROKEN WEATHER</Pill></PopBox>
      <Stamp t={t} at={10.32} b={11.1} y={1000} text="FIXED ✓" color={C.green} size={80} />
      <PopBox t={t} a={11.2} b={13.85} y={560} mode="pop"><Pill bg="#0E7490" size={58}>🌧️ RAIN</Pill></PopBox>
      <PopBox t={t} a={11.5} b={13.85} y={710} mode="pop"><Pill bg="#1d4ed8" size={58}>🌀 HURRICANES</Pill></PopBox>
      <PopBox t={t} a={13.04} b={13.85} y={880} mode="up"><Pill bg={C.green} size={50}>📍 BACK IN LEONIDA</Pill></PopBox>
      {/* 13.9-18 wanted level */}
      <Stars t={t} a={14.3} b={17.95} y={620} cross={17.2} />
      <PopBox t={t} a={14.9} b={17.95} y={800} mode="up"><Pill bg="rgba(10,8,16,.9)" size={48}>🚨 FOR NO REASON</Pill></PopBox>
      <PopBox t={t} a={16.24} b={17.95} y={940} mode="pop"><Pill bg="#1d4ed8" size={48}>👀 0 WITNESSES</Pill></PopBox>
      <Stamp t={t} at={17.2} b={17.95} y={1110} text="GONE" color={C.green} size={84} />
      {/* 18-22.6 Missing Tourists + switching */}
      <PopBox t={t} a={18.6} b={22.55} y={400} mode="up"><Pill bg="rgba(10,8,16,.9)" size={44}>🎯 MISSION: MISSING TOURISTS</Pill></PopBox>
      <CircleLogo t={t} a={20.48} b={22.55} src="shadowupd/jason_c.jpg" size={300} x={W / 2 - 190} y={720} bg="#000" ring="#FFD400" cover />
      <CircleLogo t={t} a={21.0} b={22.55} src="shadowupd/lucia_c.jpg" size={300} x={W / 2 + 190} y={720} bg="#000" ring="#FF3D8B" cover />
      <PopBox t={t} a={20.2} b={22.55} y={720} mode="pop"><div style={{ fontSize: 90, transform: `rotate(${(t - 20.2) * 120}deg)`, filter: "drop-shadow(0 8px 14px rgba(0,0,0,.7))" }}>🔄</div></PopBox>
      <PopBox t={t} a={20.5} b={22.55} y={920} mode="up"><div style={{ display: "flex", gap: 210 }}><Pill bg="#B45309" size={42}>JASON</Pill><Pill bg="#BE185D" size={42}>LUCIA</Pill></div></PopBox>
      <Stamp t={t} at={21.92} b={22.55} y={1090} text="FIXED ✓" color={C.green} size={80} />
      {/* 22.6-24.2 funniest */}
      <PopBox t={t} a={22.7} b={24.15} y={700} mode="zoom3d"><div style={{ textAlign: "center" }}><div style={{ fontSize: 170, filter: "drop-shadow(0 14px 24px rgba(0,0,0,.6))" }}>😂</div><div style={T(84, { textShadow: STROKE, color: C.yellow })}>FUNNIEST BUGS</div></div></PopBox>
      {/* 24.2-29.8 bug list */}
      {BUGS.map(([e, l, a], i) => {
        if (t < a || t > 29.9) return null;
        const k = pop(t, a);
        const done = t >= 30.9;
        return <div key={l} style={{ position: "absolute", left: 0, right: 0, top: 480 + i * 150, display: "flex", justifyContent: "center", transform: `translateX(${(1 - p(t, a, a + 0.35)) * (i % 2 ? 300 : -300)}px) scale(${0.6 + 0.4 * k})`, opacity: Math.min(1, k * 1.5) * (1 - p(t, 29.6, 29.9, IN)) }}><Pill bg={done ? C.green : "rgba(10,8,16,.9)"} size={46}>{e} {l}</Pill></div>;
      })}
      {/* 29.8-31.9 all fixed */}
      <PopBox t={t} a={29.9} b={31.85} y={1000} mode="zoom3d"><div style={{ fontSize: 170, transform: `rotate(${Math.sin(t * 10) * 8}deg)`, filter: "drop-shadow(0 14px 24px rgba(0,0,0,.6))" }}>🤣</div></PopBox>
      <Stamp t={t} at={31.04} b={31.85} y={1220} text="ALL FIXED ✓" color={C.green} size={84} />
      {/* 31.9-34.4 comment */}
      <PopBox t={t} a={31.95} b={34.35} y={600} mode="up"><Pill bg={C.purple} size={56}>🐛 WHICH BUG<br />GOT YOU?</Pill></PopBox>
      <PopBox t={t} a={33.1} b={34.35} y={830} mode="pop"><Pill bg="rgba(10,8,16,.9)" size={46}>💬 COMMENT BELOW</Pill></PopBox>
      {/* 34.4+ subscribe (small card on top of gameplay) */}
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
      <Audio src={staticFile("shadowupd/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
