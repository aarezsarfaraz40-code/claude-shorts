/**
 * v2 (owner's article screenshots, cropped without site names; owner's gameplay footage). Based on:
 * Shadow GTA Plays — long-form (1920x1080, 30 fps, ~4:30):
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
import { M2A as A, MAP2_DURATION, M2_CHAPTERS as CHAPTERS, M2_PIECES as PIECES, M2_WORDS as WORDS } from "./mapDoc2Data";

export { MAP2_DURATION };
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
const FOOT = "mapdoc/foot.mp4"; // owner's gameplay (city drive 0-530 s, hike 540-1050 s, pier/swim 1065+ s)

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
const Bg: React.FC<{ from: number; blur?: number; dim?: number; tint?: string; rate?: number; file?: string }> = ({ from, blur = 0, dim = 0, tint, rate = 1, file = TRAILER }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <OffthreadVideo src={staticFile(file)} startFrom={Math.round(from * fps)} playbackRate={rate} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.08 + 0.04 * Math.min(1, frame / fps / 8)})`, filter: `blur(${blur}px) brightness(${(1 - dim) * 1.04}) saturate(1.35) contrast(1.14) sepia(.08)` }} />
      {tint && <AbsoluteFill style={{ background: tint, mixBlendMode: "soft-light" }} />}
      {tint && <AbsoluteFill style={{ background: tint, opacity: 0.45 }} />}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,.45) 100%)" }} />
    </AbsoluteFill>
  );
};
/** article screenshot popping up (owner's screenshots), with light sweep */
const Shot: React.FC<{ t: number; at: number; until: number; src: string; w?: number; y?: number; rot?: number; x?: number }> = ({ t, at, until, src, w = 1200, y = 430, rot = -1.5, x = W / 2 }) => {
  const v = vis(t, at, until, 0.35);
  if (v <= 0) return null;
  const k = pop(t, at);
  const sweep = interpolate(t, [at + 0.3, at + 1.3], [-30, 130], CL);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot * (1 - 0.3 * k)}deg) scale(${0.7 + 0.3 * k})`, opacity: v, width: w }}>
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
const CH_COLORS = ["#0E7C86", "#7A1FD1", "#15803D", "#B91C1C", "#6D28D9", "#EA580C", "#1D4ED8", "#B45309"];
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
/** sequence of background clips: [reelAt, file, src, blur, dim, tint?] */
type Clip = [number, string, number, number, number, string?];
const Clips: React.FC<{ clips: Clip[]; end: number }> = ({ clips, end }) => (
  <>
    {clips.map(([at0, file, src, blur, dim, tint], i) => {
      const at = i === 0 ? at0 - 1.0 : at0;
      const nx = i + 1 < clips.length ? clips[i + 1][0] : end;
      return <Sequence key={i} from={Math.max(0, f30(at))} durationInFrames={f30(nx - at) + 2}><Bg file={file} from={src} blur={blur} dim={dim} tint={tint} /></Sequence>;
    })}
  </>
);
const inRange = (t: number, i: number) => t >= PIECES[i].at - 1.0 && t <= end(i) + 0.3; // starts under the chapter card's wipe-out
const Pill: React.FC<{ t: number; at: number; children: React.ReactNode; bg?: string; color?: string; size?: number }> = ({ t, at, children, bg, color, size }) =>
  t > at ? <div style={{ transform: `scale(${pop(t, at)})`, transformOrigin: "left center" }}><Chip bg={bg} color={color} size={size}>{children}</Chip></div> : null;

/** INTRO — owner's gameplay montage + four questions */
const Intro: React.FC<{ t: number }> = ({ t }) => {
  if (!inRange(t, 0)) return null;
  const e = end(0);
  const qs: [string, number][] = [["🎰 Why can't you enter the casinos?", A.qCasino], ["🗺️ Why are places never visited?", A.qMap], ["🪚 Where did the chainsaw & katana go?", A.qWeap], ["👀 That Chapter 1 twist?", A.qTwist]];
  return (
    <AbsoluteFill>
      <Clips end={e + 0.3} clips={[[0, FOOT, 30, 0, 0.1], [A.qCasino, TRAILER, 100, 2, 0.35], [A.qMap, FOOT, 560, 2, 0.35], [A.qWeap, FOOT, 330, 2, 0.35], [A.qTwist, TRAILER, 63, 2, 0.35], [A.rock1 - 0.5, FOOT, 1090, 8, 0.5]]} />
      {t < A.qCasino && <Abs x={W / 2} y={430} k={pop(t, 0.4)}><div style={T(150, { letterSpacing: -4, textShadow: "0 12px 40px rgba(0,0,0,.7)" })}>GTA 6 IS <span style={{ color: C.gold }}>OUT</span></div></Abs>}
      {t > A.qCasino && t < A.rock1 - 0.4 && (
        <div style={{ position: "absolute", left: 120, top: 190, display: "flex", flexDirection: "column", gap: 22 }}>
          {qs.map(([q, at]) => <Pill key={q} t={t} at={at} bg="rgba(10,8,16,.88)" size={52}>{q}</Pill>)}
        </div>
      )}
      <Rockstar t={t} a={A.rock1 - 0.3} b={A.spoil - 0.2} y={380} size={280} />
      {t > A.spoil - 0.1 && <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}><Stamp t={t} at={A.spoil - 0.1} text="⚠ SPOILERS AHEAD" size={110} rot={-4} /></AbsoluteFill>}
    </AbsoluteFill>
  );
};

/** CH1 — teal: map card, zoo picture, pins, Donkin quote card */
const Ch1: React.FC<{ t: number }> = ({ t }) => {
  if (!inRange(t, 1)) return null;
  const s = PIECES[1].at, e = end(1);
  const mapOn = t > A.zoo - 0.2 && t < A.donkin;
  const pins: [string, number, number, number][] = [["🦒 Zoo", 1260, 330, A.zoo], ["🏘️ Northern town", 1500, 200, A.town], ["🪦 Graveyard", 1420, 560, A.grave]];
  return (
    <AbsoluteFill>
      <Clips end={e + 0.3} clips={[[s, FOOT, 560, 10, 0.35, "linear-gradient(135deg, rgba(14,124,134,.55), rgba(5,30,45,.6))"], [A.words1, FOOT, 700, 14, 0.45, "linear-gradient(135deg, rgba(14,124,134,.55), rgba(5,30,45,.6))"]]} />
      <Shot t={t} at={s + 0.2} until={A.donkin} src="c_map.jpg" w={760} x={500} y={470} rot={-2} />
      {t > A.hours - 0.2 && t < A.zoo && <Abs x={1350} y={450} k={pop(t, A.hours - 0.2)}><Chip bg={C.gold} color={C.ink} size={80}>130+ HOURS</Chip></Abs>}
      {mapOn && (
        <AbsoluteFill>
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            <path d="M1060 140 Q1300 60 1560 150 Q1780 260 1740 470 Q1700 700 1440 760 Q1180 800 1080 600 Q980 400 1060 140 Z" fill="rgba(255,255,255,.12)" stroke="#fff" strokeWidth="6" strokeDasharray="3000" strokeDashoffset={3000 * (1 - p(t, A.zoo - 0.2, A.zoo + 1.2, IO))} />
          </svg>
          {pins.map(([txt, x, y, at]) => t > at && <Abs key={txt} x={x} y={y} k={pop(t, at)}><div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}><Chip bg="#fff" color={C.ink} size={36}>{txt}</Chip><div style={{ width: 4, height: 34, background: "#fff" }} /><div style={{ width: 18, height: 18, borderRadius: 9, background: C.gold, boxShadow: `0 0 ${10 + 8 * Math.sin(t * 6)}px ${C.gold}` }} /></div></Abs>)}
        </AbsoluteFill>
      )}
      <Shot t={t} at={A.zoo + 0.6} until={A.donkin} src="i_zoo.jpg" w={560} x={1400} y={820} rot={3} />
      <Rockstar t={t} a={A.donkin} b={A.words1} y={400} size={300} />
      <NameCard t={t} at={A.donkin + 0.3} until={A.words1 + 0.2} name="Stephen Donkin" role="VP of Design · Rockstar Games" />
      <Shot t={t} at={A.words1} until={A.transl} src="c_future.jpg" w={1300} y={420} rot={1} />
      {t > A.transl && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 28, opacity: vis(t, A.transl, e + 0.3) }}>
          <div style={{ ...T(90, { textShadow: "0 10px 30px rgba(0,0,0,.6)" }), transform: `scale(${pop(t, A.transl)})` }}>TRANSLATION?</div>
          <div style={{ display: "flex", gap: 30 }}>
            <Pill t={t} at={A.exp} bg={C.teal} size={56}>📦 Expansions</Pill>
            <Pill t={t} at={A.upd} bg={C.purple} size={56}>🔄 Updates</Pill>
            <Pill t={t} at={A.onl} bg={C.gold} color={C.ink} size={56}>🌐 Online mode?</Pill>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** CH2 — neon casino: Merlin's Palace picture, casino card, lock, gambling quote */
const Ch2: React.FC<{ t: number }> = ({ t }) => {
  if (!inRange(t, 2)) return null;
  const s = PIECES[2].at, e = end(2);
  const flick = 0.75 + 0.25 * Math.sin(t * 23) * Math.sin(t * 7);
  const lockK = interpolate(t, [A.cant, A.cant + 0.25], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.75, 0) });
  return (
    <AbsoluteFill>
      <Clips end={e + 0.3} clips={[[s, TRAILER, 100, 12, 0.45, "linear-gradient(135deg, rgba(122,31,209,.45), rgba(220,30,120,.3))"]]} />
      {t < A.merlin && <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}><div style={{ transform: `scale(${pop(t, s + 0.2)})`, padding: "30px 70px", borderRadius: 30, border: `8px solid ${C.gold}`, boxShadow: `0 0 ${40 * flick}px ${C.gold}, inset 0 0 ${30 * flick}px ${C.gold}`, ...T(130, { color: "#FFF3B0", textShadow: `0 0 ${30 * flick}px ${C.gold}` }) }}>CASINOS × 2</div></AbsoluteFill>}
      <Shot t={t} at={A.merlin} until={A.never} src="i_merlin.jpg" w={1150} y={420} rot={-1.5} />
      {t > A.cant && t < A.never && <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", alignItems: "center", gap: 30 }}><div style={{ fontSize: 120, transform: `scale(${2 - lockK})`, opacity: lockK }}>🔒</div><Pill t={t} at={A.cant + 0.2} bg={C.red} size={56}>CAN'T GO INSIDE</Pill></div>}
      <Shot t={t} at={A.never} until={A.why} src="c_casino.jpg" w={820} x={W / 2} y={400} rot={1.5} />
      {t > A.why && t < A.answer && <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}><div style={{ transform: `scale(${pop(t, A.why)})` }}><Chip bg={C.gold} color={C.ink} size={90}>🎰 WHY NO GAMBLING?</Chip></div></AbsoluteFill>}
      <Rockstar t={t} a={A.answer - 0.3} b={A.answer + 1.2} x={300} y={380} size={240} />
      <Shot t={t} at={A.answer + 0.6} until={e + 0.2} src="c_gamble.jpg" w={1300} y={430} rot={1.2} />
      <NameCard t={t} at={A.answer + 1.0} until={e} name="Stephen Donkin" role="VP of Design · Rockstar Games" />
    </AbsoluteFill>
  );
};

/** CH3 — green money: falling cash, money card (left), cost chips, broken balance */
const Ch3: React.FC<{ t: number }> = ({ t }) => {
  if (!inRange(t, 3)) return null;
  const s = PIECES[3].at, e = end(3);
  const cash = Array.from({ length: 22 }, (_, i) => ({ x: (i * 97) % W, d: 2.5 + (i % 5) * 0.6, o: (i * 0.37) % 3 }));
  const tip = p(t, A.tens, A.apart + 0.3, BOUNCE);
  const money = Math.round(interpolate(t, [A.tens - 0.2, A.tens + 1.2], [420, 48000], CL));
  return (
    <AbsoluteFill>
      <Clips end={e + 0.3} clips={[[s, FOOT, 120, 10, 0.4, "linear-gradient(135deg, rgba(21,128,61,.55), rgba(5,40,20,.55))"]]} />
      {cash.map((c, i) => <div key={i} style={{ position: "absolute", left: c.x, top: ((t + c.o) % c.d) / c.d * (H + 200) - 120, fontSize: 52, opacity: 0.3, transform: `rotate(${(t * 60 + i * 40) % 360}deg)` }}>💵</div>)}
      <Shot t={t} at={A.money - 0.2} until={A.reload} src="c_money.jpg" w={600} x={470} y={480} rot={-2} />
      {t > A.money && t < A.reload && (
        <div style={{ position: "absolute", left: 950, top: 300, display: "flex", flexDirection: "column", gap: 34 }}>
          <Pill t={t} at={A.money} bg={C.gold} color={C.ink} size={64}>💰 Money matters now</Pill>
          <Pill t={t} at={A.gun} bg="rgba(10,8,16,.88)" size={56}>🔫 New gun · $$$</Pill>
          <Pill t={t} at={A.car} bg="rgba(10,8,16,.88)" size={56}>🚗 Fix your car · $$$</Pill>
        </div>
      )}
      {t > A.reload && (
        <AbsoluteFill style={{ opacity: vis(t, A.reload, e + 0.3) }}>
          <Abs x={W / 2} y={190} k={pop(t, A.reload)}><Chip bg={C.purple} size={52}>🔁 reload your save at the casino…</Chip></Abs>
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            <g transform={`translate(${W / 2} 560) rotate(${-22 * tip})`}>
              <rect x="-420" y="-8" width="840" height="16" rx="8" fill="#fff" />
              <line x1="-380" y1="0" x2="-380" y2="90" stroke="#fff" strokeWidth="5" /><line x1="380" y1="0" x2="380" y2="90" stroke="#fff" strokeWidth="5" />
              <rect x="-470" y="90" width="180" height="22" rx="11" fill={C.gold} /><rect x="290" y="90" width="180" height="22" rx="11" fill={C.gold} />
            </g>
            <polygon points={`${W / 2 - 50},700 ${W / 2 + 50},700 ${W / 2},570`} fill="#fff" />
          </svg>
          <div style={{ position: "absolute", left: W / 2 - 520, top: 520 - 150 * tip, ...T(48) }}>📖 Story</div>
          <div style={{ position: "absolute", left: W / 2 + 270, top: 600 + 120 * tip, ...T(56, { color: C.gold }) }}>${money.toLocaleString("en-US")}</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 790, display: "flex", justifyContent: "center" }}><Stamp t={t} at={A.apart} text="STORY BROKEN" size={80} rot={-4} /></div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** CH4 — dark red cinematic: the secret son */
const Ch4: React.FC<{ t: number }> = ({ t }) => {
  if (!inRange(t, 4)) return null;
  const s = PIECES[4].at, e = end(4);
  const T4 = "linear-gradient(135deg, rgba(120,10,20,.55), rgba(10,0,5,.6))";
  return (
    <AbsoluteFill>
      <Clips end={e + 0.3} clips={[[s, TRAILER, 63.0, 3, 0.45, T4], [A.son, TRAILER, 66.2, 6, 0.5, T4], [A.nelson, TRAILER, 88.5, 10, 0.5, T4], [A.shock, TRAILER, 116.5, 10, 0.55, T4]]} />
      <Shot t={t} at={s + 0.2} until={A.son - 0.1} src="c_title.jpg" w={600} x={W / 2} y={470} rot={-1} />
      {t > A.son - 0.1 && t < A.leaks + 0.2 && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 40, ...T(110, { textShadow: "0 10px 40px rgba(0,0,0,.7)" }) }}>
            <span style={{ transform: `translateX(${(1 - p(t, A.son - 0.1, A.son + 0.4)) * -200}px)` }}>JASON</span>
            <span style={{ color: "#FF6B9A", transform: `scale(${pop(t, A.son + 0.3)})` }}>+</span>
            <span style={{ transform: `translateX(${(1 - p(t, A.son - 0.1, A.son + 0.4)) * 200}px)` }}>LUCIA</span>
          </div>
          <div style={{ transform: `scale(${pop(t, A.son + 0.7)})` }}><Chip bg="#FF4F84" size={84}>= A SON 👶</Chip></div>
        </AbsoluteFill>
      )}
      <Shot t={t} at={A.leaks} until={A.nelson} src="c_son.jpg" w={1300} y={420} rot={1} />
      {t > A.secret && t < A.nelson && <div style={{ position: "absolute", left: 0, right: 0, top: 790, display: "flex", justifyContent: "center" }}><Stamp t={t} at={A.secret} text="NEVER LEAKED" color={C.gold} size={80} rot={-3} /></div>}
      <NameCard t={t} at={A.nelson} until={A.why2} name="Rob Nelson" role="Producer of GTA 6 · Rockstar North" />
      <Shot t={t} at={A.reveal - 0.2} until={A.why2} src="c_secret.jpg" w={1100} y={420} rot={-1} />
      <Shot t={t} at={A.shock - 0.3} until={A.family - 0.1} src="c_shock.jpg" w={1300} y={420} rot={1.2} />
      {t > A.family - 0.2 && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 40, flexDirection: "row", opacity: vis(t, A.family - 0.2, e + 0.3) }}>
          <div style={{ ...T(110, { color: "#888", textDecoration: "line-through" }), transform: `scale(${pop(t, A.family - 0.2)})` }}>💰 MONEY</div>
          <div style={T(110)}>→</div>
          <div style={{ ...T(110, { color: "#FF6B9A" }), transform: `scale(${pop(t, A.family + 0.3)})` }}>❤️ FAMILY</div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** CH5 — purple: morality meter */
const Ch5: React.FC<{ t: number }> = ({ t }) => {
  if (!inRange(t, 5)) return null;
  const s = PIECES[5].at, e = end(5);
  const needle = Math.sin((t - s) * 1.3) * 60 * p(t, A.remembers, A.remembers + 0.6);
  return (
    <AbsoluteFill>
      <Clips end={e + 0.3} clips={[[s, FOOT, 330, 10, 0.45, "linear-gradient(135deg, rgba(109,40,217,.55), rgba(20,5,40,.55))"]]} />
      {t < A.changes && (
        <AbsoluteFill style={{ opacity: vis(t, s, A.changes) }}>
          <Abs x={W / 2} y={170} k={pop(t, s + 0.3)}><Chip bg={C.purple} size={64}>🆕 CRIMINAL PROFILE SYSTEM</Chip></Abs>
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            <path d={`M ${W / 2 - 330} 650 A 330 330 0 0 1 ${W / 2 + 330} 650`} fill="none" stroke="url(#g)" strokeWidth="44" strokeLinecap="round" strokeDasharray="1040" strokeDashoffset={1040 * (1 - p(t, A.profile, A.profile + 1.2, IO))} />
            <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stopColor="#22C55E" /><stop offset="0.5" stopColor="#FFD400" /><stop offset="1" stopColor="#E5243B" /></linearGradient></defs>
            <g transform={`translate(${W / 2} 650) rotate(${needle})`}><rect x="-7" y="-300" width="14" height="300" rx="7" fill="#fff" /><circle r="26" fill="#fff" /></g>
          </svg>
          <div style={{ position: "absolute", left: W / 2 - 440, top: 690, ...T(40, { color: "#9BF0B5" }) }}>CHILL</div>
          <div style={{ position: "absolute", left: W / 2 + 300, top: 690, ...T(40, { color: "#FF9AA6" }) }}>MANIAC</div>
          {t > A.first && <div style={{ position: "absolute", left: 1360, top: 330, transform: `scale(${pop(t, A.first)})`, padding: "24px 34px", borderRadius: 30, background: "#fff", ...T(52, { color: C.ink }), boxShadow: "0 14px 30px rgba(0,0,0,.4)" }}>“Is that morality?” 🤔</div>}
        </AbsoluteFill>
      )}
      <Shot t={t} at={A.changes - 0.2} until={e + 0.2} src="c_morality.jpg" w={1300} y={410} rot={-1} />
      {t > A.options && <Abs x={W / 2} y={790} k={pop(t, A.options)}><Chip bg={C.gold} color={C.ink} size={56}>✅ same freedom + new options</Chip></Abs>}
    </AbsoluteFill>
  );
};

/** CH6 — orange: GTA 5 vs GTA 6 start, cut weapons, cut activities, theme park */
const Ch6: React.FC<{ t: number }> = ({ t }) => {
  if (!inRange(t, 6)) return null;
  const s = PIECES[6].at, e = end(6);
  const T6 = "linear-gradient(135deg, rgba(234,88,12,.5), rgba(60,20,5,.5))";
  const GRAD: Record<string, string> = {
    Chainsaw: "linear-gradient(145deg,#FF8A00,#E52E71)", Katana: "linear-gradient(145deg,#6A11CB,#2575FC)",
    Tennis: "linear-gradient(145deg,#C6FF3D,#16A34A)", Volleyball: "linear-gradient(145deg,#FFD200,#F7971E)",
    Darts: "linear-gradient(145deg,#FF416C,#FF4B2B)", Golf: "linear-gradient(145deg,#43E97B,#38F9D7)", "Theme park": "linear-gradient(145deg,#F857A6,#FF5858)",
  };
  const cutCard = (emo: React.ReactNode, name: string, at: number, x: number, y: number, size = 300) => {
    const k = pop(t, at);
    const stamp = interpolate(t, [at + 0.45, at + 0.65], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.75, 0) });
    const wob = Math.sin((t - at) * 5) * 4 * Math.exp(-Math.max(0, t - at) * 1.2);
    return (
      <div key={name} style={{ position: "absolute", left: x, top: y, width: size, height: size * 1.15, transform: `translateY(${(1 - k) * 120}px) rotate(${wob}deg) scale(${0.7 + 0.3 * k})`, opacity: Math.min(1, k * 1.5) }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 36, background: GRAD[name] || "linear-gradient(145deg,#8B2CF5,#B56CFF)", boxShadow: "0 30px 60px rgba(0,0,0,.45), inset 0 0 0 6px rgba(255,255,255,.35)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: size * 0.12, textAlign: "center", fontSize: size * 0.46, filter: "drop-shadow(0 12px 18px rgba(0,0,0,.35))", transform: `translateY(${Math.sin(t * 3 + x) * 6}px)` }}>{emo}</div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: size * 0.12, textAlign: "center", ...T(size * 0.13, { textShadow: "0 3px 0 rgba(0,0,0,.25)" }) }}>{name}</div>
        <div style={{ position: "absolute", left: "78%", top: "14%", transform: `translate(-50%,-50%) rotate(14deg) scale(${2 - stamp})`, opacity: stamp, padding: "4px 22px 8px", borderRadius: 12, background: C.red, border: "4px solid #fff", boxShadow: "0 10px 24px rgba(0,0,0,.4)", ...T(size * 0.16, { letterSpacing: 3 }) }}>CUT</div>
      </div>
    );
  };
  const chainsawIcon = (
    <svg width="1em" height="1em" viewBox="0 0 100 100" style={{ display: "inline-block" }}>
      <rect x="8" y="38" width="38" height="30" rx="8" fill="#FFB000" stroke="#222" strokeWidth="4" />
      <rect x="16" y="28" width="20" height="12" rx="4" fill="#333" />
      <path d="M46 44 H90 a8 8 0 0 1 0 16 H46 Z" fill="#C9D3DD" stroke="#222" strokeWidth="4" />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${50 + i * 6} 44 l3 -6 l3 6 M${50 + i * 6} 60 l3 6 l3 -6`} stroke="#222" strokeWidth="2.5" fill="none" />)}
    </svg>
  );
  return (
    <AbsoluteFill>
      <Clips end={e + 0.3} clips={[[s, FOOT, 900, 6, 0.4, T6], [A.weapons, TRAILER, 118, 12, 0.45, T6], [A.acts, TRAILER, 38.5, 12, 0.4, T6], [A.park, FOOT, 1090, 12, 0.45, T6]]} />
      {t < A.baggage && (
        <AbsoluteFill style={{ opacity: vis(t, s, A.baggage) }}>
          <div style={{ position: "absolute", left: 160, top: 220, width: 700, opacity: p(t, A.gta5, A.gta5 + 0.4), transform: `translateX(${(1 - p(t, A.gta5, A.gta5 + 0.5)) * -80}px)` }}>
            <div style={T(90, { color: "#9CA3AF" })}>GTA 5</div>
            <div style={{ marginTop: 20 }}><Chip bg="rgba(10,8,16,.9)" size={50}>🏦 bank robbery</Chip></div>
            <div style={{ marginTop: 16 }}><Chip bg={C.red} size={50}>🚓 ~40 cops down</Chip></div>
          </div>
          <div style={{ position: "absolute", left: W / 2 - 40, top: 360, ...T(110, { color: C.gold }), opacity: p(t, A.gta6 - 0.3, A.gta6) }}>VS</div>
          <div style={{ position: "absolute", left: 1150, top: 220, width: 700, opacity: p(t, A.gta6, A.gta6 + 0.4), transform: `translateX(${(1 - p(t, A.gta6, A.gta6 + 0.5)) * 80}px)` }}>
            <div style={T(90, { color: C.gold })}>GTA 6</div>
            <div style={{ marginTop: 20 }}><Chip bg="rgba(10,8,16,.9)" size={50}>🔫 Lucia removes the bullets</Chip></div>
            <div style={{ marginTop: 16 }}><Chip bg={C.green} size={50}>🧳 less baggage</Chip></div>
          </div>
        </AbsoluteFill>
      )}
      <Shot t={t} at={A.baggage - 0.3} until={A.weapons} src="c_lucia.jpg" w={1250} y={430} rot={-1} />
      {t > A.weapons && t < A.acts && (
        <AbsoluteFill>
          {cutCard(chainsawIcon, "Chainsaw", A.chainsaw, 360, 220)}
          {cutCard("🗡️", "Katana", A.chainsaw + 0.5, 760, 220)}
          <Shot t={t} at={A.toomuch} until={A.acts} src="c_chainsaw.jpg" w={760} x={1460} y={430} rot={2} />
        </AbsoluteFill>
      )}
      {t > A.acts && t < A.park && (
        <AbsoluteFill>
          {t < A.fullgolf && [["🎾", "Tennis", A.tennis], ["🏐", "Volleyball", A.volley], ["🎯", "Darts", A.darts], ["⛳", "Golf", A.golf]].map(([emo, n, at], i) => cutCard(emo as string, n as string, at as number, 220 + i * 390, 260, 320))}
          <Shot t={t} at={A.fullgolf - 0.3} until={A.park} src="c_golf.jpg" w={1250} y={430} rot={1} />
        </AbsoluteFill>
      )}
      {t > A.park && (
        <AbsoluteFill style={{ opacity: vis(t, A.park, e + 0.3) }}>
          {cutCard("🎡", "Theme park", A.park, 230, 250, 340)}
          <Shot t={t} at={A.park + 0.6} until={e + 0.3} src="c_park.jpg" w={1050} x={1180} y={440} rot={1.5} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** CH7 — blue police: mission objective HUD + wanted stars */
const Ch7: React.FC<{ t: number }> = ({ t }) => {
  if (!inRange(t, 7)) return null;
  const s = PIECES[7].at, e = end(7);
  const stars = 5 - Math.floor(p(t, A.lose + 0.8, A.upto + 0.5) * 5);
  return (
    <AbsoluteFill>
      <Clips end={e + 0.3} clips={[[s, FOOT, 60, 3, 0.3, "linear-gradient(135deg, rgba(29,78,216,.35), rgba(0,0,0,.25))"]]} />
      <div style={{ position: "absolute", right: 70, top: 110, display: "flex", gap: 10 }}>
        {Array.from({ length: 5 }, (_, i) => <span key={i} style={{ fontSize: 64, color: i < stars ? "#fff" : "rgba(255,255,255,.25)", textShadow: i < stars ? `0 0 ${10 + 10 * Math.sin(t * 10)}px #3b82f6` : "none" }}>★</span>)}
      </div>
      <Shot t={t} at={A.fail - 0.2} until={A.objective} src="c_fail.jpg" w={1150} y={430} rot={-1} />
      {t > A.objective && t < A.work && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", opacity: vis(t, A.objective, A.work), ...T(64, { color: C.gold, textShadow: "0 4px 0 #000, 0 0 20px rgba(0,0,0,.8)", fontWeight: 800 }) }}>
          Lose the {"cops".slice(0, Math.max(0, Math.min(4, Math.floor((t - A.lose) * 8))))}{t > A.lose ? "." : ""}
        </div>
      )}
      {t > A.notcar && t < A.work && (
        <div style={{ position: "absolute", left: 130, top: 260, display: "flex", flexDirection: "column", gap: 20 }}>
          <Pill t={t} at={A.notcar} bg="rgba(10,8,16,.85)" size={50}>🚗 get in a car ✗</Pill>
          <Pill t={t} at={A.notcar + 1.2} bg="rgba(10,8,16,.85)" size={50}>🛣️ follow a path ✗</Pill>
          <Pill t={t} at={A.upto} bg={C.green} size={56}>🕹️ it's up to you ✓</Pill>
        </div>
      )}
      {t > A.work && <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 40 }}><Pill t={t} at={A.work} bg="rgba(10,8,16,.88)" size={64}>🛠️ more work</Pill><Pill t={t} at={A.work + 1.4} bg={C.gold} color={C.ink} size={64}>= worth it ✓</Pill></AbsoluteFill>}
    </AbsoluteFill>
  );
};

/** CH8 — gold: record breaker + part 2 + something bigger */
const Ch8: React.FC<{ t: number }> = ({ t }) => {
  if (!inRange(t, 8)) return null;
  const s = PIECES[8].at, e = end(8);
  return (
    <AbsoluteFill>
      <Clips end={e + 0.3} clips={[[s, TRAILER, 154, 4, 0.45, "linear-gradient(135deg, rgba(180,83,9,.45), rgba(20,10,0,.4))"], [A.plus, FOOT, 1090, 8, 0.5]]} />
      {t < A.part2 && (
        <AbsoluteFill style={{ opacity: vis(t, s, A.part2) }}>
          <Abs x={360} y={420} k={pop(t, s + 0.3)}><div style={{ fontSize: 260, filter: "drop-shadow(0 0 40px rgba(255,212,0,.7))", transform: `rotate(${Math.sin(t * 3) * 4}deg)` }}>🏆</div></Abs>
          <div style={{ position: "absolute", left: 640, top: 260, display: "flex", flexDirection: "column", gap: 26 }}>
            <Pill t={t} at={A.meta} bg={C.gold} color={C.ink} size={46}>⭐ highest-rated game in Metacritic history</Pill>
            <Pill t={t} at={A.launch} bg="rgba(10,8,16,.88)" size={46}>🚀 most successful media launch ever</Pill>
          </div>
          <Shot t={t} at={A.launch + 1.2} until={A.part2} src="c_meta.jpg" w={1100} x={1180} y={760} rot={1} />
        </AbsoluteFill>
      )}
      <Shot t={t} at={A.part2} until={A.plus} src="c_part2.jpg" w={1300} y={430} rot={-1} />
      {t > A.part2 + 0.8 && t < A.plus && <Abs x={W / 2} y={720} k={pop(t, A.part2 + 0.8)}><Chip bg={C.purple} size={56}>🔜 Part 2: endings + ties to old GTA games</Chip></Abs>}
      {t > A.plus && (
        <div style={{ position: "absolute", left: 140, top: 240, display: "flex", flexDirection: "column", gap: 26, opacity: vis(t, A.plus, e + 0.3) }}>
          <Pill t={t} at={A.plus + 0.5} bg="rgba(255,255,255,.14)" size={58}>🔒 Locked casinos</Pill>
          <Pill t={t} at={A.plus + 1.6} bg="rgba(255,255,255,.14)" size={58}>🗺️ Unused areas</Pill>
          <Pill t={t} at={A.bigger} bg={C.gold} color={C.ink} size={66}>= something BIGGER?</Pill>
        </div>
      )}
    </AbsoluteFill>
  );
};

const Outro: React.FC<{ t: number }> = ({ t }) => {
  const s = PIECES[9].at;
  if (t < s - 0.1) return null;
  const sub = A.subscribe - 0.4;
  const logo = interpolate(t, [sub, sub + 0.6], [0, 1], { ...CL, easing: BOUNCE });
  const tapT = sub + 1.6, tapped = t >= tapT;
  const bell = Math.sin(Math.max(0, t - tapT - 0.2) * 22) * 18 * (1 - p(t, tapT + 0.2, tapT + 1.0));
  return (
    <AbsoluteFill>
      <Sequence from={f30(s)}><Bg file={FOOT} from={1300} blur={16} dim={0.5} tint="linear-gradient(135deg, rgba(139,44,245,.35), rgba(0,0,0,.3))" /></Sequence>
      {t < sub && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 50, opacity: vis(t, s, sub) }}>
          <div style={T(80)}>What do you want <span style={{ color: C.gold }}>first?</span></div>
          <div style={{ display: "flex", gap: 40 }}>
            <div style={{ transform: `scale(${pop(t, A.outro + 1.3)})` }}><Chip bg={C.purple} size={64}>🎰 Casinos open</Chip></div>
            <div style={{ transform: `scale(${pop(t, A.outro + 2.6)})` }}><Chip bg={C.teal} size={64}>📖 Story DLC</Chip></div>
            <div style={{ transform: `scale(${pop(t, A.outro + 4.1)})` }}><Chip bg={C.gold} color={C.ink} size={64}>🌐 GTA 6 Online</Chip></div>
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

// every spoken "Rockstar" gets the yellow 3D logo (small, top-right) unless the big logo is already on screen
const RS_TIMES = WORDS.filter((w) => /^Rockstar/i.test(w[0])).map((w) => w[1])
  .filter((x) => [A.rock1, A.donkin, A.answer].every((b) => Math.abs(x - b) > 2.2) && x < A.outro);

// ================= MAIN =================
export const GtaMapDoc2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const pops = [A.qCasino, A.qMap, A.qWeap, A.qTwist, A.hours, A.zoo, A.town, A.grave, A.exp, A.upd, A.onl, A.cant + 0.2, A.why, A.money, A.gun, A.car, A.reload,
    A.son + 0.3, A.son + 0.7, A.family - 0.2, A.family + 0.3, A.first, A.options, A.gta5, A.gta6, A.chainsaw, A.chainsaw + 0.5, A.tennis, A.volley, A.darts, A.golf, A.park,
    A.notcar, A.notcar + 1.2, A.upto, A.work, A.work + 1.4, A.meta, A.launch, A.part2 + 0.8, A.plus + 0.5, A.plus + 1.6, A.bigger, A.outro + 1.3, A.outro + 2.6, A.outro + 4.1];
  const cards = [PIECES[1].at + 0.2, A.zoo + 0.6, A.words1, A.merlin, A.never, A.answer + 0.6, A.money - 0.2, PIECES[4].at + 0.2, A.leaks, A.reveal - 0.2, A.shock - 0.3,
    A.changes - 0.2, A.baggage - 0.3, A.toomuch, A.fullgolf - 0.3, A.park + 0.6, A.fail - 0.2, A.launch + 1.2, A.part2];
  const SFX: [number, string, number][] = [
    ...CHAPTERS.map((c) => [c.at, "whoosh", 0.12] as [number, string, number]),
    ...CHAPTERS.map((c) => [c.at + 0.4, "impact", 0.05] as [number, string, number]),
    ...pops.map((x) => [x, "pop", 0.07] as [number, string, number]),
    ...cards.map((x) => [x, "whoosh", 0.08] as [number, string, number]),
    ...[A.tennis, A.volley, A.darts, A.golf, A.chainsaw, A.chainsaw + 0.5, A.park].map((x) => [x + 0.35, "glitch", 0.05] as [number, string, number]),
    [A.rock1 - 0.3, "whoosh", 0.08], ...RS_TIMES.map((x) => [x - 0.15, "whoosh", 0.06] as [number, string, number]), [A.spoil - 0.1, "impact", 0.1], [A.donkin, "whoosh", 0.08], [A.answer - 0.3, "whoosh", 0.08], [A.cant, "impact", 0.1],
    [A.apart, "impact", 0.09], [A.secret, "impact", 0.09], [A.family - 0.2, "ding", 0.07], [A.profile, "riser", 0.05], [A.lose, "tick", 0.1], [A.meta - 0.3, "ding", 0.08],
    [A.subscribe - 0.4, "whoosh", 0.08], [A.subscribe + 1.2, "tick", 0.14], [A.subscribe + 1.4, "bell", 0.1],
  ];
  const cardUp = Math.max(0, ...CHAPTERS.map((c) => vis(t, c.at, c.at + 2.6, 0.4)));
  const musicVol = (0.06 + 0.1 * cardUp) * (1 - p(t, MAP2_DURATION - 3, MAP2_DURATION));
  return (
    <AbsoluteFill style={{ background: "#07060b" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      <Intro t={t} />
      <Ch1 t={t} />
      <Ch2 t={t} />
      <Ch3 t={t} />
      <Ch4 t={t} />
      <Ch5 t={t} />
      <Ch6 t={t} />
      <Ch7 t={t} />
      <Ch8 t={t} />
      <Outro t={t} />
      {RS_TIMES.map((x, i) => <Rockstar key={`rs${i}`} t={t} a={x - 0.15} b={x + 1.9} x={1730} y={250} size={170} />)}
      <Captions t={t} />
      <ChapterCard t={t} />
      <div style={{ position: "absolute", right: 40, top: 34, padding: "8px 18px", borderRadius: 14, background: "rgba(0,0,0,.45)", ...T(24, { color: "#fff", letterSpacing: 2 }), opacity: t > A.subscribe - 0.5 ? 0 : 0.85 }}>SHADOW GTA PLAYS</div>
      {PIECES.map((pc, i) => (
        <Sequence key={`a${i}`} from={f(pc.at)} durationInFrames={f(pc.to - pc.from)}>
          <Audio src={img("vo2.wav")} startFrom={f(pc.from)} volume={(fr) => interpolate(fr / fps, [0, 0.03, pc.to - pc.from - 0.05, pc.to - pc.from], [0, 1, 1, 0], CL)} />
        </Sequence>
      ))}
      <Audio src={staticFile("nikodoc/bed.mp3")} startFrom={f(20)} volume={() => musicVol} />
      {SFX.map(([at, s, v], i) => <Sequence key={`s${i}`} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
