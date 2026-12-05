/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps, ~38.6 s): "The 2021 San Andreas photo was a GTA 6 house".
 * Owner-supplied screenshots (SA Definitive Edition bar photo + GTA 6 Belville house), AI-upscaled (EDSR x4) and graded.
 * Shadow reel edit style (see ShadowPcCrack): clean colour-graded gameplay, small pop-ups on top,
 * calm circular images, Mike VO, NO music, quiet SFX. Garage notes shown as an illustrative note graphic.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SA_WORDS as PC_WORDS } from "./shadowSaWords";

export const SA_DURATION = 38.6;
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
const SHOTS: Shot[] = [F(0, 3, 0.5), F(5.25, 240, 0.5), F(10.6, 135, 0.5), F(15.5, 375, 0.5), F(18.2, 780, 0.5), F(24.3, 1005, 0.5), F(28.3, 480, 0.5), F(31.3, 675, 0.5), F(34.4, 915, 0.5)];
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

/** photo card with a label tag */
const PhotoCard: React.FC<{ t: number; a: number; b: number; y: number; src: string; w: number; h: number; tag: string; tagBg: string; mode?: "pop" | "up" | "zoom3d" | "flash"; rot?: number }> = ({ t, a, b, y, src, w, h, tag, tagBg, mode = "zoom3d", rot = 0 }) => (
  <PopBox t={t} a={a} b={b} y={y} mode={mode}>
    <div style={{ position: "relative", width: w, height: h, transform: `rotate(${rot}deg)`, borderRadius: 22, overflow: "hidden", border: "7px solid #fff", boxShadow: `${SHADOW}, 0 0 40px rgba(0,0,0,.4)` }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", left: 16, top: 16, padding: "6px 18px 9px", borderRadius: 12, background: tagBg, ...T(34) }}>{tag}</div>
    </div>
  </PopBox>
);
/** the San Andreas photo hanging on the bar wall, in a wooden frame */
const WallFrame: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => (
  <PopBox t={t} a={a} b={b} y={y} mode="zoom3d">
    <div style={{ position: "relative", padding: 26, borderRadius: 10, background: "linear-gradient(135deg,#7c4a21,#4a2a10 60%,#8a5a2b)", boxShadow: `inset 0 0 0 4px #2b1606, ${SHADOW}`, transform: `rotate(${Math.sin((t - a) * 1.4) * 2}deg)` }}>
      <div style={{ position: "absolute", left: "50%", top: -60, width: 4, height: 64, background: "#222", transform: "translateX(-50%)" }} />
      <div style={{ width: 470, height: 500, border: "10px solid #f4efe2", overflow: "hidden" }}>
        <Img src={staticFile("shadowsa/sa_photo.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "sepia(.12)" }} />
      </div>
    </div>
  </PopBox>
);
/** handwritten-style note (illustrative) — lines appear when spoken */
const Note: React.FC<{ t: number; a: number; b: number; y: number; lines: [string, number][] }> = ({ t, a, b, y, lines }) => (
  <PopBox t={t} a={a} b={b} y={y} mode="up">
    <div style={{ width: 760, padding: "34px 40px 40px", borderRadius: 8, background: "linear-gradient(180deg,#fbf6e6,#efe6c8)", boxShadow: SHADOW, transform: "rotate(-2.5deg)", backgroundImage: "repeating-linear-gradient(180deg, transparent 0 62px, rgba(70,110,200,.25) 62px 64px)" }}>
      <div style={{ position: "absolute", left: "50%", top: -18, width: 160, height: 40, marginLeft: -80, background: "rgba(255,255,255,.65)", transform: "rotate(3deg)" }} />
      <div style={T(30, { color: "#7a1d1d", letterSpacing: 3, marginBottom: 14 })}>📝 NOTE FOUND IN THE GARAGE</div>
      {lines.map(([l, at]) => (
        <div key={l} style={{ fontFamily: "'Comic Sans MS', 'Segoe Print', cursive", fontWeight: 700, fontSize: 44, lineHeight: "64px", color: "#1e1b4b", opacity: p(t, at, at + 0.3), transform: `translateX(${(1 - p(t, at, at + 0.3)) * -30}px)` }}>{l}</div>
      ))}
    </div>
  </PopBox>
);

export const ShadowSaHouse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 34.45, tapT = 36.1;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.3, "pop", 0.08], [1.92, "pop", 0.07], [3.76, "whoosh", 0.08], [4.4, "impact", 0.1],
    [5.5, "pop", 0.07], [7.28, "whoosh", 0.07], [8.48, "pop", 0.07], [9.6, "glitch", 0.06],
    [10.9, "whoosh", 0.08], [12.24, "impact", 0.1], [14.08, "pop", 0.07], [15.52, "riser", 0.05], [16.0, "ding", 0.07],
    [18.84, "glitch", 0.08], [19.88, "pop", 0.07], [21.24, "whoosh", 0.07], [22.64, "tick", 0.07], [24.48, "tick", 0.07], [26.64, "tick", 0.07],
    [28.68, "pop", 0.07], [29.84, "pop", 0.07], [30.44, "pop", 0.07], [31.52, "pop", 0.07], [32.0, "pop", 0.07], [33.52, "ding", 0.07],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : SA_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}

      {/* 0-5.25 hook: 2021 SA photo = GTA 6 house */}
      <PhotoCard t={t} a={0.3} b={5.2} y={560} src="shadowsa/sa_wide.jpg" w={800} h={360} tag="SAN ANDREAS • 2021" tagBg="#1d4ed8" rot={-2} />
      <PhotoCard t={t} a={3.76} b={5.2} y={990} src="shadowsa/gta6_wide.jpg" w={800} h={360} tag="GTA 6 • 2026" tagBg={C.purple} mode="up" rot={2} />
      <Stamp t={t} at={4.4} b={5.2} y={1250} text="SAME HOUSE!" size={74} />
      {/* 5.25-10.6 the photo on the alien bar wall */}
      <PopBox t={t} a={5.5} b={10.55} y={420} mode="up"><Pill bg="rgba(10,8,16,.9)" size={44}>🎮 SAN ANDREAS REMASTER</Pill></PopBox>
      <WallFrame t={t} a={7.28} b={10.55} y={830} />
      <EmojiCircle t={t} a={9.6} b={10.55} size={170} x={W / 2 + 300} y={560} bg="#0b3d1e" ring="#4ADE80">👽</EmojiCircle>
      <PopBox t={t} a={8.48} b={10.55} y={1190} mode="pop"><Pill bg="#15803d" size={50}>👽 LIL' PROBE'INN</Pill></PopBox>
      {/* 10.6-15.5 the exact house in GTA 6, Belville */}
      <PhotoCard t={t} a={10.9} b={15.45} y={790} src="shadowsa/gta6_jason.jpg" w={600} h={600} tag="GTA 6" tagBg={C.purple} />
      <Stamp t={t} at={12.24} b={15.45} y={1170} text="EXACT MATCH ✓" color={C.green} size={70} />
      <PopBox t={t} a={14.08} b={15.45} y={420} mode="pop"><Pill bg={C.red} size={48}>📍 BELVILLE, LEONIDA</Pill></PopBox>
      {/* 15.5-18.2 five years early */}
      <PopBox t={t} a={15.52} b={18.15} y={720} mode="zoom3d"><div style={T(130, { color: "#fff", textShadow: STROKE })}>2021 <span style={{ color: C.yellow }}>➜</span> 2026</div></PopBox>
      <PopBox t={t} a={16.0} b={18.15} y={930} mode="up"><Pill bg={C.purple} size={54}>⏳ 5 YEARS EARLY</Pill></PopBox>
      {/* 18.2-28.3 creepy garage notes */}
      <PopBox t={t} a={18.84} b={21.2} y={460} mode="flash"><Pill bg="#111" size={56}>😨 IT GETS CREEPIER</Pill></PopBox>
      <CircleLogo t={t} a={19.88} b={21.2} src="shadowsa/garage.jpg" size={400} x={W / 2} y={820} bg="#000" ring="#e5e7eb" cover />
      <PopBox t={t} a={20.24} b={21.2} y={1080} mode="up"><Pill bg="rgba(10,8,16,.9)" size={46}>🚪 THE GARAGE</Pill></PopBox>
      <Note t={t} a={21.24} b={28.25} y={800} lines={[["\"I'm trapped in a video game\"", 22.64], ["✈️ Can't buy a ticket to Los Santos", 24.72], ["🚗 Can't drive out of Leonida", 27.0]]} />
      {/* 28.3-31.3 initials: Jason & Lucia */}
      <PopBox t={t} a={28.68} b={31.25} y={460} mode="up"><Pill bg="rgba(10,8,16,.9)" size={48}>🔍 THE INITIALS...</Pill></PopBox>
      <CircleLogo t={t} a={29.84} b={31.25} src="shadowupd/jason_c.jpg" size={280} x={W / 2 - 180} y={760} bg="#000" ring="#FFD400" cover />
      <CircleLogo t={t} a={30.44} b={31.25} src="shadowupd/lucia_c.jpg" size={280} x={W / 2 + 180} y={760} bg="#000" ring="#FF3D8B" cover />
      <PopBox t={t} a={29.9} b={31.25} y={970} mode="up"><div style={{ display: "flex", gap: 230 }}><Pill bg="#B45309" size={48}>J</Pill><div style={{ opacity: t >= 30.44 ? 1 : 0 }}><Pill bg="#BE185D" size={48}>L</Pill></div></div></PopBox>
      {/* 31.3-34.4 planned all along? */}
      <CircleLogo t={t} a={31.52} b={34.35} src="shadow3/rockstar_yellow.png" size={260} x={W / 2} y={640} bg="#FCAF17" ring="#FFE680" pad={0.13} />
      <PopBox t={t} a={32.0} b={34.35} y={900} mode="up"><Pill bg={C.purple} size={52}>🤔 PLANNED ALL ALONG?</Pill></PopBox>
      <PopBox t={t} a={33.52} b={34.35} y={1030} mode="pop"><Pill bg="rgba(10,8,16,.9)" size={46}>💬 COMMENT BELOW</Pill></PopBox>
      {/* 34.45+ subscribe */}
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
      <Audio src={staticFile("shadowsa/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
