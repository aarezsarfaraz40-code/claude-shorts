/**
 * Shadow GTA Plays — "Cyberleek leaks GTA 6 Xbox .exe, modders try to run it on PC".
 * 1080x1920, 30 fps, Mike VO, full-screen face-centred footage (GTA 6 trailer +
 * Niko cutscene), animated news cards (no fake tweets/screenshots — facts as
 * reported by TweakTown / LevelUp, Nov 2026), yellow 3D Rockstar logo,
 * purple/white captions at ~75 %, logo + subscribe end. No background music.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { LEAK_SHOTS, LEAK_WORDS, LeakShot } from "./leakData";

const VO = 0.2;
const r = (v: number) => VO + v;
export const LEAK_DURATION = 48.3;
const WORDS = LEAK_WORDS;
const KEY = new Set(["leaked!", "cyberleek", "xbox", "executable", "crazy.", "three", "hours", "boot", "pc.", "setup", "gameplay.", "week.", "rockstar", "pc", "leonida,", "offline.", "malware.", "don't", "download", "sooner?", "6"]);
const OUTRO_AT = r(42.6);
const LOGO_A = r(25.0), LOGO_B = r(27.1);
// windows where a card covers the middle → footage gets blurred
const CARD_WINDOWS: [number, number][] = [[r(3.0), r(7.5)], [r(10.3), r(14.4)], [r(14.5), r(19.4)], [r(23.3), r(27.15)], [r(27.2), r(31.55)], [r(31.7), r(37.85)]];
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
const Shot: React.FC<{ s: LeakShot; dur: number }> = ({ s, dur }) => {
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

const Cards: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  // B: Cyberleek + the .exe
  if (t > r(3.0) && t < r(7.5)) {
    const a = pop(t, r(3.5)) * out(t, r(7.5));
    const b = pop(t, r(4.9)) * out(t, r(7.5));
    els.push(
      <Card key="cl" k={a} y={600} w={640} border={GREEN}>
        <div style={{ fontFamily: MONO, color: GREEN, fontSize: 30, letterSpacing: 6, opacity: 0.8 }}>LEAKER</div>
        <div style={{ fontFamily: MONO, fontWeight: 700, color: GREEN, fontSize: 92, textShadow: `0 0 24px ${GREEN}`, transform: `translateX(${Math.sin(t * 40) * (t % 0.9 < 0.08 ? 6 : 0)}px)` }}>CYBERLEEK</div>
      </Card>,
      <Card key="exe" k={b} y={960} w={720}>
        <div style={{ display: "flex", alignItems: "center", gap: 28, justifyContent: "center" }}>
          <div style={{ width: 120, height: 150, borderRadius: 14, background: "linear-gradient(160deg,#2b2b36,#14141b)", border: "3px solid #555", position: "relative", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 16 }}>
            <div style={{ position: "absolute", top: 0, right: 0, width: 36, height: 36, background: "#3a3a46", borderBottomLeftRadius: 10 }} />
            <span style={{ fontFamily: MONO, color: "#fff", fontSize: 26, fontWeight: 700 }}>.EXE</span>
          </div>
          <div style={{ textAlign: "left" }}>
            <div style={{ color: "#fff", ...T(60, { textTransform: "none" }) }}>GTA6.exe</div>
            <div style={{ marginTop: 8, display: "inline-block", padding: "4px 14px", borderRadius: 10, background: "#107C10", color: "#fff", ...T(28) }}>Xbox build</div>
            <div style={{ marginTop: 8, fontFamily: MONO, color: "#bbb", fontSize: 26 }}>v1.0.2.1 · LEAKED</div>
          </div>
        </div>
      </Card>,
    );
  }
  // D: +3 hours → booting on PC
  if (t > r(10.3) && t < r(14.4)) {
    const a = pop(t, r(10.4)) * out(t, r(14.4));
    const prog = p(t, r(12.0), r(13.7), Easing.bezier(0.3, 0, 0.2, 1));
    els.push(
      <Card key="boot" k={a} y={820} w={780}>
        <div style={{ color: "#fff", ...T(110) }}>+3 <span style={{ color: C.purple2 }}>HOURS</span></div>
        <div style={{ marginTop: 18, fontFamily: MONO, color: GREEN, fontSize: 34 }}>{prog < 1 ? "BOOTING ON PC" + ".".repeat(1 + Math.floor(t * 4) % 3) : "BOOTED ON PC ✓"}</div>
        <div style={{ marginTop: 16, height: 30, borderRadius: 15, background: "#222", overflow: "hidden", border: "2px solid #444" }}>
          <div style={{ width: `${prog * 100}%`, height: "100%", background: `linear-gradient(90deg, ${C.purple}, ${GREEN})` }} />
        </div>
        <div style={{ marginTop: 16, color: "#aaa", fontFamily: FONT, fontWeight: 700, fontSize: 24 }}>as reported by TweakTown</div>
      </Card>,
    );
  }
  // E: only a setup screen → NO GAMEPLAY
  if (t > r(14.5) && t < r(19.4)) {
    const a = pop(t, r(15.8)) * out(t, r(19.4));
    const spin = (t * 360) % 360;
    els.push(
      <Card key="setup" k={a} y={780} w={760} border="#666">
        <div style={{ height: 300, borderRadius: 16, background: "#050507", border: "2px solid #333", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26 }}>
          <div style={{ width: 70, height: 70, borderRadius: "50%", border: "8px solid #333", borderTopColor: "#fff", transform: `rotate(${spin}deg)` }} />
          <div style={{ fontFamily: MONO, color: "#ddd", fontSize: 34 }}>Initial setup…</div>
        </div>
      </Card>,
    );
  }
  // H: Project Leonida
  if (t > r(27.2) && t < r(31.55)) {
    const a = pop(t, r(28.9)) * out(t, r(31.55));
    els.push(
      <Card key="leo" k={a} y={760} w={760}>
        <div style={{ fontFamily: MONO, color: "#aaa", fontSize: 28, letterSpacing: 6 }}>BIGGEST PC PORT PROJECT</div>
        <div style={{ marginTop: 10, color: "#fff", ...T(84) }}>Project <span style={{ color: C.purple2 }}>Leonida</span></div>
      </Card>,
    );
  }
  // I: malware warning
  if (t > r(31.7) && t < r(37.85)) {
    const a = pop(t, r(31.8)) * out(t, r(37.85));
    const blink = 0.75 + 0.25 * Math.sin(t * 10);
    els.push(
      <Card key="warn" k={a} y={760} w={800} border="#FF2D3D">
        <div style={{ fontSize: 110, opacity: blink }}>⚠️</div>
        <div style={{ color: "#fff", ...T(56) }}>Fake "GTA 6 PC" downloads</div>
        <div style={{ marginTop: 10, display: "inline-block", padding: "6px 22px 10px", borderRadius: 14, background: "#FF2D3D", color: "#fff", ...T(64) }}>= MALWARE</div>
      </Card>,
    );
  }
  return <>{els}</>;
};

// small chips/texts that sit on top of normal footage
const Extras: React.FC<{ t: number }> = ({ t }) => {
  const chip = (key: string, a: number, b: number, y: number, node: React.ReactNode, bg = C.purple) => {
    if (t < a || t > b) return null;
    const k = pop(t, a) * out(t, b);
    return <div key={key} style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: Math.min(1, k * 1.5), transform: `translateY(-50%) scale(${0.8 + 0.2 * k})` }}><div style={{ padding: "14px 34px 18px", borderRadius: 22, background: bg, color: "#fff", boxShadow: "0 14px 34px rgba(0,0,0,.5)", ...T(58) }}>{node}</div></div>;
  };
  return (
    <>
      {chip("week", r(21.9), r(23.3), 1200, <>Within a week? 🤔</>)}
      {chip("nopc", r(25.5), r(27.15), 1180, <>No PC version announced</>, "#2A2A30")}
      {chip("cmt", r(41.76), OUTRO_AT - 0.1, 1220, <>💬 PC sooner? YES / NO</>)}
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
  const subAt = r(42.8);
  const btn = interpolate(t, [subAt, subAt + 0.4], [0, 1], { ...CL, easing: BOUNCE });
  const tapT = r(44.0), tapped = t >= tapT;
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


export const ShadowLeak: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const blurK = p(t, OUTRO_AT - 0.4, OUTRO_AT + 0.3, IO);
  const ck = cardK(t);
  const SFX = [
    { at: r(1.3), s: "impact", v: 0.12 }, { at: r(3.5), s: "pop", v: 0.08 }, { at: r(4.9), s: "pop", v: 0.08 },
    { at: r(13.7), s: "ding", v: 0.08 }, { at: r(17.7), s: "impact", v: 0.1 }, { at: LOGO_A, s: "whoosh", v: 0.08 },
    { at: r(30.8), s: "impact", v: 0.1 }, { at: r(31.8), s: "glitch", v: 0.06 }, { at: OUTRO_AT, s: "whoosh", v: 0.08 },
    { at: r(44.0) - 0.05, s: "tick", v: 0.14 }, { at: r(44.0) + 0.15, s: "bell", v: 0.1 },
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      <AbsoluteFill style={{ filter: `blur(${Math.max(blurK * 26, ck * 18)}px) brightness(${1 - 0.35 * ck})`, transform: `scale(${1 + Math.max(blurK, ck) * 0.05})` }}>
        {LEAK_SHOTS.map((s, i) => {
          const end = i + 1 < LEAK_SHOTS.length ? LEAK_SHOTS[i + 1].at : LEAK_DURATION;
          return (
            <Sequence key={i} from={f(s.at)} durationInFrames={f(end) - f(s.at) + 1}>
              <Shot s={s} dur={end - s.at} />
            </Sequence>
          );
        })}
      </AbsoluteFill>
      <Stamp t={t} at={r(1.3)} until={r(3.0)} text="LEAKED" y={1130} />
      <Cards t={t} />
      <Stamp t={t} at={r(17.74)} until={r(19.4)} text="NO GAMEPLAY" y={1030} size={92} />
      <Stamp t={t} at={r(30.86)} until={r(31.55)} text="OFFLINE" y={1000} size={120} />
      <Stamp t={t} at={r(36.16)} until={r(37.85)} text="DON'T DOWNLOAD" y={1060} size={80} rot={-5} />
      <RockstarLogo t={t} />
      <Extras t={t} />
      <Captions t={t} />
      <Outro t={t} />
      <Sequence from={f(VO)}><Audio src={staticFile("shadow6/mike.wav")} /></Sequence>
      {SFX.map((c, i) => <Sequence key={`s${i}`} from={Math.max(0, f(c.at))}><Audio src={staticFile(`bazaar/sfx_${c.s}.wav`)} volume={c.v} /></Sequence>)}
    </AbsoluteFill>
  );
};
