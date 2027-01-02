/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): FREE private jet in GTA 6 as early as Chapter 3 (Buckingham Shamal, Chateau Cellerica airstrip). Luxury gold style.
 * Shadow reel edit style: colour-graded gameplay, small pop-ups, Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { JET_WORDS as PC_WORDS } from "./shadowJetWords";

export const JET_DURATION = 32.5;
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
const SHOTS: Shot[] = [TR(0, 36.5), TR(2.9, 7.5), TR(5.76, 66), F(9.36, 350), TR(14.12, 84.5), F(18.0, 700), TR(22.36, 142.5), TR(24.28, 153), F(26.4, 380), TR(28.96, 148), F(30.1, 240)];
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
        style={{ position: "absolute", left, top: (H - h) / 2, width: w, height: h, maxWidth: "none", filter: "contrast(1.12) saturate(1.3) brightness(1.05)" }} />
      {/* subtle cinematic grade: warm highlights / cool shadows + light vignette (no blur, no colour wash) */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(255,170,90,.06), rgba(0,0,0,0) 40%, rgba(20,60,120,.08))", mixBlendMode: "soft-light" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,.35) 100%)" }} />
      {/* white flash on cut */}
      <AbsoluteFill style={{ background: "#fff", opacity: 0.55 * (1 - p(k, 0, 0.2)) }} />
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

const GOLD = "#FFC94A", GOLD2 = "#FFE9A8", PINK = "#FF2E88";
const goldText = (size: number): React.CSSProperties => ({ ...T(size), background: "linear-gradient(180deg, #FFF6D0 0%, #FFD45A 45%, #E79A12 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", filter: "drop-shadow(0 6px 0 #5A3300) drop-shadow(0 14px 24px rgba(0,0,0,.6))" });

// ---------- captions: 2-word pages, active word turns gold with a bar under it ----------
type Page = { words: [string, number, number][]; start: number; end: number };
const PAGES: Page[] = (() => {
  const out: Page[] = []; let cur: [string, number, number][] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, start: cur[0][1], end: cur[cur.length - 1][2] }); cur = []; };
  for (const w of PC_WORDS) { if (cur.length && w[1] - cur[cur.length - 1][2] > 0.5) flush(); cur.push(w); if (/[.,!?:]$/.test(w[0]) || cur.length >= 2) flush(); }
  flush();
  for (let i = 0; i < out.length - 1; i++) out[i].end = Math.min(out[i + 1].start, out[i].end + 0.35);
  return out;
})();
const CAP_END = 30.0;
const Captions: React.FC<{ t: number }> = ({ t }) => {
  const pg = PAGES.find((x) => t >= x.start - 0.05 && t < x.end);
  if (!pg || t > CAP_END) return null;
  const k = p(t, pg.start - 0.05, pg.start + 0.12, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 100, right: 100, top: 1490, transform: `translateY(-50%) translateY(${(1 - k) * 40}px)`, opacity: Math.min(1, k * 2), display: "flex", justifyContent: "center", gap: 44 }}>
      {pg.words.map(([w, s], i) => {
        const on = t >= s;
        const kk = pop(t, s);
        return (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <span style={{ transform: `scale(${on ? 0.9 + 0.1 * kk : 0.9})`, ...(on ? goldText(84) : T(84, { textShadow: STROKE, opacity: 0.85 })), textTransform: "uppercase" }}>{w.replace("...", "")}</span>
            <div style={{ height: 10, width: `${on ? 100 * p(t, s, s + 0.2) : 0}%`, borderRadius: 5, background: PINK, boxShadow: `0 0 14px ${PINK}` }} />
          </div>
        );
      })}
    </div>
  );
};

/** stylised private jet (top view), flies along a path with a contrail */
const Jet: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ filter: "drop-shadow(0 12px 14px rgba(0,0,0,.5))" }}>
    <path d="M50 4 C54 4 56 12 56 22 L56 40 L92 58 L92 64 L56 56 L55 78 L66 86 L66 91 L50 87 L34 91 L34 86 L45 78 L44 56 L8 64 L8 58 L44 40 L44 22 C44 12 46 4 50 4 Z" fill="#F7F7FA" stroke="#9aa0aa" strokeWidth="1.5" />
    <path d="M47 14 L53 14 L52 22 L48 22 Z" fill="#2B3A55" />
    <path d="M44 40 L8 58 L8 61 L44 47 Z" fill={GOLD} opacity=".9" />
    <path d="M56 40 L92 58 L92 61 L56 47 Z" fill={GOLD} opacity=".9" />
  </svg>
);
const FlyingJet: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  if (t < a || t > b) return null;
  const u = p(t, a, b, Easing.bezier(0.45, 0, 0.4, 1));
  const x = -200 + u * 1500, y = 1250 - u * 1050;
  const ang = Math.atan2(-1050, 1500) * 180 / Math.PI + 90;
  return (
    <>
      <svg style={{ position: "absolute", left: 0, top: 0 }} width={W} height={H}>
        <line x1={-200} y1={1250} x2={x} y2={y} stroke="rgba(255,255,255,.75)" strokeWidth={10} strokeLinecap="round" />
        <line x1={-200} y1={1250} x2={x} y2={y} stroke={GOLD} strokeWidth={3} strokeLinecap="round" opacity={0.8} />
      </svg>
      <div style={{ position: "absolute", left: x - 110, top: y - 110, transform: `rotate(${ang}deg) scale(${0.8 + 0.5 * u})` }}><Jet size={220} /></div>
    </>
  );
};
/** step card: slides in from right, gold left edge, tick box that checks at `done` */
const StepCard: React.FC<{ t: number; a: number; b: number; n: number; icon: string; title: string; sub: string; done: number }> = ({ t, a, b, n, icon, title, sub, done }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.45, BOUNCE);
  const dk = pop(t, done);
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: 300, opacity: v, transform: `translateX(${(1 - k) * 900}px) rotate(${(1 - k) * 6}deg)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 26, padding: "26px 30px", borderRadius: 34, background: "linear-gradient(135deg, rgba(20,14,30,.94), rgba(45,20,50,.9))", borderLeft: `14px solid ${GOLD}`, boxShadow: `0 0 0 3px rgba(255,201,74,.35), ${SHADOW}` }}>
        <div style={{ width: 130, height: 130, borderRadius: 30, background: `linear-gradient(135deg, ${PINK}, #8B2CF5)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 76, flexShrink: 0 }}>{icon}</div>
        <div style={{ flex: 1 }}>
          <div style={T(30, { color: GOLD, letterSpacing: 4 })}>STEP {n} / 4</div>
          <div style={T(54, { marginTop: 6 })}>{title}</div>
          <div style={T(32, { color: "#D9CFE6", fontWeight: 700, marginTop: 6 })}>{sub}</div>
        </div>
        <div style={{ width: 84, height: 84, borderRadius: 20, border: `6px solid ${t >= done ? GOLD : "rgba(255,255,255,.5)"}`, background: t >= done ? GOLD : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <span style={{ transform: `scale(${dk})`, ...T(60, { color: "#2A1600" }) }}>✓</span>
        </div>
      </div>
    </div>
  );
};
/** phone with chat bubbles */
const Phone: React.FC<{ t: number; a: number; b: number; msgs: [number, string, boolean][] }> = ({ t, a, b, msgs }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.5, BOUNCE);
  return (
    <div style={{ position: "absolute", left: (W - 470) / 2, top: 620, width: 470, height: 760, opacity: v, transform: `translateY(${(1 - k) * 500}px) rotate(${(1 - k) * -10 + Math.sin(t * 2) * 1.5}deg)` }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 64, background: "#0B0B10", padding: 16, boxShadow: `0 0 0 5px #3a3a44, 0 0 60px rgba(255,46,136,.45), ${SHADOW}` }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 50, background: "linear-gradient(180deg, #1c1430, #120c1e)", overflow: "hidden", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "34px 26px 18px", borderBottom: "2px solid rgba(255,255,255,.08)" }}>
            <div style={{ width: 66, height: 66, borderRadius: "50%", background: `linear-gradient(135deg, ${GOLD}, ${PINK})`, display: "flex", alignItems: "center", justifyContent: "center", ...T(34) }}>A</div>
            <div><div style={T(34)}>Andy</div><div style={T(22, { color: "#22C55E", fontWeight: 700 })}>online</div></div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, padding: 24 }}>
            {msgs.map(([at, txt, me], i) => t >= at ? (
              <div key={i} style={{ alignSelf: me ? "flex-end" : "flex-start", maxWidth: "82%", padding: "16px 22px", borderRadius: 26, borderBottomRightRadius: me ? 6 : 26, borderBottomLeftRadius: me ? 26 : 6, background: me ? PINK : "#2D2540", transform: `scale(${pop(t, at)})`, transformOrigin: me ? "right bottom" : "left bottom", ...T(30, { fontWeight: 700, lineHeight: 1.2 }) }}>{txt}</div>
            ) : null)}
          </div>
        </div>
      </div>
    </div>
  );
};
/** stylised mini map with a dropping pin and radar pulse */
const MapCard: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = pop(t, a);
  const pinK = interpolate(t, [a + 0.5, a + 0.9], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.75, 0) });
  const pulse = ((t - a) % 1.2) / 1.2;
  return (
    <div style={{ position: "absolute", left: (W - 640) / 2, top: 640, width: 640, opacity: v, transform: `perspective(1200px) rotateX(${(1 - k) * 50}deg) scale(${0.5 + 0.5 * k})` }}>
      <div style={{ width: 640, height: 460, borderRadius: 36, overflow: "hidden", position: "relative", background: "#123347", boxShadow: `0 0 0 6px ${GOLD}, ${SHADOW}` }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div style={{ position: "absolute", left: -60, top: 210, width: 820, height: 300, borderRadius: "50%", background: "#2C5F3A", transform: "rotate(-8deg)" }} />
        <div style={{ position: "absolute", left: 300, top: 300, width: 400, height: 260, borderRadius: "40%", background: "#3A6E46" }} />
        <div style={{ position: "absolute", left: 120, top: 250, width: 320, height: 26, background: "#cfd6de", transform: "rotate(-18deg)", borderRadius: 6 }} />
        <div style={{ position: "absolute", left: 470, top: 360, ...T(26, { color: "#cfe" }) }}>BELVILLE</div>
        <div style={{ position: "absolute", left: 30, top: 26, width: 60, height: 60, borderRadius: "50%", background: "rgba(0,0,0,.5)", display: "flex", alignItems: "center", justifyContent: "center", ...T(30, { color: GOLD }) }}>N</div>
        <div style={{ position: "absolute", left: 240, top: 190, width: 200 * pulse, height: 200 * pulse, marginLeft: -100 * pulse, marginTop: -100 * pulse, borderRadius: "50%", border: `5px solid ${PINK}`, opacity: (1 - pulse) * (t > a + 0.9 ? 1 : 0) }} />
        <div style={{ position: "absolute", left: 240 - 40, top: 190 - 100 - (1 - pinK) * 300, fontSize: 90, opacity: t > a + 0.5 ? 1 : 0 }}>📍</div>
        <div style={{ position: "absolute", left: 300, top: 150, fontSize: 60, transform: "rotate(30deg)", opacity: p(t, a + 1.0, a + 1.3) }}>✈️</div>
      </div>
      <div style={{ marginTop: 22, textAlign: "center" }}>
        <div style={{ display: "inline-block", padding: "12px 28px 16px", borderRadius: 20, background: "rgba(10,8,16,.92)", boxShadow: SHADOW, ...T(44, { color: GOLD }) }}>CHATEAU CELLERICA AIRSTRIP</div>
        <div style={{ marginTop: 12 }}><span style={{ padding: "6px 22px 10px", borderRadius: 16, background: PINK, ...T(36) }}>📍 NORTHWEST OF BELVILLE</span></div>
      </div>
    </div>
  );
};

/** 5 job dots that fill one by one */
const Row5: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", gap: 22, opacity: v }}>
      {[0, 1, 2, 3, 4].map((i) => {
        const at = a + i * 0.3; const on = t >= at;
        return <div key={i} style={{ width: 130, height: 130, borderRadius: 26, background: on ? GOLD : "rgba(10,8,16,.8)", border: `5px solid ${on ? "#fff" : "rgba(255,255,255,.4)"}`, boxShadow: on ? `0 0 26px rgba(255,201,74,.8), ${SHADOW}` : SHADOW, transform: `scale(${on ? 0.8 + 0.2 * pop(t, at) : 0.8})`, display: "flex", alignItems: "center", justifyContent: "center", ...T(60, { color: on ? "#2A1600" : "#fff" }) }}>{on ? "✓" : i + 1}</div>;
      })}
    </div>
  );
};

export const ShadowJet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 30.1, tapT = 31.4;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.08] as [number, string, number]),
    [0.15, "whoosh", 0.12], [0.72, "impact", 0.11], [3.68, "ding", 0.09],
    [5.76, "pop", 0.08], [8.9, "ding", 0.08],
    [9.36, "pop", 0.08], [10.9, "tick", 0.09], [11.2, "tick", 0.09], [11.5, "tick", 0.09], [11.8, "tick", 0.09], [12.1, "tick", 0.09], [13.6, "ding", 0.08],
    [14.12, "pop", 0.08], [15.0, "pop", 0.07], [16.2, "pop", 0.07], [17.0, "pop", 0.07], [17.7, "ding", 0.08],
    [18.0, "pop", 0.08], [19.0, "impact", 0.08], [21.9, "ding", 0.08],
    [22.5, "impact", 0.1], [23.7, "ding", 0.08], [25.5, "whoosh", 0.08], [27.84, "impact", 0.1], [29.0, "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const shine = ((t * 0.7) % 1) * 160 - 30;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : JET_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}

      {/* 0-5.6 hook: FREE private jet, chapter 3 */}
      <FlyingJet t={t} a={0.0} b={2.6} />
      <PopBox t={t} a={0.72} b={5.6} y={520} mode="zoom3d"><div style={{ textAlign: "center", position: "relative" }}>
        <div style={{ ...goldText(220), letterSpacing: 6, WebkitMaskImage: `linear-gradient(100deg, #000 ${shine - 10}%, rgba(0,0,0,.75) ${shine}%, #000 ${shine + 10}%)` }}>FREE</div>
        <div style={{ marginTop: -6, ...T(84, { textShadow: STROKE }) }}>PRIVATE JET ✈️</div>
      </div></PopBox>
      <PopBox t={t} a={3.68} b={5.6} y={860} mode="pop"><div style={{ padding: "14px 34px 18px", borderRadius: 60, background: `linear-gradient(90deg, ${PINK}, #8B2CF5)`, boxShadow: `0 0 30px ${PINK}, ${SHADOW}`, ...T(58) }}>AS EARLY AS CHAPTER 3</div></PopBox>

      {/* steps */}
      <StepCard t={t} a={5.76} b={9.25} n={1} icon="👩" title="PLAY AS LUCIA" sub="Reach Chapter 3" done={8.6} />
      <StepCard t={t} a={9.36} b={14.0} n={2} icon="📋" title="FINISH ANDY'S JOBS" sub="All 5 Cellerica jobs · Puff Puff Pass" done={13.5} />
      <Row5 t={t} a={10.88} b={14.0} />
      <StepCard t={t} a={14.12} b={17.9} n={3} icon="📱" title="CHECK YOUR PHONE" sub="Reply to Andy's texts" done={17.6} />
      <Phone t={t} a={14.3} b={17.9} msgs={[[15.0, "You did good. 👏", false], [16.2, "Thanks Andy! 🙌", true], [17.0, "Got a gift for you ✈️", false]]} />
      <StepCard t={t} a={18.0} b={22.25} n={4} icon="✈️" title="COLLECT THE JET" sub="Northwest of Belville" done={21.9} />
      <MapCard t={t} a={19.0} b={22.25} />

      {/* 22.36-24.2 Buckingham Shamal */}
      <PopBox t={t} a={22.5} b={24.22} y={1180} mode="zoom3d"><div style={{ textAlign: "center" }}>
        <div style={{ padding: "16px 36px 20px", borderRadius: 24, background: "rgba(10,8,16,.92)", border: `4px solid ${GOLD}`, boxShadow: `0 0 34px rgba(255,201,74,.6), ${SHADOW}`, ...goldText(60) }}>BUCKINGHAM SHAMAL</div>
      </div></PopBox>
      {/* 24.28-28.9 respawns, yours forever */}
      <PopBox t={t} a={25.44} b={28.9} y={620} mode="zoom3d"><div style={{ width: 240, height: 240, borderRadius: "50%", background: "rgba(10,8,16,.85)", border: `6px solid ${GOLD}`, boxShadow: `0 0 40px rgba(255,201,74,.6), ${SHADOW}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 140, transform: `rotate(${(t - 25.44) * 220}deg)` }}>♻️</div></PopBox>
      <PopBox t={t} a={25.68} b={28.9} y={860} mode="up"><Pill bg="rgba(10,8,16,.92)" size={58}>JET RESPAWNS</Pill></PopBox>
      <Stamp t={t} at={27.84} b={28.9} y={1040} text="YOURS FOREVER" color={GOLD} size={84} />
      {/* 28.96-30 would you grab it */}
      <PopBox t={t} a={29.0} b={30.05} y={760} mode="flash"><Pill bg={PINK} size={64}>WOULD YOU GRAB IT? 👇</Pill></PopBox>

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
      <Audio src={staticFile("shadowjet/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
