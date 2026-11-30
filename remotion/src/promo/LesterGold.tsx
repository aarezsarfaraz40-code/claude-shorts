/**
 * Shadow GTA Plays — owner's clip: Ned Luke / Lester's actor joking about their GTA 6 copies.
 * Top 720x600 of the owner's video kept as-is (scaled to 1080x900); the black
 * bottom is filled with GTA 6 trailer gameplay. The PS5 "gold edition" insert
 * (15.17-19.47 s) is replaced by an original full-screen "Lester Edition"
 * gold animation. Purple/white captions at ~75 %, logo + subscribe outro.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { LESTER_WORDS } from "./lesterData";

const CLIP = 27.77;
const GOLD_A = 15.85, GOLD_B = 21.32;
const OUTRO_AT = CLIP;
export const LESTER_DURATION = CLIP + 4.2;
const WORDS = LESTER_WORDS;
const KEY = new Set(["gta", "6?", "6", "copy", "hard", "ps3,", "7", "gold,", "face", "lester", "lester.", "buy", "edition."]);
const HIDE_CAPS = (t: number) => (t >= GOLD_A && t < GOLD_B) || t >= OUTRO_AT;
const TOP_H = 900; // 720x600 → 1080x900

// trailer gameplay for the bottom (source seconds in shadow6/trailer.mp4, 1280x576)
const GAME: [number, number][] = [[6.0, 0.5], [13.0, 0.5], [35.5, 0.5], [38.5, 0.5], [118.0, 0.55], [126.5, 0.5], [141.0, 0.5], [96.5, 0.5], [21.0, 0.5], [80.5, 0.5]];
const GAME_CUT = 2.8;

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

// ---------- bottom gameplay ----------
const Game: React.FC<{ src: number; fx: number }> = ({ src, fx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = frame / fps;
  const H0 = 1920 - TOP_H;
  const sc = (H0 / 576) * (1.04 + 0.04 * (k / GAME_CUT));
  const W = 1280 * sc, H = 576 * sc;
  const left = Math.min(0, Math.max(1080 - W, 540 - fx * W));
  return (
    <div style={{ position: "absolute", left: 0, top: TOP_H, width: 1080, height: H0, overflow: "hidden" }}>
      <OffthreadVideo src={staticFile("shadow6/trailer.mp4")} startFrom={Math.round(src * fps)} muted style={{ position: "absolute", left, top: (H0 - H) / 2, width: W, height: H, maxWidth: "none", filter: "contrast(1.06) saturate(1.1)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,0) 12%, rgba(0,0,0,0) 70%, rgba(0,0,0,.5) 100%)" }} />
    </div>
  );
};

// ---------- original full-screen "Lester Edition" gold animation ----------
const GoldAnim: React.FC<{ t: number }> = ({ t }) => {
  if (t < GOLD_A - 0.05 || t > GOLD_B + 0.35) return null;
  const k = t - GOLD_A, D = GOLD_B - GOLD_A;
  const inK = p(k, 0, 0.5);
  const outK = p(t, GOLD_B - 0.05, GOLD_B + 0.3, IN);
  const spin = interpolate(k, [0, 1.2, D], [-70, 0, 12], { ...CL, easing: OUT });
  const cx = Math.cos((spin * Math.PI) / 180);
  const sweep = interpolate(k, [0.9, 1.9], [-40, 140], CL);
  const stamp = interpolate(k, [4.3, 4.55], [0, 1], { ...CL, easing: BOUNCE });
  const face = p(k, 3.4, 3.8, BOUNCE);
  const sparks = Array.from({ length: 34 }, (_, i) => {
    const a = i * 137.5, rr = 380 + (i * 53) % 420;
    const tw = 0.5 + 0.5 * Math.sin(t * 6 + i);
    return { x: 540 + Math.cos(a) * rr * (0.6 + 0.4 * inK), y: 900 + Math.sin(a) * rr * 1.25, s: 4 + (i % 4) * 3, o: tw * inK };
  });
  return (
    <AbsoluteFill style={{ opacity: 1 - outK }}>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 46%, #3a2a05 0%, #140d02 45%, #000 80%)" }} />
      <AbsoluteFill style={{ background: `conic-gradient(from ${t * 25}deg at 50% 46%, rgba(255,215,90,.0), rgba(255,215,90,.16), rgba(255,215,90,0) 12%, rgba(255,215,90,.12) 25%, rgba(255,215,90,0) 37%, rgba(255,215,90,.14) 50%, rgba(255,215,90,0) 62%, rgba(255,215,90,.12) 75%, rgba(255,215,90,0) 87%)`, opacity: inK }} />
      {sparks.map((s, i) => <div key={i} style={{ position: "absolute", left: s.x, top: s.y, width: s.s, height: s.s, borderRadius: "50%", background: "#FFE9A3", boxShadow: "0 0 12px #FFD45A", opacity: s.o }} />)}
      {/* the gold "copy" */}
      <div style={{ position: "absolute", left: 540 - 300, top: 880 - 400, width: 600, height: 800, transform: `scale(${0.6 + 0.4 * inK}) skewY(${-Math.sin((spin * Math.PI) / 180) * 6}deg) scaleX(${Math.max(0.05, Math.abs(cx))})`, borderRadius: 34, background: "linear-gradient(135deg, #FFF1B8 0%, #E9B949 22%, #A9781A 48%, #F6D06A 70%, #8A5E10 100%)", boxShadow: "0 0 90px rgba(255,200,70,.55), 0 40px 80px rgba(0,0,0,.7), inset 0 0 0 10px rgba(255,240,190,.35)", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(115deg, rgba(255,255,255,0) ${sweep - 15}%, rgba(255,255,255,.85) ${sweep}%, rgba(255,255,255,0) ${sweep + 15}%)` }} />
        <div style={{ position: "absolute", top: 70, left: 0, right: 0, textAlign: "center", color: "#3B2604", ...T(120, { letterSpacing: -2, textShadow: "0 2px 0 rgba(255,240,190,.6)" }) }}>GTA VI</div>
        {/* "my face emblazoned on it" — engraved medallion with a cheeky silhouette */}
        <div style={{ position: "absolute", left: 300 - 150, top: 270, width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #FFF3C4, #C8962C 60%, #7A5210)", boxShadow: "inset 0 0 0 8px rgba(80,50,5,.35), 0 10px 30px rgba(0,0,0,.35)", transform: `scale(${0.3 + 0.7 * face})`, opacity: face, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="200" height="200" viewBox="0 0 100 100">
            <g fill="#5A3B08" opacity=".85">
              <circle cx="50" cy="40" r="20" />
              <rect x="22" y="63" width="56" height="30" rx="14" />
            </g>
            <g fill="none" stroke="#FFF1B8" strokeWidth="3">
              <circle cx="42" cy="40" r="6" /><circle cx="58" cy="40" r="6" /><path d="M48 40 h4" />
            </g>
          </svg>
        </div>
        <div style={{ position: "absolute", bottom: 70, left: 0, right: 0, textAlign: "center", color: "#3B2604", ...T(40, { letterSpacing: 8 }) }}>SOLID GOLD COPY</div>
      </div>
      {/* LESTER EDITION stamp */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1440, display: "flex", justifyContent: "center", opacity: Math.min(1, stamp * 2) }}>
        <div style={{ transform: `translateY(-50%) rotate(-6deg) scale(${2 - stamp})`, padding: "10px 40px 16px", borderRadius: 22, background: C.purple, color: "#fff", boxShadow: "0 0 40px rgba(181,108,255,.6), 0 18px 40px rgba(0,0,0,.6)", ...T(92) }}>Lester Edition</div>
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
  const vt = t;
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
  const subAt = OUTRO_AT + 0.25;
  const btn = interpolate(t, [subAt, subAt + 0.4], [0, 1], { ...CL, easing: BOUNCE });
  const tapT = OUTRO_AT + 1.4, tapped = t >= tapT;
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


export const LesterGold: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const blurK = p(t, OUTRO_AT - 0.3, OUTRO_AT + 0.3, IO);
  const SFX = [
    { at: GOLD_A, s: "whoosh", v: 0.08 }, { at: GOLD_A + 4.3, s: "impact", v: 0.09 }, { at: GOLD_A + 3.4, s: "ding", v: 0.08 },
    { at: OUTRO_AT, s: "whoosh", v: 0.08 }, { at: OUTRO_AT + 1.4 - 0.05, s: "tick", v: 0.14 }, { at: OUTRO_AT + 1.55, s: "bell", v: 0.1 },
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      <AbsoluteFill style={{ filter: `blur(${blurK * 24}px)`, transform: `scale(${1 + blurK * 0.05})` }}>
        {GAME.map(([src, fx], i) => (
          <Sequence key={i} from={f(i * GAME_CUT)} durationInFrames={i === GAME.length - 1 ? f(LESTER_DURATION - i * GAME_CUT) + 1 : f(GAME_CUT) + 1}><Game src={src} fx={fx} /></Sequence>
        ))}
        {/* owner's video: top part only, untouched (stops at its last frame for the outro) */}
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: TOP_H, overflow: "hidden" }}>
          <Sequence durationInFrames={f(CLIP) - 1}><OffthreadVideo src={staticFile("shadow7/src.mp4")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} /></Sequence>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: TOP_H - 3, height: 6, background: C.purple, boxShadow: `0 0 18px ${C.purple2}` }} />
      </AbsoluteFill>
      <GoldAnim t={t} />
      <Captions t={t} />
      <Outro t={t} />
      <Sequence from={f(OUTRO_AT + 0.1)}><Audio src={staticFile("shadow5/mike.wav")} startFrom={f(4.6)} /></Sequence>
      {SFX.map((c, i) => <Sequence key={`s${i}`} from={Math.max(0, f(c.at))}><Audio src={staticFile(`bazaar/sfx_${c.s}.wav`)} volume={c.v} /></Sequence>)}
    </AbsoluteFill>
  );
};
