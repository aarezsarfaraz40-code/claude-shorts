/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps, ~39.4 s): "Criminal profile (Professional → Irredeemable) decides the GTA 6 ending".
 * Profile icons = owner-supplied image, AI-upscaled. Ending rules per community guides (best ending: both Professional,
 * relationship "Hot Together", savings goal; Violent or worse → Jason pulls a gun on the bridge).
 * Shadow reel edit style (see ShadowPcCrack). VO sped up 1.04x — all VO-anchored times are written as k(original).
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { PROF_WORDS as PC_WORDS } from "./shadowProfWords";

export const PROF_DURATION = 39.4;
const k = (x: number) => x / 1.04;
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
const SHOTS: Shot[] = [F(0, 20, 0.5), F(k(5.0), 165, 0.5), F(k(14.0), 195, 0.5), F(k(18.36), 300, 0.5), F(k(20.56), 390, 0.5), F(k(26.4), 1072, 0.5), F(k(29.0), 735, 0.5), F(k(31.88), 810, 0.5), F(k(34.88), 1047, 0.5), F(35.65, 926, 0.5)];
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
  if (!pg || t > 35.6) return null;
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

const TIERS: { id: string; name: string; color: string }[] = [
  { id: "professional", name: "PROFESSIONAL", color: "#16A34A" },
  { id: "hardened", name: "HARDENED", color: "#CA8A04" },
  { id: "violent", name: "VIOLENT", color: "#9333EA" },
  { id: "psycho", name: "PSYCHO", color: "#DC2626" },
  { id: "irredeemable", name: "IRREDEEMABLE", color: "#334155" },
];
/** the 5-step profile ladder; `active` (float) = which tier is highlighted */
const Ladder: React.FC<{ t: number; a: number; b: number; y: number; showAt: number[]; active: number }> = ({ t, a, b, y, showAt, active }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const size = 168, gap = 10, x0 = (W - (size * 5 + gap * 4)) / 2;
  const cur = Math.max(0, Math.min(4, Math.round(active)));
  return (
    <div style={{ position: "absolute", left: 0, top: y - size / 2, width: W, height: size + 140, opacity: v }}>
      {/* track */}
      <div style={{ position: "absolute", left: x0 + size / 2, width: (size + gap) * 4, top: size / 2 - 8, height: 16, borderRadius: 8, background: "linear-gradient(90deg,#16A34A,#CA8A04,#9333EA,#DC2626,#334155)", opacity: 0.85, boxShadow: SHADOW }} />
      {TIERS.map((tr, i) => {
        const kk = pop(t, showAt[i]);
        const on = i === cur && t >= showAt[i];
        return (
          <div key={tr.id} style={{ position: "absolute", left: x0 + i * (size + gap), top: 0, width: size, height: size, borderRadius: "50%", overflow: "hidden", background: "#7a4b7e", opacity: Math.min(1, kk * 1.5) * (on ? 1 : 0.75), transform: `scale(${(0.5 + 0.5 * kk) * (on ? 1.14 : 0.92)})`, boxShadow: on ? `0 0 0 7px ${tr.color}, 0 0 40px ${tr.color}` : `0 0 0 4px rgba(255,255,255,.7), ${SHADOW}` }}>
            <Img src={staticFile(`shadowprof/${tr.id}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        );
      })}
      {t >= showAt[0] && (
        <div style={{ position: "absolute", left: 0, right: 0, top: size + 40, display: "flex", justifyContent: "center" }}>
          <div key={cur} style={{ transform: `scale(${0.85 + 0.15 * pop(t, Math.max(showAt[cur], a))})` }}><Pill bg={TIERS[cur].color} size={60}>{TIERS[cur].name}</Pill></div>
        </div>
      )}
    </div>
  );
};
/** 4-step relationship meter */
const LoveMeter: React.FC<{ t: number; a: number; b: number; y: number; fillTo: number }> = ({ t, a, b, y, fillTo }) => (
  <PopBox t={t} a={a} b={b} y={y} mode="zoom3d">
    <div style={{ width: 820, padding: "26px 30px", borderRadius: 26, background: "rgba(12,9,20,.92)", border: "4px solid #FF3D8B", boxShadow: SHADOW }}>
      <div style={T(44, { textAlign: "center", marginBottom: 18 })}>❤️ RELATIONSHIP METER</div>
      <div style={{ display: "flex", gap: 12 }}>
        {[0, 1, 2, 3].map((i) => {
          const f = interpolate(t, [a + 0.4 + i * 0.35, a + 0.7 + i * 0.35], [0, 1], CL) * (i < fillTo ? 1 : 0);
          return <div key={i} style={{ flex: 1, height: 46, borderRadius: 12, background: "#2a2438", overflow: "hidden" }}><div style={{ width: `${f * 100}%`, height: "100%", background: ["#64748b", "#f59e0b", "#f97316", "#FF3D8B"][i] }} /></div>;
        })}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, ...T(30, { color: "#cbd5e1" }) }}><span>💔 RUNNING ON EMPTY</span><span style={{ color: "#FF8FB8" }}>HOT TOGETHER 🔥</span></div>
    </div>
  </PopBox>
);
/** best-ending checklist */
const BestList: React.FC<{ t: number; a: number; b: number; y: number; rows: [string, number][] }> = ({ t, a, b, y, rows }) => (
  <PopBox t={t} a={a} b={b} y={y} mode="up">
    <div style={{ width: 820, borderRadius: 26, background: "rgba(12,9,20,.92)", border: `4px solid ${C.yellow}`, boxShadow: SHADOW, padding: "24px 32px" }}>
      {rows.map(([l, at]) => {
        const kk = pop(t, at);
        return (
          <div key={l} style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 10, marginBottom: 10, opacity: Math.min(1, kk * 1.5) }}>
            <div style={{ width: 58, height: 58, borderRadius: 14, background: C.green, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${0.6 + 0.4 * kk})`, ...T(40) }}>✓</div>
            <div style={T(42, { whiteSpace: "nowrap" })}>{l}</div>
          </div>
        );
      })}
    </div>
  </PopBox>
);

export const ShadowProfile: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 35.7, tapT = 37.3;
  const named = [k(8.8), k(9.72), k(10.68), k(11.6), k(12.64)];
  // ladder highlight: follows the spoken tier, resets to Professional, then slides to Irredeemable on "pushes them darker"
  const active = t < k(14.0)
    ? named.reduce((acc, at, i) => (t >= at ? i : acc), 0)
    : interpolate(t, [k(14.6), k(17.9)], [0, 4], { ...CL, easing: Easing.bezier(0.5, 0, 0.5, 1) });
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [k(0.4), "pop", 0.08], [k(2.56), "pop", 0.07], [k(3.0), "pop", 0.07], [k(3.44), "impact", 0.09],
    [k(5.6), "pop", 0.07], ...named.map((x) => [x, "pop", 0.07] as [number, string, number]), [k(12.64), "boom", 0.06],
    [k(14.24), "pop", 0.07], [k(16.0), "glitch", 0.07], [k(17.6), "impact", 0.08],
    [k(18.5), "whoosh", 0.07], [k(20.92), "ding", 0.07], [k(22.52), "tick", 0.08], [k(24.16), "tick", 0.08], [k(25.28), "tick", 0.08],
    [k(26.88), "pop", 0.07], [k(27.4), "pop", 0.07], [k(27.96), "impact", 0.09],
    [k(30.24), "glitch", 0.08], [k(32.24), "whoosh", 0.07], [k(33.2), "pop", 0.07], [k(34.0), "boom", 0.09],
    [k(35.04), "pop", 0.07], [k(36.28), "pop", 0.07],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : PROF_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}

      {/* 0-4.9 hook: your choices decide if Jason & Lucia survive */}
      <PopBox t={t} a={k(0.3)} b={k(4.9)} y={460} mode="zoom3d"><div style={{ textAlign: "center", ...T(84, { textShadow: STROKE }) }}>YOUR CHOICES<br /><span style={{ color: C.yellow }}>= THE ENDING</span></div></PopBox>
      <CircleLogo t={t} a={k(2.56)} b={k(4.9)} src="shadowupd/jason_c.jpg" size={260} x={W / 2 - 170} y={790} bg="#000" ring="#FFD400" cover />
      <CircleLogo t={t} a={k(3.0)} b={k(4.9)} src="shadowupd/lucia_c.jpg" size={260} x={W / 2 + 170} y={790} bg="#000" ring="#FF3D8B" cover />
      <Stamp t={t} at={k(3.44)} b={k(4.9)} y={1060} text="SURVIVE?" color={C.yellow} size={80} />
      {/* 5-18.3 criminal profile ladder */}
      <PopBox t={t} a={k(5.6)} b={k(18.3)} y={440} mode="up"><Pill bg="rgba(10,8,16,.9)" size={50}>🧠 CRIMINAL PROFILE</Pill></PopBox>
      <PopBox t={t} a={k(7.48)} b={k(8.75)} y={720} mode="pop"><div style={T(110, { color: C.yellow, textShadow: STROKE })}>5 LEVELS</div></PopBox>
      <Ladder t={t} a={k(8.75)} b={k(18.3)} y={700} showAt={named} active={active} />
      <PopBox t={t} a={k(14.24)} b={k(18.3)} y={1060} mode="pop"><Pill bg={C.red} size={46}>🔪 INNOCENTS KILLED</Pill></PopBox>
      <PopBox t={t} a={k(16.0)} b={k(18.3)} y={1180} mode="pop"><Pill bg="#111" size={46}>💥 CHAOS CAUSED ➜ DARKER</Pill></PopBox>
      {/* 18.36-20.5 relationship meter */}
      <LoveMeter t={t} a={k(18.5)} b={k(20.5)} y={760} fillTo={4} />
      {/* 20.56-26.3 best ending checklist */}
      <PopBox t={t} a={k(20.92)} b={k(26.35)} y={460} mode="flash"><Pill bg={C.yellow} color="#111" size={58}>🏆 BEST ENDING</Pill></PopBox>
      <BestList t={t} a={k(21.4)} b={k(26.35)} y={780} rows={[["😐 Both PROFESSIONAL", k(22.52)], ["🔥 HOT TOGETHER", k(24.16)], ["💰 Enough money saved", k(25.28)]]} />
      {/* 26.4-28.96 escape together */}
      <CircleLogo t={t} a={k(26.88)} b={k(28.95)} src="shadowupd/jason_c.jpg" size={280} x={W / 2 - 170} y={720} bg="#000" ring="#FFD400" cover />
      <CircleLogo t={t} a={k(27.4)} b={k(28.95)} src="shadowupd/lucia_c.jpg" size={280} x={W / 2 + 170} y={720} bg="#000" ring="#FF3D8B" cover />
      <PopBox t={t} a={k(27.0)} b={k(28.95)} y={720} mode="pop"><div style={{ fontSize: 80, filter: "drop-shadow(0 8px 14px rgba(0,0,0,.7))" }}>❤️</div></PopBox>
      <Stamp t={t} at={k(27.96)} b={k(28.95)} y={990} text="ESCAPE TOGETHER ✓" color={C.green} size={62} />
      {/* 29-31.85 violent or worse */}
      {[2, 3, 4].map((ti, i) => <CircleLogo key={ti} t={t} a={k(30.24) + i * 0.15} b={k(31.85)} src={`shadowprof/${TIERS[ti].id}.png`} size={220} x={W / 2 + (i - 1) * 250} y={680} bg="#7a4b7e" ring={TIERS[ti].color} cover />)}
      <PopBox t={t} a={k(29.2)} b={k(31.85)} y={460} mode="up"><Pill bg="rgba(10,8,16,.9)" size={46}>⚠️ IF EITHER ONE TURNS...</Pill></PopBox>
      <PopBox t={t} a={k(30.3)} b={k(31.85)} y={900} mode="flash"><Pill bg={C.red} size={56}>VIOLENT OR WORSE</Pill></PopBox>
      {/* 31.88-34.85 the bridge: Jason pulls a gun */}
      <PopBox t={t} a={k(32.24)} b={k(34.85)} y={440} mode="up"><Pill bg="#111" size={50}>🌉 THE FINAL BRIDGE</Pill></PopBox>
      <CircleLogo t={t} a={k(33.2)} b={k(34.85)} src="shadowupd/jason_c.jpg" size={300} x={W / 2 - 110} y={720} bg="#000" ring={C.red} cover />
      <PopBox t={t} a={k(33.6)} b={k(34.85)} y={760} mode="zoom3d"><div style={{ marginLeft: 330, fontSize: 150, transform: "scaleX(-1)", filter: "drop-shadow(0 10px 16px rgba(0,0,0,.7))" }}>🔫</div></PopBox>
      <Stamp t={t} at={k(34.0)} b={k(34.85)} y={1020} text="BAD ENDING" size={84} />
      {/* 34.88-36.96 which ending */}
      <PopBox t={t} a={k(35.0)} b={35.6} y={600} mode="up"><Pill bg={C.purple} size={54}>🤔 WHICH ENDING<br />DID YOU GET?</Pill></PopBox>
      <PopBox t={t} a={k(36.28)} b={35.6} y={800} mode="pop"><Pill bg="rgba(10,8,16,.9)" size={46}>💬 COMMENT BELOW</Pill></PopBox>
      {/* subscribe */}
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
      <Audio src={staticFile("shadowprof/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
