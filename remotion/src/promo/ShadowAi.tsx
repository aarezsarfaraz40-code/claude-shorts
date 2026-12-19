/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): Epic exec says AI could make GTA 6 in months vs Take-Two's "clones don't sell".
 * NO people pictures (owner's request) — names go only in the description/tags; on screen we use job titles.
 * New bits: 🤖 vs ⭐ split hook, fake terminal "build" racing to 100%, years-vs-months bars,
 * ⬅️/➡️ quote arrows, "GTA" clone-glitch echo, AI-usage meter that drains to 0%, two-button vote outro.
 * Mike VO (sped 1.15x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AI_WORDS } from "./shadowAiWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, IN, SHADOW, Stamp, Subscribe, T, TR, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const AI_DURATION = 41.3;
const SRC: ["f" | "t", number][] = [["t", 138], ["f", 226.5], ["t", 92], ["f", 344.5], ["t", 18], ["f", 430.5], ["t", 124], ["f", 512.5], ["t", 42], ["f", 150.5], ["f", 286.5], ["f", 600.5]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.5, s));
const PAGES = makePages(AI_WORDS);
const S = (x: number) => x / 1.15; // VO raw time -> sped time
const CLAIM = S(5.68), CEO = S(14.0), DEC = S(17.2), ZEL = S(20.4), Q1 = S(25.6), Q2 = S(27.68), CL1 = S(30.08), CL2 = S(31.52), SELL = S(33.28), ZERO = S(35.36), VOTE = S(40.28);

/** hook: robot vs star split */
const Versus: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.5, BOUNCE);
  const side = (emoji: string, label: string, col: string, dir: number) => (
    <div style={{ width: 400, height: 460, borderRadius: 34, background: `linear-gradient(160deg, ${col}, rgba(10,8,16,.9))`, border: "6px solid #fff", boxShadow: `0 0 40px ${col}, ${SHADOW}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, transform: `translateX(${(1 - k) * dir * 700}px) rotate(${dir * -3}deg)` }}>
      <div style={{ fontSize: 190, transform: `translateY(${Math.sin(t * 3 + dir) * 10}px)` }}>{emoji}</div>
      <div style={T(56, { textShadow: "0 4px 0 #000" })}>{label}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", alignItems: "center", gap: 40, opacity: v }}>
      {side("🤖", "AI", C.blue, -1)}
      {side("⭐", "ROCKSTAR", C.orange, 1)}
      <div style={{ position: "absolute", width: 150, height: 150, borderRadius: "50%", background: C.red, border: "6px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, a + 0.5)}) rotate(${Math.sin(t * 6) * 6}deg)`, ...T(70) }}>VS</div>
    </div>
  );
};

/** terminal "building" GTA 6 */
const Terminal: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const cmd = "> build gta6 --agents=MAX";
  const typed = cmd.slice(0, Math.floor(p(t, a + 0.2, a + 1.4, (z) => z) * cmd.length));
  const prog = p(t, a + 1.6, a + 5.6, (z) => z);
  const lines = [["AI AGENTS", "∞"], ["HARDWARE", "MAX"], ["ETA", "\"A FEW MONTHS\""]];
  return (
    <div style={{ position: "absolute", left: 100, right: 100, top: 560, borderRadius: 24, overflow: "hidden", background: "#0b0f14", border: "4px solid #2a3442", boxShadow: `0 0 40px rgba(37,99,235,.5), ${SHADOW}`, opacity: v, transform: `scale(${0.6 + 0.4 * p(t, a, a + 0.4, BOUNCE)})` }}>
      <div style={{ height: 54, background: "#1a222d", display: "flex", alignItems: "center", gap: 12, paddingLeft: 22 }}>
        {[C.red, C.yellow, C.green].map((c) => <div key={c} style={{ width: 20, height: 20, borderRadius: "50%", background: c }} />)}
        <div style={T(24, { color: "#7d8a9c", marginLeft: 16 })}>ai_studio.exe</div>
      </div>
      <div style={{ padding: "26px 34px 34px", fontFamily: "monospace" }}>
        <div style={T(40, { color: "#5BF58C", fontFamily: "monospace" })}>{typed}<span style={{ opacity: Math.floor(t * 3) % 2 }}>▌</span></div>
        {lines.map(([l, r], i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", marginTop: 18, opacity: p(t, a + 1.6 + i * 0.5, a + 1.8 + i * 0.5), ...T(36, { color: "#cfd8e3" }) }}><span>{l}</span><span style={{ color: C.yellow }}>{r}</span></div>
        ))}
        <div style={{ marginTop: 26, height: 44, borderRadius: 10, background: "#1a222d", overflow: "hidden", position: "relative" }}>
          <div style={{ width: `${prog * 100}%`, height: "100%", background: `linear-gradient(90deg, ${C.blue}, ${C.purple2})` }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...T(28) }}>BUILDING GTA 6… {Math.round(prog * 100)}%</div>
        </div>
      </div>
    </div>
  );
};

/** years vs months bars */
const Bars: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const row = (label: string, val: string, w: number, col: string, d: number) => {
    const k = p(t, a + d, a + d + 1.0);
    return (
      <div style={{ marginBottom: 46 }}>
        <div style={T(40, { textShadow: "0 4px 0 #000", marginBottom: 12 })}>{label}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: w * k, height: 80, borderRadius: 16, background: col, border: "4px solid #fff", boxShadow: SHADOW }} />
          <div style={{ opacity: p(t, a + d + 0.8, a + d + 1.0), whiteSpace: "nowrap", ...T(48, { color: col, textShadow: "0 4px 0 #000" }) }}>{val}</div>
        </div>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: 110, right: 110, top: 620, opacity: v }}>
      {row("⭐ ROCKSTAR", "10+ YEARS", 480, C.orange, 0.1)}
      {row("🤖 THE AI CLAIM", "MONTHS?", 70, C.blue, 0.7)}
    </div>
  );
};

/** quote line with a pointing arrow */
const Quote: React.FC<{ t: number; at: number; b: number; y: number; text: string; arrow: "⬅️" | "➡️"; col: string }> = ({ t, at, b, y, text, arrow, col }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.45, BOUNCE);
  const nudge = Math.sin((t - at) * 6) * 14 * (arrow === "⬅️" ? -1 : 1);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: v, transform: `translateX(${(1 - k) * (arrow === "⬅️" ? 700 : -700)}px)` }}>
      {arrow === "⬅️" && <div style={{ fontSize: 80, transform: `translateX(${nudge}px)` }}>⬅️</div>}
      <div style={{ padding: "16px 30px 20px", borderRadius: 22, background: "rgba(10,8,16,.92)", borderLeft: `12px solid ${col}`, boxShadow: SHADOW, ...T(50) }}>{text}</div>
      {arrow === "➡️" && <div style={{ fontSize: 80, transform: `translateX(${nudge}px)` }}>➡️</div>}
    </div>
  );
};

/** "GTA" with clone echoes */
const Clone: React.FC<{ t: number; a: number; cl: number; b: number }> = ({ t, a, cl, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const n = t < cl ? 0 : Math.min(4, Math.floor((t - cl) * 8) + 1);
  const cols = [C.pink, C.blue, C.green, C.purple2];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 820, height: 260, display: "flex", justifyContent: "center", opacity: v }}>
      {[...Array(n)].map((_, i) => {
        const off = (i + 1) * 46 * (i % 2 ? -1 : 1);
        return <div key={i} style={{ position: "absolute", transform: `translate(${off}px, ${(i + 1) * 14}px)`, opacity: 0.5 - i * 0.08, ...T(230, { color: cols[i], letterSpacing: 6 }) }}>GTA</div>;
      })}
      <div style={{ position: "relative", transform: `scale(${pop(t, a)})`, ...T(230, { color: "#fff", letterSpacing: 6, textShadow: `0 0 40px ${C.orange}, 0 8px 0 #000` }) }}>GTA</div>
    </div>
  );
};

/** AI usage meter draining to 0% */
const Meter: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const val = 100 * (1 - p(t, a + 0.6, S(38.16), IN));
  return (
    <div style={{ position: "absolute", left: 150, right: 150, top: 640, opacity: v, transform: `scale(${pop(t, a)})` }}>
      <div style={T(40, { textAlign: "center", marginBottom: 20, textShadow: "0 4px 0 #000" })}>🤖 GENERATIVE AI IN GTA 6</div>
      <div style={{ height: 100, borderRadius: 50, background: "rgba(0,0,0,.65)", border: "5px solid #fff", overflow: "hidden", position: "relative", boxShadow: SHADOW }}>
        <div style={{ width: `${val}%`, height: "100%", background: `linear-gradient(90deg, ${C.green}, ${C.yellow}, ${C.red})` }} />
      </div>
      <div style={T(140, { textAlign: "center", marginTop: 20, color: val < 1 ? C.yellow : "#fff", textShadow: "0 8px 0 #000" })}>{Math.round(val)}%</div>
    </div>
  );
};

const Vote: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", gap: 30, opacity: v }}>
      {[["🤖 AI", C.blue], ["⭐ ROCKSTAR", C.orange]].map(([s, c], i) => <div key={i} style={{ padding: "18px 40px 22px", borderRadius: 26, background: c, boxShadow: `0 0 0 5px #fff, ${SHADOW}`, transform: `translateY(-50%) scale(${pop(t, at + 0.1 + i * 0.15)}) rotate(${(i ? 4 : -4) * Math.sin((t - at) * 3)}deg)`, ...T(58) }}>{s}</div>)}
    </div>
  );
};

export const ShadowAi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 38.4, subAt = 38.5, tapT = 39.8;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.06] as [number, string, number]),
    [0.1, "impact", 0.1], [0.6, "boom", 0.07],
    [CLAIM, "glitch", 0.06], [CLAIM + 0.3, "tick", 0.08], [CLAIM + 0.7, "tick", 0.08], [CLAIM + 1.1, "tick", 0.08], [CLAIM + 5.6, "ding", 0.08],
    [CEO + 0.9, "pop", 0.08], [DEC, "riser", 0.05], [DEC + 1.1, "impact", 0.08],
    [ZEL, "whoosh", 0.08], [Q1, "swish_short", 0.08], [Q2, "swish_short", 0.08], [CL1, "pop", 0.08], [CL2, "glitch", 0.07], [SELL, "impact", 0.12],
    [ZERO, "riser", 0.05], [S(38.16), "boom", 0.1], [VOTE, "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : AI_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.5), rgba(0,0,0,.15) 55%, rgba(0,0,0,.5))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={CLAIM} y={420} size={66} text="AI COULD MAKE GTA 6 IN A FEW MONTHS?" hl={["AI", "MONTHS?"]} />
      <Versus t={t} a={0.3} b={CLAIM} />
      <Chip t={t} at={S(4.4)} b={CLAIM} y={1150} bg={C.red} size={44} from="pop">🎮 SAYS AN EPIC GAMES BOSS</Chip>

      {/* the claim */}
      <Chip t={t} at={CLAIM} b={DEC} y={420} bg={C.blue} size={50} from="left">🗣️ EPIC GAMES COO</Chip>
      <Terminal t={t} a={CLAIM + 0.1} b={DEC} />
      <Chip t={t} at={CEO + 0.9} b={DEC} y={1200} bg={C.green} size={44} from="right">✅ EPIC CEO: "IT'S TRUE!"</Chip>

      {/* decade */}
      <Title t={t} at={DEC} b={ZEL} y={440} size={70} text="REALITY CHECK" hl={["REALITY"]} />
      <Bars t={t} a={DEC + 0.1} b={ZEL} />

      {/* Take-Two quote */}
      <Chip t={t} at={ZEL} b={ZERO} y={330} bg={C.orange} size={44} from="pop">💬 TAKE-TWO CEO</Chip>
      <Title t={t} at={ZEL + 0.2} b={Q1} y={700} size={76} text="ON AI IN GAMES:" hl={["AI"]} />
      <Quote t={t} at={Q1} b={CL1} y={560} text="DATASETS LOOK BACKWARD" arrow="⬅️" col={C.red} />
      <Quote t={t} at={Q2} b={CL1} y={720} text="CREATIVITY LOOKS FORWARD" arrow="➡️" col={C.green} />
      <Title t={t} at={CL1} b={ZERO} y={460} size={62} text="IT WON'T BE GTA…" hl={["WON'T"]} />
      <Clone t={t} a={CL1} cl={CL2} b={ZERO} />
      <Chip t={t} at={CL2} b={ZERO} y={1150} bg={C.purple} size={48} from="pop">🧬 JUST A CLONE OF GTA</Chip>
      <Stamp t={t} at={SELL} b={ZERO} y={1290} text="CLONES DON'T SELL" color={C.red} size={66} rot={-6} />

      {/* zero */}
      <Meter t={t} a={ZERO} b={VOTE} />
      <Chip t={t} at={S(38.92)} b={VOTE} y={1200} bg={C.orange} size={42} from="pop">⭐ ROCKSTAR'S GAME IS HANDCRAFTED</Chip>

      {/* vote */}
      <Title t={t} at={VOTE} b={stop} y={600} size={76} text="WHO'S RIGHT?" hl={["RIGHT?"]} />
      <Vote t={t} at={VOTE + 0.5} b={stop} y={820} />
      <Chip t={t} at={S(43.2)} b={stop} y={1000} bg={C.purple} size={44} from="pop">💬 COMMENT BELOW</Chip>

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowai/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
