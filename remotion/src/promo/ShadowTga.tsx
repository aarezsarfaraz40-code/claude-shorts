/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): GTA 6 in the final round of The Game Awards Players' Voice — voting closed, winner revealed Dec 10.
 * Shadow reel edit style: colour-graded gameplay, small pop-ups, Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TGA_WORDS as PC_WORDS } from "./shadowTgaWords";

export const TGA_DURATION = 27.8;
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
const SHOTS: Shot[] = [F(0, 820), F(2.5, 355), TR(5.1, 78), TR(7.14, 120), F(10.0, 725), TR(12.43, 88), F(16.35, 1160), TR(18.07, 24), TR(21.08, 52), TR(22.95, 33), F(24.55, 980)];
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
  if (!pg || t > 24.5) return null;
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
const GOLD = "#E9C46A";
/** gold-bracket award badge */
const Badge: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 54 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
    <div style={{ width: 22, height: size * 1.9, border: `5px solid ${GOLD}`, borderRight: "none" }} />
    <div style={{ padding: "14px 30px", background: "rgba(8,18,24,.9)", boxShadow: SHADOW, ...T(size, { color: GOLD, letterSpacing: 4, textAlign: "center" }) }}>{children}</div>
    <div style={{ width: 22, height: size * 1.9, border: `5px solid ${GOLD}`, borderLeft: "none" }} />
  </div>
);
/** calendar date card */
const DateCard: React.FC<{ mon: string; day: string; sub: string; color: string }> = ({ mon, day, sub, color }) => (
  <div style={{ width: 300, borderRadius: 26, overflow: "hidden", background: "#fff", boxShadow: SHADOW, textAlign: "center" }}>
    <div style={{ background: color, padding: "10px 0", ...T(40) }}>{mon}</div>
    <div style={T(130, { color: "#111", lineHeight: 1.1 })}>{day}</div>
    <div style={{ paddingBottom: 14, ...T(34, { color: "#444" }) }}>{sub}</div>
  </div>
);

export const ShadowTga: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 24.55, tapT = 26.05;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.25, "impact", 0.11], [4.34, "impact", 0.1], [5.3, "pop", 0.08], [5.94, "ding", 0.08],
    [7.3, "pop", 0.07], [8.1, "impact", 0.09], [11.62, "impact", 0.11],
    [12.55, "pop", 0.08], [13.0, "impact", 0.09], [13.23, "pop", 0.07], [15.15, "pop", 0.08],
    [16.6, "pop", 0.07], [17.1, "pop", 0.07], [19.3, "pop", 0.07], [21.7, "impact", 0.1],
    [23.1, "ding", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : TGA_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}

      {/* 0-2.4 voting closed */}
      <PopBox t={t} a={0.25} b={2.42} y={760} mode="zoom3d"><div style={{ fontSize: 150, filter: "drop-shadow(0 10px 16px rgba(0,0,0,.7))" }}>🔒</div></PopBox>
      <Stamp t={t} at={0.4} b={2.42} y={1000} text="VOTING CLOSED" size={92} />
      {/* 2.5-4.9 final round */}
      <PopBox t={t} a={4.34} b={5.05} y={1150} mode="zoom3d"><Pill bg={C.red} size={66}>🏆 FINAL ROUND!</Pill></PopBox>
      {/* 5.1-7.1 The Game Awards — Players' Voice */}
      <PopBox t={t} a={5.3} b={7.08} y={680} mode="zoom3d"><Badge size={58}>🏆 THE GAME AWARDS</Badge></PopBox>
      <PopBox t={t} a={5.94} b={7.08} y={880} mode="up"><div style={T(96, { color: "#fff", textShadow: STROKE, letterSpacing: 3 })}>PLAYERS' VOICE</div></PopBox>
      {/* 7.14-12.3 100% fan voted, you decided */}
      <PopBox t={t} a={7.3} b={12.3} y={520} mode="up"><Pill bg="rgba(10,8,16,.9)" size={50}>👥 VOTED BY FANS</Pill></PopBox>
      <PopBox t={t} a={8.1} b={12.3} y={720} mode="zoom3d"><div style={T(190, { color: C.yellow, textShadow: "0 10px 0 #7A2A00, 0 18px 34px rgba(0,0,0,.6)" })}>100%</div></PopBox>
      <Stamp t={t} at={11.62} b={12.3} y={960} text="YOU DECIDED" color={C.green} size={92} />
      {/* 12.43-16.3 voting closed Dec 9, winner Dec 10 */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0 }}>
        <PopBox t={t} a={12.55} b={16.3} y={720} mode="zoom3d"><div style={{ display: "flex", gap: 60, alignItems: "center" }}>
          <div style={{ position: "relative" }}>
            <DateCard mon="DEC" day="9" sub="VOTING" color={C.red} />
            <div style={{ position: "absolute", left: -20, right: -20, top: 120, textAlign: "center", transform: `rotate(-14deg) scale(${pop(t, 13.0)})`, opacity: t > 13.0 ? 1 : 0 }}><span style={{ padding: "6px 18px", border: "6px solid #E5243B", borderRadius: 10, background: "rgba(255,255,255,.9)", ...T(46, { color: "#E5243B" }) }}>CLOSED</span></div>
          </div>
          <div style={{ opacity: t > 15.1 ? 1 : 0, transform: `scale(${pop(t, 15.15)})` }}><DateCard mon="DEC" day="10" sub="WINNER" color={GOLD} /></div>
        </div></PopBox>
      </div>
      <PopBox t={t} a={13.23} b={16.3} y={1050} mode="pop"><Pill bg="rgba(10,8,16,.9)" size={46}>🏆 WINNER REVEALED LIVE</Pill></PopBox>
      {/* 16.35-22.75 13 years, biggest fanbase */}
      <PopBox t={t} a={16.6} b={22.75} y={690} mode="zoom3d">
        <div style={{ width: 470, height: 470, borderRadius: 30, overflow: "hidden", border: `6px solid ${GOLD}`, boxShadow: `0 0 ${40 + 18 * Math.sin(t * 4)}px rgba(233,196,106,.7), ${SHADOW}` }}>
          <Img src={staticFile("shadowtga/art.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </PopBox>
      <PopBox t={t} a={17.1} b={22.75} y={1000} mode="up"><Pill bg="rgba(10,8,16,.9)" size={46}>⏳ 13 YEARS OF WAITING</Pill></PopBox>
      <PopBox t={t} a={19.3} b={22.75} y={1120} mode="pop"><Pill bg={C.purple} size={48}>🔥 BIGGEST FANBASE</Pill></PopBox>
      <PopBox t={t} a={21.7} b={22.75} y={1250} mode="flash"><Pill bg={C.red} size={50}>🤔 CAN ANYTHING BEAT IT?</Pill></PopBox>
      {/* 22.95-24.5 will GTA 6 win? */}
      <PopBox t={t} a={23.1} b={24.5} y={1150} mode="zoom3d"><Pill bg={C.purple} size={60}>🏆 WILL GTA 6 WIN?</Pill></PopBox>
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
      <Audio src={staticFile("shadowtga/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
