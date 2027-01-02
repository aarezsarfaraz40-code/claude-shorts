/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 5 Chapter 4 things that can cost you a lot (per guides).
 * Classic Shadow edit: full-screen GTA 6 gameplay; each tip's OWN picture is cropped separately from the
 * owner's reference (never the whole infographic). New bits: draining money bar, KILL vs SPARE choice
 * buttons, call countdown ring, cash counter, code typed on a keypad readout, numbered recap tiles.
 * Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CH4T_WORDS } from "./shadowCh4tWords";
import { BOUNCE, C, Captions, Chip, CutFlash, Dots, F, Gameplay, ImgCard, SHADOW, STROKE, Stamp, Subscribe, T, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const CH4T_DURATION = 39.3;
const SRC = [28.5, 71.5, 98.5, 1316.5, 213.5, 228.5, 259.5, 266.5, 288.5, 318.5, 333.5, 363.5, 408.5, 523.5, 543.5, 588.5];
const SHOTS = SRC.map((s, i) => F(i * 2.45, s));
const PAGES = makePages(CH4T_WORDS);
const R = 1.52;
const TIPS = [
  { a: 5.8, b: 13.28, src: "shadowch4t/felipe.png", accent: C.red },
  { a: 13.3, b: 18.98, src: "shadowch4t/shayna.png", accent: C.orange },
  { a: 19.0, b: 22.58, src: "shadowch4t/safe.png", accent: C.pink },
  { a: 22.6, b: 28.08, src: "shadowch4t/gunstore.png", accent: C.yellow },
  { a: 28.1, b: 32.5, src: "shadowch4t/keypad.png", accent: C.green },
];

/** money bar drains to zero: one wrong move */
const Drain: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at + 1.4, at + 3.2);
  const amt = Math.round(25000 * (1 - k) / 50) * 50;
  return (
    <div style={{ position: "absolute", left: 120, right: 120, top: y, opacity: v, transform: `scale(${pop(t, at)})` }}>
      <div style={{ ...T(110, { textAlign: "center", color: k > 0.98 ? C.red : C.green, textShadow: STROKE, fontVariantNumeric: "tabular-nums" }), transform: k > 0.98 ? `translateX(${Math.sin(t * 60) * 8}px)` : undefined }}>${amt.toLocaleString("en-US")}</div>
      <div style={{ marginTop: 18, height: 54, borderRadius: 27, background: "rgba(10,8,16,.85)", border: "5px solid #fff", overflow: "hidden", boxShadow: SHADOW }}>
        <div style={{ width: `${(1 - k) * 100}%`, height: "100%", background: `linear-gradient(90deg, ${C.red}, ${C.green})` }} />
      </div>
    </div>
  );
};

/** two choice buttons, the money one glows */
const Choice: React.FC<{ t: number; at: number; at2: number; b: number; y: number }> = ({ t, at, at2, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const row = (on: number, emoji: string, label: string, val: string, col: string, i: number) => (
    <div style={{ display: "flex", alignItems: "center", gap: 18, transform: `translateX(${(1 - p(t, on, on + 0.45, BOUNCE)) * (i ? 900 : -900)}px)`, opacity: t >= on - 0.05 ? 1 : 0 }}>
      <div style={{ padding: "12px 26px 16px", borderRadius: 22, background: col, border: "5px solid #fff", boxShadow: `0 0 ${24 + 10 * Math.sin(t * 6)}px ${col}, ${SHADOW}`, ...T(50) }}>{emoji} {label}</div>
      <div style={T(58, { textShadow: STROKE, color: i ? "#fff" : C.yellow })}>= {val}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", gap: 26, opacity: v }}>
      {row(at, "🔫", "KILL", "$20,000", C.red, 0)}
      {row(at2, "🤝", "SPARE", "🚗 ~$2,450", C.blue, 1)}
    </div>
  );
};

/** phone call countdown ring; turns red, "GONE" */
const CallTimer: React.FC<{ t: number; at: number; b: number; y: number; gone: number }> = ({ t, at, b, y, gone }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at + 0.3, gone);
  const r = 90, c = 2 * Math.PI * r;
  const col = k > 0.7 ? C.red : C.green;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 30, opacity: v, transform: "translateY(-50%)" }}>
      <div style={{ position: "relative", width: 220, height: 220, transform: `scale(${pop(t, at)})` }}>
        <svg width={220} height={220} style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}>
          <circle cx={110} cy={110} r={r} stroke="rgba(10,8,16,.85)" strokeWidth={26} fill="rgba(10,8,16,.7)" />
          <circle cx={110} cy={110} r={r} stroke={col} strokeWidth={20} fill="none" strokeDasharray={c} strokeDashoffset={c * k} strokeLinecap="round" />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 96, transform: `rotate(${t < gone ? Math.sin(t * 40) * 12 : 0}deg)` }}>{t < gone ? "📞" : "❌"}</div>
      </div>
      <div style={{ padding: "10px 26px 16px", borderRadius: 22, background: col, border: "5px solid #fff", boxShadow: SHADOW, transform: `scale(${pop(t, at + 0.2)})`, ...T(56) }}>{t < gone ? "GO NOW!" : "PICKUP GONE"}</div>
    </div>
  );
};

/** cash counter 0 -> 25,000 */
const Cash: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at, at + 1.1);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v, transform: "translateY(-50%)" }}>
      <div style={{ padding: "10px 34px 16px", borderRadius: 26, background: C.green, border: "6px solid #fff", boxShadow: `0 0 34px ${C.green}, ${SHADOW}`, transform: `scale(${pop(t, at) * (1 + 0.08 * Math.sin(k * Math.PI))}) rotate(-3deg)`, ...T(86, { fontVariantNumeric: "tabular-nums" }) }}>💰 UP TO ${(Math.round(k * 25000 / 100) * 100).toLocaleString("en-US")}</div>
    </div>
  );
};

/** our own keypad readout typing the code */
const CodeType: React.FC<{ t: number; at: number; b: number; y: number; code: string; step: number }> = ({ t, at, b, y, code, step }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const n = Math.max(0, Math.min(code.length, Math.floor((t - at) / step) + 1));
  const ok = n === code.length && t > at + step * code.length + 0.2;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v, transform: "translateY(-50%)" }}>
      <div style={{ display: "flex", gap: 14, padding: "18px 26px", borderRadius: 26, background: "#1C2A1C", border: `6px solid ${ok ? C.green : "#fff"}`, boxShadow: `0 0 ${ok ? 40 : 10}px ${C.green}, ${SHADOW}`, transform: `scale(${pop(t, at)})` }}>
        {code.split("").map((d, i) => (
          <div key={i} style={{ width: 110, height: 140, borderRadius: 16, background: "#9BC59B", display: "flex", alignItems: "center", justifyContent: "center", ...T(104, { color: "#0E2A0E", fontVariantNumeric: "tabular-nums" }), transform: i === n - 1 && !ok ? `scale(${1 + 0.15 * (1 - p(t, at + i * step, at + i * step + 0.2))})` : undefined }}>{i < n ? d : "–"}</div>
        ))}
      </div>
    </div>
  );
};

export const ShadowCh4Tips: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 36.6, tapT = 37.8;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.3, "pop", 0.08], [1.6, "riser", 0.05], [3.35, "boom", 0.1], [4.6, "pop", 0.08],
    ...TIPS.map((x) => [x.a, "ding", 0.08] as [number, string, number]),
    [8.0, "impact", 0.09], [10.13, "pop", 0.09], [14.4, "pop", 0.08], [15.0, "tick", 0.08], [15.6, "tick", 0.08], [16.2, "tick", 0.08], [16.8, "tick", 0.08], [17.98, "glitch", 0.09],
    [20.19, "pop", 0.08], [21.3, "pop", 0.08], [23.58, "pop", 0.08], [25.5, "pop", 0.08], [26.51, "ding", 0.09],
    [29.18, "pop", 0.08], [30.7, "tick", 0.12], [31.1, "tick", 0.12], [31.5, "tick", 0.12], [31.9, "tick", 0.12], [32.3, "bell", 0.08],
    [32.53, "impact", 0.1], [34.36, "pop", 0.08], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const cardTop = 470;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : CH4T_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((s) => s.at)} />

      {/* 0-5.8 hook */}
      <Title t={t} at={0.1} b={5.75} y={330} size={84} text="ONE WRONG MOVE ❌" hl={["WRONG"]} />
      <Chip t={t} at={0.6} b={5.75} y={470} bg={C.pink} size={50} from="pop">CHAPTER 4 · GTA 6</Chip>
      <Drain t={t} at={0.4} b={5.75} y={640} />
      <Chip t={t} at={4.6} b={5.75} y={1060} bg="rgba(10,8,16,.92)" size={44} from="right">📖 WHAT THE GUIDES SAY</Chip>

      {/* tips */}
      <Dots t={t} items={TIPS} y={255} />
      {TIPS.map((x, i) => (
        <ImgCard key={i} t={t} a={x.a} b={x.b} src={x.src} top={cardTop} w={720} ratio={R} accent={x.accent}
          mode={(["swing", "drop", "zoom", "flip", "unfold"] as const)[i]} />
      ))}

      {/* 1 Felipe */}
      <Title t={t} at={6.7} b={13.28} y={410} size={66} text="KILL OR SPARE? 🤔" hl={["KILL", "SPARE?"]} />
      <Choice t={t} at={8.0} at2={10.13} b={13.28} y={980} />

      {/* 2 Shayna */}
      <Title t={t} at={14.4} b={18.98} y={410} size={64} text="SHAYNA CALLS? GO!" hl={["GO!"]} />
      <CallTimer t={t} at={14.6} b={18.98} y={1090} gone={17.98} />

      {/* 3 Mansion safes */}
      <Title t={t} at={20.19} b={22.58} y={410} size={64} text="2 SAFES UPSTAIRS" hl={["2"]} />
      <Chip t={t} at={20.19} b={22.58} y={1000} bg={C.pink} size={52} from="left">🔐 SAFE #1</Chip>
      <Chip t={t} at={20.6} b={22.58} y={1110} bg={C.purple} size={52} from="right">🔐 SAFE #2</Chip>
      <Chip t={t} at={21.3} b={22.58} y={1220} bg="rgba(10,8,16,.92)" size={48} from="pop">🏠 AT THE MANSION</Chip>

      {/* 4 Lucia's prologue gun store */}
      <Title t={t} at={23.58} b={28.08} y={410} size={64} text="PROLOGUE STORE 🔁" hl={["PROLOGUE"]} />
      <Chip t={t} at={25.5} b={28.08} y={990} bg={C.orange} size={52} from="pop">🔁 ROB IT AGAIN</Chip>
      <Cash t={t} at={26.51} b={28.08} y={1140} />

      {/* 5 safe codes */}
      <Title t={t} at={29.18} b={32.5} y={410} size={64} text="SAVE THE CODES 📝" hl={["CODES"]} />
      <CodeType t={t} at={30.7} b={32.5} y={1090} code="0300" step={0.4} />

      {/* outro */}
      <Stamp t={t} at={32.53} b={34.3} y={860} text="DON'T RUSH CH.4 ⚠" color={C.red} size={80} />
      <Title t={t} at={34.36} b={36.55} y={600} size={68} text="WHICH ONE DID YOU MISS? 👇" hl={["MISS?"]} />
      <Thumbs t={t} items={TIPS} a={34.4} b={36.55} top={740} numbered />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={36.55} />
      <Audio src={staticFile("shadowch4t/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
