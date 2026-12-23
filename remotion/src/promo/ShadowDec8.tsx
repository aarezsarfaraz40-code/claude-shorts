/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): "What the GTA 6 Dec 8 update KILLED (and what's still broken)".
 * Style: "patch notes" — regenerated stills with slow pans + glitch-slice cuts, 6-step patch tracker,
 * 3D flip number cards, status stamps. Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DEC8_WORDS } from "./shadowDec8Words";

export const DEC8_DURATION = 40.6;
const W = 1080, H = 1920;
const C = { purple: "#8B2CF5", purple2: "#B56CFF", red: "#E5243B", green: "#22C55E", yellow: "#FFD400", orange: "#F97316", ink: "#0E0A16" };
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
const R = (x: number) => x / 1.1; // raw ElevenLabs time -> atempo 1.1 time

// ---------- stills: full height, slow pan, glitch-slice entry ----------
type Shot = { at: number; end: number; file: string; fa: number; fb: number };
const SHOTS: Shot[] = [
  { at: 0, end: R(4.88), file: "hook", fa: 0.48, fb: 0.6 },
  { at: R(4.88), end: R(11.84), file: "bag", fa: 0.33, fb: 0.45 },
  { at: R(11.84), end: R(16.24), file: "car", fa: 0.38, fb: 0.5 },
  { at: R(16.24), end: R(20.8), file: "fp", fa: 0.6, fb: 0.78 },
  { at: R(20.8), end: R(28.32), file: "vault", fa: 0.52, fb: 0.62 },
  { at: R(28.32), end: R(32.4), file: "red", fa: 0.47, fb: 0.56 },
  { at: R(32.4), end: DEC8_DURATION, file: "plane", fa: 0.62, fb: 0.76 },
];
const Still: React.FC<{ s: Shot }> = ({ s }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = frame / fps, dur = s.end - s.at;
  const sc = (H / 720) * (1.02 + 0.05 * (k / dur));
  const w = 1280 * sc, h = 720 * sc;
  const fx = s.fa + (s.fb - s.fa) * p(k, 0, dur, Easing.bezier(0.45, 0, 0.55, 1));
  const left = Math.min(0, Math.max(W - w, W / 2 - fx * w));
  const g = 1 - p(k, 0, 0.3, Easing.linear); // glitch amount on entry
  const img = (extra: React.CSSProperties) => <Img src={staticFile(`shadowdec8/${s.file}.png`)} style={{ position: "absolute", left, top: (H - h) / 2, width: w, height: h, maxWidth: "none", ...extra }} />;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {img({ filter: `contrast(1.1) saturate(1.25) brightness(${1 + g * 0.6})` })}
      {g > 0 && [0, 1, 2, 3, 4].map((i) => {
        const y0 = ((i * 397 + frame * 131) % 1700);
        const dx = (((i * 7919 + frame * 53) % 200) - 100) * g * 1.6;
        return <div key={i} style={{ position: "absolute", left: 0, right: 0, top: y0, height: 60 + i * 30, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: dx, top: -y0, width: W, height: H }}>{img({ filter: `hue-rotate(${i * 70}deg) saturate(2)` })}</div>
        </div>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.25), rgba(0,0,0,0) 22%, rgba(0,0,0,0) 45%, rgba(0,0,0,.5))" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,.4) 100%)" }} />
      {g > 0 && <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(255,255,255,.08) 0 2px, transparent 2px 6px)", opacity: g }} />}
    </AbsoluteFill>
  );
};

// ---------- pieces ----------
const PopBox: React.FC<{ t: number; a: number; b: number; y: number; children: React.ReactNode; mode?: "pop" | "up" | "zoom3d" | "flash" | "left" }> = ({ t, a, b, y, children, mode = "pop" }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = pop(t, a);
  const tr = mode === "up" ? `translateY(${(1 - p(t, a, a + 0.35)) * 160}px)` : mode === "left" ? `translateX(${(1 - p(t, a, a + 0.35)) * -700}px)` : mode === "zoom3d" ? `perspective(900px) rotateY(${(1 - k) * 70}deg) scale(${0.3 + 0.7 * k})` : mode === "flash" ? `scale(${1.25 - 0.25 * p(t, a, a + 0.2)})` : `scale(${0.6 + 0.4 * k})`;
  const flash = mode === "flash" ? 1 - p(t, a, a + 0.25) : 0;
  return <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v, transform: `translateY(-50%) ${tr}`, filter: flash ? `brightness(${1 + flash * 1.5})` : undefined }}>{children}</div>;
};
const Pill: React.FC<{ children: React.ReactNode; bg?: string; color?: string; size?: number }> = ({ children, bg = C.purple, color = "#fff", size = 50 }) => (
  <div style={{ padding: "12px 30px 16px", borderRadius: 22, background: bg, boxShadow: SHADOW, whiteSpace: "nowrap", textAlign: "center", ...T(size, { color }) }}>{children}</div>
);
const Stamp: React.FC<{ t: number; at: number; b: number; y: number; text: string; color?: string; size?: number }> = ({ t, at, b, y, text, color = C.red, size = 92 }) => {
  if (t < at || t > b + 0.2) return null;
  const k = interpolate(t, [at, at + 0.18], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.75, 0) });
  const shake = t < at + 0.35 ? Math.sin((t - at) * 90) * 10 * (1 - p(t, at + 0.18, at + 0.35)) : 0;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: Math.min(1, k * 2) * (1 - p(t, b - 0.2, b, IN)) }}>
      <div style={{ transform: `translateY(-50%) translateX(${shake}px) rotate(-6deg) scale(${2.1 - 1.1 * k})`, border: `10px solid ${color}`, borderRadius: 20, padding: "4px 28px 10px", color, background: "rgba(0,0,0,.6)", whiteSpace: "nowrap", ...T(size, { color, letterSpacing: 3 }) }}>{text}</div>
    </div>
  );
};
/** 3D flipping "#n / 6" card */
const NumCard: React.FC<{ t: number; a: number; b: number; n: number; y: number }> = ({ t, a, b, n, y }) => {
  const v = vis(t, a, b, 0.2);
  if (v <= 0) return null;
  const k = interpolate(t, [a, a + 0.55], [0, 1], { ...CL, easing: Easing.bezier(0.3, 1.35, 0.5, 1) });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v, perspective: 1000 }}>
      <div style={{ transform: `translateY(-50%) rotateX(${(1 - k) * -180}deg)`, display: "flex", alignItems: "baseline", gap: 6, padding: "6px 40px 14px", borderRadius: 26, background: "linear-gradient(180deg,#1A1226,#0B0812)", border: `5px solid ${C.purple2}`, boxShadow: `0 0 40px ${C.purple}aa, ${SHADOW}` }}>
        <span style={T(150, { color: C.yellow, textShadow: "0 8px 0 #7A2A00" })}>#{n}</span>
        <span style={T(56, { color: "#bbb" })}>/6</span>
      </div>
    </div>
  );
};
/** patch-notes tracker: 6 segments at the top */
const Tracker: React.FC<{ t: number; starts: number[]; status: string[] }> = ({ t, starts, status }) => {
  const a = starts[0], v = p(t, a, a + 0.4) * (1 - p(t, 37.9, 38.1, IN));
  if (v <= 0) return null;
  const cur = starts.filter((s) => t >= s).length - 1;
  return (
    <div style={{ position: "absolute", left: 120, right: 120, top: 250, opacity: v, transform: `translateY(${(1 - v) * -60}px)` }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
        <div style={{ padding: "6px 22px 9px", borderRadius: 14, background: "rgba(10,8,16,.85)", border: `3px solid ${C.purple2}`, ...T(34, { letterSpacing: 2 }) }}>📝 DEC 8 PATCH NOTES</div>
      </div>
      <div style={{ display: "flex", gap: 12 }}>
        {starts.map((s, i) => {
          const done = i < cur || (i === cur && t > s + 1.2);
          const col = status[i];
          const fill = i < cur ? 1 : i === cur ? p(t, s, s + 0.6) : 0;
          return <div key={i} style={{ flex: 1, height: 22, borderRadius: 11, background: "rgba(255,255,255,.25)", overflow: "hidden", boxShadow: i === cur ? `0 0 18px ${col}` : "none" }}>
            <div style={{ width: `${fill * 100}%`, height: "100%", background: done || i === cur ? col : "transparent" }} />
          </div>;
        })}
      </div>
    </div>
  );
};

// ---------- captions ----------
type Page = { words: [string, number, number][]; start: number; end: number };
const PAGES: Page[] = (() => {
  const out: Page[] = []; let cur: [string, number, number][] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, start: cur[0][1], end: cur[cur.length - 1][2] }); cur = []; };
  for (const w of DEC8_WORDS) { if (cur.length && w[1] - cur[cur.length - 1][2] > 0.6) flush(); cur.push(w); if (/[.,!?:]$/.test(w[0]) || cur.length >= 3) flush(); }
  flush();
  for (let i = 0; i < out.length - 1; i++) out[i].end = Math.min(out[i + 1].start, out[i].end + 0.4);
  return out;
})();
const Captions: React.FC<{ t: number }> = ({ t }) => {
  const pg = PAGES.find((x) => t >= x.start - 0.05 && t < x.end);
  if (!pg || t > 38.0) return null;
  const k = p(t, pg.start - 0.05, pg.start + 0.15, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 150, right: 150, top: 1480, transform: `translateY(-50%) scale(${0.85 + 0.15 * k})`, opacity: Math.min(1, k * 2), display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px 14px" }}>
      {pg.words.map(([w, s], i) => {
        const on = t >= s && t < (pg.words[i + 1]?.[1] ?? pg.end);
        return <span key={i} style={{ padding: "2px 14px 6px", borderRadius: 16, background: on ? C.purple : "transparent", boxShadow: on ? "0 6px 0 #4A0F99" : "none", transform: `scale(${on ? 1.08 : 1})`, ...T(66, { textTransform: "uppercase", textShadow: on ? "none" : STROKE }) }}>{w.replace(/:$/, "")}</span>;
      })}
    </div>
  );
};

export const ShadowDec8: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const S = [R(4.88), R(11.84), R(16.24), R(20.8), R(28.32), R(32.4)];
  const E = [...S.slice(1), R(40.3)];
  const STATUS = [C.red, C.red, C.yellow, C.green, C.green, C.orange];
  const subAt = 38.1, tapT = 39.5;
  const hits = { dead: R(7.36), value: R(9.68), patched: R(15.2), looks: R(18.24), test: R(19.44), fixed: R(24.08), autos: R(24.8), manual: R(26.24), better: R(29.6), haze: R(30.16), popins: R(31.12), notfixed: R(33.76), rain: R(34.88), outfits: R(35.84), online: R(38.28), q: R(40.36) };
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.05, "glitch", 0.07] as [number, string, number]),
    [0.3, "pop", 0.08], [1.9, "impact", 0.1],
    ...S.map((s) => [s + 0.05, "whoosh", 0.07] as [number, string, number]),
    [hits.dead, "impact", 0.11], [hits.value, "pop", 0.07], [hits.patched, "impact", 0.11], [hits.looks, "impact", 0.09], [hits.test, "pop", 0.07],
    [hits.fixed, "ding", 0.09], [hits.autos, "pop", 0.07], [hits.manual, "pop", 0.07], [hits.better, "ding", 0.09], [hits.haze, "pop", 0.07], [hits.popins, "pop", 0.07],
    [hits.notfixed, "impact", 0.11], [hits.rain, "pop", 0.07], [hits.outfits, "pop", 0.07], [hits.online, "pop", 0.07], [hits.q, "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const TITLES = ["💰 STASH BAG GLITCH", "🏎️ FREE FAST-CAR SHORTCUT", "📱 FIRST-PERSON PHONE TRICK", "🎬 BROKEN STORY MISSIONS", "🌴 VISUALS", "⏳ STILL BROKEN"];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => <Sequence key={i} from={f(s.at)} durationInFrames={f(s.end - s.at) + 1}><Still s={s} /></Sequence>)}

      {/* hook 0-4.4 (face is top-right: text kept low) */}
      <PopBox t={t} a={0.3} b={4.35} y={820} mode="up"><Pill bg="rgba(10,8,16,.9)" size={50}>📅 DECEMBER 8 UPDATE</Pill></PopBox>
      <Stamp t={t} at={R(2.6)} b={4.35} y={1050} text="KILLED 💀" size={110} />

      <Tracker t={t} starts={S} status={STATUS} />
      {S.map((s, i) => <NumCard key={i} t={t} a={s} b={E[i] - 0.05} n={i + 1} y={560} />)}
      {S.map((s, i) => <PopBox key={i} t={t} a={s + 0.35} b={E[i] - 0.05} y={745} mode="left"><Pill bg={C.purple} size={44}>{TITLES[i]}</Pill></PopBox>)}

      {/* 1 stash bag */}
      <Stamp t={t} at={hits.dead} b={E[0] - 0.05} y={930} text="PATCHED ❌" />
      <PopBox t={t} a={hits.value} b={E[0] - 0.05} y={1130} mode="up"><Pill bg="rgba(10,8,16,.9)" size={42}>📉 VALUE NO LONGER GOES UP</Pill></PopBox>
      {/* 2 garage shortcut */}
      <Stamp t={t} at={hits.patched} b={E[1] - 0.05} y={930} text="PATCHED ❌" />
      {/* 3 FP phone trick */}
      <Stamp t={t} at={hits.looks} b={E[2] - 0.05} y={930} text="LOOKS PATCHED" color={C.yellow} size={80} />
      <PopBox t={t} a={hits.test} b={E[2] - 0.05} y={1130} mode="up"><Pill bg="rgba(10,8,16,.9)" size={42}>🧪 TEST IT YOURSELF</Pill></PopBox>
      {/* 4 missions */}
      <Stamp t={t} at={hits.fixed} b={E[3] - 0.05} y={930} text="FIXED ✅" color={C.green} />
      <PopBox t={t} a={hits.autos} b={E[3] - 0.05} y={1120} mode="up"><Pill bg="rgba(10,8,16,.9)" size={42}>💾 BETTER AUTOSAVES</Pill></PopBox>
      <PopBox t={t} a={hits.manual} b={E[3] - 0.05} y={1240} mode="flash"><Pill bg={C.orange} size={42}>⚠️ STILL KEEP A MANUAL SAVE</Pill></PopBox>
      {/* 5 visuals */}
      <Stamp t={t} at={hits.better} b={E[4] - 0.05} y={930} text="IMPROVED ✅" color={C.green} size={84} />
      <PopBox t={t} a={hits.haze} b={E[4] - 0.05} y={1120} mode="up"><Pill bg="rgba(10,8,16,.9)" size={42}>🔥 LESS HEAT HAZE</Pill></PopBox>
      <PopBox t={t} a={hits.popins} b={E[4] - 0.05} y={1240} mode="up"><Pill bg="rgba(10,8,16,.9)" size={42}>👀 FEWER POP-INS</Pill></PopBox>
      {/* 6 still broken */}
      <Stamp t={t} at={hits.notfixed} b={E[5] - 0.05} y={930} text="NOT FIXED ⚠️" color={C.orange} size={84} />
      <PopBox t={t} a={hits.rain} b={E[5] - 0.05} y={1110} mode="left"><Pill bg="rgba(10,8,16,.9)" size={40}>🌧️ IT NEVER RAINS</Pill></PopBox>
      <PopBox t={t} a={hits.outfits} b={E[5] - 0.05} y={1215} mode="left"><Pill bg="rgba(10,8,16,.9)" size={40}>👕 ULTIMATE OUTFITS VANISH</Pill></PopBox>
      <PopBox t={t} a={hits.online} b={E[5] - 0.05} y={1320} mode="left"><Pill bg="rgba(10,8,16,.9)" size={40}>🌐 NO WORD ON ONLINE</Pill></PopBox>
      {/* question */}
      <PopBox t={t} a={hits.q} b={38.0} y={800} mode="zoom3d"><Pill bg={C.purple} size={54}>💬 WHICH ONE HURT MOST?</Pill></PopBox>

      {t > subAt - 0.1 && <AbsoluteFill style={{ background: "rgba(0,0,0,.55)", opacity: p(t, subAt - 0.1, subAt + 0.2) }} />}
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
      <Audio src={staticFile("shadowdec8/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
