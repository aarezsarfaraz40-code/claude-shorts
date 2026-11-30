/**
 * Shadow GTA Plays — 4 vertical Shorts cut from the "Rockstar explains" long-form
 * (GtaMapDoc2). Same voiceover (mapdoc/vo2.wav), same cropped article cards, colourful
 * icons, yellow 3D Rockstar logo, purple/white captions at ~75 %, quiet SFX + music bed,
 * hook title in the first seconds and a CTA end-card that sends viewers to the full video.
 * 1080x1920, 30 fps. Pick a short with inputProps { id: "casino" | "son" | "cut" | "map" }.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CTA_WORDS, VO_WORDS } from "./mapShortsWords";

const W = 1080, H = 1920;
const C = { ink: "#120F1A", purple: "#8B2CF5", purple2: "#B56CFF", red: "#E5243B", green: "#22C55E", gold: "#FFD400", teal: "#0E7C86" };
const FONT = "'MontserratV', 'Montserrat', sans-serif";
const fontCSS = `@font-face { font-family: 'MontserratV'; src: url('${staticFile("fonts/Montserrat-Variable.ttf")}') format('truetype'); font-weight: 100 900; font-display: block; }`;
const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const OUT = Easing.bezier(0.22, 1, 0.36, 1);
const IN = Easing.bezier(0.64, 0, 0.78, 0);
const BOUNCE = Easing.bezier(0.34, 1.56, 0.64, 1);
const p = (t: number, a: number, b: number, e = OUT) => interpolate(t, [a, b], [0, 1], { ...CL, easing: e });
const pop = (t: number, a: number) => interpolate(t, [a, a + 0.45], [0, 1], { ...CL, easing: BOUNCE });
const vis = (t: number, a: number, b: number, d = 0.35) => Math.min(p(t, a, a + d), 1 - p(t, b - d, b, IN));
const T = (size: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.05, color: "#fff", ...extra });
const STROKE = "0 4px 0 #000, 0 0 3px #000, 0 6px 22px rgba(0,0,0,.85)";
const TRAILER = "shadow6/trailer.mp4", FOOT = "mapdoc/foot.mp4";

// ---------- beats (times are in VO seconds of vo2.wav) ----------
type Beat =
  | { k: "card"; src: string; a: number; b: number; w?: number; y?: number; rot?: number }
  | { k: "chip"; text: string; a: number; b: number; y?: number; bg?: string; color?: string; size?: number }
  | { k: "stamp"; text: string; a: number; b: number; y?: number; color?: string; size?: number }
  | { k: "rock"; a: number; b: number; y?: number; size?: number }
  | { k: "name"; name: string; role: string; a: number; b: number }
  | { k: "icons"; items: [string, string, number][]; a: number; b: number; y?: number }
  | { k: "big"; lines: [string, string?][]; a: number; b: number };
type ShortDef = { from: number; to: number; hook: [string, string]; tint: string; clips: [number, string, number][]; beats: Beat[] };

const SHORTS: Record<string, ShortDef> = {
  casino: {
    from: 61.0, to: 95.3, hook: ["WHY YOU CAN'T ENTER", "GTA 6 CASINOS 🎰"], tint: "linear-gradient(160deg, rgba(122,31,209,.55), rgba(220,30,120,.35))",
    clips: [[61.0, TRAILER, 100], [78.8, FOOT, 120]],
    beats: [
      { k: "card", src: "i_merlin.jpg", a: 63.3, b: 66.4, w: 980, y: 760 },
      { k: "stamp", text: "🔒 CAN'T GO INSIDE", a: 65.16, b: 66.4, y: 1130 },
      { k: "card", src: "c_casino.jpg", a: 66.4, b: 69.5, w: 900, y: 780 },
      { k: "chip", text: "🎰 WHY NO GAMBLING?", a: 69.5, b: 71.6, y: 760, bg: C.gold, color: C.ink, size: 70 },
      { k: "rock", a: 71.0, b: 72.6, y: 560 },
      { k: "card", src: "c_gamble.jpg", a: 71.9, b: 78.8, w: 980, y: 760 },
      { k: "name", name: "Stephen Donkin", role: "VP of Design · Rockstar", a: 72.3, b: 78.8 },
      { k: "card", src: "c_money.jpg", a: 80.3, b: 88.8, w: 760, y: 760, rot: -1.5 },
      { k: "chip", text: "🔫 new gun · $$$", a: 84.9, b: 88.8, y: 1210, bg: "rgba(10,8,16,.9)", size: 48 },
      { k: "chip", text: "🔁 reload save at the casino…", a: 88.88, b: 95.3, y: 620, bg: C.purple, size: 52 },
      { k: "chip", text: "💰 +$48,000", a: 91.74, b: 95.3, y: 800, bg: C.gold, color: C.ink, size: 80 },
      { k: "stamp", text: "STORY BROKEN", a: 93.66, b: 95.3, y: 1010 },
    ],
  },
  son: {
    from: 97.8, to: 127.1, hook: ["GTA 6'S BIGGEST", "SECRET 👶"], tint: "linear-gradient(160deg, rgba(120,10,20,.55), rgba(10,0,5,.6))",
    clips: [[97.8, TRAILER, 63.0], [99.6, TRAILER, 66.2], [106.9, TRAILER, 88.5], [117.7, TRAILER, 116.5]],
    beats: [
      { k: "big", lines: [["JASON"], ["+", "#FF6B9A"], ["LUCIA"], ["= A SON 👶", "#FF4F84"]], a: 99.5, b: 101.9 },
      { k: "card", src: "c_son.jpg", a: 101.9, b: 106.9, w: 980, y: 760 },
      { k: "stamp", text: "NEVER LEAKED", a: 105.6, b: 106.9, y: 1110, color: C.gold },
      { k: "rock", a: 106.9, b: 108.6, y: 520 },
      { k: "name", name: "Rob Nelson", role: "Producer of GTA 6 · Rockstar North", a: 107.4, b: 116.2 },
      { k: "card", src: "c_secret.jpg", a: 110.3, b: 116.2, w: 980, y: 780 },
      { k: "card", src: "c_shock.jpg", a: 117.5, b: 123.7, w: 980, y: 760 },
      { k: "big", lines: [["💰 MONEY", "#888"], ["↓"], ["❤️ FAMILY", "#FF6B9A"]], a: 123.7, b: 127.1 },
    ],
  },
  cut: {
    from: 152.8, to: 190.95, hook: ["WHAT ROCKSTAR", "CUT FROM GTA 6 ✂️"], tint: "linear-gradient(160deg, rgba(234,88,12,.5), rgba(60,20,5,.5))",
    clips: [[152.8, FOOT, 900], [165.7, TRAILER, 118], [173.4, TRAILER, 38.5], [185.8, FOOT, 1090]],
    beats: [
      { k: "chip", text: "GTA 5 · 🚓 ~40 cops down", a: 152.88, b: 161.8, y: 820, bg: C.red, size: 52 },
      { k: "chip", text: "GTA 6 · 🔫 Lucia removes the bullets", a: 158.16, b: 161.8, y: 960, bg: C.green, size: 46 },
      { k: "rock", a: 161.8, b: 163.4, y: 520 },
      { k: "card", src: "c_lucia.jpg", a: 162.3, b: 165.7, w: 980, y: 780 },
      { k: "icons", items: [["chainsaw", "Chainsaw", 167.88], ["🗡️", "Katana", 168.5]], a: 167.8, b: 169.6, y: 620 },
      { k: "card", src: "c_chainsaw.jpg", a: 169.6, b: 173.4, w: 980, y: 760 },
      { k: "icons", items: [["🎾", "Tennis", 175.04], ["🏐", "Volleyball", 175.8], ["🎯", "Darts", 176.62], ["⛳", "Golf", 177.12]], a: 175.0, b: 181.2, y: 720 },
      { k: "card", src: "c_golf.jpg", a: 181.1, b: 185.8, w: 980, y: 760 },
      { k: "icons", items: [["🎡", "Theme park", 185.86]], a: 185.8, b: 190.95, y: 520 },
      { k: "card", src: "c_park.jpg", a: 186.6, b: 190.95, w: 860, y: 1000 },
    ],
  },
  map: {
    from: 21.3, to: 58.75, hook: ["GTA 6 HAS PLACES", "YOU NEVER VISIT 🗺️"], tint: "linear-gradient(160deg, rgba(14,124,134,.55), rgba(5,30,45,.6))",
    clips: [[21.3, FOOT, 560], [41.2, FOOT, 700], [52.0, FOOT, 1090]],
    beats: [
      { k: "rock", a: 23.4, b: 25.2, y: 520 },
      { k: "card", src: "c_map.jpg", a: 25.4, b: 31.2, w: 760, y: 780 },
      { k: "chip", text: "130+ HOURS", a: 26.62, b: 31.2, y: 1210, bg: C.gold, color: C.ink, size: 70 },
      { k: "card", src: "i_zoo.jpg", a: 31.2, b: 36.2, w: 980, y: 640 },
      { k: "chip", text: "🦒 Zoo", a: 31.28, b: 36.2, y: 980, bg: "#fff", color: C.ink, size: 54 },
      { k: "chip", text: "🏘️ Northern town", a: 32.94, b: 36.2, y: 1080, bg: "#fff", color: C.ink, size: 54 },
      { k: "chip", text: "🪦 Graveyard", a: 34.52, b: 36.2, y: 1180, bg: "#fff", color: C.ink, size: 54 },
      { k: "rock", a: 37.6, b: 39.3, y: 560 },
      { k: "name", name: "Stephen Donkin", role: "VP of Design · Rockstar", a: 38.0, b: 52.0 },
      { k: "card", src: "c_future.jpg", a: 41.2, b: 52.0, w: 980, y: 760 },
      { k: "chip", text: "📦 Expansions", a: 55.44, b: 58.75, y: 620, bg: C.teal, size: 62 },
      { k: "chip", text: "🔄 Updates", a: 56.34, b: 58.75, y: 760, bg: C.purple, size: 62 },
      { k: "chip", text: "🌐 Online mode?", a: 57.22, b: 58.75, y: 900, bg: C.gold, color: C.ink, size: 62 },
      { k: "chip", text: "TRANSLATION?", a: 52.08, b: 55.4, y: 760, bg: "rgba(10,8,16,.9)", size: 80 },
    ],
  },
};
export const shortDuration = (id: string) => { const s = SHORTS[id]; return s.to - s.from + 0.2 + 7.4 + 1.2; };

// ---------- pieces ----------
const GRAD: Record<string, string> = {
  Chainsaw: "linear-gradient(145deg,#FF8A00,#E52E71)", Katana: "linear-gradient(145deg,#6A11CB,#2575FC)", Tennis: "linear-gradient(145deg,#C6FF3D,#16A34A)",
  Volleyball: "linear-gradient(145deg,#FFD200,#F7971E)", Darts: "linear-gradient(145deg,#FF416C,#FF4B2B)", Golf: "linear-gradient(145deg,#43E97B,#38F9D7)", "Theme park": "linear-gradient(145deg,#F857A6,#FF5858)",
};
const chainsawIcon = (
  <svg width="1em" height="1em" viewBox="0 0 100 100" style={{ display: "inline-block" }}>
    <rect x="8" y="38" width="38" height="30" rx="8" fill="#FFB000" stroke="#222" strokeWidth="4" /><rect x="16" y="28" width="20" height="12" rx="4" fill="#333" />
    <path d="M46 44 H90 a8 8 0 0 1 0 16 H46 Z" fill="#C9D3DD" stroke="#222" strokeWidth="4" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${50 + i * 6} 44 l3 -6 l3 6 M${50 + i * 6} 60 l3 6 l3 -6`} stroke="#222" strokeWidth="2.5" fill="none" />)}
  </svg>
);
const Tile: React.FC<{ t: number; emo: string; name: string; at: number; size: number }> = ({ t, emo, name, at, size }) => {
  const k = pop(t, at);
  const stamp = interpolate(t, [at + 0.45, at + 0.65], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.75, 0) });
  const wob = Math.sin((t - at) * 5) * 4 * Math.exp(-Math.max(0, t - at) * 1.2);
  return (
    <div style={{ position: "relative", width: size, height: size * 1.15, transform: `translateY(${(1 - k) * 120}px) rotate(${wob}deg) scale(${0.7 + 0.3 * k})`, opacity: Math.min(1, k * 1.5) }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 34, background: GRAD[name] || C.purple, boxShadow: "0 30px 60px rgba(0,0,0,.45), inset 0 0 0 6px rgba(255,255,255,.35)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: size * 0.12, textAlign: "center", fontSize: size * 0.46, filter: "drop-shadow(0 12px 18px rgba(0,0,0,.35))", transform: `translateY(${Math.sin(t * 3 + at) * 6}px)` }}>{emo === "chainsaw" ? chainsawIcon : emo}</div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: size * 0.12, textAlign: "center", ...T(size * 0.13) }}>{name}</div>
      <div style={{ position: "absolute", left: "78%", top: "14%", transform: `translate(-50%,-50%) rotate(14deg) scale(${2 - stamp})`, opacity: stamp, padding: "4px 18px 8px", borderRadius: 12, background: C.red, border: "4px solid #fff", ...T(size * 0.15, { letterSpacing: 3 }) }}>CUT</div>
    </div>
  );
};
const Rockstar: React.FC<{ t: number; a: number; b: number; y: number; size: number }> = ({ t, a, b, y, size }) => {
  if (t < a - 0.1 || t > b + 0.4) return null;
  const inK = p(t, a, a + 0.8), outK = p(t, b, b + 0.35, IN);
  const ry = (1 - inK) * -300 + Math.sin((t - a) * 1.6) * 20 + outK * 90;
  const rad = (ry * Math.PI) / 180, cx = Math.cos(rad), sx = Math.sin(rad);
  const sweep = interpolate(t, [a + 0.7, a + 1.6], [-60, 160], CL);
  const mask = { WebkitMaskImage: `url(${staticFile("shadow3/rockstar_yellow.png")})`, WebkitMaskSize: "100% 100%", maskImage: `url(${staticFile("shadow3/rockstar_yellow.png")})`, maskSize: "100% 100%" } as React.CSSProperties;
  return (
    <div style={{ position: "absolute", left: W / 2 - size / 2, top: y - size * 0.53, width: size, height: size * 680 / 640, opacity: 1 - outK, transform: `scale(${0.6 + 0.4 * inK}) skewY(${-sx * 8}deg) scaleX(${Math.max(0.04, Math.abs(cx))})`, filter: "drop-shadow(0 20px 40px rgba(0,0,0,.6))" }}>
      {Array.from({ length: 10 }, (_, i) => 9 - i).map((i) => i === 0
        ? <Img key={i} src={staticFile("shadow3/rockstar_yellow.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        : <div key={i} style={{ position: "absolute", inset: 0, transform: `translateX(${(sx * i * 2.2) / Math.max(0.15, Math.abs(cx))}px)`, background: `rgb(${200 - i * 9},${120 - i * 7},10)`, ...mask }} />)}
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(110deg, rgba(255,255,255,0) ${sweep - 18}%, rgba(255,255,255,.75) ${sweep}%, rgba(255,255,255,0) ${sweep + 18}%)`, ...mask }} />
    </div>
  );
};
const Bg: React.FC<{ file: string; from: number; tint: string }> = ({ file, from, tint }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <OffthreadVideo src={staticFile(file)} startFrom={Math.round(from * fps)} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.1 + 0.05 * Math.min(1, frame / fps / 8)})`, filter: "blur(10px) brightness(.62) saturate(1.35) contrast(1.12)" }} />
      <AbsoluteFill style={{ background: tint, opacity: 0.85 }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 50%, rgba(0,0,0,.5) 100%)" }} />
    </AbsoluteFill>
  );
};

const BeatView: React.FC<{ b: Beat; t: number }> = ({ b, t }) => {
  const v = vis(t, b.a, b.b);
  if (v <= 0) return null;
  switch (b.k) {
    case "card": {
      const k = pop(t, b.a);
      const sweep = interpolate(t, [b.a + 0.3, b.a + 1.3], [-30, 130], CL);
      return (
        <div style={{ position: "absolute", left: W / 2, top: b.y ?? 760, width: b.w ?? 980, transform: `translate(-50%,-50%) rotate(${(b.rot ?? -1.2) * (1 - 0.3 * k)}deg) scale(${0.7 + 0.3 * k})`, opacity: v }}>
          <div style={{ position: "relative", borderRadius: 18, overflow: "hidden", boxShadow: "0 40px 90px rgba(0,0,0,.6), 0 0 0 4px rgba(255,255,255,.9)" }}>
            <Img src={staticFile(`mapdoc/${b.src}`)} style={{ width: "100%", display: "block" }} />
            <div style={{ position: "absolute", inset: 0, background: `linear-gradient(110deg, rgba(255,255,255,0) ${sweep - 10}%, rgba(255,255,255,.35) ${sweep}%, rgba(255,255,255,0) ${sweep + 10}%)` }} />
          </div>
        </div>
      );
    }
    case "chip":
      return (
        <div style={{ position: "absolute", left: 0, right: 0, top: b.y ?? 760, display: "flex", justifyContent: "center", opacity: v, transform: `translateY(-50%) scale(${pop(t, b.a)})` }}>
          <div style={{ padding: "12px 30px 16px", borderRadius: 20, background: b.bg ?? C.purple, boxShadow: "0 14px 34px rgba(0,0,0,.45)", whiteSpace: "nowrap", ...T(b.size ?? 56, { color: b.color ?? "#fff" }) }}>{b.text}</div>
        </div>
      );
    case "stamp": {
      const k = interpolate(t, [b.a, b.a + 0.2], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.75, 0) });
      const col = b.color ?? C.red;
      return (
        <div style={{ position: "absolute", left: 0, right: 0, top: b.y ?? 760, display: "flex", justifyContent: "center", opacity: Math.min(1, k * 2) * v }}>
          <div style={{ transform: `translateY(-50%) rotate(-6deg) scale(${2.1 - 1.1 * k})`, border: `8px solid ${col}`, borderRadius: 18, padding: "4px 26px 10px", color: col, background: "rgba(0,0,0,.5)", whiteSpace: "nowrap", ...T(b.size ?? 76, { color: col, letterSpacing: 2 }) }}>{b.text}</div>
        </div>
      );
    }
    case "rock":
      return <Rockstar t={t} a={b.a} b={b.b} y={b.y ?? 540} size={b.size ?? 300} />;
    case "name": {
      const k = p(t, b.a, b.a + 0.5);
      return (
        <div style={{ position: "absolute", left: 70, top: 1290, opacity: v, display: "flex", transform: `translateX(${(1 - k) * -60}px)` }}>
          <div style={{ width: 12, background: C.gold, borderRadius: 6 }} />
          <div style={{ marginLeft: 16, padding: "10px 24px 12px", borderRadius: 14, background: "rgba(10,8,16,.88)" }}>
            <div style={T(40)}>{b.name}</div><div style={{ ...T(24, { color: "#cfc6e8", fontWeight: 700 }), marginTop: 4 }}>{b.role}</div>
          </div>
        </div>
      );
    }
    case "icons": {
      const n = b.items.length, size = n > 2 ? 230 : 300;
      return (
        <div style={{ position: "absolute", left: 0, right: 0, top: (b.y ?? 720) - size * 0.6, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 30, padding: "0 60px", opacity: v }}>
          {b.items.map(([emo, name, at]) => t > at - 0.05 && <Tile key={name} t={t} emo={emo} name={name} at={at} size={size} />)}
        </div>
      );
    }
    case "big":
      return (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 18, opacity: v, paddingBottom: 300 }}>
          {b.lines.map(([txt, col], i) => <div key={i} style={{ transform: `scale(${pop(t, b.a + i * 0.35)})`, ...T(130, { color: col ?? "#fff", textShadow: "0 10px 40px rgba(0,0,0,.7)", textDecoration: col === "#888" ? "line-through" : "none" }) }}>{txt}</div>)}
        </AbsoluteFill>
      );
  }
};

// ---------- captions (purple/white, ~75 %) ----------
type Page = { words: [string, number, number][]; start: number; end: number };
const pagesFor = (ws: [string, number, number][]): Page[] => {
  const out: Page[] = []; let cur: [string, number, number][] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, start: cur[0][1], end: cur[cur.length - 1][2] }); cur = []; };
  for (const w of ws) { if (cur.length && w[1] - cur[cur.length - 1][2] > 0.6) flush(); cur.push(w); if (/[.,!?]$/.test(w[0]) || cur.length >= 3) flush(); }
  flush();
  for (let i = 0; i < out.length - 1; i++) out[i].end = Math.min(out[i + 1].start, out[i].end + 0.4);
  return out;
};
const Captions: React.FC<{ t: number; pages: Page[] }> = ({ t, pages }) => {
  const pg = pages.find((x) => t >= x.start - 0.05 && t < x.end);
  if (!pg) return null;
  const k = p(t, pg.start - 0.05, pg.start + 0.15, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 120, right: 120, top: 1460, transform: `translateY(-50%) scale(${0.85 + 0.15 * k})`, opacity: Math.min(1, k * 2), display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px 14px" }}>
      {pg.words.map(([w, s], i) => {
        const on = t >= s && t < (pg.words[i + 1]?.[1] ?? pg.end);
        return <span key={i} style={{ padding: "2px 14px 6px", borderRadius: 16, background: on ? C.purple : "transparent", boxShadow: on ? "0 6px 0 #4A0F99" : "none", transform: `scale(${on ? 1.08 : 1})`, ...T(70, { textTransform: "uppercase", textShadow: on ? "none" : STROKE }) }}>{w}</span>;
      })}
    </div>
  );
};

export const MapShort: React.FC<{ id?: string }> = ({ id = "casino" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const S = SHORTS[id];
  const len = S.to - S.from;
  const ctaAt = len + 0.2;
  const total = shortDuration(id);
  const rt = (v: number) => v - S.from; // VO time → short time
  const vt = t + S.from; // short time → VO time
  const pages = React.useMemo(() => pagesFor([
    ...VO_WORDS.filter((w) => w[1] >= S.from - 0.01 && w[1] < S.to - 0.05).map((w) => [w[0], rt(w[1]), rt(Math.min(w[2], S.to))] as [string, number, number]),
    ...CTA_WORDS.map((w) => [w[0], ctaAt + w[1], ctaAt + w[2]] as [string, number, number]),
  ]), [id]);
  const hookK = 1 - p(t, 2.6, 3.0, IN);
  const ctaV = p(t, ctaAt - 0.2, ctaAt + 0.3);
  const tapT = ctaAt + 5.0, tapped = t >= tapT;
  const bell = Math.sin(Math.max(0, t - tapT - 0.2) * 22) * 18 * (1 - p(t, tapT + 0.2, tapT + 1.0));
  const arrow = Math.sin(t * 7) * 18;
  const pops = S.beats.filter((b) => b.k !== "rock").map((b) => rt(b.a));
  return (
    <AbsoluteFill style={{ background: "#07060b" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {S.clips.map(([at, file, src], i) => {
        const a = i === 0 ? 0 : rt(at);
        const nx = i + 1 < S.clips.length ? rt(S.clips[i + 1][0]) : total;
        return <Sequence key={i} from={f(a)} durationInFrames={f(nx - a) + 2}><Bg file={file} from={src} tint={S.tint} /></Sequence>;
      })}
      {t < ctaAt && S.beats.map((b, i) => <BeatView key={i} b={b} t={vt} />)}
      {/* hook title (first 3 s) */}
      {hookK > 0 && (
        <div style={{ position: "absolute", left: 60, right: 60, top: 300, textAlign: "center", opacity: hookK, transform: `scale(${0.85 + 0.15 * pop(t, 0)})` }}>
          <div style={T(76, { textShadow: STROKE })}>{S.hook[0]}</div>
          <div style={{ display: "inline-block", marginTop: 14, padding: "6px 26px 12px", borderRadius: 20, background: C.purple, boxShadow: "0 8px 0 #4A0F99", ...T(84) }}>{S.hook[1]}</div>
        </div>
      )}
      {/* CTA end-card → full video */}
      {t > ctaAt - 0.2 && (
        <AbsoluteFill style={{ opacity: ctaV, background: "rgba(8,6,14,.55)", alignItems: "center" }}>
          <div style={{ marginTop: 250, width: 820, borderRadius: 30, overflow: "hidden", border: "6px solid #fff", boxShadow: "0 0 60px rgba(181,108,255,.7)", transform: `scale(${0.8 + 0.2 * pop(t, ctaAt)})` }}>
            <div style={{ position: "relative", height: 460, background: "#000" }}>
              <Img src={staticFile("mapdoc/i_merlin.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.7)" }} />
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: 150, height: 150, borderRadius: 75, background: "#FF0033", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80, color: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,.5)", transform: `scale(${1 + 0.06 * Math.sin(t * 5)})` }}>▶</div></div>
              <div style={{ position: "absolute", left: 20, bottom: 18, padding: "6px 16px", borderRadius: 10, background: "rgba(0,0,0,.8)", ...T(30) }}>FULL VIDEO · 4:26</div>
            </div>
            <div style={{ padding: "22px 26px", background: "#16121f", ...T(44, { lineHeight: 1.15 }) }}>GTA 6: Rockstar FINALLY Explains Everything</div>
          </div>
          <div style={{ marginTop: 40, display: "flex", alignItems: "center", gap: 24, transform: `scale(${pop(t, ctaAt + 4.5)})` }}>
            <div style={{ width: 120, height: 120, borderRadius: 24, overflow: "hidden", border: `4px solid ${C.purple2}` }}><Img src={staticFile("shadow2/logo.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <div style={{ padding: "20px 46px", borderRadius: 60, background: tapped ? "#2A2A30" : "#FF0033", ...T(46) }}>{tapped ? "Subscribed ✓" : "Subscribe"}</div>
            <div style={{ fontSize: 64, transform: `rotate(${bell}deg)`, opacity: tapped ? 1 : 0 }}>🔔</div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 1640, textAlign: "center", ...T(54, { textShadow: STROKE }) }}>👇 tap the full video link 👇</div>
          <div style={{ position: "absolute", left: W / 2 - 40, top: 1730 + arrow, fontSize: 90 }}>⬇️</div>
        </AbsoluteFill>
      )}
      <Captions t={t} pages={pages} />
      {/* audio */}
      <Audio src={staticFile("mapdoc/vo2.wav")} startFrom={f(S.from)} endAt={f(S.to)} volume={(fr) => interpolate(fr / fps, [0, 0.04, len - 0.05, len], [0, 1, 1, 0], CL)} />
      <Sequence from={f(ctaAt)}><Audio src={staticFile("mapdoc/cta.wav")} /></Sequence>
      <Audio src={staticFile("nikodoc/bed.mp3")} startFrom={f(60)} volume={() => 0.07 * (1 - p(t, total - 1.5, total))} />
      {pops.map((x, i) => <Sequence key={`p${i}`} from={Math.max(0, f(x))}><Audio src={staticFile("bazaar/sfx_pop.wav")} volume={0.07} /></Sequence>)}
      {S.beats.filter((b) => b.k === "rock" || b.k === "stamp").map((b, i) => <Sequence key={`w${i}`} from={Math.max(0, f(rt(b.a)))}><Audio src={staticFile(b.k === "rock" ? "bazaar/sfx_whoosh.wav" : "bazaar/sfx_impact.wav")} volume={0.08} /></Sequence>)}
      <Sequence from={f(ctaAt - 0.2)}><Audio src={staticFile("bazaar/sfx_whoosh.wav")} volume={0.09} /></Sequence>
      <Sequence from={f(tapT - 0.05)}><Audio src={staticFile("bazaar/sfx_tick.wav")} volume={0.14} /></Sequence>
      <Sequence from={f(tapT + 0.15)}><Audio src={staticFile("bazaar/sfx_bell.wav")} volume={0.1} /></Sequence>
    </AbsoluteFill>
  );
};
