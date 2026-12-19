/**
 * Shadow GTA Plays — long-form (1920x1080, 30 fps, ~2:40):
 * "Rockstar finally explained GTA 6's locked casinos & unused map areas".
 * Sources: Kotaku (Zack Zwiezen, interview w/ Rockstar VP of design Stephen Donkin)
 * and VGC's GTA 6 spoiler interview (Rob Nelson, Rockstar North) — quote cards are
 * the owner's article screenshots. Each chapter has its own look (teal map, neon
 * casino, green money, sporty orange, dark cinematic) with gameplay blurred behind
 * popping screenshots, motion graphics, yellow 3D Rockstar logo, captions, quiet
 * SFX on every pop and a very low original music bed.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { MA as A, MAP_DURATION, M_CHAPTERS as CHAPTERS, M_PIECES as PIECES, M_WORDS as WORDS } from "./mapDocData";

export { MAP_DURATION };
const W = 1920, H = 1080;
const end = (i: number) => PIECES[i].at + (PIECES[i].to - PIECES[i].from);

const C = { ink: "#120F1A", purple: "#8B2CF5", purple2: "#B56CFF", red: "#E5243B", green: "#22C55E", gold: "#FFD400", white: "#fff", teal: "#0E7C86" };
const FONT = "'MontserratV', 'Montserrat', sans-serif";
const fontCSS = `@font-face { font-family: 'MontserratV'; src: url('${staticFile("fonts/Montserrat-Variable.ttf")}') format('truetype'); font-weight: 100 900; font-display: block; }`;
const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const OUT = Easing.bezier(0.22, 1, 0.36, 1);
const IN = Easing.bezier(0.64, 0, 0.78, 0);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const BOUNCE = Easing.bezier(0.34, 1.56, 0.64, 1);
const p = (t: number, a: number, b: number, e = OUT) => interpolate(t, [a, b], [0, 1], { ...CL, easing: e });
const pop = (t: number, a: number) => interpolate(t, [a, a + 0.45], [0, 1], { ...CL, easing: BOUNCE });
const vis = (t: number, a: number, b: number, d = 0.4) => Math.min(p(t, a, a + d), 1 - p(t, b - d, b, IN));
const T = (size: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.05, color: "#fff", ...extra });
const img = (n: string) => staticFile(`mapdoc/${n}`);
const TRAILER = "shadow6/trailer.mp4";

// ---------- blocks ----------
const Abs: React.FC<{ x: number; y: number; k?: number; children: React.ReactNode }> = ({ x, y, k = 1, children }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * k})`, opacity: Math.min(1, k * 1.4) }}>{children}</div>
);
const Chip: React.FC<{ children: React.ReactNode; bg?: string; color?: string; size?: number }> = ({ children, bg = C.purple, color = "#fff", size = 40 }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "10px 26px 13px", borderRadius: 18, background: bg, boxShadow: "0 12px 28px rgba(0,0,0,.35)", whiteSpace: "nowrap", ...T(size, { color }) }}>{children}</div>
);
const Stamp: React.FC<{ t: number; at: number; text: string; color?: string; size?: number; rot?: number }> = ({ t, at, text, color = C.red, size = 110, rot = -7 }) => {
  if (t < at) return null;
  const k = interpolate(t, [at, at + 0.2], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.75, 0) });
  return <div style={{ transform: `rotate(${rot}deg) scale(${2.1 - 1.1 * k})`, opacity: Math.min(1, k * 2), border: `9px solid ${color}`, borderRadius: 20, padding: "4px 30px 10px", color, background: "rgba(0,0,0,.45)", whiteSpace: "nowrap", ...T(size, { color, letterSpacing: 3 }) }}>{text}</div>;
};
/** full-bleed trailer clip (cover), optional blur/dim */
const Bg: React.FC<{ from: number; blur?: number; dim?: number; tint?: string; rate?: number }> = ({ from, blur = 0, dim = 0, tint, rate = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <OffthreadVideo src={staticFile(TRAILER)} startFrom={Math.round(from * fps)} playbackRate={rate} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.08 + 0.04 * Math.min(1, frame / fps / 8)})`, filter: `blur(${blur}px) brightness(${1 - dim}) saturate(1.1)` }} />
      {tint && <AbsoluteFill style={{ background: tint }} />}
    </AbsoluteFill>
  );
};
/** article screenshot popping up (owner's screenshots), with light sweep */
const Shot: React.FC<{ t: number; at: number; until: number; src: string; w?: number; y?: number; rot?: number }> = ({ t, at, until, src, w = 1320, y = 430, rot = -1.5 }) => {
  const v = vis(t, at, until, 0.35);
  if (v <= 0) return null;
  const k = pop(t, at);
  const sweep = interpolate(t, [at + 0.3, at + 1.3], [-30, 130], CL);
  return (
    <div style={{ position: "absolute", left: W / 2, top: y, transform: `translate(-50%,-50%) rotate(${rot * (1 - 0.3 * k)}deg) scale(${0.7 + 0.3 * k})`, opacity: v, width: w }}>
      <div style={{ position: "relative", borderRadius: 18, overflow: "hidden", boxShadow: "0 40px 90px rgba(0,0,0,.6), 0 0 0 4px rgba(255,255,255,.9)" }}>
        <Img src={img(src)} style={{ width: "100%", display: "block" }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(110deg, rgba(255,255,255,0) ${sweep - 10}%, rgba(255,255,255,.35) ${sweep}%, rgba(255,255,255,0) ${sweep + 10}%)` }} />
      </div>
    </div>
  );
};
const NameCard: React.FC<{ t: number; at: number; until: number; name: string; role: string; x?: number; y?: number }> = ({ t, at, until, name, role, x = 120, y = 820 }) => {
  const v = vis(t, at, until, 0.35);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: v, display: "flex", alignItems: "stretch", transform: `translateX(${(1 - k) * -60}px)` }}>
      <div style={{ width: 12, background: C.gold, borderRadius: 6 }} />
      <div style={{ marginLeft: 16, padding: "12px 26px 14px", borderRadius: 14, background: "rgba(10,8,16,.88)", backdropFilter: "blur(8px)" }}>
        <div style={T(44)}>{name}</div>
        <div style={{ ...T(26, { color: "#cfc6e8", fontWeight: 700 }), marginTop: 4 }}>{role}</div>
      </div>
    </div>
  );
};

// ---------- yellow 3D Rockstar logo ----------
const Rockstar: React.FC<{ t: number; a: number; b: number; x?: number; y?: number; size?: number }> = ({ t, a, b, x = W / 2, y = 430, size = 300 }) => {
  if (t < a - 0.1 || t > b + 0.4) return null;
  const inK = p(t, a, a + 0.8, OUT), outK = p(t, b, b + 0.35, IN);
  const ry = (1 - inK) * -300 + Math.sin((t - a) * 1.6) * 20 + outK * 90;
  const rad = (ry * Math.PI) / 180, cx = Math.cos(rad), sx = Math.sin(rad);
  const sweep = interpolate(t, [a + 0.7, a + 1.6], [-60, 160], CL);
  const mask = { WebkitMaskImage: `url(${staticFile("shadow3/rockstar_yellow.png")})`, WebkitMaskSize: "100% 100%", maskImage: `url(${staticFile("shadow3/rockstar_yellow.png")})`, maskSize: "100% 100%" } as React.CSSProperties;
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size * 0.53, width: size, height: size * 680 / 640, opacity: 1 - outK, transform: `scale(${0.6 + 0.4 * inK}) skewY(${-sx * 8}deg) scaleX(${Math.max(0.04, Math.abs(cx))})`, filter: "drop-shadow(0 20px 40px rgba(0,0,0,.6))" }}>
      {Array.from({ length: 10 }, (_, i) => 9 - i).map((i) => i === 0
        ? <Img key={i} src={staticFile("shadow3/rockstar_yellow.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        : <div key={i} style={{ position: "absolute", inset: 0, transform: `translateX(${(sx * i * 2.2) / Math.max(0.15, Math.abs(cx))}px)`, background: `rgb(${200 - i * 9},${120 - i * 7},10)`, ...mask }} />)}
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(110deg, rgba(255,255,255,0) ${sweep - 18}%, rgba(255,255,255,.75) ${sweep}%, rgba(255,255,255,0) ${sweep + 18}%)`, ...mask }} />
    </div>
  );
};

// ---------- captions ----------
type Page = { words: [string, number, number][]; start: number; end: number };
const PAGES: Page[] = (() => {
  const out: Page[] = [];
  let cur: [string, number, number][] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, start: cur[0][1], end: cur[cur.length - 1][2] }); cur = []; };
  for (const w of WORDS) {
    if (cur.length && w[1] - cur[cur.length - 1][2] > 0.6) flush();
    cur.push(w);
    if (/[.,!?]$/.test(w[0]) || cur.length >= 5) flush();
  }
  flush();
  for (let i = 0; i < out.length - 1; i++) out[i].end = Math.min(out[i + 1].start, out[i].end + 0.4);
  return out;
})();
const inCard = (t: number) => CHAPTERS.some((c) => t >= c.at - 0.05 && t < c.at + 2.6);
const Captions: React.FC<{ t: number }> = ({ t }) => {
  if (inCard(t) || t > A.subscribe - 0.4) return null;
  const pg = PAGES.find((x) => t >= x.start - 0.05 && t < x.end);
  if (!pg) return null;
  const k = p(t, pg.start - 0.05, pg.start + 0.15, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 160, right: 160, top: 990, transform: `translateY(-50%) scale(${0.9 + 0.1 * k})`, opacity: Math.min(1, k * 2), display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px 12px" }}>
      {pg.words.map(([w, s], i) => {
        const on = t >= s && t < (pg.words[i + 1]?.[1] ?? pg.end);
        return <span key={i} style={{ padding: "2px 12px 5px", borderRadius: 12, background: on ? C.purple : "rgba(0,0,0,.6)", boxShadow: on ? "0 5px 0 #4A0F99" : "none", transform: `scale(${on ? 1.06 : 1})`, ...T(44, { textTransform: "uppercase" }) }}>{w}</span>;
      })}
    </div>
  );
};

// ---------- chapter card (gameplay strip behind a colour wipe) ----------
const CH_COLORS = ["#0E7C86", "#7A1FD1", "#15803D", "#EA580C", "#111827"];
const ChapterCard: React.FC<{ t: number }> = ({ t }) => {
  const i = CHAPTERS.findIndex((x) => t >= x.at - 0.05 && t < x.at + 2.65);
  if (i < 0) return null;
  const c = CHAPTERS[i], k = t - c.at;
  const x = -W * (1 - p(k, 0, 0.45, IO)) + W * p(k, 2.15, 2.6, IO);
  return (
    <AbsoluteFill style={{ transform: `translateX(${x}px)`, background: `linear-gradient(120deg, #0a0812 0%, ${CH_COLORS[i]} 60%, ${CH_COLORS[i]}cc 100%)`, alignItems: "flex-start", justifyContent: "center", paddingLeft: 180 }}>
      <div style={{ ...T(200, { color: "rgba(255,255,255,.12)", letterSpacing: -6 }), position: "absolute", right: 120, top: 120 }}>{c.n}</div>
      <div style={{ ...T(44, { color: "rgba(255,255,255,.8)", letterSpacing: 14 }), opacity: p(k, 0.3, 0.8) }}>CHAPTER {c.n}</div>
      <div style={{ ...T(140, { letterSpacing: -3, textShadow: "0 14px 40px rgba(0,0,0,.45)" }), marginTop: 12, transform: `translateX(${(1 - p(k, 0.35, 0.9)) * 80}px)`, opacity: p(k, 0.35, 0.85) }}>{c.title}</div>
      <div style={{ marginTop: 30, width: 520 * p(k, 0.6, 1.3), height: 10, borderRadius: 5, background: C.gold }} />
    </AbsoluteFill>
  );
};

// ================= SCENES =================
const f30 = (s: number) => Math.round(s * 30);

/** INTRO: cinematic montage + kinetic title */
const Intro: React.FC<{ t: number }> = ({ t }) => {
  const e = end(0);
  if (t > e + 0.2) return null;
  const cuts: [number, number][] = [[0, 6.2], [A.locked, 154.0], [A.zoo, 13.0], [A.town, 150.0], [A.explained, 36.0]];
  return (
    <AbsoluteFill>
      {cuts.map(([at, src], i) => {
        const nx = i + 1 < cuts.length ? cuts[i + 1][0] : e + 0.2;
        return <Sequence key={i} from={f30(at)} durationInFrames={f30(nx - at) + 1}><Bg from={src} dim={t > A.explained ? 0.45 : 0.1} blur={t > A.explained ? 6 : 0} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 65%, rgba(0,0,0,.6) 100%)" }} />
      {t < A.locked && <Abs x={W / 2} y={420} k={pop(t, 0.3)}><div style={T(150, { letterSpacing: -4, textShadow: "0 12px 40px rgba(0,0,0,.6)" })}>BIGGEST <span style={{ color: C.gold }}>MAP</span> EVER</div></Abs>}
      {t > A.locked && t < A.explained && (
        <div style={{ position: "absolute", left: 140, top: 200, display: "flex", flexDirection: "column", gap: 22 }}>
          {[["🎰 Locked casinos", A.locked], ["🦒 A zoo you never visit", A.zoo], ["🏘️ A town you never see", A.town]].map(([txt, at]) => t > (at as number) && (
            <div key={txt as string} style={{ transform: `translateX(${(1 - p(t, at as number, (at as number) + 0.4)) * -80}px)`, opacity: p(t, at as number, (at as number) + 0.3) }}><Chip bg="rgba(10,8,16,.85)" size={54}>{txt as string}</Chip></div>
          ))}
        </div>
      )}
      <Rockstar t={t} a={A.rockstar1 - 0.1} b={A.spoil - 0.3} y={380} size={280} />
      {t > A.spoil - 0.2 && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 24 }}>
          <div style={{ ...T(110, { letterSpacing: -3, textShadow: "0 12px 40px rgba(0,0,0,.6)" }), transform: `scale(${pop(t, A.spoil - 0.2)})` }}>ROCKSTAR <span style={{ color: C.gold }}>EXPLAINED</span></div>
          <div style={{ transform: `scale(${pop(t, A.spoil + 0.4)})` }}><Chip bg={C.green} size={44}>✓ NO STORY SPOILERS</Chip></div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** CH1 — teal map look: screenshot over blurred aerial, animated map with pins */
const Ch1: React.FC<{ t: number }> = ({ t }) => {
  const s = PIECES[1].at, e = end(1);
  if (t < s - 0.1 || t > e + 0.3) return null;
  const mapOn = t > A.never;
  const hours = Math.round(interpolate(t, [A.hours - 0.2, A.hours + 1.0], [0, 130], CL));
  const pins: [string, number, number, number][] = [["🦒 Zoo", 820, 420, A.zoo2], ["🏘️ Northern town", 1080, 210, A.town2], ["❓", 1240, 560, A.future], ["❓", 700, 700, A.future + 0.3]];
  return (
    <AbsoluteFill>
      <Sequence from={f30(s)} durationInFrames={f30(e - s) + 10}><Bg from={6.0} rate={0.6} blur={mapOn ? 14 : 8} dim={0.35} tint="linear-gradient(135deg, rgba(14,124,134,.55), rgba(5,30,45,.6))" /></Sequence>
      <Shot t={t} at={s + 0.2} until={A.never} src="q_kotaku_map.jpg" y={420} />
      {t > A.hours - 0.3 && t < A.never && <Abs x={W / 2} y={770} k={pop(t, A.hours - 0.3)}><Chip bg={C.gold} color={C.ink} size={70}>{hours}+ HOURS played</Chip></Abs>}
      {mapOn && (
        <AbsoluteFill style={{ opacity: vis(t, A.never, A.donkin + 0.2) }}>
          {/* stylised island map */}
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            <path d="M560 160 Q760 90 980 140 Q1240 120 1330 300 Q1420 470 1290 640 Q1150 820 900 800 Q640 790 560 600 Q480 420 560 160 Z" fill="rgba(255,255,255,.12)" stroke="#fff" strokeWidth="6" strokeDasharray="4000" strokeDashoffset={4000 * (1 - p(t, A.never, A.never + 1.4, IO))} />
            <path d="M700 300 L900 420 L1080 330 L1200 520 L980 640 L760 560 Z" fill="none" stroke="rgba(255,212,0,.5)" strokeWidth="4" strokeDasharray="12 14" />
          </svg>
          {pins.map(([txt, x, y, at], i) => t > at && <Abs key={i} x={x} y={y} k={pop(t, at)}><div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}><Chip bg={txt === "❓" ? C.purple : "#fff"} color={txt === "❓" ? "#fff" : C.ink} size={40}>{txt}</Chip><div style={{ width: 4, height: 40, background: "#fff" }} /><div style={{ width: 18, height: 18, borderRadius: 9, background: C.gold, boxShadow: `0 0 ${10 + 8 * Math.sin(t * 6)}px ${C.gold}` }} /></div></Abs>)}
          <div style={{ position: "absolute", left: 0, right: 0, top: 870, display: "flex", justifyContent: "center" }}><Stamp t={t} at={A.built} text="BUILT FOR THE FUTURE" color={C.gold} size={76} rot={-3} /></div>
        </AbsoluteFill>
      )}
      <Rockstar t={t} a={A.donkin} b={A.longterm} y={400} size={300} />
      <NameCard t={t} at={A.donkin + 0.3} until={e} name="Stephen Donkin" role="VP of Design · Rockstar Games" />
      {t > A.longterm && <Abs x={W / 2} y={360} k={pop(t, A.longterm)}><Chip bg="rgba(10,8,16,.85)" size={60}>🗺️ “made with the long term in mind”</Chip></Abs>}
      {t > A.options && <Abs x={W / 2} y={500} k={pop(t, A.options)}><Chip bg={C.teal} size={60}>🔓 options in the future</Chip></Abs>}
      {t > A.grow && [0, 1, 2].map((i) => {
        const k = ((t - A.grow + i * 0.6) % 1.8) / 1.8;
        return <div key={i} style={{ position: "absolute", left: W / 2 - 300 * k, top: 650 - 120 * k, width: 600 * k, height: 240 * k, borderRadius: "50%", border: `4px solid rgba(255,212,0,${1 - k})` }} />;
      })}
    </AbsoluteFill>
  );
};

/** CH2 — neon casino look */
const Ch2: React.FC<{ t: number }> = ({ t }) => {
  const s = PIECES[2].at, e = end(2);
  if (t < s - 0.1 || t > e + 0.3) return null;
  const flick = 0.75 + 0.25 * Math.sin(t * 23) * Math.sin(t * 7);
  const lockK = interpolate(t, [A.cant, A.cant + 0.25], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.75, 0) });
  const signV = vis(t, s, A.neverVisited);
  return (
    <AbsoluteFill>
      <Sequence from={f30(s)} durationInFrames={f30(e - s) + 10}><Bg from={100.0} rate={0.7} blur={signV > 0.5 ? 10 : 14} dim={0.45} tint="linear-gradient(135deg, rgba(122,31,209,.45), rgba(220,30,120,.3))" /></Sequence>
      {signV > 0 && (
        <AbsoluteFill style={{ opacity: signV, alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
          <div style={{ display: "flex", gap: 90 }}>
            {[0, 1].map((i) => (
              <div key={i} style={{ transform: `scale(${pop(t, (i ? A.two + 0.4 : A.two))})`, padding: "30px 60px", borderRadius: 30, border: `8px solid ${i ? "#FF4FD8" : C.gold}`, boxShadow: `0 0 ${40 * flick}px ${i ? "#FF4FD8" : C.gold}, inset 0 0 ${30 * flick}px ${i ? "#FF4FD8" : C.gold}`, ...T(120, { color: i ? "#FFC8F4" : "#FFF3B0", textShadow: `0 0 ${30 * flick}px ${i ? "#FF4FD8" : C.gold}` }) }}>CASINO</div>
            ))}
          </div>
          {t > A.cant && <div style={{ marginTop: 50, fontSize: 170, transform: `scale(${2.2 - 1.2 * lockK})`, opacity: lockK }}>🔒</div>}
          {t > A.cant + 0.3 && <div style={{ transform: `scale(${pop(t, A.cant + 0.3)})` }}><Chip bg={C.red} size={56}>CAN'T GO INSIDE</Chip></div>}
        </AbsoluteFill>
      )}
      <Shot t={t} at={A.neverVisited} until={A.answer} src="q_kotaku_casinos.jpg" y={420} />
      {t > A.why && t < A.answer + 0.2 && <Abs x={W / 2} y={790} k={pop(t, A.why)}><Chip bg={C.gold} color={C.ink} size={64}>🎰 WHY NO GAMBLING?</Chip></Abs>}
      <Rockstar t={t} a={A.answer} b={A.jason} y={430} size={300} />
      <Shot t={t} at={A.jason} until={e + 0.2} src="q_kotaku_donkin.jpg" y={400} w={1400} rot={1.2} />
      <NameCard t={t} at={A.jason + 0.6} until={e} name="Stephen Donkin" role="VP of Design · Rockstar Games" />
      {t > A.economy && <Abs x={1500} y={720} k={pop(t, A.economy)}><Chip bg={C.green} size={48}>⚖️ the economy balance</Chip></Abs>}
    </AbsoluteFill>
  );
};

/** CH3 — green money look with falling cash + tipping scale */
const Ch3: React.FC<{ t: number }> = ({ t }) => {
  const s = PIECES[3].at, e = end(3);
  if (t < s - 0.1 || t > e + 0.3) return null;
  const cash = Array.from({ length: 22 }, (_, i) => ({ x: (i * 97) % W, d: 2.5 + (i % 5) * 0.6, o: (i * 0.37) % 3 }));
  const tip = p(t, A.tens, A.break + 0.3, BOUNCE);
  const money = Math.round(interpolate(t, [A.tens - 0.2, A.tens + 1.2], [420, 48000], CL));
  return (
    <AbsoluteFill>
      <Sequence from={f30(s)} durationInFrames={f30(e - s) + 10}><Bg from={52.0} rate={0.7} blur={10} dim={0.4} tint="linear-gradient(135deg, rgba(21,128,61,.55), rgba(5,40,20,.55))" /></Sequence>
      {cash.map((c, i) => <div key={i} style={{ position: "absolute", left: c.x, top: ((t + c.o) % c.d) / c.d * (H + 200) - 120, fontSize: 52, opacity: 0.35, transform: `rotate(${(t * 60 + i * 40) % 360}deg)` }}>💵</div>)}
      <Shot t={t} at={A.money - 0.3} until={A.reload} src="q_kotaku_money.jpg" y={380} />
      {t > A.gun && t < A.reload && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 720, display: "flex", justifyContent: "center", gap: 40 }}>
          <div style={{ transform: `scale(${pop(t, A.gun)})` }}><Chip bg="rgba(10,8,16,.85)" size={50}>🔫 New gun · $$$</Chip></div>
          {t > A.car && <div style={{ transform: `scale(${pop(t, A.car)})` }}><Chip bg="rgba(10,8,16,.85)" size={50}>🚗 Fix your car · $$$</Chip></div>}
        </div>
      )}
      {t > A.reload && (
        <AbsoluteFill style={{ opacity: vis(t, A.reload, e + 0.3) }}>
          <Abs x={W / 2} y={200} k={pop(t, A.reload)}><Chip bg={C.purple} size={52}>🔁 reload save at the casino…</Chip></Abs>
          {/* balance scale */}
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            <g transform={`translate(${W / 2} 560) rotate(${-22 * tip})`}>
              <rect x="-420" y="-8" width="840" height="16" rx="8" fill="#fff" />
              <line x1="-380" y1="0" x2="-380" y2="90" stroke="#fff" strokeWidth="5" />
              <line x1="380" y1="0" x2="380" y2="90" stroke="#fff" strokeWidth="5" />
              <rect x="-470" y="90" width="180" height="22" rx="11" fill={C.gold} />
              <rect x="290" y="90" width="180" height="22" rx="11" fill={C.gold} />
            </g>
            <polygon points={`${W / 2 - 50},700 ${W / 2 + 50},700 ${W / 2},570`} fill="#fff" />
          </svg>
          <div style={{ position: "absolute", left: W / 2 - 520, top: 360 + 150 * Math.sin(-22 * tip * Math.PI / 180) * -1, ...T(48) }}>📖 Story</div>
          <div style={{ position: "absolute", left: W / 2 + 260, top: 600 - 150 * tip, ...T(56, { color: C.gold }) }}>${money.toLocaleString("en-US")}</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", justifyContent: "center" }}><Stamp t={t} at={A.break} text="BALANCE BROKEN" size={80} rot={-4} /></div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** CH4 — sporty orange look: cut activities */
const Ch4: React.FC<{ t: number }> = ({ t }) => {
  const s = PIECES[4].at, e = end(4);
  if (t < s - 0.1 || t > e + 0.3) return null;
  const sports: [string, string, number][] = [["🎾", "Tennis", A.tennis], ["🏐", "Volleyball", A.volley], ["🎯", "Darts", A.darts], ["⛳", "Golf", A.golf]];
  const gridV = vis(t, A.tennis - 0.2, A.words);
  return (
    <AbsoluteFill>
      <Sequence from={f30(s)} durationInFrames={f30(e - s) + 10}><Bg from={38.5} rate={0.6} blur={t > A.tennis - 0.3 ? 12 : 3} dim={0.35} tint="linear-gradient(135deg, rgba(234,88,12,.5), rgba(60,20,5,.5))" /></Sequence>
      <NameCard t={t} at={s + 0.4} until={A.tennis - 0.2} name="Rob Nelson" role="Co-studio head · Rockstar North" />
      {t < A.tennis - 0.2 && <Abs x={W / 2} y={380} k={pop(t, s + 1.2)}><Chip bg="rgba(10,8,16,.85)" size={56}>🎤 interview with VGC</Chip></Abs>}
      {gridV > 0 && (
        <AbsoluteFill style={{ opacity: gridV }}>
          {sports.map(([emo, name, at], i) => {
            const cut = p(t, at + 0.35, at + 0.6);
            return (
              <div key={name} style={{ position: "absolute", left: 210 + i * 390, top: 230, width: 330, height: 400, borderRadius: 34, background: "rgba(255,255,255,.95)", boxShadow: "0 30px 60px rgba(0,0,0,.45)", transform: `translateY(${(1 - pop(t, at)) * 120}px) rotate(${(i % 2 ? 2 : -2) * cut}deg)`, opacity: p(t, at, at + 0.25), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", filter: `grayscale(${cut * 0.7})` }}>
                <div style={{ fontSize: 150 }}>{emo}</div>
                <div style={T(48, { color: C.ink })}>{name}</div>
                <svg style={{ position: "absolute", inset: 0 }} viewBox="0 0 330 400"><path d={`M40 40 L${40 + 250 * cut} ${40 + 320 * cut}`} stroke={C.red} strokeWidth="18" strokeLinecap="round" /><path d={`M290 40 L${290 - 250 * cut} ${40 + 320 * cut}`} stroke={C.red} strokeWidth="18" strokeLinecap="round" /></svg>
              </div>
            );
          })}
          {t > A.unlimited && <Abs x={W / 2} y={760} k={pop(t, A.unlimited)}><Chip bg={C.gold} color={C.ink} size={52}>“loved to do… with unlimited time”</Chip></Abs>}
        </AbsoluteFill>
      )}
      <Shot t={t} at={A.words} until={A.darts2} src="q_vgc_golf.jpg" y={410} w={1400} rot={-1} />
      <NameCard t={t} at={A.words + 0.6} until={A.darts2} name="Rob Nelson" role="Rockstar North · via VGC" />
      {t > A.darts2 && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 30, opacity: vis(t, A.darts2, e + 0.3) }}>
          <div style={{ fontSize: 200, transform: `translateX(${(1 - p(t, A.darts2, A.darts2 + 0.5)) * -700}px) rotate(${-20 + 20 * p(t, A.darts2, A.darts2 + 0.5)}deg)` }}>🎯</div>
          {t > A.time - 0.2 && <div style={{ transform: `scale(${pop(t, A.time - 0.2)})` }}><Chip bg={C.red} size={60}>⏳ not unlimited time</Chip></div>}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** CH5 — dark cinematic gameplay + speculation */
const Ch5: React.FC<{ t: number }> = ({ t }) => {
  const s = PIECES[5].at, e = end(5);
  if (t < s - 0.1 || t > e + 0.3) return null;
  const items: [string, number][] = [["🔒 Locked casinos", A.lockedC], ["🗺️ Unused areas", A.unused], ["🔮 Built for the future", A.mapf]];
  const shots: [number, number][] = [[s, 154.0], [A.online, 126.0], [A.remember, 141.0]];
  return (
    <AbsoluteFill>
      {shots.map(([at, src], i) => {
        const nx = i + 1 < shots.length ? shots[i + 1][0] : e + 0.3;
        return <Sequence key={i} from={f30(at)} durationInFrames={f30(nx - at) + 1}><Bg from={src} blur={4} dim={0.45} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(0,0,0,.75) 0%, rgba(0,0,0,.2) 60%)" }} />
      {t < A.online && (
        <div style={{ position: "absolute", left: 140, top: 220, display: "flex", flexDirection: "column", gap: 26 }}>
          {items.map(([txt, at]) => t > at && <div key={txt} style={{ transform: `translateX(${(1 - p(t, at, at + 0.4)) * -80}px)`, opacity: p(t, at, at + 0.3) }}><Chip bg="rgba(255,255,255,.12)" size={60}>{txt}</Chip></div>)}
          {t > A.bigger && <div style={{ transform: `scale(${pop(t, A.bigger)})`, transformOrigin: "left center" }}><Chip bg={C.gold} color={C.ink} size={64}>= something BIGGER?</Chip></div>}
        </div>
      )}
      {t > A.online && t < A.remember && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 60, flexDirection: "row" }}>
          <div style={{ transform: `scale(${pop(t, A.online)})` }}><Chip bg={C.purple} size={80}>GTA 6 ONLINE?</Chip></div>
          {t > A.dlc && <div style={{ transform: `scale(${pop(t, A.dlc)})` }}><Chip bg={C.teal} size={80}>STORY DLC?</Chip></div>}
        </AbsoluteFill>
      )}
      {t > A.remember && (
        <AbsoluteFill style={{ opacity: vis(t, A.remember, e + 0.3) }}>
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}><line x1="360" y1="470" x2={360 + 1200 * p(t, A.remember, A.opened, IO)} y2="470" stroke="#fff" strokeWidth="8" strokeLinecap="round" /></svg>
          <div style={{ position: "absolute", left: 300, top: 300, transform: `scale(${pop(t, A.remember)})` }}><div style={T(80, { color: C.gold })}>2013</div><div style={{ marginTop: 70 }}><Chip bg="rgba(255,255,255,.15)">GTA 5 launches</Chip></div></div>
          <div style={{ position: "absolute", left: 1350, top: 300, transform: `scale(${pop(t, A.opened)})` }}><div style={T(80, { color: C.gold })}>2019</div><div style={{ marginTop: 70 }}><Chip bg={C.purple}>🎰 casino opens in GTA Online</Chip></div></div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 160, display: "flex", justifyContent: "center" }}><Stamp t={t} at={A.notann} text="NOT ANNOUNCED" size={86} rot={-4} /></div>
          {t > A.guess && <Abs x={W / 2} y={800} k={pop(t, A.guess)}><Chip bg={C.gold} color={C.ink} size={56}>🤔 just a smart guess</Chip></Abs>}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

const Outro: React.FC<{ t: number }> = ({ t }) => {
  const s = PIECES[6].at;
  if (t < s - 0.1) return null;
  const sub = A.subscribe - 0.4;
  const logo = interpolate(t, [sub, sub + 0.6], [0, 1], { ...CL, easing: BOUNCE });
  const tapT = sub + 1.6, tapped = t >= tapT;
  const bell = Math.sin(Math.max(0, t - tapT - 0.2) * 22) * 18 * (1 - p(t, tapT + 0.2, tapT + 1.0));
  return (
    <AbsoluteFill>
      <Sequence from={f30(s)}><Bg from={84.0} blur={16} dim={0.5} tint="linear-gradient(135deg, rgba(139,44,245,.35), rgba(0,0,0,.3))" /></Sequence>
      {t < sub && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 50, opacity: vis(t, s, sub) }}>
          <div style={T(80)}>What do you want <span style={{ color: C.gold }}>first?</span></div>
          <div style={{ display: "flex", gap: 60 }}>
            <div style={{ transform: `scale(${pop(t, A.outro + 1.6)})` }}><Chip bg={C.purple} size={76}>🎰 Casinos open</Chip></div>
            <div style={{ transform: `scale(${pop(t, A.outro + 3.0)})` }}><Chip bg={C.teal} size={76}>🗺️ New area</Chip></div>
          </div>
        </AbsoluteFill>
      )}
      {t > sub && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 40 }}>
          <div style={{ width: 300, height: 300, borderRadius: 40, overflow: "hidden", border: `5px solid ${C.purple2}`, boxShadow: `0 0 ${50 + 30 * Math.sin(t * 4)}px rgba(181,108,255,.7)`, transform: `scale(${0.4 + 0.6 * logo}) rotate(${(1 - logo) * -20}deg)`, opacity: Math.min(1, logo * 1.5) }}>
            <Img src={staticFile("shadow2/logo.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 24, transform: `scale(${pop(t, sub + 0.3)})` }}>
            <div style={{ padding: "22px 56px", borderRadius: 60, background: tapped ? "#2A2A30" : "#FF0033", ...T(50) }}>{tapped ? "Subscribed ✓" : "Subscribe"}</div>
            <div style={{ fontSize: 70, transform: `rotate(${bell}deg)`, opacity: tapped ? 1 : 0 }}>🔔</div>
          </div>
          <div style={{ ...T(44, { color: "#ddd" }), opacity: p(t, sub + 0.5, sub + 0.9) }}>Shadow GTA Plays · more videos like this</div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ================= MAIN =================
export const GtaMapDoc: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const pops = [A.locked, A.zoo, A.town, A.zoo2, A.town2, A.future, A.longterm, A.options, A.two, A.two + 0.4, A.why, A.economy, A.gun, A.car, A.reload,
    A.tennis, A.volley, A.darts, A.golf, A.unlimited, A.time - 0.2, A.lockedC, A.unused, A.mapf, A.bigger, A.online, A.dlc, A.remember, A.opened, A.guess, A.outro + 1.6, A.outro + 3.0];
  const shots = [PIECES[1].at + 0.2, A.neverVisited, A.jason, A.money - 0.3, A.words];
  const SFX: [number, string, number][] = [
    ...CHAPTERS.map((c) => [c.at, "whoosh", 0.12] as [number, string, number]),
    ...CHAPTERS.map((c) => [c.at + 0.4, "impact", 0.05] as [number, string, number]),
    ...pops.map((x) => [x, "pop", 0.07] as [number, string, number]),
    ...shots.map((x) => [x, "whoosh", 0.09] as [number, string, number]),
    ...[A.tennis, A.volley, A.darts, A.golf].map((x) => [x + 0.35, "glitch", 0.05] as [number, string, number]),
    [A.rockstar1 - 0.1, "whoosh", 0.08], [A.donkin, "whoosh", 0.08], [A.answer, "whoosh", 0.08], [A.spoil, "ding", 0.07],
    [A.hours, "ding", 0.06], [A.built, "impact", 0.09], [A.cant, "impact", 0.1], [A.break, "impact", 0.09], [A.darts2, "whoosh", 0.08], [A.notann, "impact", 0.09],
    [A.subscribe - 0.4, "whoosh", 0.08], [A.subscribe + 1.2, "tick", 0.14], [A.subscribe + 1.4, "bell", 0.1],
  ];
  const cardUp = Math.max(0, ...CHAPTERS.map((c) => vis(t, c.at, c.at + 2.6, 0.4)));
  const musicVol = (0.06 + 0.1 * cardUp) * (1 - p(t, MAP_DURATION - 3, MAP_DURATION));
  return (
    <AbsoluteFill style={{ background: "#07060b" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      <Intro t={t} />
      <Ch1 t={t} />
      <Ch2 t={t} />
      <Ch3 t={t} />
      <Ch4 t={t} />
      <Ch5 t={t} />
      <Outro t={t} />
      <Captions t={t} />
      <ChapterCard t={t} />
      <div style={{ position: "absolute", right: 40, top: 34, padding: "8px 18px", borderRadius: 14, background: "rgba(0,0,0,.45)", ...T(24, { color: "#fff", letterSpacing: 2 }), opacity: t > A.subscribe - 0.5 ? 0 : 0.85 }}>SHADOW GTA PLAYS</div>
      {PIECES.map((pc, i) => (
        <Sequence key={`a${i}`} from={f(pc.at)} durationInFrames={f(pc.to - pc.from)}>
          <Audio src={img("vo.wav")} startFrom={f(pc.from)} volume={(fr) => interpolate(fr / fps, [0, 0.03, pc.to - pc.from - 0.05, pc.to - pc.from], [0, 1, 1, 0], CL)} />
        </Sequence>
      ))}
      <Audio src={staticFile("nikodoc/bed.mp3")} startFrom={f(40)} volume={() => musicVol} />
      {SFX.map(([at, s, v], i) => <Sequence key={`s${i}`} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
