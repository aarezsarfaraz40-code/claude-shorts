/**
 * Shadow GTA Plays — long-form (1920x1080, 30 fps, ~4.6 min):
 * "GTA 6 at The Game Awards 2026: the full story (8 wins out of 9)".
 * Dark gold "awards night" look over soft-blurred, mixed GTA 6 gameplay/trailer footage; chapter cards,
 * a persistent trophy counter (0→8), timeline, nominations board, fan-vote meter, award-by-award shelf,
 * the two owner award-show clips (Best Performance, Game of the Year) framed with their own audio,
 * record bars, RDR2 vs GTA 6 split, subscribe end card. Mike VO in pieces with breathing gaps
 * (awDocData.ts, generated from the VO timings). NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AW_DOC_WORDS, PIECES, VO_END } from "./awDocData";
import { BOUNCE, C, IN, SHADOW, STROKE, T, fontCSS, p, pop } from "./popKit";

export const AW_DOC_DURATION = Math.ceil((VO_END + 4.5) * 10) / 10;
const W = 1920, H = 1080;
const GOLD = "#F5C542", GOLD2 = "#FFE08A";
const vis = (t: number, a: number, b: number, d = 0.35) => Math.min(p(t, a, a + d), 1 - p(t, b - d, b, IN));

/** global time of a moment `x` (seconds) inside VO part `part` */
const G = (part: string, x: number) => {
  const pc = PIECES.find(([q, f, to]) => q === part && x >= f && x < to) ?? PIECES.find(([q]) => q === part)!;
  return pc[3] + x - pc[1];
};
const PC = (i: number) => ({ at: PIECES[i][3], end: PIECES[i][3] + PIECES[i][2] - PIECES[i][1] });
const CLIP1 = PC(9), CLIP2 = PC(12);
const GOTY_REVEAL = CLIP2.at + 5.06; // "Grand Theft Auto VI" in the clip
const CLIP1_WORDS: [string, number, number][] = [["AND", 0, 0.6], ["THE", 0.6, 0.76], ["GAME", 0.76, 1.32], ["AWARD", 1.32, 1.72], ["GOES", 1.72, 2.1], ["TO", 2.1, 2.7], ["MANNI", 2.7, 3.8], ["L.", 4.92, 5.16], ["PEREZ!", 5.5, 6.2]];
const CLIP2_WORDS: [string, number, number][] = [["AND", 1.68, 2.18], ["THE", 2.18, 2.28], ["GAME", 2.28, 2.52], ["OF", 2.52, 2.68], ["THE", 2.68, 2.78], ["YEAR", 2.78, 3.04], ["IS...", 3.04, 3.6], ["GRAND", 5.06, 5.28], ["THEFT", 5.28, 5.58], ["AUTO", 5.58, 5.8], ["VI!", 5.8, 6.3]];
const ALL_WORDS: [string, number, number][] = [
  ...AW_DOC_WORDS,
  ...CLIP1_WORDS.map(([w, s, e]) => [w, CLIP1.at + s, CLIP1.at + e] as [string, number, number]),
  ...CLIP2_WORDS.map(([w, s, e]) => [w, CLIP2.at + s, CLIP2.at + e] as [string, number, number]),
].sort((a, b) => a[1] - b[1]);

// chapters: [piece index, number, title]
const CHAPTERS: [number, string, string][] = [[1, "1", "THE ROAD TO THE SHOW"], [2, "2", "THE NOMINATIONS"], [4, "3", "THE PLAYERS' VOICE"], [5, "4", "THE WINS, ONE BY ONE"], [8, "5", "LUCIA'S BIG WIN"], [11, "6", "GAME OF THE YEAR"], [14, "7", "THE RECORD"], [17, "8", "WHAT'S NEXT?"]];

// award list (label crops from the owner's poster)
const AW = { pc: "a_pc", act: "a_act", audio: "a_audio", music: "a_music", nar: "a_nar", dir: "a_dir", perf: "a_perf", goty: "a_goty" };
const WINS: [string, number][] = [
  ["pc", G("a", 90.88)], ["act", G("a", 98.18)], ["audio", G("a", 105.2)], ["music", G("a", 113.02)],
  ["nar", G("a", 118.98)], ["dir", G("a", 125.94)], ["perf", G("a", 131.82)], ["goty", GOTY_REVEAL],
];

// background footage: mixed gameplay + trailer, re-use is fine (soft blur behind overlays)
const FOOT = [20, 44, 68, 92, 140, 165.5, 189.5, 213.5, 239, 263, 287, 311, 335, 359, 388.5, 412.5, 436.5, 460.5, 484.5, 508.5, 532.5, 556.5, 580.5, 608.5, 635.5, 663.5, 687.5, 711.5, 735.5, 759.5, 786, 818.5, 842.5, 866.5, 890.5, 914.5, 938.5, 962.5, 986.5, 1010.5, 1034.5, 1058.5, 1086];
const TRL = [6, 8, 10, 14, 18, 20, 22, 28, 34, 36, 38, 46, 50, 54, 56, 58, 62, 66, 82, 84, 86, 88, 90, 96, 106, 118, 120, 130, 134, 138, 140, 142, 146, 148, 150, 152];
const STEP = 4.2;
const shotAt = (i: number): { file: string; src: number } => (i % 2 ? { file: "shadow6/trailer.mp4", src: TRL[(i * 7) % TRL.length] } : { file: "mapdoc/foot.mp4", src: FOOT[(i * 5) % FOOT.length] });
const NSHOTS = Math.ceil(330 / STEP);

const Bg: React.FC<{ i: number }> = ({ i }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = shotAt(i);
  const k = frame / fps / STEP;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <OffthreadVideo src={staticFile(s.file)} startFrom={Math.round(s.src * fps)} muted
        style={{ position: "absolute", inset: -40, width: W + 80, height: H + 80, objectFit: "cover", filter: "contrast(1.1) saturate(1.25) brightness(.62) blur(6px)", transform: `scale(${1.04 + 0.05 * k})` }} />
    </AbsoluteFill>
  );
};

// ---------- building blocks ----------
const Card: React.FC<{ t: number; a: number; b: number; x: number; y: number; w: number; ratio: number; src: string; mode?: "drop" | "flip" | "zoom" | "slideL" | "slideR"; ring?: string; fit?: "cover" | "contain"; bg?: string }> = ({ t, a, b, x, y, w, ratio, src, mode = "zoom", ring = GOLD, fit = "cover", bg }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.6, BOUNCE);
  const h = w / ratio;
  const tr = mode === "drop" ? `translateY(${(1 - k) * -600}px) rotate(${(1 - k) * -8}deg)`
    : mode === "flip" ? `perspective(1400px) rotateY(${(1 - k) * 80}deg)`
    : mode === "slideL" ? `translateX(${(1 - k) * -900}px)`
    : mode === "slideR" ? `translateX(${(1 - k) * 900}px)` : `scale(${0.3 + 0.7 * k})`;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: v, transform: `${tr} translateY(${Math.sin((t - a) * 1.4) * 5}px)` }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 26, overflow: "hidden", background: bg, boxShadow: `0 0 0 5px ${ring}, 0 0 ${36 + 14 * Math.sin((t - a) * 3)}px ${ring}88, ${SHADOW}` }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: fit }} />
      </div>
    </div>
  );
};
const Txt: React.FC<{ t: number; a: number; b: number; x?: number; y: number; size: number; color?: string; children: React.ReactNode; from?: "up" | "pop" | "left" | "right"; w?: number }> = ({ t, a, b, x = W / 2, y, size, color = "#fff", children, from = "pop", w = 1500 }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.5, BOUNCE);
  const tr = from === "up" ? `translateY(${(1 - k) * 60}px)` : from === "left" ? `translateX(${(1 - k) * -500}px)` : from === "right" ? `translateX(${(1 - k) * 500}px)` : `scale(${0.4 + 0.6 * k})`;
  return <div style={{ position: "absolute", left: x - w / 2, width: w, top: y, transform: `translateY(-50%) ${tr}`, opacity: v, textAlign: "center", ...T(size, { color, textShadow: STROKE }) }}>{children}</div>;
};
const Pill: React.FC<{ t: number; a: number; b: number; x?: number; y: number; size?: number; bg?: string; color?: string; children: React.ReactNode; from?: "pop" | "left" | "right" }> = ({ t, a, b, x = W / 2, y, size = 44, bg = "rgba(10,8,16,.9)", color = "#fff", children, from = "pop" }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.45, BOUNCE);
  const tr = from === "left" ? `translateX(${(1 - k) * -700}px)` : from === "right" ? `translateX(${(1 - k) * 700}px)` : `scale(${k})`;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) ${tr}`, opacity: v }}>
      <div style={{ padding: "14px 34px 18px", borderRadius: 22, background: bg, border: `3px solid ${GOLD}66`, boxShadow: SHADOW, whiteSpace: "nowrap", ...T(size, { color }) }}>{children}</div>
    </div>
  );
};
const Stamp: React.FC<{ t: number; at: number; b: number; x?: number; y: number; text: string; color?: string; size?: number; rot?: number }> = ({ t, at, b, x = W / 2, y, text, color = C.red, size = 80, rot = -6 }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = interpolate(t, [at, at + 0.18, at + 0.32], [2.4, 0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${k})`, opacity: v, padding: "8px 34px 14px", border: `8px solid ${color}`, borderRadius: 20, background: "rgba(0,0,0,.55)", whiteSpace: "nowrap", ...T(size, { color, letterSpacing: 2 }) }}>{text}</div>;
};

/** persistent header: show tag + trophy counter */
const Header: React.FC<{ t: number }> = ({ t }) => {
  if (t < 0.4) return null;
  const n = WINS.filter(([, at]) => t >= at).length;
  const last = WINS[n - 1]?.[1] ?? -9;
  const bump = 1 + 0.35 * (1 - p(t, last, last + 0.5));
  const o = p(t, 0.4, 1);
  const ch = [...CHAPTERS].reverse().find(([i]) => t >= PIECES[i][3] - 1.2);
  return (
    <>
      <div style={{ position: "absolute", left: 44, top: 34, display: "flex", alignItems: "center", gap: 16, opacity: o }}>
        <Img src={staticFile("shadowgoty/logo.png")} style={{ height: 64 }} />
        <div style={{ padding: "8px 18px 11px", borderRadius: 14, background: "rgba(10,8,16,.8)", border: `2px solid ${GOLD}88`, ...T(26, { color: GOLD2 }) }}>THE GAME AWARDS 2026{ch ? `  ·  CH ${ch[1]}: ${ch[2]}` : ""}</div>
      </div>
      <div style={{ position: "absolute", right: 44, top: 30, display: "flex", alignItems: "center", gap: 14, padding: "10px 24px 12px", borderRadius: 20, background: "rgba(10,8,16,.85)", border: `3px solid ${GOLD}`, boxShadow: `0 0 ${n ? 30 : 0}px ${GOLD}88`, opacity: o, transform: `scale(${bump})` }}>
        <span style={{ fontSize: 46 }}>🏆</span>
        <span style={T(48, { color: GOLD2, fontVariantNumeric: "tabular-nums" })}>{n}/8</span>
        <span style={T(24, { color: "#bbb" })}>WINS</span>
      </div>
    </>
  );
};

/** chapter card between pieces */
const ChapterCard: React.FC<{ t: number; at: number; n: string; title: string }> = ({ t, at, n, title }) => {
  const a = at - 1.3, b = at + 0.9;
  if (t < a || t > b) return null;
  const k = p(t, a, a + 0.35), o = 1 - p(t, b - 0.35, b, IN);
  const s = p(t, a + 0.15, a + 0.75, BOUNCE);
  return (
    <AbsoluteFill style={{ background: `rgba(6,4,12,${0.82 * k * o})`, alignItems: "center", justifyContent: "center", opacity: o }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 520, height: 6, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`, transform: `scaleX(${k})` }} />
      <div style={{ ...T(46, { color: GOLD, letterSpacing: 14 }), transform: `translateY(${-90 + (1 - s) * -40}px)`, opacity: s }}>CHAPTER {n}</div>
      <div style={{ position: "absolute", ...T(110, { textShadow: STROKE }), transform: `translateY(70px) scale(${0.6 + 0.4 * s})`, opacity: s }}>{title}</div>
    </AbsoluteFill>
  );
};

/** word-by-word captions, 16:9 */
type Pg = { s: number; e: number; w: [string, number][] };
const PAGES: Pg[] = (() => {
  const out: Pg[] = [];
  let cur: [string, number][] = [];
  let lastE = 0;
  ALL_WORDS.forEach(([w, s, e], i) => {
    if (cur.length && (cur.length >= 6 || s - lastE > 0.6 || /[.!?]$/.test(ALL_WORDS[i - 1][0]))) { out.push({ s: cur[0][1], e: lastE + 0.25, w: cur }); cur = []; }
    cur.push([w, s]); lastE = e;
  });
  if (cur.length) out.push({ s: cur[0][1], e: lastE + 0.3, w: cur });
  for (let i = 0; i + 1 < out.length; i++) out[i].e = Math.min(out[i].e, out[i + 1].s);
  return out;
})();
const Captions16: React.FC<{ t: number }> = ({ t }) => {
  const pg = PAGES.find((x) => t >= x.s - 0.05 && t < x.e);
  if (!pg) return null;
  const k = p(t, pg.s - 0.05, pg.s + 0.12, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 160, right: 160, top: 985, transform: `translateY(-50%) scale(${0.9 + 0.1 * k})`, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "6px 14px", opacity: Math.min(1, k * 2) }}>
      {pg.w.map(([w, s], i) => {
        const on = t >= s && t < (pg.w[i + 1]?.[1] ?? pg.e);
        return <span key={i} style={{ padding: "0 12px 5px", borderRadius: 10, background: on ? GOLD : "transparent", ...T(54, { color: on ? "#111" : "#fff", textShadow: on ? "none" : STROKE }) }}>{w}</span>;
      })}
    </div>
  );
};

// ---------- scene widgets ----------
const BigNum: React.FC<{ t: number; a: number; b: number; x: number; y: number; n: number; label: string; color: string }> = ({ t, a, b, x, y, n, label, color }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = pop(t, a);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${k})`, opacity: v, textAlign: "center" }}>
      <div style={T(240, { color, textShadow: `0 0 40px ${color}, ${STROKE}` })}>{n}</div>
      <div style={T(46, { textShadow: STROKE })}>{label}</div>
    </div>
  );
};
const TrophyRain: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  if (t < a || t > b) return null;
  return (
    <>
      {Array.from({ length: 18 }).map((_, i) => {
        const x = ((i * 397) % 1800) + 60, d = (i % 5) * 0.15;
        const y = -120 + (t - a - d) * (520 + (i % 4) * 90);
        if (y < -120 || y > H) return null;
        return <div key={i} style={{ position: "absolute", left: x, top: y, fontSize: 54 + (i % 3) * 16, transform: `rotate(${(t - a) * (i % 2 ? 90 : -90)}deg)`, opacity: 1 - p(t, b - 0.4, b) }}>🏆</div>;
      })}
    </>
  );
};
const Confetti: React.FC<{ t: number; a: number; dur?: number }> = ({ t, a, dur = 2.6 }) => {
  if (t < a || t > a + dur) return null;
  const cols = [GOLD, C.pink, C.purple2, "#fff", C.green];
  return (
    <>
      {Array.from({ length: 60 }).map((_, i) => {
        const x = ((i * 131) % 1900) + 10, d = (i % 7) * 0.05;
        const y = -40 + Math.max(0, t - a - d) * (380 + (i % 5) * 70);
        return <div key={i} style={{ position: "absolute", left: x + Math.sin((t - a) * 4 + i) * 30, top: y, width: 16, height: 26, background: cols[i % 5], transform: `rotate(${(t - a) * 300 + i * 40}deg)`, opacity: 1 - p(t, a + dur - 0.5, a + dur) }} />;
      })}
    </>
  );
};
const Agenda: React.FC<{ t: number; b: number; rows: [number, string][]; x: number; y: number }> = ({ t, b, rows, x, y }) => {
  const v = vis(t, rows[0][0], b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 820, opacity: v }}>
      {rows.map(([at, txt], i) => {
        const on = t >= at;
        const k = p(t, at, at + 0.4, BOUNCE);
        return <div key={i} style={{ marginBottom: 18, padding: "16px 26px 20px", borderRadius: 20, background: "rgba(10,8,16,.86)", borderLeft: `10px solid ${GOLD}`, opacity: on ? 1 : 0, transform: `translateX(${(1 - k) * 600}px)`, boxShadow: SHADOW, ...T(40) }}>{txt}</div>;
      })}
    </div>
  );
};
/** horizontal timeline */
const Timeline: React.FC<{ t: number; a: number; b: number; y: number; nodes: [number, string, string][] }> = ({ t, a, b, y, nodes }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const x0 = 220, x1 = 1700;
  const done = nodes.filter(([at]) => t >= at).length;
  const lastAt = nodes[Math.max(0, done - 1)][0];
  const prog = done === 0 ? 0 : (done - 1 + p(t, lastAt, lastAt + 0.8)) / (nodes.length - 1);
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: W, opacity: v }}>
      <div style={{ position: "absolute", left: x0, width: x1 - x0, top: -6, height: 12, borderRadius: 6, background: "rgba(255,255,255,.2)" }} />
      <div style={{ position: "absolute", left: x0, width: (x1 - x0) * Math.min(1, prog), top: -6, height: 12, borderRadius: 6, background: `linear-gradient(90deg, ${GOLD}, ${C.pink})`, boxShadow: `0 0 20px ${GOLD}` }} />
      {nodes.map(([at, top, bot], i) => {
        const x = x0 + ((x1 - x0) * i) / (nodes.length - 1);
        const on = t >= at;
        const k = on ? pop(t, at) : 0;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: 0, transform: "translate(-50%,-50%)", textAlign: "center" }}>
            <div style={{ width: 54, height: 54, margin: "0 auto", borderRadius: "50%", background: on ? GOLD : "#333", border: "6px solid #fff", boxShadow: on ? `0 0 26px ${GOLD}` : undefined, transform: `scale(${0.7 + 0.5 * k})` }} />
            <div style={{ position: "absolute", left: "50%", top: -110, transform: "translateX(-50%)", whiteSpace: "nowrap", opacity: on ? 1 : 0.35, ...T(44, { color: on ? GOLD2 : "#aaa", textShadow: STROKE }) }}>{top}</div>
            <div style={{ position: "absolute", left: "50%", top: 70, transform: "translateX(-50%)", whiteSpace: "nowrap", opacity: on ? 1 : 0.35, ...T(32, { textShadow: STROKE }) }}>{bot}</div>
          </div>
        );
      })}
    </div>
  );
};
const Counter: React.FC<{ t: number; a: number; b: number; y: number; to: number; label: string }> = ({ t, a, b, y, to, label }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const n = Math.round(to * p(t, a, a + 2.2));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, transform: "translateY(-50%)", textAlign: "center", opacity: v }}>
      <span style={T(170, { color: GOLD, textShadow: `0 0 40px ${GOLD}, ${STROKE}`, fontVariantNumeric: "tabular-nums" })}>{n}</span>
      <span style={T(70, { textShadow: STROKE, marginLeft: 24 })}>{label}</span>
    </div>
  );
};
/** nominations board 3x3 */
const NOMS = ["goty", "dir", "nar", "perf", "music", "audio", "act", "pc", "art"];
const Board: React.FC<{ t: number; a: number; b: number; hi: [number, string][] }> = ({ t, a, b, hi }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const cur = [...hi].reverse().find(([at]) => t >= at)?.[1];
  return (
    <div style={{ position: "absolute", left: 210, top: 220, width: 1500, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 26, opacity: v }}>
      {NOMS.map((k, i) => {
        const at = a + 0.2 + i * 0.22;
        const kk = p(t, at, at + 0.5, BOUNCE);
        const lit = cur === k;
        return (
          <div key={i} style={{ height: 170, borderRadius: 22, background: "#0d0a16", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: lit ? `0 0 0 6px ${GOLD}, 0 0 50px ${GOLD}` : `0 0 0 3px ${GOLD}55, ${SHADOW}`, transform: `perspective(1000px) rotateX(${(1 - kk) * 90}deg) scale(${lit ? 1.06 : cur ? 0.96 : 1})`, opacity: cur && !lit ? 0.55 : 1 }}>
            {k === "art" ? <div style={T(46, { color: "#bbb", textAlign: "center", lineHeight: 1.1 })}>BEST ART<br />DIRECTION</div> : <Img src={staticFile(`shadowaw/${AW[k as keyof typeof AW]}.png`)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />}
          </div>
        );
      })}
    </div>
  );
};
/** jury vs public split */
const VoteBar: React.FC<{ t: number; a: number; b: number; y: number; k: number; k2: number }> = ({ t, a, b, y, k, k2 }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const g1 = p(t, k, k + 1.2), g2 = p(t, k2, k2 + 0.8);
  return (
    <div style={{ position: "absolute", left: 260, top: y, width: 1400, opacity: v, transform: `scale(${pop(t, a)})` }}>
      <div style={{ display: "flex", height: 150, borderRadius: 26, overflow: "hidden", boxShadow: `0 0 0 4px ${GOLD}88, ${SHADOW}`, background: "rgba(10,8,16,.85)" }}>
        <div style={{ width: `${90 * g1}%`, background: `linear-gradient(90deg, ${GOLD}, ${GOLD2})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {g1 > 0.6 && <span style={T(64, { color: "#111" })}>90% JURY ⚖️</span>}
        </div>
        <div style={{ width: `${10 * g2}%`, background: C.purple, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {g2 > 0.6 && <span style={T(44)}>10%</span>}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
        <span style={T(40, { opacity: g1, textShadow: STROKE })}>GAMING MEDIA JURY</span>
        <span style={T(40, { opacity: g2, textShadow: STROKE, color: GOLD2 })}>PUBLIC VOTE 🗳️</span>
      </div>
    </div>
  );
};
/** fan-vote donut */
const Donut: React.FC<{ t: number; a: number; b: number; x: number; y: number }> = ({ t, a, b, x, y }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 1.6);
  return (
    <div style={{ position: "absolute", left: x - 210, top: y - 210, width: 420, height: 420, opacity: v, transform: `scale(${pop(t, a)})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: `conic-gradient(${GOLD} ${k * 360}deg, rgba(255,255,255,.12) 0)` }} />
      <div style={{ position: "absolute", inset: 46, borderRadius: "50%", background: "#0d0a16", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={T(110, { color: GOLD2 })}>{Math.round(k * 100)}%</div>
        <div style={T(40)}>FANS 🗳️</div>
      </div>
    </div>
  );
};
const Bracket: React.FC<{ t: number; a: number; b: number; x: number; y: number; win: number; lock: number }> = ({ t, a, b, x, y, win, lock }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const w = t >= win;
  const slot = (txt: string, good: boolean, d: number) => (
    <div style={{ width: 520, padding: "22px 28px", borderRadius: 20, background: good && w ? C.green : "rgba(10,8,16,.9)", border: `4px solid ${good && w ? "#fff" : GOLD}88`, ...T(48, { color: !good && w ? "#777" : "#fff", textDecoration: !good && w ? "line-through" : undefined }), transform: `translateX(${(1 - pop(t, a + d)) * 600}px)` }}>{txt}</div>
  );
  return (
    <div style={{ position: "absolute", left: x - 300, top: y - 200, width: 600, opacity: v }}>
      <div style={{ ...T(40, { color: GOLD2 }), marginBottom: 16 }}>🏁 FINAL ROUND</div>
      {slot(w ? "GTA 6 ✅ WINNER" : "GTA 6", true, 0)}
      <div style={{ height: 18 }} />
      {slot("THE OTHER FINALISTS", false, 0.15)}
      {t >= lock && !w && <div style={{ marginTop: 22, ...T(44, { color: C.red, textShadow: STROKE }), transform: `scale(${pop(t, lock)})` }}>🔒 VOTING CLOSED</div>}
    </div>
  );
};
/** trophy shelf of the 7 category wins shown in chapter 4 */
const Shelf: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const keys = ["pc", "act", "audio", "music", "nar", "dir", "perf", "goty"];
  return (
    <div style={{ position: "absolute", left: 120, right: 120, top: y, display: "flex", gap: 14, opacity: v }}>
      {keys.map((k) => {
        const at = WINS.find(([q]) => q === k)![1];
        const on = t >= at;
        return (
          <div key={k} style={{ flex: 1, height: 92, borderRadius: 16, background: "#0d0a16", overflow: "hidden", boxShadow: on ? `0 0 0 4px ${GOLD}, 0 0 26px ${GOLD}` : "0 0 0 2px #444", opacity: on ? 1 : 0.35, transform: `scale(${on ? 0.9 + 0.1 * pop(t, at) : 0.92})` }}>
            <Img src={staticFile(`shadowaw/${AW[k as keyof typeof AW]}.png`)} style={{ width: "100%", height: "100%", objectFit: "contain", filter: on ? undefined : "grayscale(1)" }} />
          </div>
        );
      })}
    </div>
  );
};
const Wave: React.FC<{ t: number; a: number; b: number; y: number; eq?: boolean }> = ({ t, a, b, y, eq }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, height: 180, display: "flex", alignItems: eq ? "flex-end" : "center", justifyContent: "center", gap: 10, opacity: v }}>
      {Array.from({ length: 36 }).map((_, i) => {
        const h = 20 + 150 * Math.abs(Math.sin(t * (eq ? 5 : 9) + i * 0.6) * Math.cos(t * 3 + i * 0.25));
        return <div key={i} style={{ width: 18, height: h * p(t, a, a + 0.5), borderRadius: 9, background: i % 2 ? GOLD : C.pink, boxShadow: `0 0 12px ${GOLD}88` }} />;
      })}
    </div>
  );
};
/** framed award-show clip with its own audio */
const ClipFrame: React.FC<{ t: number; a: number; b: number; src: string; ratio: number; label: string }> = ({ t, a, b, src, ratio, label }) => {
  const v = vis(t, a, b, 0.4);
  if (v <= 0) return null;
  const h = 840, w = h * ratio;
  const k = p(t, a, a + 0.6, BOUNCE);
  return (
    <AbsoluteFill style={{ opacity: v }}>
      <AbsoluteFill style={{ background: "rgba(5,3,10,.7)" }} />
      <div style={{ position: "absolute", left: (W - w) / 2, top: 110, width: w, height: h, borderRadius: 26, overflow: "hidden", boxShadow: `0 0 0 6px ${GOLD}, 0 0 60px ${GOLD}88, ${SHADOW}`, transform: `scale(${0.8 + 0.2 * k})` }}>
        <OffthreadVideo src={staticFile(src)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ position: "absolute", left: (W - w) / 2 - 330, top: 150, width: 300, textAlign: "right", ...T(34, { color: GOLD2, textShadow: STROKE }) }}>▶ {label}</div>
    </AbsoluteFill>
  );
};
/** 16:9 subscribe card */
const Sub: React.FC<{ t: number; at: number; tap: number }> = ({ t, at, tap }) => {
  if (t < at) return null;
  return (
    <div style={{ position: "absolute", left: W / 2, top: 520, transform: "translate(-50%,-50%)", display: "flex", alignItems: "center", gap: 40, opacity: p(t, at, at + 0.3) }}>
      <div style={{ width: 230, height: 230, borderRadius: 34, overflow: "hidden", border: `5px solid ${C.purple2}`, boxShadow: `0 0 ${40 + 20 * Math.sin(t * 4)}px rgba(181,108,255,.8), ${SHADOW}`, transform: `scale(${pop(t, at)}) rotate(${(1 - pop(t, at)) * -20}deg)` }}>
        <Img src={staticFile("shadow2/logo.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, transform: `scale(${pop(t, at + 0.3)})` }}>
        <div style={T(64, { textShadow: STROKE })}>Shadow GTA Plays</div>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ padding: "18px 50px", borderRadius: 60, background: t >= tap ? "#2A2A30" : "#FF0033", boxShadow: SHADOW, ...T(46) }}>{t >= tap ? "Subscribed ✓" : "Subscribe"}</div>
          <div style={{ fontSize: 66, opacity: t >= tap ? 1 : 0, transform: `rotate(${Math.sin(Math.max(0, t - tap) * 22) * 18 * (1 - p(t, tap, tap + 0.8))}deg)` }}>🔔</div>
        </div>
      </div>
    </div>
  );
};
const Split: React.FC<{ t: number; a: number; b2: number; b: number }> = ({ t, a, b2, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const side = (yr: string, game: string, wins: string, goty: boolean, at: number, dir: number, img: string) => {
    const k = p(t, at, at + 0.5, BOUNCE);
    return (
      <div style={{ width: 760, padding: "26px 30px", borderRadius: 26, background: "rgba(10,8,16,.9)", border: `5px solid ${goty ? C.green : C.red}`, boxShadow: `0 0 40px ${goty ? C.green : C.red}88`, opacity: t >= at ? 1 : 0, transform: `translateX(${(1 - k) * dir * 700}px)`, display: "flex", gap: 26, alignItems: "center" }}>
        <div style={{ width: 230, height: 200, borderRadius: 18, overflow: "hidden", flexShrink: 0 }}><Img src={staticFile(img)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
        <div>
          <div style={T(36, { color: GOLD2 })}>{yr}</div>
          <div style={T(44, { marginTop: 4 })}>{game}</div>
          <div style={T(38, { marginTop: 10, color: "#ddd" })}>{wins}</div>
          <div style={T(44, { marginTop: 8, color: goty ? C.green : C.red })}>GOTY {goty ? "✅" : "❌"}</div>
        </div>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", gap: 60, opacity: v }}>
      {side("2018", "RED DEAD REDEMPTION 2", "🏆 4 WINS", false, a, -1, "shadowgoty/rstar.png")}
      {side("2026", "GTA 6", "🏆 8 WINS", true, b2, 1, "shadowaw/art.png")}
    </div>
  );
};
const RecordBars: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const bar = (label: string, n: number, col: string, d: number) => {
    const k = p(t, a + d, a + d + 1.2);
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 26 }}>
        <div style={{ width: 520, textAlign: "right", ...T(40, { textShadow: STROKE }) }}>{label}</div>
        <div style={{ width: 900, height: 90, borderRadius: 18, background: "rgba(255,255,255,.08)" }}>
          <div style={{ width: `${(n / 8) * 100 * k}%`, height: "100%", borderRadius: 18, background: col, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 24px", boxSizing: "border-box", ...T(56, { color: "#111" }) }}>{Math.round(n * k)}</div>
        </div>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", opacity: v }}>
      <div style={T(44, { color: GOLD2, textShadow: STROKE })}>🏆 MOST WINS IN ONE NIGHT</div>
      {bar("THE LAST OF US PART II (2020)", 7, "#9aa3b5", 0.2)}
      {bar("GTA 6 (2026)", 8, GOLD, 0.7)}
    </div>
  );
};

// ---------- main ----------
export const AwardsDoc: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const a = (x: number) => G("a", x), bb = (x: number) => G("b", x), c = (x: number) => G("c", x);
  const d = (x: number) => G("d", x), e = (x: number) => G("e", x), ff = (x: number) => G("f", x);
  const P = (i: number) => PC(i);
  const subAt = c(54.34), tapT = c(55.54) + 0.4;

  const SFX: [number, string, number][] = [
    [0.4, "impact", 0.1], [a(8.72), "whoosh", 0.08], [a(9.74), "pop", 0.08], [a(12.0), "boom", 0.09],
    ...CHAPTERS.map(([i]) => [PIECES[i][3] - 1.25, "whoosh", 0.09] as [number, string, number]),
    ...CHAPTERS.map(([i]) => [PIECES[i][3] - 1.0, "impact", 0.07] as [number, string, number]),
    ...WINS.map(([, at]) => [at, "ding", 0.09] as [number, string, number]),
    [a(28.48), "pop", 0.07], [a(36.84), "pop", 0.07], [a(44.5), "pop", 0.07], [a(53.82), "pop", 0.07],
    [a(63.06), "boom", 0.07], [a(85.02), "tick", 0.12], [GOTY_REVEAL + 0.1, "boom", 0.08],
    [c(11.98), "boom", 0.07], [c(25.06), "whoosh", 0.07], [c(31.56), "whoosh", 0.07],
    [subAt, "pop", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const END = AW_DOC_DURATION;

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {Array.from({ length: NSHOTS }).map((_, i) => (
        <Sequence key={i} from={f(i * STEP)} durationInFrames={f(STEP) + 1}><Bg i={i} /></Sequence>
      ))}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(40,25,0,.15), rgba(0,0,0,.6) 100%)" }} />

      {/* ===== INTRO ===== */}
      <Txt t={t} a={0.6} b={a(8.6)} y={330} size={60} color={GOLD2} from="up">DECEMBER 10, 2026</Txt>
      <Txt t={t} a={a(2.2)} b={a(8.6)} y={440} size={110}>THE GAME AWARDS</Txt>
      <Txt t={t} a={a(3.4)} b={a(8.6)} y={640} size={180}>🏆</Txt>
      <Pill t={t} a={a(4.4)} b={a(8.6)} y={820} size={46} bg={C.purple}>MORE TROPHIES THAN ANY GAME IN HISTORY</Pill>
      <Card t={t} a={a(8.72)} b={P(0).end + 0.4} x={560} y={500} w={560} ratio={1.15} src="shadowaw/art.png" mode="drop" />
      <BigNum t={t} a={a(9.74)} b={a(16.1)} x={1150} y={480} n={9} label="NOMINATIONS" color="#fff" />
      <BigNum t={t} a={a(12.0)} b={a(16.1)} x={1530} y={480} n={8} label="WINS" color={GOLD} />
      <TrophyRain t={t} a={a(12.0)} b={a(15.4)} />
      <Agenda t={t} b={P(0).end + 0.4} x={960} y={250} rows={[[a(16.26), "🛣️  THE ROAD TO THE SHOW"], [a(17.48), "🗳️  THE FAN VOTE"], [a(18.42), "🏆  EVERY SINGLE AWARD"], [a(19.9), "👑  THE GAME OF THE YEAR MOMENT"], [a(21.6), "⭐  WHY IT MATTERS TO ROCKSTAR"]]} />

      {/* ===== CH1 road ===== */}
      <Counter t={t} a={a(32.48)} b={a(38.8)} y={330} to={13} label="YEARS OF WAITING" />
      <Pill t={t} a={a(38.94)} b={a(47.3)} y={330} size={56} bg={C.red}>🔴 TRAILER 1 · YOUTUBE RECORD IN 24 HOURS</Pill>
      <Card t={t} a={a(47.46)} b={a(53.7)} x={W / 2} y={320} w={330} ratio={1.34} src="shadowgoty/logo.png" fit="contain" mode="zoom" ring={C.pink} bg="rgba(10,8,16,.85)" />
      <Pill t={t} a={a(48.2)} b={a(53.7)} x={1420} y={320} size={42} from="right">🌴 VICE CITY · JASON & LUCIA</Pill>
      <Txt t={t} a={a(53.82)} b={P(1).end + 0.4} y={330} size={84} color={GOLD2}>CAN GTA 6 WIN GOTY? 🤔</Txt>
      <Timeline t={t} a={P(1).at} b={P(1).end + 0.4} y={660} nodes={[[a(28.48), "2013", "GTA V RELEASES"], [a(36.84), "2023", "TRAILER 1"], [a(44.5), "NOV 2026", "GTA 6 LAUNCHES"], [a(53.82), "DEC 10", "THE GAME AWARDS"]]} />

      {/* ===== CH2 nominations ===== */}
      <Board t={t} a={a(57.6)} b={P(2).end + 0.25} hi={[[a(64.66), "goty"], [a(67.98), "perf"]]} />
      <Pill t={t} a={a(63.06)} b={a(67.9)} y={160} size={46} bg={GOLD} color="#111">9 NOMINATIONS</Pill>
      <Pill t={t} a={a(70.36)} b={P(2).end + 0.25} y={160} size={42} bg={C.red}>LUCIA VS STARS FROM RESIDENT EVIL & 007 FIRST LIGHT</Pill>

      {/* D: GOTY rivals + jury split */}
      <Txt t={t} a={P(3).at} b={d(11.5)} y={150} size={58} color={GOLD2}>GAME OF THE YEAR NOMINEES</Txt>
      {([["n1", 2.64, "007 FIRST LIGHT"], ["n2", 4.4, "CONTROL RESONANT"], ["n3", 1.44, "GTA VI"], ["n4", 5.76, "PHANTOM BLADE ZERO"], ["n5", 7.2, "RESIDENT EVIL REQUIEM"], ["n6", 9.04, "ZELDA: OCARINA OF TIME"]] as [string, number, string][]).map(([k, s0, lab], i) => (
        <React.Fragment key={k}>
          <Card t={t} a={d(s0)} b={d(11.5)} x={560 + (i % 3) * 400} y={i < 3 ? 350 : 700} w={250} ratio={1} src={`awdoc/${k}.jpg`} mode={(["drop", "flip", "zoom", "slideL", "drop", "slideR"] as const)[i]} ring={k === "n3" ? GOLD : "rgba(255,255,255,.55)"} />
          <Txt t={t} a={d(s0) + 0.2} b={d(11.5)} x={560 + (i % 3) * 400} y={i < 3 ? 505 : 855} size={26} color={k === "n3" ? GOLD2 : "#fff"} w={390}>{lab}</Txt>
        </React.Fragment>
      ))}
      <Txt t={t} a={d(11.68)} b={P(3).end + 0.3} y={250} size={64}>WHO PICKS THE WINNERS?</Txt>
      <VoteBar t={t} a={d(13.5)} b={P(3).end + 0.3} y={480} k={d(14.16)} k2={d(17.44)} />

      {/* ===== CH3 players' voice ===== */}
      <Card t={t} a={P(4).at} b={P(4).end + 0.4} x={560} y={330} w={700} ratio={2.69} src="shadowaw/a_pc.png" fit="contain" bg="#0d0a16" mode="slideL" />
      <Txt t={t} a={a(77.76)} b={P(4).end + 0.4} x={560} y={560} size={46} w={800}>100% VOTED BY FANS</Txt>
      <Stamp t={t} at={a(79.64)} b={a(83.8)} x={560} y={720} text="NO JUDGES ⚖️" color={C.red} size={70} />
      <Txt t={t} a={a(80.8)} b={a(83.8)} x={560} y={840} size={44} color={GOLD2} w={800}>JUST YOU 👆</Txt>
      <Donut t={t} a={a(77.76)} b={a(83.8)} x={1360} y={460} />
      <Bracket t={t} a={a(83.92)} b={P(4).end + 0.4} x={1360} y={460} lock={a(85.02)} win={a(90.88)} />
      <Stamp t={t} at={a(88.6)} b={a(90.8)} x={560} y={760} text="SPOILER…" color={GOLD} size={64} />
      <Confetti t={t} a={a(90.88)} />

      {/* ===== CH4 wins ===== */}
      <Pill t={t} a={a(96.96)} b={a(98.1)} y={420} size={56} bg={GOLD} color="#111">LET'S COUNT THEM 👇</Pill>
      {([["act", 98.18, 105.1], ["audio", 105.2, 112.9], ["music", 113.02, 118.9], ["nar", 118.98, 125.6], ["dir", 125.94, 130.4]] as [keyof typeof AW, number, number][]).map(([k, s0, e0], i) => (
        <Card key={k} t={t} a={a(s0)} b={a(e0)} x={W / 2} y={250} w={760} ratio={3.1} src={`shadowaw/${AW[k]}.png`} fit="contain" bg="#0d0a16" mode={i % 2 ? "slideR" : "slideL"} />
      ))}
      <Card t={t} a={a(100.4)} b={a(105.1)} x={W / 2} y={560} w={330} ratio={1.15} src="shadowaw/art.png" mode="zoom" ring={C.orange} />
      <Pill t={t} a={a(101.22)} b={a(105.1)} x={480} y={560} size={42} from="left">💰 HEISTS</Pill>
      <Pill t={t} a={a(102.2)} b={a(105.1)} x={1440} y={500} size={42} from="right">🚓 CHASES</Pill>
      <Pill t={t} a={a(103.2)} b={a(105.1)} x={1440} y={620} size={42} from="right">🌴 LEONIDA</Pill>
      <Wave t={t} a={a(106.4)} b={a(112.9)} y={440} />
      <Pill t={t} a={a(106.98)} b={a(112.9)} y={700} size={42}>🚗 ENGINES · 🔫 GUNFIRE · 🏙️ VICE CITY STREETS</Pill>
      <Wave t={t} a={a(114.0)} b={a(118.9)} y={420} eq />
      <Pill t={t} a={a(115.36)} b={a(118.9)} y={700} size={42} bg={C.purple}>📻 RADIO STATIONS · 🎵 SOUNDTRACK</Pill>
      <Card t={t} a={a(119.6)} b={a(125.6)} x={560} y={600} w={640} ratio={16 / 9} src="awdoc/jl_art.jpg" mode="flip" ring={C.pink} />
      <Txt t={t} a={a(120.2)} b={a(125.6)} x={1380} y={560} size={90} w={820}>JASON <span style={{ display: "inline-block", transform: `scale(${1 + 0.15 * Math.abs(Math.sin(t * 6))})` }}>❤️</span> LUCIA</Txt>
      <Pill t={t} a={a(122.24)} b={a(125.6)} x={1380} y={720} size={36} bg={C.red}>TWO CRIMINALS IN LOVE · A CROOKED WORLD</Pill>
      <Txt t={t} a={a(127.0)} b={a(130.4)} y={540} size={150}>🎬</Txt>
      <Pill t={t} a={a(127.44)} b={a(130.4)} y={700} size={42}>HOW ROCKSTAR PULLED IT ALL TOGETHER</Pill>
      <Txt t={t} a={a(130.54)} b={a(131.75)} y={420} size={90} color={GOLD2}>AND THEN…</Txt>
      <Card t={t} a={a(131.82)} b={P(7).end + 0.3} x={W / 2} y={340} w={820} ratio={2.67} src="shadowaw/a_perf.png" fit="contain" bg="#0d0a16" mode="zoom" />
      <Shelf t={t} a={P(5).at + 0.1} b={P(5).end + 0.3} y={810} />
      <Shelf t={t} a={P(7).at} b={P(7).end + 0.4} y={810} />
      <Txt t={t} a={P(5).at + 0.2} b={a(96.9)} y={420} size={86} color={GOLD2}>7 MORE TROPHIES 🏆</Txt>

      {/* E: Niko cameo */}
      <Txt t={t} a={P(6).at} b={e(10.1)} x={1390} y={250} size={60} color={GOLD2} w={1000}>ONE MORE SURPRISE…</Txt>
      <Card t={t} a={e(2.64)} b={e(10.1)} x={600} y={500} w={520} ratio={700 / 775} src="nikodoc/niko6_big.jpg" mode="drop" ring={C.red} />
      <Txt t={t} a={e(5.6)} b={e(10.1)} x={1390} y={400} size={86} w={1000}>NIKO BELLIC</Txt>
      <Pill t={t} a={e(6.56)} b={e(10.1)} x={1390} y={520} size={40} bg={C.purple}>THE GTA IV LEGEND RETURNS</Pill>
      <Card t={t} a={e(6.56)} b={e(10.1)} x={1390} y={700} w={230} ratio={1} src="nikodoc/niko4.jpg" mode="flip" />
      <Stamp t={t} at={e(9.04)} b={e(10.1)} x={600} y={820} text="SAME VOICE 🎙️" color={GOLD} size={52} />
      <Card t={t} a={e(10.24)} b={P(6).end + 0.3} x={600} y={500} w={560} ratio={1.12} src="shadowgoty/team.png" mode="slideL" />
      <Pill t={t} a={e(10.24)} b={P(6).end + 0.3} x={1390} y={340} size={44}>🎤 ROB NELSON</Pill>
      <Txt t={t} a={e(11.2)} b={P(6).end + 0.3} x={1390} y={450} size={40} w={900}>ROCKSTAR HEAD OF PRODUCTION</Txt>
      <Txt t={t} a={e(14.08)} b={P(6).end + 0.3} x={1390} y={610} size={68} color={GOLD2} w={900}>"VERY ORGANICALLY"</Txt>
      <Pill t={t} a={e(14.4)} b={P(6).end + 0.3} x={1390} y={760} size={36} bg={C.red}>ON HOW THE NIKO CAMEO CAME ABOUT</Pill>

      {/* ===== CH5 Lucia ===== */}
      <Card t={t} a={P(8).at} b={P(8).end + 0.3} x={560} y={480} w={480} ratio={0.84} src="shadowtga26/trophy.png" mode="slideL" />
      <Txt t={t} a={a(136.7)} b={P(8).end + 0.3} x={1260} y={330} size={76} color={GOLD2} w={1100}>MANNI L. PEREZ</Txt>
      <Txt t={t} a={a(137.6)} b={P(8).end + 0.3} x={1260} y={420} size={44} w={1100}>AS LUCIA CAMINOS</Txt>
      <Stamp t={t} at={a(139.58)} b={P(8).end + 0.3} x={1260} y={560} text="BEST PERFORMANCE 🏆" color={GOLD} size={62} />
      <Pill t={t} a={a(141.5)} b={P(8).end + 0.3} x={1260} y={720} size={36} bg={C.red}>BEAT STARS FROM RESIDENT EVIL & 007 FIRST LIGHT</Pill>
      <Pill t={t} a={a(145.22)} b={P(8).end + 0.3} x={1260} y={830} size={42} bg={GOLD} color="#111">▶ HERE'S THE MOMENT</Pill>

      {/* clip 1 */}
      <Sequence from={f(CLIP1.at)} durationInFrames={f(CLIP1.end - CLIP1.at)}><ClipFrame t={t} a={CLIP1.at} b={CLIP1.end} src="shadowtga26/clip.mp4" ratio={1440 / 1148} label="BEST PERFORMANCE" /></Sequence>

      {/* B0 */}
      <Card t={t} a={P(10).at - 0.2} b={P(10).end + 0.4} x={W / 2} y={470} w={420} ratio={0.84} src="shadowtga26/trophy.png" mode="zoom" />
      <Stamp t={t} at={bb(2.4)} b={P(10).end + 0.4} y={760} text="OFFICIALLY AWARD-WINNING" color={GOLD} size={62} />

      {/* ===== CH6 GOTY ===== */}
      <Card t={t} a={P(11).at} b={P(11).end + 0.3} x={640} y={480} w={700} ratio={1.29} src="shadowgoty/stage.png" mode="flip" />
      <Card t={t} a={bb(6.37)} b={P(11).end + 0.3} x={1380} y={360} w={760} ratio={2.61} src="shadowaw/a_goty.png" fit="contain" bg="#0d0a16" mode="slideR" />
      <Txt t={t} a={bb(8.74)} b={P(11).end + 0.3} x={1380} y={620} size={90} color={GOLD2} w={900}>THE BIG ONE 👑</Txt>
      <Pill t={t} a={bb(9.9)} b={P(11).end + 0.3} x={1380} y={780} size={44} bg={GOLD} color="#111">▶ WATCH</Pill>

      {/* clip 2 */}
      <Sequence from={f(CLIP2.at)} durationInFrames={f(CLIP2.end - CLIP2.at)}><ClipFrame t={t} a={CLIP2.at} b={CLIP2.end} src="shadowgoty/clip.mp4" ratio={1440 / 1286} label="GAME OF THE YEAR" /></Sequence>
      <Confetti t={t} a={GOTY_REVEAL + 0.1} dur={3.5} />

      {/* C0 */}
      <Card t={t} a={P(13).at} b={P(13).end + 0.4} x={620} y={480} w={620} ratio={1.12} src="shadowgoty/team.png" mode="slideL" />
      <Pill t={t} a={c(0.3)} b={P(13).end + 0.4} x={1330} y={330} size={46}>🎤 ROB NELSON · ROCKSTAR</Pill>
      <Txt t={t} a={c(1.2)} b={P(13).end + 0.4} x={1330} y={430} size={32} w={900}>PRODUCER · CO-STUDIO HEAD, ROCKSTAR NORTH</Txt>
      <Txt t={t} a={c(5.92)} b={P(13).end + 0.4} x={1330} y={560} size={70} color={GOLD2} w={900}>13 YEARS…</Txt>
      <Stamp t={t} at={c(7.6)} b={P(13).end + 0.4} x={1330} y={700} text="PAID OFF ✅" color={C.green} size={70} />

      {/* ===== CH7 record ===== */}
      <Txt t={t} a={c(11.98)} b={c(18.2)} y={330} size={220} color={GOLD}>8/9</Txt>
      <Txt t={t} a={c(12.6)} b={c(18.2)} y={520} size={56}>WINS / NOMINATIONS</Txt>
      <Pill t={t} a={c(14.56)} b={c(18.2)} y={700} size={48} bg={C.purple}>🏆 MOST EVER AT THE GAME AWARDS</Pill>
      <RecordBars t={t} a={c(18.56)} b={c(24.9)} y={300} />
      <Split t={t} a={c(25.06)} b2={c(31.56)} b={P(16).end + 0.4} />
      <Pill t={t} a={c(22.14)} b={c(24.9)} y={720} size={44} bg={C.red}>FOR ROCKSTAR, IT'S PERSONAL</Pill>

      {/* F: the one loss */}
      <Txt t={t} a={P(15).at} b={P(15).end + 0.3} y={340} size={80} color={GOLD2}>THE ONLY LOSS</Txt>
      <Stamp t={t} at={ff(1.76)} b={P(15).end + 0.3} y={560} text="BEST ART DIRECTION ❌" color={C.red} size={72} />

      {/* ===== CH8 next ===== */}
      <Pill t={t} a={c(36.62)} b={c(44.2)} x={640} y={400} size={50} from="left">🔧 MORE UPDATES</Pill>
      <Pill t={t} a={c(40.38)} b={c(44.2)} x={1280} y={400} size={50} from="right" bg={C.purple}>🌐 GTA 6 ONLINE?</Pill>
      <Txt t={t} a={c(44.34)} b={c(48.9)} y={360} size={70} color={GOLD2}>THE MOST AWARDED GAME</Txt>
      <Txt t={t} a={c(45.2)} b={c(48.9)} y={470} size={70}>IN GAME AWARDS HISTORY 🏆</Txt>
      <Card t={t} a={c(45.6)} b={c(48.9)} x={W / 2} y={720} w={460} ratio={16 / 9} src="awdoc/gta6_art.jpg" mode="zoom" />
      <Pill t={t} a={c(49.0)} b={c(54.2)} y={330} size={50} bg={GOLD} color="#111">WHICH AWARD DID IT DESERVE MOST?</Pill>
      <Pill t={t} a={c(50.92)} b={c(54.2)} y={480} size={50} bg={C.purple}>WHICH ONE SHOULD IT HAVE WON? 🤔</Pill>
      <Txt t={t} a={c(53.04)} b={c(54.2)} y={640} size={64}>COMMENT 👇</Txt>
      <Sub t={t} at={subAt} tap={tapT} />
      {t >= VO_END - 0.2 && <Txt t={t} a={VO_END - 0.2} b={END + 1} y={820} size={46} color={GOLD2}>SEE YOU IN THE NEXT ONE 👋</Txt>}

      {CHAPTERS.map(([i, n, title]) => <ChapterCard key={n} t={t} at={PIECES[i][3]} n={n} title={title} />)}
      <Header t={t} />
      <Captions16 t={t} />

      {PIECES.filter(([q]) => !q.startsWith("clip")).map(([q, from, to, at], i) => (
        <Sequence key={i} from={f(at)} durationInFrames={f(to - from) + 2}>
          <Audio src={staticFile(`awdoc/vo_${q}.wav`)} startFrom={f(from)} />
        </Sequence>
      ))}
      <Sequence from={f(CLIP1.at)} durationInFrames={f(CLIP1.end - CLIP1.at)}><Audio src={staticFile("shadowtga26/clip.mp4")} /></Sequence>
      <Sequence from={f(CLIP2.at)} durationInFrames={f(CLIP2.end - CLIP2.at)}><Audio src={staticFile("shadowgoty/clip.mp4")} /></Sequence>
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
