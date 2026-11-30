/**
 * Shadow GTA Plays — "Where is GTA 6 Online?" (news as of 30 Nov 2026).
 * Facts: no announcement (name/date); Take-Two CEO: current GTA Online keeps
 * being supported; Bloomberg: multiplayer ~1 year after launch (late 2027);
 * Twitch CEO expects 2027; patch 1.002.002 (23 Nov) fixed crashes, stuck
 * wanted level, gym deadlift bar; PC "online" videos are unofficial.
 * Same look as ShadowLeak: full-screen face-centred clips, news cards,
 * yellow 3D Rockstar logo, purple/white captions, logo + subscribe end.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

type OnShot = { at: number; file: "trailer" | "stream"; src: number; fx: number[] };
const SHOTS: OnShot[] = [
  { at: 0, file: "trailer", src: 62.9, fx: [0.36, 0.37, 0.39, 0.41, 0.43, 0.45, 0.47, 0.48] },
  { at: 2.5, file: "trailer", src: 6.0, fx: [0.5] },
  { at: 7.1, file: "stream", src: 9.0, fx: [0.51, 0.52] },
  { at: 8.5, file: "trailer", src: 15.5, fx: [0.75] },
  { at: 12.4, file: "stream", src: 87.2, fx: [0.35, 0.36, 0.37] },
  { at: 13.9, file: "trailer", src: 154.0, fx: [0.5] },
  { at: 18.7, file: "stream", src: 24.0, fx: [0.46] },
  { at: 23.5, file: "trailer", src: 118.0, fx: [0.55] },
  { at: 26.1, file: "trailer", src: 126.5, fx: [0.5] },
  { at: 28.8, file: "trailer", src: 38.5, fx: [0.55] },
  { at: 30.9, file: "stream", src: 133.0, fx: [0.69] },
  { at: 36.1, file: "stream", src: 36.0, fx: [0.35, 0.36, 0.38, 0.39] },
  { at: 40.5, file: "trailer", src: 155.0, fx: [0.5] },
];
const WORDS: [string, number, number][] = [
  ["Where", 0.0, 0.32],
  ["is", 0.32, 0.56],
  ["GTA", 0.56, 0.86],
  ["6", 0.86, 1.26],
  ["Online?", 1.26, 2.0],
  ["Rockstar", 2.34, 2.8],
  ["still", 2.8, 3.2],
  ["hasn't", 3.2, 3.58],
  ["announced", 3.58, 3.94],
  ["it.", 3.94, 4.16],
  ["No", 4.48, 4.62],
  ["name,", 4.62, 4.96],
  ["no", 5.26, 5.42],
  ["date,", 5.42, 5.72],
  ["nothing.", 6.02, 6.44],
  ["But", 6.96, 7.12],
  ["here's", 7.12, 7.38],
  ["what", 7.38, 7.5],
  ["we", 7.5, 7.62],
  ["know.", 7.62, 7.84],
  ["Take", 8.32, 8.44],
  ["Two's", 8.44, 8.78],
  ["boss", 8.78, 9.0],
  ["says", 9.0, 9.26],
  ["they'll", 9.26, 9.48],
  ["keep", 9.48, 9.68],
  ["supporting", 9.68, 10.1],
  ["the", 10.1, 10.32],
  ["current", 10.32, 10.6],
  ["GTA", 10.6, 10.98],
  ["Online", 10.98, 11.46],
  ["for", 11.46, 11.64],
  ["now.", 11.64, 11.9],
  ["And", 12.28, 12.36],
  ["according", 12.36, 12.62],
  ["to", 12.62, 12.82],
  ["Bloomberg,", 12.82, 13.16],
  ["multiplayer", 13.66, 14.0],
  ["could", 14.0, 14.42],
  ["arrive", 14.42, 14.78],
  ["about", 14.78, 15.02],
  ["a", 15.02, 15.2],
  ["year", 15.2, 15.44],
  ["after", 15.44, 15.76],
  ["launch.", 15.76, 16.14],
  ["That", 16.44, 16.64],
  ["means", 16.64, 16.84],
  ["late", 16.84, 17.2],
  ["2027.", 17.2, 18.14],
  ["Even", 18.64, 18.9],
  ["Twitch's", 18.9, 19.38],
  ["CEO", 19.38, 19.76],
  ["says", 19.76, 20.04],
  ["he", 20.04, 20.24],
  ["expects", 20.24, 20.64],
  ["GTA", 20.64, 21.02],
  ["6", 21.02, 21.34],
  ["multiplayer", 21.34, 21.88],
  ["in", 21.88, 22.14],
  ["2027.", 22.14, 22.9],
  ["Meanwhile,", 23.4, 23.8],
  ["Rockstar", 24.18, 24.5],
  ["just", 24.5, 24.82],
  ["dropped", 24.82, 25.14],
  ["a", 25.14, 25.3],
  ["new", 25.3, 25.4],
  ["patch,", 25.4, 25.72],
  ["fixing", 26.0, 26.2],
  ["crashes,", 26.2, 26.64],
  ["stuck", 27.12, 27.32],
  ["wanted", 27.32, 27.6],
  ["levels,", 27.6, 27.94],
  ["and", 27.94, 28.36],
  ["even", 28.36, 28.68],
  ["the", 28.68, 28.86],
  ["gym", 28.86, 29.18],
  ["deadlift", 29.18, 29.68],
  ["bar.", 29.68, 30.38],
  ["And", 30.76, 30.76],
  ["careful,", 30.76, 31.4],
  ["those", 31.84, 31.96],
  ["GTA", 31.96, 32.3],
  ["6", 32.3, 32.64],
  ["Online", 32.64, 32.9],
  ["videos", 32.9, 33.32],
  ["on", 33.32, 33.52],
  ["PC,", 33.52, 33.82],
  ["totally", 34.36, 34.82],
  ["unofficial.", 34.82, 35.88],
  ["Would", 36.08, 36.22],
  ["you", 36.22, 36.4],
  ["wait", 36.4, 36.58],
  ["until", 36.58, 36.82],
  ["2027", 36.82, 37.66],
  ["for", 37.66, 37.9],
  ["GTA", 37.9, 38.2],
  ["6", 38.2, 38.56],
  ["Online?", 38.56, 38.9],
  ["Comment", 39.28, 39.62],
  ["below.", 39.62, 39.98],
  ["Subscribe", 40.46, 40.84],
  ["to", 40.84, 41.1],
  ["Shadow", 41.1, 41.36],
  ["GTA", 41.36, 41.74],
  ["Plays", 41.74, 42.24],
  ["for", 42.24, 42.38],
  ["more", 42.38, 42.6],
  ["videos", 42.6, 42.94],
  ["like", 42.94, 43.2],
  ["this.", 43.2, 43.88],
];
const VO = 0.2;
const r = (v: number) => VO + v;
export const ONLINE_DURATION = 46.0;
const KEY = new Set(["online?", "online", "rockstar", "nothing.", "bloomberg,", "multiplayer", "2027.", "2027", "twitch's", "patch,", "crashes,", "wanted", "deadlift", "unofficial.", "6"]);
const OUTRO_AT = r(40.3);
const LOGO_A = r(24.0), LOGO_B = r(25.8);
const CARD_WINDOWS: [number, number][] = [[r(2.3), r(6.85)], [r(8.3), r(12.15)], [r(13.7), r(18.45)], [r(24.0), r(25.85)], [r(25.9), r(28.55)]];
const cardK = (t: number) => Math.max(0, ...CARD_WINDOWS.map(([a, b]) => Math.min(interpolate(t, [a, a + 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), interpolate(t, [b - 0.25, b], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))));
const HIDE_CAPS = (t: number) => t >= OUTRO_AT;

const C = { purple: "#8B2CF5", purple2: "#B56CFF", white: "#FFFFFF", red: "#FF0033", ink: "#0B0710" };
const FONT = "'MontserratV', 'Montserrat', sans-serif";
const fontCSS = `@font-face { font-family: 'MontserratV'; src: url('${staticFile("fonts/Montserrat-Variable.ttf")}') format('truetype'); font-weight: 100 900; font-display: block; }`;
const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const OUT = Easing.bezier(0.22, 1, 0.36, 1);
const IN = Easing.bezier(0.64, 0, 0.78, 0);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const BOUNCE = Easing.bezier(0.34, 1.5, 0.64, 1);
const p = (t: number, a: number, b: number, e = OUT) => interpolate(t, [a, b], [0, 1], { ...CL, easing: e });
const T = (size: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.1, textTransform: "uppercase", letterSpacing: -0.5, ...extra });
const STROKE = "0 4px 0 #000, 0 0 3px #000, 0 6px 22px rgba(0,0,0,.85)";

// ---------- footage (full screen, face-centred) ----------
const SRCSZ = { trailer: { w: 1280, h: 576 }, stream: { w: 1280, h: 640 } };
const FILE = { trailer: "shadow6/trailer.mp4", stream: "shadow4/stream.mp4" };
const Shot: React.FC<{ s: OnShot; dur: number }> = ({ s, dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = frame / fps;
  const punch = 1 + 0.05 * (1 - p(k, 0, 0.3));
  const push = 1 + 0.05 * (k / Math.max(dur, 0.1));
  const sz = SRCSZ[s.file];
  const sc = (1920 / sz.h) * (s.file === "stream" ? 1.18 : 1.04) * punch * push;
  const W = sz.w * sc, H = sz.h * sc;
  const i = Math.min(s.fx.length - 1, k * 5);
  const i0 = Math.floor(i), i1 = Math.min(s.fx.length - 1, i0 + 1);
  const fx = s.fx[i0] + (s.fx[i1] - s.fx[i0]) * (i - i0);
  const left = Math.min(0, Math.max(1080 - W, 540 - fx * W));
  const top = 1920 * 0.4 - H * 0.4;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <OffthreadVideo src={staticFile(FILE[s.file])} startFrom={Math.round(s.src * fps)} muted style={{ position: "absolute", left, top, width: W, height: H, maxWidth: "none", filter: "contrast(1.06) saturate(1.1)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.35) 0%, rgba(0,0,0,0) 14%, rgba(0,0,0,0) 62%, rgba(0,0,0,.55) 100%)" }} />
    </AbsoluteFill>
  );
};

// ---------- news cards ----------
const MONO = "'DejaVu Sans Mono', 'Courier New', monospace";
const GREEN = "#39FF88";
const pop = (t: number, a: number) => interpolate(t, [a, a + 0.35], [0, 1], { ...CL, easing: BOUNCE });
const Card: React.FC<{ k: number; y: number; w?: number; children: React.ReactNode; border?: string }> = ({ k, y, w = 760, children, border = C.purple2 }) => (
  <div style={{ position: "absolute", left: 540 - w / 2, top: y, width: w, transform: `translateY(-50%) scale(${0.8 + 0.2 * k})`, opacity: Math.min(1, k * 1.5), borderRadius: 30, background: "rgba(10,6,18,.88)", border: `4px solid ${border}`, boxShadow: `0 0 50px ${border}55, 0 30px 70px rgba(0,0,0,.6)`, padding: "34px 40px", textAlign: "center" }}>{children}</div>
);
const out = (t: number, b: number) => 1 - p(t, b - 0.25, b, IN);
const Stamp: React.FC<{ t: number; at: number; until: number; text: string; y: number; size?: number; color?: string; rot?: number }> = ({ t, at, until, text, y, size = 150, color = "#FF2D3D", rot = -8 }) => {
  if (t < at || t > until) return null;
  const k = interpolate(t, [at, at + 0.18], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.75, 0) });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: Math.min(1, k * 2) * out(t, until) }}>
      <div style={{ transform: `translateY(-50%) rotate(${rot}deg) scale(${2.2 - 1.2 * k})`, border: `10px solid ${color}`, borderRadius: 22, padding: "6px 36px 12px", color, ...T(size, { letterSpacing: 4 }), textShadow: `0 0 30px ${color}88`, background: "rgba(0,0,0,.25)" }}>{text}</div>
    </div>
  );
};

const X = ({ on }: { on: boolean }) => <span style={{ display: "inline-block", width: 54, color: on ? "#FF2D3D" : "transparent", transform: `scale(${on ? 1 : 0.3})` }}>✗</span>;
const Cards: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  if (t > r(2.3) && t < r(6.85)) {
    const a = pop(t, r(2.4)) * out(t, r(6.85));
    const row = (label: string, at: number) => (
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14, padding: "10px 24px", borderRadius: 16, background: "rgba(255,255,255,.06)", color: "#fff", ...T(44) }}>
        <span>{label}</span><X on={t >= at} />
      </div>
    );
    els.push(
      <Card key="a" k={a} y={760} w={760}>
        <div style={{ color: "#fff", ...T(96) }}>GTA 6 <span style={{ color: C.purple2 }}>Online</span></div>
        {row("Name", r(4.48))}{row("Release date", r(5.26))}{row("Announcement", r(6.02))}
      </Card>,
    );
  }
  if (t > r(8.3) && t < r(12.15)) {
    const a = pop(t, r(8.4)) * out(t, r(12.15));
    els.push(
      <Card key="b" k={a} y={780} w={800}>
        <div style={{ fontFamily: MONO, color: "#aaa", fontSize: 28, letterSpacing: 6 }}>TAKE-TWO CEO</div>
        <div style={{ marginTop: 14, color: "#fff", ...T(58, { textTransform: "none", lineHeight: 1.15 }) }}>“We'll keep supporting <span style={{ color: C.purple2 }}>GTA Online</span>”</div>
        <div style={{ marginTop: 14, display: "inline-block", padding: "4px 18px 6px", borderRadius: 12, background: "#2A2A30", color: "#ddd", ...T(30) }}>the current one · GTA V</div>
      </Card>,
    );
  }
  if (t > r(13.7) && t < r(18.45)) {
    const a = pop(t, r(13.8)) * out(t, r(18.45));
    const flip = p(t, r(16.6), r(17.0), BOUNCE);
    els.push(
      <Card key="c" k={a} y={780} w={760}>
        <div style={{ fontFamily: MONO, color: "#aaa", fontSize: 28, letterSpacing: 6 }}>GTA 6 MULTIPLAYER</div>
        <div style={{ marginTop: 10, color: "#fff", ...T(66) }}>~1 year after launch</div>
        <div style={{ marginTop: 10, height: 130, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: -130 * flip, color: "#777", ...T(120) }}>2026</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 130 - 130 * flip + 12, whiteSpace: "nowrap", color: C.purple2, ...T(96), textShadow: `0 0 30px ${C.purple2}88` }}>LATE 2027?</div>
        </div>
        <div style={{ marginTop: 6, color: "#aaa", fontFamily: FONT, fontWeight: 700, fontSize: 24 }}>report: Bloomberg</div>
      </Card>,
    );
  }
  if (t > r(25.9) && t < r(28.55)) {
    const a = pop(t, r(25.95)) * out(t, r(28.55));
    const item = (txt: string, at: number) => (
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 12, opacity: p(t, at, at + 0.2), transform: `translateX(${(1 - p(t, at, at + 0.3)) * 40}px)`, color: "#fff", ...T(44, { textTransform: "none" }) }}>
        <span style={{ color: GREEN }}>✓</span>{txt}
      </div>
    );
    els.push(
      <Card key="d" k={a} y={780} w={780} border={GREEN}>
        <div style={{ fontFamily: MONO, color: GREEN, fontSize: 30, letterSpacing: 4 }}>UPDATE 1.002.002 · NOV 23</div>
        <div style={{ textAlign: "left", marginTop: 10, paddingLeft: 40 }}>
          {item("Crash fixes", r(26.2))}{item("Stuck wanted level", r(27.12))}{item("Autosave & phone calls", r(27.8))}
        </div>
      </Card>,
    );
  }
  return <>{els}</>;
};

const Extras: React.FC<{ t: number }> = ({ t }) => {
  const chip = (key: string, a: number, b: number, y: number, node: React.ReactNode, bg = C.purple) => {
    if (t < a || t > b) return null;
    const k = pop(t, a) * out(t, b);
    return <div key={key} style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: Math.min(1, k * 1.5), transform: `translateY(-50%) scale(${0.8 + 0.2 * k})` }}><div style={{ padding: "14px 34px 18px", borderRadius: 22, background: bg, color: "#fff", boxShadow: "0 14px 34px rgba(0,0,0,.5)", ...T(56) }}>{node}</div></div>;
  };
  return (
    <>
      {chip("tw", r(18.9), r(23.2), 1220, <>Twitch CEO: 2027 🎮</>)}
      {chip("dl", r(28.86), r(30.6), 1220, <>Gym deadlift bar fixed ✓</>, "#107C10")}
      {chip("cmt", r(39.28), OUTRO_AT - 0.1, 1220, <>💬 Wait till 2027? YES / NO</>)}
    </>
  );
};

// ---------- 3D Rockstar logo ----------
const RockstarLogo: React.FC<{ t: number }> = ({ t }) => {
  const a = LOGO_A, b = LOGO_B;
  if (t < a || t > b + 0.4) return null;
  const inK = p(t, a, a + 0.8, OUT);
  const outK = p(t, b, b + 0.35, IN);
  const ry = (1 - inK) * -300 + Math.sin((t - a) * 1.6) * 22 + outK * 90;
  const rx = Math.sin((t - a) * 1.2) * 6;
  const sc = 0.55 + 0.45 * inK + 0.06 * (t - a);
  const sweep = interpolate(t, [a + 0.7, a + 1.6], [-60, 160], CL);
  const SIZE = 430;
  const layers = Array.from({ length: 12 }, (_, i) => 11 - i);
  const mask = { WebkitMaskImage: `url(${staticFile("shadow3/rockstar_yellow.png")})`, WebkitMaskSize: "100% 100%", maskImage: `url(${staticFile("shadow3/rockstar_yellow.png")})`, maskSize: "100% 100%" } as React.CSSProperties;
  // fake 3D (works in any renderer): squash by cos(angle), extrude sideways, slight skew for perspective
  const rad = (ry * Math.PI) / 180;
  const cx = Math.cos(rad), sx = Math.sin(rad);
  const face = cx >= 0; // front or back side
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: 1 - outK }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 42%, rgba(252,175,23,${0.35 * inK}) 0%, rgba(139,44,245,${0.25 * inK}) 30%, rgba(0,0,0,0) 50%)` }} />
      <div style={{ position: "relative", width: SIZE, height: SIZE * 680 / 640, marginTop: -180, transform: `scale(${sc}) skewY(${-sx * 8 + rx * 0.3}deg) scaleX(${Math.max(0.04, Math.abs(cx))})` }}>
        {layers.map((i) => (
          i === 0
            ? <Img key={i} src={staticFile("shadow3/rockstar_yellow.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", filter: face ? "none" : "brightness(.8)" }} />
            : <div key={i} style={{ position: "absolute", inset: 0, transform: `translateX(${(sx * i * 2.4) / Math.max(0.15, Math.abs(cx))}px)`, background: `rgb(${200 - i * 9},${120 - i * 7},${10})`, ...mask }} />
        ))}
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(110deg, rgba(255,255,255,0) ${sweep - 18}%, rgba(255,255,255,.75) ${sweep}%, rgba(255,255,255,0) ${sweep + 18}%)`, ...mask }} />
      </div>
    </AbsoluteFill>
  );
};


// ---------- captions: white words, active word in a purple box ----------
type Page = { words: [string, number, number][]; start: number; end: number };
const PAGES: Page[] = (() => {
  const out: Page[] = [];
  let cur: [string, number, number][] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, start: cur[0][1], end: cur[cur.length - 1][2] }); cur = []; };
  for (const w of WORDS) {
    cur.push(w);
    const len = cur.map((x) => x[0]).join(" ").length;
    if (/[.,!?]$/.test(w[0]) || w[0].endsWith("...") || cur.length >= 3 || len > 14) flush();
  }
  flush();
  for (let i = 0; i < out.length - 1; i++) out[i].end = Math.min(out[i + 1].start, out[i].end + 0.5);
  return out;
})();

const Captions: React.FC<{ t: number }> = ({ t }) => {
  const vt = t - VO;
  if (t > OUTRO_AT) return null;
  if (HIDE_CAPS(t)) return null;
  const pg = PAGES.find((x) => vt >= x.start - 0.05 && vt < x.end);
  if (!pg) return null;
  const k = p(vt, pg.start - 0.05, pg.start + 0.15, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 150, right: 150, top: 1440, transform: `translateY(-50%) scale(${0.85 + 0.15 * k})`, opacity: Math.min(1, k * 2), display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "6px 14px" }}>
      {pg.words.map(([w, s, e], i) => {
        const on = vt >= s && vt < (pg.words[i + 1]?.[1] ?? pg.end);
        const pop = on ? 1 + 0.08 * (1 - p(vt, s, s + 0.18)) : 1;
        const key = KEY.has(w.toLowerCase());
        return (
          <span key={i} style={{ position: "relative", padding: "2px 14px 6px", borderRadius: 16, background: on ? C.purple : "transparent", boxShadow: on ? "0 6px 0 #4A0F99, 0 10px 26px rgba(0,0,0,.5)" : "none", transform: `scale(${pop}) rotate(${on ? -2 : 0}deg)`, color: C.white, textShadow: on ? "0 3px 0 rgba(0,0,0,.35)" : STROKE, ...T(key ? 82 : 72) }}>
            {w}
          </span>
        );
      })}
    </div>
  );
};


// ---------- outro ----------
const Outro: React.FC<{ t: number }> = ({ t }) => {
  const S = OUTRO_AT;
  if (t < S - 0.4) return null;
  const blur = p(t, S - 0.4, S + 0.3, IO);
  const logo = interpolate(t, [S, S + 0.65], [0, 1], { ...CL, easing: BOUNCE });
  const glow = 0.5 + 0.5 * Math.sin(t * 4);
  const subAt = r(40.46);
  const btn = interpolate(t, [subAt, subAt + 0.4], [0, 1], { ...CL, easing: BOUNCE });
  const tapT = r(41.6), tapped = t >= tapT;
  const tapK = p(t, tapT, tapT + 0.3);
  const bell = Math.sin(Math.max(0, t - tapT - 0.2) * 22) * 18 * (1 - p(t, tapT + 0.2, tapT + 1.0));
  const txt = p(t, S + 0.3, S + 0.8);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `rgba(10,5,18,${0.55 * blur})` }} />
      <div style={{ position: "absolute", left: 540 - 220, top: 560, width: 440, height: 440, borderRadius: 40, overflow: "hidden", opacity: Math.min(1, logo * 1.5), transform: `scale(${0.4 + 0.6 * logo}) rotate(${(1 - logo) * -25}deg)`, boxShadow: `0 0 ${40 + 40 * glow}px rgba(181,108,255,${0.55 + 0.3 * glow}), 0 30px 60px rgba(0,0,0,.6)`, border: `4px solid ${C.purple2}` }}>
        <Img src={staticFile("shadow2/logo.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1080, display: "flex", justifyContent: "center", alignItems: "center", gap: 24, opacity: btn > 0 ? 1 : 0, transform: `scale(${btn * (tapped ? 1 - 0.08 * Math.sin(tapK * Math.PI) : 1)})` }}>
        <div style={{ padding: "24px 54px", borderRadius: 60, background: tapped ? "#2A2A30" : C.red, color: C.white, boxShadow: "0 18px 40px rgba(0,0,0,.4)", ...T(46, { textTransform: "none" }) }}>{tapped ? "Subscribed ✓" : "Subscribe"}</div>
        <div style={{ fontSize: 70, transform: `rotate(${bell}deg)`, opacity: tapped ? 1 : 0 }}>🔔</div>
      </div>
      <div style={{ position: "absolute", left: 150, right: 150, top: 1300, textAlign: "center", opacity: txt, transform: `translateY(${(1 - txt) * 30}px)` }}>
        <div style={{ color: C.white, textShadow: STROKE, ...T(50) }}>Subscribe to</div>
        <div style={{ display: "inline-block", margin: "10px 0", padding: "4px 20px 8px", borderRadius: 16, background: C.purple, color: C.white, boxShadow: "0 6px 0 #4A0F99", ...T(62) }}>Shadow GTA Plays</div>
        <div style={{ color: C.white, textShadow: STROKE, ...T(40, { fontWeight: 800 }) }}>for more videos like this</div>
      </div>
    </AbsoluteFill>
  );
};


export const ShadowOnline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const blurK = p(t, OUTRO_AT - 0.4, OUTRO_AT + 0.3, IO);
  const ck = cardK(t);
  const SFX = [
    { at: r(2.4), s: "pop", v: 0.08 }, { at: r(4.48), s: "tick", v: 0.1 }, { at: r(5.26), s: "tick", v: 0.1 }, { at: r(6.02), s: "tick", v: 0.1 },
    { at: r(8.4), s: "pop", v: 0.08 }, { at: r(13.8), s: "pop", v: 0.08 }, { at: r(16.7), s: "impact", v: 0.09 },
    { at: LOGO_A, s: "whoosh", v: 0.08 }, { at: r(26.0), s: "ding", v: 0.07 }, { at: r(34.36), s: "impact", v: 0.1 },
    { at: OUTRO_AT, s: "whoosh", v: 0.08 }, { at: r(41.6) - 0.05, s: "tick", v: 0.14 }, { at: r(41.6) + 0.15, s: "bell", v: 0.1 },
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      <AbsoluteFill style={{ filter: `blur(${Math.max(blurK * 26, ck * 18)}px) brightness(${1 - 0.35 * ck})`, transform: `scale(${1 + Math.max(blurK, ck) * 0.05})` }}>
        {SHOTS.map((s, i) => {
          const end = i + 1 < SHOTS.length ? SHOTS[i + 1].at : ONLINE_DURATION;
          return (
            <Sequence key={i} from={f(s.at)} durationInFrames={f(end) - f(s.at) + 1}>
              <Shot s={s} dur={end - s.at} />
            </Sequence>
          );
        })}
      </AbsoluteFill>
      <Cards t={t} />
      <Stamp t={t} at={r(34.36)} until={r(35.85)} text="UNOFFICIAL" y={1060} size={110} />
      <RockstarLogo t={t} />
      <Extras t={t} />
      <Captions t={t} />
      <Outro t={t} />
      <Sequence from={f(VO)}><Audio src={staticFile("shadow8/mike.wav")} /></Sequence>
      {SFX.map((c, i) => <Sequence key={`s${i}`} from={Math.max(0, f(c.at))}><Audio src={staticFile(`bazaar/sfx_${c.s}.wav`)} volume={c.v} /></Sequence>)}
    </AbsoluteFill>
  );
};
