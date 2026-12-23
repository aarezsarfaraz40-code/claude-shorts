/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): "The 2 viral Trailer 1 girls — who they are in the game".
 * Shadow reel edit style: colour-graded gameplay, small pop-ups, calm circle images, Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { NPC_WORDS as PC_WORDS } from "./shadowNpcWords";

export const NPC_DURATION = 31.0;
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
const SHOTS: Shot[] = [TR(0, 155), TR(3.6, 100), TR(7.1, 40), TR(11.48, 92), F(13.76, 1030), TR(17.44, 128), F(20.8, 585), F(22.08, 760), F(24.8, 15), TR(27.9, 135)];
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
  if (!pg || t > 27.85) return null;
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

export const ShadowNpc: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 27.9, tapT = 29.4;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.2, "pop", 0.08], [0.5, "pop", 0.08], [2.1, "pop", 0.07], [3.7, "impact", 0.09], [5.0, "pop", 0.07],
    [7.2, "pop", 0.07], [7.7, "pop", 0.07], [9.5, "pop", 0.07], [10.96, "impact", 0.1],
    [11.6, "pop", 0.07], [12.1, "pop", 0.07], [12.6, "ding", 0.07], [14.0, "pop", 0.07], [14.32, "pop", 0.07], [16.1, "pop", 0.07],
    [17.5, "pop", 0.07], [17.7, "pop", 0.07], [18.5, "pop", 0.07], [19.3, "pop", 0.07], [20.8, "pop", 0.07], [22.3, "ding", 0.08],
    [24.9, "pop", 0.07], [25.4, "pop", 0.07], [26.9, "pop", 0.07],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const pink = "#FF3D8B", mud = "#A16207";
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : NPC_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}

      {/* 0-3.55 the 2 viral girls from Trailer 1 */}
      <CircleLogo t={t} a={0.2} b={3.5} src="shadownpc/bal_tr.jpg" size={300} x={W / 2 - 190} y={720} bg="#000" ring={pink} cover />
      <CircleLogo t={t} a={0.5} b={3.5} src="shadownpc/mud_tr.jpg" size={300} x={W / 2 + 190} y={720} bg="#000" ring={mud} cover />
      <PopBox t={t} a={0.9} b={3.5} y={460} mode="flash"><Pill bg={C.red} size={54}>🔥 2 VIRAL GIRLS</Pill></PopBox>
      <PopBox t={t} a={2.1} b={3.5} y={960} mode="up"><Pill bg="rgba(10,8,16,.9)" size={46}>🎬 FROM TRAILER 1</Pill></PopBox>
      {/* 3.6-7.0 three years later */}
      <PopBox t={t} a={3.7} b={6.95} y={760} mode="zoom3d"><div style={{ textAlign: "center" }}><div style={{ fontSize: 110 }}>⏳</div><div style={T(110, { color: C.yellow, textShadow: "0 8px 0 #7A2A00, 0 16px 30px rgba(0,0,0,.6)" })}>3 YEARS<br />LATER</div></div></PopBox>
      <PopBox t={t} a={5.0} b={6.95} y={1110} mode="pop"><Pill bg={C.purple} size={48}>🔍 FOUND IN THE GAME</Pill></PopBox>
      {/* 7.1-11.44 #1 balcony girl — not Lucia */}
      <PopBox t={t} a={7.2} b={11.4} y={460} mode="up"><Pill bg={pink} size={54}>#1 BALCONY GIRL</Pill></PopBox>
      <CircleLogo t={t} a={7.7} b={11.4} src="shadownpc/bal_tr.jpg" size={310} x={W / 2 - 190} y={730} bg="#000" ring={pink} cover />
      <CircleLogo t={t} a={9.5} b={11.4} src="shadowupd/lucia_c.jpg" size={310} x={W / 2 + 190} y={730} bg="#000" ring="#fff" cover />
      <Label t={t} a={9.6} b={11.4} x={W / 2 + 190} y={920} bg="#111">LUCIA?</Label>
      <Stamp t={t} at={10.96} b={11.4} y={1080} text="NOT LUCIA" size={90} />
      {/* 11.48-17.4 famous in-game model, Day Release mission */}
      <CircleLogo t={t} a={11.6} b={17.35} src="shadownpc/bal_tr.jpg" size={280} x={W / 2 - 200} y={680} bg="#000" ring={pink} cover />
      <Label t={t} a={11.7} b={17.35} x={W / 2 - 200} y={860} bg="#111">TRAILER 1</Label>
      <PopBox t={t} a={11.9} b={17.35} y={680} mode="pop"><div style={{ fontSize: 80, filter: "drop-shadow(0 6px 10px rgba(0,0,0,.7))" }}>➜</div></PopBox>
      <CircleLogo t={t} a={12.1} b={17.35} src="shadownpc/bal_ig.jpg" size={280} x={W / 2 + 200} y={680} bg="#000" ring={C.green} cover />
      <Label t={t} a={12.2} b={17.35} x={W / 2 + 200} y={860} bg="#15803D">IN-GAME</Label>
      <PopBox t={t} a={12.6} b={17.35} y={980} mode="zoom3d"><Pill bg={pink} size={50}>📸 FAMOUS IN-GAME MODEL</Pill></PopBox>
      <CircleLogo t={t} a={14.0} b={17.35} src="shadowupd/jason_c.jpg" size={160} x={W / 2 - 95} y={1150} bg="#000" ring="#FFD400" cover />
      <CircleLogo t={t} a={14.32} b={17.35} src="shadowupd/lucia_c.jpg" size={160} x={W / 2 + 95} y={1150} bg="#000" ring={pink} cover />
      <PopBox t={t} a={16.1} b={17.35} y={1300} mode="flash"><Pill bg="rgba(10,8,16,.92)" size={40}>🎬 MISSION: DAY RELEASE</Pill></PopBox>
      {/* 17.44-24.7 #2 mud girl */}
      <PopBox t={t} a={17.5} b={24.7} y={460} mode="up"><Pill bg={mud} size={54}>#2 MUD GIRL</Pill></PopBox>
      <CircleLogo t={t} a={17.7} b={24.7} src="shadownpc/mud_tr.jpg" size={280} x={W / 2 - 200} y={690} bg="#000" ring={mud} cover />
      <Label t={t} a={17.8} b={24.7} x={W / 2 - 200} y={870} bg="#111">TRAILER 1</Label>
      <PopBox t={t} a={18.3} b={24.7} y={690} mode="pop"><div style={{ fontSize: 80, filter: "drop-shadow(0 6px 10px rgba(0,0,0,.7))" }}>➜</div></PopBox>
      <CircleLogo t={t} a={18.5} b={24.7} src="shadownpc/mud_ig.jpg" size={280} x={W / 2 + 200} y={690} bg="#000" ring={C.green} cover />
      <Label t={t} a={18.6} b={24.7} x={W / 2 + 200} y={870} bg="#15803D">IN-GAME</Label>
      <PopBox t={t} a={19.3} b={24.7} y={990} mode="pop"><Pill bg="rgba(10,8,16,.9)" size={48}>🎲 RANDOM NPC</Pill></PopBox>
      <PopBox t={t} a={20.8} b={24.7} y={1110} mode="zoom3d"><Pill bg={mud} size={44}>📍 THRILLBILLY MUD CLUB</Pill></PopBox>
      <PopBox t={t} a={22.3} b={24.7} y={1240} mode="flash"><Pill bg={C.green} size={44}>✅ YOU CAN FIND HER</Pill></PopBox>
      {/* 24.8-27.85 question */}
      <CircleLogo t={t} a={24.9} b={27.8} src="shadownpc/bal_tr.jpg" size={260} x={W / 2 - 170} y={680} bg="#000" ring={pink} cover />
      <CircleLogo t={t} a={25.4} b={27.8} src="shadowupd/lucia_c.jpg" size={260} x={W / 2 + 170} y={680} bg="#000" ring="#fff" cover />
      <PopBox t={t} a={25.4} b={27.8} y={680} mode="zoom3d"><div style={T(90, { color: C.yellow, textShadow: STROKE })}>=</div></PopBox>
      <PopBox t={t} a={25.6} b={27.8} y={900} mode="up"><Pill bg={C.purple} size={50}>🤔 DID YOU THINK SO?</Pill></PopBox>
      <PopBox t={t} a={26.9} b={27.8} y={1030} mode="pop"><Pill bg="rgba(10,8,16,.9)" size={46}>💬 COMMENT BELOW</Pill></PopBox>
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
      <Audio src={staticFile("shadownpc/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
