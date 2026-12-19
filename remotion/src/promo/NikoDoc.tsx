/**
 * Shadow GTA Plays — long-form (1920x1080, 30 fps, ~5 min):
 * "Niko Bellic: the full story, from GTA 4 to GTA 6".
 * Clean animated explainer on a light grey stage: circular character icons
 * (owner's official artwork), drawn lines/forks for the story, chapter cards,
 * GTA 4 gameplay as a faint moving background, GTA 6 cutscene footage in a
 * rounded frame, Mike VO + one original game-audio bite, purple/white captions.
 * Timeline/anchors come from nikoDocData.ts (generated from the VO timings).
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { A, CHAPTERS, DOC_DURATION, DOC_WORDS, PIECES } from "./nikoDocData";

export { DOC_DURATION };
const W = 1920, H = 1080;
const PIC_LAG = 2.2; // GTA 6 recording: picture runs 2.2 s behind its sound
const end = (i: number) => PIECES[i].at + (PIECES[i].to - PIECES[i].from);

// ---------- style ----------
const C = { bg: "#EEEEF3", ink: "#17131F", sub: "#6B6778", purple: "#8B2CF5", purple2: "#B56CFF", red: "#E5243B", green: "#16A34A", gold: "#F5B400", white: "#fff" };
const FONT = "'MontserratV', 'Montserrat', sans-serif";
const fontCSS = `@font-face { font-family: 'MontserratV'; src: url('${staticFile("fonts/Montserrat-Variable.ttf")}') format('truetype'); font-weight: 100 900; font-display: block; }`;
const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const OUT = Easing.bezier(0.22, 1, 0.36, 1);
const IN = Easing.bezier(0.64, 0, 0.78, 0);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const BOUNCE = Easing.bezier(0.34, 1.56, 0.64, 1);
const p = (t: number, a: number, b: number, e = OUT) => interpolate(t, [a, b], [0, 1], { ...CL, easing: e });
const pop = (t: number, a: number) => interpolate(t, [a, a + 0.45], [0, 1], { ...CL, easing: BOUNCE });
/** 0→1 in at `a`, 1→0 out at `b` */
const vis = (t: number, a: number, b: number, d = 0.4) => Math.min(p(t, a, a + d), 1 - p(t, b - d, b, IN));
const T = (size: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.05, color: C.ink, ...extra });
const img = (n: string) => staticFile(`nikodoc/${n}`);

// ---------- building blocks ----------
const Abs: React.FC<{ x: number; y: number; k?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, k = 1, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * k})`, opacity: Math.min(1, k * 1.4), ...style }}>{children}</div>
);

/** circular character icon with ring + name chip; dead = grey + cross */
const Icon: React.FC<{ src: string; size?: number; name?: string; role?: string; ring?: string; dead?: number; x?: boolean; video?: { src: string; from: number } }> = ({ src, size = 220, name, role, ring = C.purple, dead = 0, x = false, video }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <div style={{ position: "absolute", inset: -8, borderRadius: "50%", background: `conic-gradient(${ring}, ${dead ? "#999" : C.purple2}, ${ring})`, boxShadow: `0 18px 40px rgba(30,10,60,.25)`, filter: `grayscale(${dead})` }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden", background: "#222", border: "5px solid #fff" }}>
          {video ? (
            <OffthreadVideo src={staticFile(video.src)} startFrom={Math.round(video.from * fps)} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: `grayscale(${dead})` }} />
          ) : (
            <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", filter: `grayscale(${dead}) brightness(${1 - 0.25 * dead})`, transform: `scale(${1 + 0.03 * Math.sin(frame / 40)})` }} />
          )}
        </div>
        {dead > 0 && (
          <div style={{ position: "absolute", right: -6, bottom: -6, width: size * 0.32, height: size * 0.32, borderRadius: "50%", background: C.ink, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.18, transform: `scale(${dead})`, boxShadow: "0 8px 20px rgba(0,0,0,.3)" }}>✝</div>
        )}
        {x && (
          <svg style={{ position: "absolute", inset: 0 }} viewBox="0 0 100 100"><path d="M18 18 L82 82 M82 18 L18 82" stroke={C.red} strokeWidth="9" strokeLinecap="round" /></svg>
        )}
      </div>
      {name && (
        <div style={{ marginTop: 18, padding: "8px 22px 10px", borderRadius: 16, background: "#fff", boxShadow: "0 10px 24px rgba(30,10,60,.12)", textAlign: "center" }}>
          <div style={T(Math.max(26, size * 0.13))}>{name}</div>
          {role && <div style={{ ...T(Math.max(18, size * 0.085), { fontWeight: 700, color: C.sub }), marginTop: 2 }}>{role}</div>}
        </div>
      )}
    </div>
  );
};

const Chip: React.FC<{ children: React.ReactNode; bg?: string; color?: string; size?: number }> = ({ children, bg = C.purple, color = "#fff", size = 40 }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "10px 26px 13px", borderRadius: 18, background: bg, color, boxShadow: "0 12px 28px rgba(30,10,60,.18)", whiteSpace: "nowrap", ...T(size, { color }) }}>{children}</div>
);

const Stamp: React.FC<{ t: number; at: number; text: string; color?: string; size?: number; rot?: number }> = ({ t, at, text, color = C.red, size = 110, rot = -7 }) => {
  const k = interpolate(t, [at, at + 0.2], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.75, 0) });
  if (t < at) return null;
  return <div style={{ transform: `rotate(${rot}deg) scale(${2.1 - 1.1 * k})`, opacity: Math.min(1, k * 2), border: `9px solid ${color}`, borderRadius: 20, padding: "4px 30px 10px", color, background: "rgba(255,255,255,.75)", whiteSpace: "nowrap", ...T(size, { color, letterSpacing: 3 }) }}>{text}</div>;
};

/** line drawn from (x1,y1) to (x2,y2) with progress k */
const Line: React.FC<{ x1: number; y1: number; x2: number; y2: number; k: number; color?: string; dash?: boolean; width?: number; arrow?: boolean }> = ({ x1, y1, x2, y2, k, color = C.purple, dash, width = 8, arrow }) => {
  const xe = x1 + (x2 - x1) * k, ye = y1 + (y2 - y1) * k;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  return (
    <svg style={{ position: "absolute", left: 0, top: 0 }} width={W} height={H}>
      <line x1={x1} y1={y1} x2={xe} y2={ye} stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={dash ? "2 22" : undefined} />
      {arrow && k > 0.95 && <path d={`M ${xe} ${ye} L ${xe - 30 * Math.cos(ang - 0.45)} ${ye - 30 * Math.sin(ang - 0.45)} M ${xe} ${ye} L ${xe - 30 * Math.cos(ang + 0.45)} ${ye - 30 * Math.sin(ang + 0.45)}`} stroke={color} strokeWidth={width} strokeLinecap="round" fill="none" />}
    </svg>
  );
};

/** footage in a rounded frame (16:9-ish stage) */
const Footage: React.FC<{ src: string; from: number; w?: number; h?: number; y?: number; rate?: number; objectPosition?: string }> = ({ src, from, w = 1440, h = 720, y = 470, rate = 1, objectPosition = "50% 50%" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = frame / fps;
  return (
    <div style={{ position: "absolute", left: (W - w) / 2, top: y - h / 2, width: w, height: h, borderRadius: 34, overflow: "hidden", boxShadow: "0 30px 70px rgba(30,10,60,.35)", border: "6px solid #fff" }}>
      <OffthreadVideo src={staticFile(src)} startFrom={Math.round(from * fps)} playbackRate={rate} muted style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition, transform: `scale(${1.02 + 0.03 * Math.min(1, k / 6)})` }} />
    </div>
  );
};

// ---------- captions (light stage: dark words, active word in a purple box) ----------
type Page = { words: [string, number, number][]; start: number; end: number };
const PAGES: Page[] = (() => {
  const out: Page[] = [];
  let cur: [string, number, number][] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, start: cur[0][1], end: cur[cur.length - 1][2] }); cur = []; };
  for (const w of DOC_WORDS) {
    if (cur.length && w[1] - cur[cur.length - 1][2] > 0.6) flush();
    cur.push(w);
    if (/[.,!?]$/.test(w[0]) || cur.length >= 5) flush();
  }
  flush();
  for (let i = 0; i < out.length - 1; i++) out[i].end = Math.min(out[i + 1].start, out[i].end + 0.4);
  return out;
})();
const inChapterCard = (t: number) => CHAPTERS.some((c) => t >= c.at - 0.05 && t < c.at + 2.6);
const Captions: React.FC<{ t: number; dark: boolean }> = ({ t, dark }) => {
  if (inChapterCard(t) || t > A.subscribe - 0.6) return null;
  const pg = PAGES.find((x) => t >= x.start - 0.05 && t < x.end);
  if (!pg) return null;
  const k = p(t, pg.start - 0.05, pg.start + 0.15, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 160, right: 160, top: 975, transform: `translateY(-50%) scale(${0.9 + 0.1 * k})`, opacity: Math.min(1, k * 2), display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px 12px" }}>
      {pg.words.map(([w, s], i) => {
        const on = t >= s && t < (pg.words[i + 1]?.[1] ?? pg.end);
        return (
          <span key={i} style={{ padding: "2px 12px 5px", borderRadius: 12, background: on ? C.purple : dark ? "rgba(0,0,0,.45)" : "rgba(255,255,255,.75)", color: on ? "#fff" : dark ? "#fff" : C.ink, boxShadow: on ? "0 5px 0 #4A0F99" : "none", transform: `scale(${on ? 1.06 : 1})`, ...T(46, { color: on ? "#fff" : dark ? "#fff" : C.ink, textTransform: "uppercase" }) }}>{w}</span>
        );
      })}
    </div>
  );
};

// ---------- chapter card ----------
const ChapterCard: React.FC<{ t: number }> = ({ t }) => {
  const c = CHAPTERS.find((x) => t >= x.at - 0.05 && t < x.at + 2.65);
  if (!c) return null;
  const k = t - c.at;
  const wipeIn = p(k, 0, 0.45, IO), wipeOut = p(k, 2.15, 2.6, IO);
  const x = -W * (1 - wipeIn) + W * wipeOut;
  return (
    <AbsoluteFill style={{ transform: `translateX(${x}px)`, background: `linear-gradient(120deg, #2A0B57 0%, ${C.purple} 55%, ${C.purple2} 100%)`, alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...T(46, { color: "rgba(255,255,255,.75)", letterSpacing: 14 }), transform: `translateY(${(1 - p(k, 0.3, 0.8)) * 30}px)`, opacity: p(k, 0.3, 0.8) }}>{c.n === "★" ? "BONUS" : `CHAPTER ${c.n}`}</div>
      <div style={{ ...T(150, { color: "#fff", letterSpacing: -3, textShadow: "0 14px 40px rgba(0,0,0,.35)" }), marginTop: 10, transform: `scale(${0.9 + 0.1 * p(k, 0.4, 1.0, BOUNCE)})`, opacity: p(k, 0.4, 0.9) }}>{c.title}</div>
      <div style={{ marginTop: 30, width: 420 * p(k, 0.6, 1.3), height: 10, borderRadius: 5, background: "#fff" }} />
    </AbsoluteFill>
  );
};

// ============ SCENES ============
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const e0 = end(0);
  const a = vis(t, 0, A.hookPair), b = vis(t, A.hookPair, A.hookTitle), c = vis(t, A.hookTitle, e0 + 0.2);
  const arrow = p(t, A.hookPair + 0.6, A.hookPair + 1.6, IO);
  return (
    <>
      {a > 0 && <div style={{ opacity: a }}><Sequence from={0} durationInFrames={Math.round(A.hookPair * 30) + 15}><Footage src="shadow4/stream.mp4" from={9.0} /></Sequence></div>}
      {b > 0 && (
        <>
          <Abs x={560} y={430} k={pop(t, A.hookPair) * b}><Icon src={img("niko4.jpg")} size={340} name="Niko · GTA 4" role="2008" /></Abs>
          <Abs x={1360} y={430} k={pop(t, A.hookPair + 0.9) * b}><Icon src={img("niko6.jpg")} size={340} name="Niko · GTA 6" role="2026" ring={C.gold} /></Abs>
          <div style={{ opacity: b }}><Line x1={780} y1={400} x2={1140} y2={400} k={arrow} dash arrow width={10} /></div>
        </>
      )}
      {c > 0 && (
        <AbsoluteFill style={{ opacity: c }}>
          <div style={{ position: "absolute", left: 230, top: 140, width: 420, height: 525, borderRadius: 24, overflow: "hidden", boxShadow: "0 30px 70px rgba(30,10,60,.35)", transform: `rotate(${-6 + 6 * (1 - pop(t, A.hookTitle))}deg) scale(${0.7 + 0.3 * pop(t, A.hookTitle)})`, border: "8px solid #fff" }}>
            <Img src={img("cover.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ position: "absolute", left: 760, top: 210 }}>
            <div style={{ ...T(52, { color: C.sub, letterSpacing: 10 }), opacity: p(t, A.hookTitle + 0.2, A.hookTitle + 0.6) }}>THE FULL STORY OF</div>
            <div style={{ ...T(170, { letterSpacing: -5 }), transform: `translateX(${(1 - p(t, A.hookTitle + 0.35, A.hookTitle + 0.9)) * 60}px)`, opacity: p(t, A.hookTitle + 0.35, A.hookTitle + 0.8) }}>NIKO<br /><span style={{ color: C.purple }}>BELLIC</span></div>
            <div style={{ marginTop: 26, transform: `scale(${pop(t, A.hookTitle + 1.2)})`, transformOrigin: "left center" }}><Chip>GTA 4 → GTA 6</Chip></div>
          </div>
        </AbsoluteFill>
      )}
    </>
  );
};

const Soldier: React.FC<{ t: number }> = ({ t }) => {
  const s = PIECES[1].at, e = A.letters;
  const v = vis(t, s, e);
  if (v <= 0) return null;
  const survivors = new Set([2, 7, 12]);
  return (
    <AbsoluteFill style={{ opacity: v }}>
      <div style={{ position: "absolute", left: 140, top: 110, ...T(220, { color: C.purple, letterSpacing: -8 }), transform: `translateY(${(1 - p(t, A.y2008, A.y2008 + 0.5)) * 40}px)`, opacity: p(t, A.y2008, A.y2008 + 0.5) }}>2008</div>
      <div style={{ position: "absolute", left: 150, top: 370, ...T(44, { color: C.sub }), opacity: p(t, A.war, A.war + 0.4) }}>A war veteran's unit…</div>
      {/* 15 soldiers */}
      {Array.from({ length: 15 }, (_, i) => {
        const col = i % 5, row = Math.floor(i / 5);
        const k = pop(t, A.war + 0.08 * i);
        const lost = !survivors.has(i) ? p(t, A.three + 0.05 * i, A.three + 0.05 * i + 0.4) : 0;
        return (
          <div key={i} style={{ position: "absolute", left: 980 + col * 150, top: 170 + row * 190, width: 110, height: 150, transform: `scale(${k})`, opacity: 1 - 0.65 * lost }}>
            <svg viewBox="0 0 100 140" width="110" height="150">
              <circle cx="50" cy="34" r="26" fill={lost ? "#9A97A6" : survivors.has(i) && t > A.three ? C.purple : C.ink} />
              <path d="M10 140 Q10 72 50 72 Q90 72 90 140 Z" fill={lost ? "#9A97A6" : survivors.has(i) && t > A.three ? C.purple : C.ink} />
            </svg>
            {lost > 0.5 && <div style={{ position: "absolute", left: 38, top: 22, ...T(40, { color: "#fff" }) }}>✝</div>}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 990, top: 760, opacity: p(t, A.ambush, A.ambush + 0.4) }}><Chip bg={C.red}>⚠ AMBUSH · 15 men</Chip></div>
      <div style={{ position: "absolute", left: 1450, top: 760, opacity: p(t, A.three, A.three + 0.4) }}><Chip>only 3 survived</Chip></div>
      <div style={{ position: "absolute", left: 160, top: 470 }}><Stamp t={t} at={A.betrayed} text="BETRAYED" /></div>
      {t > A.hunt && (
        <Abs x={420} y={760} k={pop(t, A.hunt)}>
          <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
            <Icon src={img("niko4.jpg")} size={170} />
            <Chip bg={C.ink}>🎯 hunting the traitor</Chip>
          </div>
        </Abs>
      )}
    </AbsoluteFill>
  );
};

const Letters: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, A.letters, A.ship);
  if (v <= 0) return null;
  const fly = ((t - A.letters) % 1.6) / 1.6;
  const dreams: [string, number][] = [["🏰 Mansions", A.mansions], ["🏎️ Sports cars", A.cars], ["💃 Beautiful women", A.women]];
  return (
    <AbsoluteFill style={{ opacity: v }}>
      <Abs x={420} y={420} k={pop(t, A.letters)}><Icon src={img("roman.jpg")} size={300} name="Roman Bellic" role="Niko's cousin · America" /></Abs>
      <Abs x={1500} y={420} k={pop(t, A.letters + 0.3)}><Icon src={img("niko4.jpg")} size={300} name="Niko" role="Europe" /></Abs>
      <div style={{ position: "absolute", left: 600 + 700 * fly, top: 300 - Math.sin(fly * Math.PI) * 120, fontSize: 90, opacity: Math.sin(fly * Math.PI), transform: `rotate(${-10 + 20 * fly}deg)` }}>✉️</div>
      {dreams.map(([txt, at], i) => (
        <div key={i} style={{ position: "absolute", left: 700 + i * 30, top: 560 + i * 95, transform: `scale(${pop(t, at)})`, transformOrigin: "left center" }}><Chip bg="#fff" color={C.ink}>{txt}</Chip></div>
      ))}
      <div style={{ position: "absolute", left: 1150, top: 690 }}><Stamp t={t} at={A.dream} text="THE AMERICAN DREAM" color={C.purple} size={64} rot={-4} /></div>
    </AbsoluteFill>
  );
};

const Ship: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, A.ship, end(1) + 0.3);
  if (v <= 0) return null;
  const k = p(t, A.ship + 0.3, end(1) - 0.2, IO);
  return (
    <AbsoluteFill style={{ opacity: v }}>
      <Line x1={330} y1={520} x2={1590} y2={520} k={k} dash width={10} color={C.sub} />
      <Abs x={260} y={520} k={pop(t, A.ship)}><Chip bg={C.ink}>Eastern Europe</Chip></Abs>
      <Abs x={1640} y={520} k={pop(t, A.ship + 1.2)}><Chip>Liberty City 🗽</Chip></Abs>
      <div style={{ position: "absolute", left: 420 + 1100 * k - 70, top: 400, fontSize: 130, transform: `rotate(${Math.sin(t * 3) * 4}deg)` }}>🚢</div>
      <div style={{ position: "absolute", left: 1290, top: 150, width: 520, height: 290, borderRadius: 24, overflow: "hidden", border: "6px solid #fff", boxShadow: "0 24px 50px rgba(30,10,60,.3)", opacity: p(t, A.ship + 1.0, A.ship + 1.5), transform: `scale(${0.8 + 0.2 * p(t, A.ship + 1.0, A.ship + 1.6, BOUNCE)})` }}>
        <Sequence from={Math.round(A.ship * 30)}><OffthreadVideo src={img("gta4.mp4")} startFrom={Math.round(232 * 30)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} /></Sequence>
      </div>
    </AbsoluteFill>
  );
};

const Reality: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, PIECES[2].at, A.under);
  if (v <= 0) return null;
  const row = (y: number, a: string, b: string, ta: number, tb: number) => (
    <>
      <div style={{ position: "absolute", left: 300, top: y, transform: `scale(${pop(t, ta)})`, transformOrigin: "left center" }}><Chip bg="#fff" color={C.ink} size={46}>{a}</Chip></div>
      <div style={{ position: "absolute", left: 900, top: y + 18, opacity: p(t, tb - 0.2, tb + 0.2) }}><svg width="120" height="40"><path d="M0 20 H95 M80 6 L100 20 L80 34" stroke={C.red} strokeWidth="8" fill="none" strokeLinecap="round" /></svg></div>
      <div style={{ position: "absolute", left: 1080, top: y, transform: `scale(${pop(t, tb)})`, transformOrigin: "left center" }}><Chip bg={C.red} size={46}>{b}</Chip></div>
    </>
  );
  const debt = Math.floor(interpolate(t, [A.debts, A.debts + 1.6], [0, 25000], CL));
  return (
    <AbsoluteFill style={{ opacity: v }}>
      <div style={{ position: "absolute", left: 300, top: 120, ...T(56, { color: C.sub, letterSpacing: 6 }) }}>EXPECTATION</div>
      <div style={{ position: "absolute", left: 1080, top: 120, ...T(56, { color: C.red, letterSpacing: 6 }), opacity: p(t, A.apartment - 0.3, A.apartment) }}>REALITY</div>
      {row(230, "🏰 A mansion", "🏚️ Tiny apartment", A.mansionQ, A.apartment)}
      {row(370, "🏢 Business empire", "🚕 Small taxi depot", A.empire, A.depot)}
      <div style={{ position: "absolute", left: 1080, top: 510, transform: `scale(${pop(t, A.debts)})`, transformOrigin: "left center" }}><Chip bg={C.ink} size={46}>💸 Gambling debts: ${debt.toLocaleString("en-US")}</Chip></div>
      {t > A.classic && (
        <Abs x={500} y={640} k={pop(t, A.classic)}>
          <div style={{ display: "flex", alignItems: "center", gap: 24, transform: `rotate(${Math.sin((t - A.classic) * 9) * 5 * Math.exp(-(t - A.classic) * 1.5)}deg)` }}>
            <Icon src={img("roman.jpg")} size={180} />
            <Chip bg={C.gold} color={C.ink}>Classic Roman 😂</Chip>
          </div>
        </Abs>
      )}
    </AbsoluteFill>
  );
};

/** Niko + Faustin + Dimitri (used in chapter 2 end and chapter 3 start) */
const MobChart: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, A.under, A.friends);
  if (v <= 0) return null;
  const N = { x: 960, y: 640 }, F = { x: 480, y: 300 }, D = { x: 1440, y: 300 };
  const fDead = p(t, A.betrays - 0.3, A.betrays + 0.2);
  const betray = p(t, A.betrays + 0.4, A.betrays + 1.0, IO);
  return (
    <AbsoluteFill style={{ opacity: v }}>
      <Line x1={N.x} y1={N.y - 120} x2={F.x + 110} y2={F.y + 80} k={p(t, A.faustin, A.faustin + 0.6, IO)} />
      <Line x1={F.x + 150} y1={F.y} x2={D.x - 150} y2={D.y} k={p(t, A.dimitri, A.dimitri + 0.6, IO)} dash color={C.sub} />
      {t > A.convince && <Line x1={D.x - 120} y1={D.y + 60} x2={F.x + 130} y2={F.y + 60} k={p(t, A.convince, A.convince + 0.8, IO)} color={C.red} arrow />}
      {t > A.betrays && <Line x1={D.x - 60} y1={D.y + 130} x2={N.x + 120} y2={N.y - 90} k={betray} color={C.red} arrow width={10} />}
      <Abs x={N.x} y={N.y} k={pop(t, A.under)}><Icon src={img("niko4.jpg")} size={220} name="Niko" /></Abs>
      {t > A.loan && <Abs x={N.x + 330} y={N.y + 40} k={pop(t, A.loan)}><Chip bg={C.green}>loan sharks ✓</Chip></Abs>}
      {t > A.faustin && <Abs x={F.x} y={F.y} k={pop(t, A.faustin)}><Icon src={img("faustin.jpg")} size={220} name="Mikhail Faustin" role="Russian mob boss" dead={fDead} /></Abs>}
      {t > A.dimitri && <Abs x={D.x} y={D.y} k={pop(t, A.dimitri)}><Icon src={img("dimitri.jpg")} size={220} name="Dimitri Rascalov" role="his partner" ring={C.red} /></Abs>}
      {t > A.convince && t < A.betrays && <Abs x={960} y={200} k={pop(t, A.convince)}><Chip bg={C.ink}>“take out Faustin”</Chip></Abs>}
      {t > A.betrays && <div style={{ position: "absolute", left: 1180, top: 520 }}><Stamp t={t} at={A.betrays + 0.6} text="BETRAYAL" size={84} /></div>}
      {t > A.burn && (
        <div style={{ position: "absolute", left: 120, top: 560, display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ transform: `scale(${pop(t, A.burn)})`, transformOrigin: "left center" }}><Chip bg={C.red}>🔥 Apartment</Chip></div>
          <div style={{ transform: `scale(${pop(t, A.burn + 0.4)})`, transformOrigin: "left center" }}><Chip bg={C.red}>🔥 Taxi depot</Chip></div>
        </div>
      )}
      {t > A.wrong && t < A.convince && <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", opacity: p(t, A.wrong, A.wrong + 0.4) }}><Chip bg={C.red}>…and this is where everything goes wrong</Chip></div>}
    </AbsoluteFill>
  );
};

const Friends: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, A.friends, end(3) + 0.3);
  if (v <= 0) return null;
  const f: [string, string, string, number, number][] = [["jacob.jpg", "Little Jacob", "loyal Jamaican", A.jacob, 330], ["brucie.jpg", "Brucie", "loud gym bro 💪", A.brucie, 760], ["packie.jpg", "Packie McReary", "bank heist", A.packie, 1180]];
  return (
    <AbsoluteFill style={{ opacity: v }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", ...T(60, { letterSpacing: 4 }), opacity: p(t, A.friends, A.friends + 0.4) }}>REAL FRIENDS</div>
      {f.map(([src, name, role, at, x]) => t > at - 0.05 && <Abs key={name} x={x} y={420} k={pop(t, at)}><Icon src={img(src)} size={250} name={name} role={role} /></Abs>)}
      {t > A.heist && <Abs x={1180} y={720} k={pop(t, A.heist)}><Chip bg={C.green}>🍀 Three Leaf Clover 💰</Chip></Abs>}
      {t > A.kate && (
        <Abs x={1600} y={420} k={pop(t, A.kate)}>
          <div style={{ position: "relative" }}>
            <Icon src={img("kate.jpg")} size={250} name="Kate McReary" role="sees the man, not the killer" ring="#E2468A" />
            <div style={{ position: "absolute", right: -10, top: -20, fontSize: 80, transform: `scale(${1 + 0.12 * Math.sin(t * 7)})` }}>❤️</div>
          </div>
        </Abs>
      )}
    </AbsoluteFill>
  );
};

const Darko: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, PIECES[4].at, end(4) + 0.3);
  if (v <= 0) return null;
  const alt = Math.floor((t - A.choose) * 2.5) % 2;
  return (
    <AbsoluteFill style={{ opacity: v }}>
      <Abs x={520} y={430} k={pop(t, PIECES[4].at)}><Icon src={img("niko4.jpg")} size={300} name="Niko" /></Abs>
      <Line x1={700} y1={430} x2={1220} y2={430} k={p(t, A.darko - 0.4, A.darko + 0.4, IO)} dash color={C.sub} arrow />
      {t > A.darko - 0.1 && (
        <Abs x={1400} y={430} k={pop(t, A.darko)}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle at 50% 40%, #3a3550, #0f0d16)", border: "5px solid #fff", boxShadow: "0 0 0 8px " + C.red + ", 0 18px 40px rgba(30,10,60,.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg viewBox="0 0 100 100" width="200"><circle cx="50" cy="38" r="20" fill="#5b5670" /><path d="M14 100 Q14 62 50 62 Q86 62 86 100 Z" fill="#5b5670" /><text x="50" y="47" textAnchor="middle" fontSize="26" fontWeight="900" fill="#fff">?</text></svg>
            </div>
            <div style={{ marginTop: 18 }}><Chip bg={C.ink}>Darko Brevic · the traitor</Chip></div>
          </div>
        </Abs>
      )}
      {t > A.choose && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 720, display: "flex", justifyContent: "center", gap: 40, opacity: p(t, A.choose, A.choose + 0.4) }}>
          <div style={{ transform: `scale(${t < A.kill ? 1 : alt ? 1.08 : 0.95})` }}><Chip bg={C.red} size={54}>KILL HIM</Chip></div>
          <div style={{ transform: `scale(${t < A.letgo ? 1 : !alt ? 1.08 : 0.95})` }}><Chip bg={C.green} size={54}>LET HIM GO</Chip></div>
        </div>
      )}
      {t > A.peace && <div style={{ position: "absolute", left: 0, right: 0, top: 120, display: "flex", justifyContent: "center" }}><Stamp t={t} at={A.peace} text="REVENGE ≠ PEACE" color={C.purple} size={80} rot={-3} /></div>}
    </AbsoluteFill>
  );
};

const Choice: React.FC<{ t: number }> = ({ t }) => {
  const s = PIECES[5].at, e = A.eitherWay;
  const v = vis(t, s, e);
  if (v <= 0) return null;
  const forkK = p(t, A.dealOr, A.dealOr + 0.8, IO);
  const dealOn = t >= A.dealPath && t < A.revPath, revOn = t >= A.revPath;
  return (
    <AbsoluteFill style={{ opacity: v }}>
      {t < A.dealOr ? (
        <>
          <Abs x={560} y={420} k={pop(t, Math.min(A.pegorino, PIECES[5].at + 0.3))}><Icon src={img("pegorino.jpg")} size={280} name="Jimmy Pegorino" role="mafia boss" /></Abs>
          {t < A.lastdeal && <Abs x={960} y={760} k={pop(t, PIECES[5].at + 0.6)}><Chip bg={C.ink}>the biggest decision in GTA 4</Chip></Abs>}
          <Line x1={740} y1={420} x2={1180} y2={420} k={p(t, A.lastdeal, A.lastdeal + 0.6, IO)} arrow />
          {t > A.lastdeal && <Abs x={960} y={340} k={pop(t, A.lastdeal)}><Chip bg={C.ink}>“one last deal”</Chip></Abs>}
          {t > A.lastdeal + 0.4 && <Abs x={1360} y={420} k={pop(t, A.lastdeal + 0.4)}><Icon src={img("dimitri.jpg")} size={280} name="Dimitri" ring={C.red} /></Abs>}
          {t > A.sameman && <Abs x={1360} y={760} k={pop(t, A.sameman)}><Chip bg={C.red}>the man who betrayed him</Chip></Abs>}
        </>
      ) : (
        <>
          <Abs x={960} y={130} k={pop(t, A.dealOr)}><Icon src={img("niko4.jpg")} size={170} /></Abs>
          <Line x1={960} y1={230} x2={520} y2={330} k={forkK} color={dealOn ? C.purple : "#B9B6C6"} width={12} />
          <Line x1={960} y1={230} x2={1400} y2={330} k={forkK} color={revOn ? C.red : "#B9B6C6"} width={12} />
          {/* DEAL column */}
          <div style={{ position: "absolute", left: 520, top: 345, transform: `translateX(-50%) scale(${pop(t, A.dealOr + 0.3) * (dealOn ? 1.08 : 1)})`, opacity: revOn ? 0.45 : 1 }}><Chip bg={C.purple} size={56}>DEAL</Chip></div>
          {t > A.dealBetray && <Abs x={360} y={600} k={pop(t, A.dealBetray)} style={{ opacity: revOn ? 0.45 : 1 }}><Icon src={img("dimitri.jpg")} size={170} name="betrays again" ring={C.red} x={t > A.dimitriEnd1 + 0.6} /></Abs>}
          {t > A.wedding1 && <Abs x={680} y={600} k={pop(t, A.wedding1)} style={{ opacity: revOn ? 0.45 : 1 }}><Icon src={img("roman.jpg")} size={170} name="Roman" role="killed at his wedding" dead={p(t, A.romanDies, A.romanDies + 0.6)} /></Abs>}
          {/* REVENGE column */}
          <div style={{ position: "absolute", left: 1400, top: 345, transform: `translateX(-50%) scale(${pop(t, A.dealOr + 0.6) * (revOn ? 1.08 : 1)})`, opacity: dealOn ? 0.45 : 1 }}><Chip bg={C.red} size={56}>REVENGE</Chip></div>
          {t > A.dimitriEnd2 && <Abs x={1240} y={600} k={pop(t, A.dimitriEnd2)}><Icon src={img("dimitri.jpg")} size={170} name="Dimitri" ring={C.red} x={t > A.dimitriEnd2 + 0.4} /></Abs>}
          {t > A.payback && <Abs x={1560} y={600} k={pop(t, A.payback)}><Icon src={img("pegorino.jpg")} size={170} name="Pegorino" role="wants payback" x={t > A.pegEnd + 0.4} /></Abs>}
          {t > A.kateDies && <Abs x={1400} y={820} k={pop(t, A.kateDies)}><Icon src={img("kate.jpg")} size={130} name="Kate" ring="#E2468A" dead={p(t, A.kateDies + 1.2, A.kateDies + 1.8)} /></Abs>}
        </>
      )}
    </AbsoluteFill>
  );
};

const EitherWay: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, A.eitherWay, end(5) + 0.3);
  if (v <= 0) return null;
  return (
    <AbsoluteFill style={{ opacity: v }}>
      <Abs x={620} y={400} k={pop(t, A.eitherWay)}><Icon src={img("roman.jpg")} size={280} name="Roman" role="the Deal ending" dead={1} /></Abs>
      <Abs x={960} y={380} k={pop(t, A.eitherWay + 0.5)}><div style={{ fontSize: 150, transform: `scale(${1 + 0.06 * Math.sin(t * 5)})` }}>💔</div></Abs>
      <Abs x={1300} y={400} k={pop(t, A.eitherWay + 0.3)}><Icon src={img("kate.jpg")} size={280} name="Kate" role="the Revenge ending" ring="#E2468A" dead={1} /></Abs>
      {t > A.darkest && <Abs x={960} y={790} k={pop(t, A.darkest)}><Chip bg={C.ink}>one of the darkest GTA stories ever</Chip></Abs>}
    </AbsoluteFill>
  );
};

const Missing: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, PIECES[6].at, end(6) + 0.3);
  if (v <= 0) return null;
  const items: [number, string, React.ReactNode, number][] = [
    [260, "2008", <Chip key="a">GTA 4</Chip>, PIECES[6].at],
    [760, "2009", <div key="b" style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center" }}><Chip bg={C.ink} size={32}>The Lost and Damned</Chip><Chip bg={C.ink} size={32}>The Ballad of Gay Tony</Chip></div>, A.dlc + 0.6],
    [1300, "2013", <Chip key="c" bg={C.red}>GTA 5 · no Niko ✗</Chip>, A.gta5],
  ];
  return (
    <AbsoluteFill style={{ opacity: v }}>
      <Line x1={180} y1={460} x2={1740} y2={460} k={p(t, PIECES[6].at, A.gta5 + 0.6, IO)} color={C.sub} width={8} />
      {items.map(([x, year, node, at]) => t > at - 0.05 && (
        <div key={year} style={{ position: "absolute", left: x, top: 300, transform: `scale(${pop(t, at)})`, transformOrigin: "left center" }}>
          <div style={T(80, { color: C.purple })}>{year}</div>
          <div style={{ marginTop: 70 }}>{node}</div>
        </div>
      ))}
      {t > A.eggs && <div style={{ position: "absolute", left: 1320, top: 640, transform: `scale(${pop(t, A.eggs)})`, transformOrigin: "left center" }}><Chip bg="#fff" color={C.ink}>🥚 just tiny Easter eggs</Chip></div>}
      {t > A.whereNiko && [0, 1, 2, 3].map((i) => (
        <div key={i} style={{ position: "absolute", left: 300 + i * 360, top: 130 - 40 * p(t, A.whereNiko + i * 0.3, A.whereNiko + i * 0.3 + 2), opacity: p(t, A.whereNiko + i * 0.3, A.whereNiko + i * 0.3 + 0.3), transform: `rotate(${(i % 2 ? 1 : -1) * 4}deg)` }}><Chip bg={C.purple2} size={36}>where is Niko? 🤔</Chip></div>
      ))}
    </AbsoluteFill>
  );
};

const Facts: React.FC<{ t: number }> = ({ t }) => {
  const s = PIECES[7].at, e = end(7);
  if (t < s - 0.1 || t > e + 0.3) return null;
  const card = (n: number, a: number, b: number, body: React.ReactNode) => {
    const v = vis(t, a, b, 0.35);
    if (v <= 0) return null;
    return (
      <AbsoluteFill key={n} style={{ opacity: v, transform: `translateX(${(1 - p(t, a, a + 0.45)) * 120 - p(t, b - 0.35, b, IN) * 120}px)` }}>
        <div style={{ position: "absolute", left: 170, top: 150, width: 200, height: 200, borderRadius: 40, background: C.purple, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", ...T(130, { color: "#fff" }), boxShadow: "0 20px 44px rgba(139,44,245,.4)" }}>{n}</div>
        <div style={{ position: "absolute", left: 170, top: 380, ...T(40, { color: C.sub, letterSpacing: 8 }) }}>FACT</div>
        {body}
      </AbsoluteFill>
    );
  };
  return (
    <>
      {t < A.f1 && <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: vis(t, s, A.f1, 0.3) }}><div style={T(110, { letterSpacing: -2 })}>5 quick <span style={{ color: C.purple }}>Niko facts</span></div></AbsoluteFill>}
      {card(1, A.f1, A.f2, <>
        <Sequence from={Math.round(A.f1 * 30)} layout="none"><Abs x={1000} y={430} k={pop(t, A.f1)}><Icon src="" video={{ src: "shadow4/actor.mp4", from: 2.4 }} size={360} name="Michael Hollick" role="voice + motion capture of Niko" /></Abs></Sequence>
      </>)}
      {card(2, A.f2, A.f3, <>
        <Abs x={820} y={420} k={pop(t, A.f2)}><Icon src={img("roman.jpg")} size={300} name="Roman" /></Abs>
        <div style={{ position: "absolute", left: 1010, top: 260, fontSize: 110, transform: `rotate(${Math.sin(t * 40) * (Math.floor(t * 2) % 2 ? 12 : 0)}deg)` }}>📱</div>
        {t > A.bowl - 0.2 && <div style={{ position: "absolute", left: 1150, top: 250, transform: `scale(${pop(t, A.bowl - 0.2)})`, transformOrigin: "left center", maxWidth: 640, padding: "26px 34px", borderRadius: 30, background: "#fff", boxShadow: "0 18px 40px rgba(30,10,60,.18)", ...T(52) }}>“Niko! It's your cousin! Let's go <span style={{ color: C.purple }}>bowling!</span>” 🎳</div>}
      </>)}
      {card(3, A.f3, A.f4, <>
        <div style={{ position: "absolute", left: 520, top: 230, width: 1200, padding: "50px 60px", borderRadius: 34, background: "#fff", boxShadow: "0 24px 60px rgba(30,10,60,.18)", transform: `scale(${0.9 + 0.1 * pop(t, A.f3)})` }}>
          <div style={{ ...T(160, { color: C.purple2 }), position: "absolute", left: 24, top: -30 }}>“</div>
          <div style={T(58, { lineHeight: 1.2 })}>War is where the young and stupid are tricked by the old and bitter into killing each other.</div>
          <div style={{ marginTop: 26, ...T(34, { color: C.sub }) }}>— Niko Bellic</div>
        </div>
      </>)}
      {card(4, A.f4, A.f5, <>
        <Abs x={900} y={420} k={pop(t, A.f4)}><Icon src={img("niko_art.jpg")} size={300} /></Abs>
        <div style={{ position: "absolute", left: 1150, top: 300, display: "flex", flexDirection: "column", gap: 26 }}>
          <div style={{ transform: `scale(${pop(t, A.loyal)})`, transformOrigin: "left center" }}><Chip size={60}>🤝 Loyalty</Chip></div>
          <div style={{ transform: `scale(${pop(t, A.loyal + 0.6)})`, transformOrigin: "left center" }}><Chip size={60}>👨‍👩‍👦 Family</Chip></div>
        </div>
      </>)}
      {card(5, A.f5, e + 0.3, <>
        <div style={{ position: "absolute", left: 640, top: 140, width: 440, height: 550, borderRadius: 24, overflow: "hidden", border: "8px solid #fff", boxShadow: "0 24px 60px rgba(30,10,60,.3)", transform: `rotate(-4deg) scale(${0.8 + 0.2 * pop(t, A.f5)})` }}><Img src={img("cover.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
        <div style={{ position: "absolute", left: 1180, top: 300 }}>
          <div style={T(120, { color: C.purple })}>MILLIONS</div>
          <div style={{ ...T(48, { color: C.sub }), marginTop: 6 }}>sold in week one</div>
          <div style={{ marginTop: 26, transform: `scale(${pop(t, A.f5 + 4.5)})`, transformOrigin: "left center" }}><Chip bg={C.gold} color={C.ink}>best Rockstar story? 🏆</Chip></div>
        </div>
      </>)}
    </>
  );
};

/** GTA 6 chapter: real cutscene footage */
const GTA6: React.FC<{ t: number }> = ({ t }) => {
  const s = PIECES[8].at, e = end(10);
  if (t < s - 0.1 || t > e + 0.3) return null;
  const f = (x: number) => Math.round(x * 30);
  const shots: [number, string, number, number][] = [ // at, file, src, rate
    [s, "shadow4/stream.mp4", 9.0, 1], [A.older, "shadow4/stream.mp4", 24.0, 1], [A.giorgio, "shadow4/stream.mp4", 59.0, 1],
    [A.warning, "shadow4/stream.mp4", 36.5, 1], [A.bite, "shadow4/stream.mp4", PIECES[9].from + PIC_LAG, 1],
    [PIECES[10].at, "shadow4/stream.mp4", 40.2, 1], [A.fields, "aura/field.mp4", 5.0, 1], [A.rocco - 0.3, "aura/slow_d.mp4", 0, 0.5],
  ];
  return (
    <AbsoluteFill style={{ opacity: vis(t, s, e + 0.3, 0.35) }}>
      {shots.map(([at, file, src, rate], i) => {
        const nx = i + 1 < shots.length ? shots[i + 1][0] : e + 0.3;
        return <Sequence key={i} from={f(at)} durationInFrames={f(nx - at) + 1}><Footage src={file} from={src} rate={rate} w={1500} h={750} y={455} /></Sequence>;
      })}
      {t > A.giorgio && t < A.warning && <Abs x={1520} y={170} k={pop(t, A.giorgio)}><Icon src={img("giorgio.jpg")} size={150} name="Giorgio" /></Abs>}
      {t > A.billion && t < A.warning && <Abs x={560} y={760} k={pop(t, A.billion)}><Chip bg={C.gold} color={C.ink} size={52}>💸 $2,000,000,000 shipment</Chip></Abs>}
      {t > A.bite && t < A.bite + 5 && <Abs x={420} y={160} k={pop(t, A.bite)}><Chip bg={C.ink} size={34}>🎮 original game audio</Chip></Abs>}
      {[["NO SHOUTING.", A.noShout], ["NO MERCY.", A.noMercy], ["PURE NIKO.", A.pure]].map(([txt, at], i) => t > (at as number) && t < A.fields && (
        <div key={i} style={{ position: "absolute", right: 260, top: 230 + i * 120, transform: `scale(${pop(t, at as number)})`, transformOrigin: "right center" }}><Chip bg={i === 2 ? C.purple : "rgba(15,12,22,.85)"} size={70}>{txt as string}</Chip></div>
      ))}
      {t > A.rocco && <Abs x={1560} y={210} k={pop(t, A.rocco)}><Icon src={img("rocco.jpg")} size={160} name="Rocco 🐕" ring={C.gold} /></Abs>}
      {t > A.peace2 + 0.8 && <Abs x={560} y={760} k={pop(t, A.peace2 + 0.8)}><Chip bg={C.gold} color={C.ink}>finally at peace? 🌅</Chip></Abs>}
    </AbsoluteFill>
  );
};

const Theories: React.FC<{ t: number }> = ({ t }) => {
  const s = PIECES[11].at, e = end(11);
  const v = vis(t, s, e);
  if (v <= 0) return null;
  const card = (x: number, n: number, at: number, title: string, body: React.ReactNode) => (
    <div style={{ position: "absolute", left: x, top: 150, width: 500, height: 560, borderRadius: 34, background: "#fff", boxShadow: "0 24px 60px rgba(30,10,60,.18)", transform: `translateY(${(1 - pop(t, at)) * 80}px)`, opacity: p(t, at, at + 0.3), display: "flex", flexDirection: "column", alignItems: "center", padding: 30 }}>
      <div style={{ width: 90, height: 90, borderRadius: 26, background: C.purple, display: "flex", alignItems: "center", justifyContent: "center", ...T(56, { color: "#fff" }) }}>{n}</div>
      <div style={{ marginTop: 18, textAlign: "center", ...T(46) }}>{title}</div>
      <div style={{ marginTop: 26, flex: 1, display: "flex", alignItems: "center" }}>{body}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ opacity: v }}>
      {card(170, 1, A.th1, "A Niko DLC", <Icon src={img("niko6.jpg")} size={230} ring={C.gold} />)}
      {card(710, 2, A.th2, "The true ending", <div style={{ display: "flex", gap: 20, alignItems: "center" }}><Icon src={img("roman.jpg")} size={150} /><span style={T(60, { color: C.purple })}>?</span><Icon src={img("kate.jpg")} size={150} ring="#E2468A" /></div>)}
      {card(1250, 3, A.th3, "GTA 4 Remaster?", <div style={{ width: 230, height: 288, borderRadius: 16, overflow: "hidden", boxShadow: "0 16px 30px rgba(0,0,0,.25)" }}><Img src={img("cover.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>)}
      {t > A.remember && <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center" }}><Stamp t={t} at={A.remember} text="THEORIES · NOT CONFIRMED" size={78} rot={-5} /></div>}
    </AbsoluteFill>
  );
};

const Outro: React.FC<{ t: number }> = ({ t }) => {
  const s = PIECES[12].at;
  if (t < s - 0.1) return null;
  const sub = A.subscribe - 0.4;
  const pollV = vis(t, s + 0.25, sub);
  const logo = interpolate(t, [sub, sub + 0.6], [0, 1], { ...CL, easing: BOUNCE });
  const tapT = sub + 1.6, tapped = t >= tapT;
  const bell = Math.sin(Math.max(0, t - tapT - 0.2) * 22) * 18 * (1 - p(t, tapT + 0.2, tapT + 1.0));
  return (
    <>
      {pollV > 0 && (
        <AbsoluteFill style={{ opacity: pollV, alignItems: "center", justifyContent: "center", gap: 50, flexDirection: "column" }}>
          <div style={T(80)}>Which ending did <span style={{ color: C.purple }}>you</span> choose?</div>
          <div style={{ display: "flex", gap: 60 }}>
            <div style={{ transform: `scale(${pop(t, s + 0.5)})` }}><Chip bg={C.purple} size={80}>DEAL</Chip></div>
            <div style={{ transform: `scale(${pop(t, s + 0.8)})` }}><Chip bg={C.red} size={80}>REVENGE</Chip></div>
          </div>
          <div style={{ transform: `scale(${pop(t, s + 3.4)})` }}><Chip bg={C.ink} size={44}>💬 Niko DLC in GTA 6? Comment below</Chip></div>
        </AbsoluteFill>
      )}
      {t > sub && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 40, background: `rgba(238,238,243,${p(t, sub, sub + 0.4)})` }}>
          <div style={{ width: 300, height: 300, borderRadius: 40, overflow: "hidden", border: `5px solid ${C.purple2}`, boxShadow: `0 0 ${50 + 30 * Math.sin(t * 4)}px rgba(181,108,255,.6)`, transform: `scale(${0.4 + 0.6 * logo}) rotate(${(1 - logo) * -20}deg)`, opacity: Math.min(1, logo * 1.5) }}>
            <Img src={staticFile("shadow2/logo.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 24, transform: `scale(${pop(t, sub + 0.3)})` }}>
            <div style={{ padding: "22px 56px", borderRadius: 60, background: tapped ? "#2A2A30" : "#FF0033", ...T(50, { color: "#fff" }) }}>{tapped ? "Subscribed ✓" : "Subscribe"}</div>
            <div style={{ fontSize: 70, transform: `rotate(${bell}deg)`, opacity: tapped ? 1 : 0 }}>🔔</div>
          </div>
          <div style={{ ...T(44, { color: C.sub }), opacity: p(t, sub + 0.5, sub + 0.9) }}>Shadow GTA Plays · more videos like this</div>
        </AbsoluteFill>
      )}
    </>
  );
};

// ============ MAIN ============
export const NikoDoc: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const dark = t >= PIECES[8].at && t < end(10); // GTA 6 chapter uses dark footage
  // soft SFX on every reveal (owner: keep them quiet)
  const pops = [A.hookPair, A.hookPair + 0.9, A.hookTitle, A.hunt, A.letters, A.letters + 0.3, A.mansions, A.cars, A.women, A.mansionQ, A.empire, A.classic,
    A.under, A.loan, A.faustin, A.dimitri, A.convince, A.friends, A.jacob, A.brucie, A.packie, A.kate, A.choose, A.pegorino, A.lastdeal + 0.4, A.dealBetray, A.wedding1,
    A.dimitriEnd2, A.payback, A.eitherWay, A.eitherWay + 0.3, A.darkest, A.gta5, A.eggs, A.whereNiko, A.bowl - 0.2, A.loyal, A.loyal + 0.6, A.giorgio, A.rocco, A.th1, A.th2, A.th3];
  const SFX: [number, string, number][] = [
    ...CHAPTERS.map((c) => [c.at, "whoosh", 0.12] as [number, string, number]),
    ...CHAPTERS.map((c) => [c.at + 0.45, "impact", 0.05] as [number, string, number]),
    ...pops.map((x) => [x, "pop", 0.07] as [number, string, number]),
    [A.y2008, "impact", 0.07], [A.ambush, "glitch", 0.06], [A.three, "ding", 0.06], [A.betrayed, "impact", 0.1], [A.dream, "ding", 0.07], [A.ship, "whoosh", 0.08],
    [A.apartment, "impact", 0.06], [A.depot, "impact", 0.06], [A.debts, "ding", 0.06], [A.wrong, "riser", 0.05], [A.betrays + 0.6, "impact", 0.1], [A.burn, "boom", 0.06],
    [A.heist, "ding", 0.07], [A.darko, "whoosh", 0.08], [A.peace, "impact", 0.08], [A.dealOr, "whoosh", 0.09], [A.romanDies, "impact", 0.09], [A.dimitriEnd1 + 0.6, "glitch", 0.05],
    [A.revPath, "whoosh", 0.08], [A.dimitriEnd2 + 0.4, "glitch", 0.05], [A.kateDies + 1.2, "impact", 0.09], [A.pegEnd + 0.4, "glitch", 0.05],
    ...[A.f1, A.f2, A.f3, A.f4, A.f5].map((x) => [x, "whoosh", 0.08] as [number, string, number]), [A.f5 + 4.5, "ding", 0.06],
    [A.billion, "ding", 0.07], [A.noShout, "impact", 0.07], [A.noMercy, "impact", 0.07], [A.pure, "impact", 0.09], [A.remember, "impact", 0.08],
    [A.subscribe - 0.4, "whoosh", 0.08], [A.subscribe + 1.15, "tick", 0.14], [A.subscribe + 1.35, "bell", 0.1],
  ];
  // background bed: very low under the voice, a little up on chapter cards, ducked under the game-audio bite
  const cardUp = Math.max(0, ...CHAPTERS.map((c) => vis(t, c.at, c.at + 2.6, 0.4)));
  const biteDuck = vis(t, A.bite, A.bite + 5.0, 0.2);
  const musicVol = (0.055 + 0.1 * cardUp) * (1 - 0.6 * biteDuck) * (1 - p(t, DOC_DURATION - 3, DOC_DURATION));
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {/* faint moving GTA 4 gameplay + soft stage */}
      <AbsoluteFill style={{ opacity: 0.14, filter: "blur(6px) grayscale(.4)" }}>
        <OffthreadVideo src={img("gta4.mp4")} startFrom={f(6)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(238,238,243,.55) 0%, rgba(238,238,243,.9) 70%)" }} />
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(139,44,245,.12) 2px, transparent 2px)", backgroundSize: "44px 44px" }} />

      <Hook t={t} />
      <Soldier t={t} />
      <Letters t={t} />
      <Ship t={t} />
      <Reality t={t} />
      <MobChart t={t} />
      <Friends t={t} />
      <Darko t={t} />
      <Choice t={t} />
      <EitherWay t={t} />
      <Missing t={t} />
      <Facts t={t} />
      <GTA6 t={t} />
      <Theories t={t} />
      <Outro t={t} />
      <Captions t={t} dark={dark} />
      <ChapterCard t={t} />
      {/* small channel bug */}
      <div style={{ position: "absolute", right: 40, top: 34, padding: "8px 18px", borderRadius: 14, background: "rgba(255,255,255,.8)", ...T(24, { color: C.purple, letterSpacing: 2 }), opacity: t > A.subscribe - 0.5 ? 0 : 0.9 }}>SHADOW GTA PLAYS</div>

      {/* audio: VO pieces + the one game-audio bite */}
      {PIECES.map((pc, i) => (
        <Sequence key={`a${i}`} from={f(pc.at)} durationInFrames={f(pc.to - pc.from)}>
          <Audio src={pc.kind === "bite" ? staticFile("shadow4/stream.mp4") : img(pc.file === "main" ? "vo_main.wav" : "vo_facts.wav")} startFrom={f(pc.from)}
            volume={(fr) => (pc.kind === "bite" ? 1.15 : 1) * interpolate(fr / fps, [0, 0.03, pc.to - pc.from - 0.05, pc.to - pc.from], [0, 1, 1, 0], CL)} />
        </Sequence>
      ))}
      <Audio src={img("bed.mp3")} volume={() => musicVol} />
      {SFX.map(([at, s, v], i) => <Sequence key={`s${i}`} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
