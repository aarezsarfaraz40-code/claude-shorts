/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 6 secret GTA 6 fighting moves (PS5 inputs).
 * Pictures = the owner's move pictures, each cropped on its own (no header / handles / watermark).
 * New bits: fighting-game HUD (enemy health bar drains on every input, K.O.! burst), arcade input display,
 * impact shake on the card, "MOVE x/6" round banner.
 * Mike VO (sped 1.15x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FIGHT_WORDS } from "./shadowFightWords";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, Chip, CutFlash, F, Gameplay, ImgCard, ListItem, SHADOW, STROKE, Subscribe, T, TR, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const FIGHT_DURATION = 41.6;
const SRC: ["f" | "t", number][] = [["t", 3], ["f", 1205.5], ["t", 33], ["f", 1285.5], ["t", 57], ["f", 1365.5], ["t", 86], ["f", 1445.5], ["t", 112], ["f", 1525.5], ["t", 142], ["f", 1000.5]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.5, s));
const PAGES = makePages(FIGHT_WORDS);

type In = { k: string; at: number; kind: "pill" | "sq" | "run" | "stick"; note?: string };
type Move = { name: string; src: string; accent: string; mode: CardMode; ins: In[]; ko: number };
const MOVES: Move[] = [
  { name: "GERMAN SUPLEX", src: "f1", accent: C.yellow, mode: "drop", ins: [{ k: "R2", at: 6.62, kind: "pill", note: "GRAB BEHIND" }, { k: "L↓", at: 7.86, kind: "stick", note: "PULL BACK" }], ko: 8.6 },
  { name: "ROCK BOTTOM", src: "f2", accent: C.orange, mode: "zoom", ins: [{ k: "R2", at: 11.46, kind: "pill", note: "GRAB" }, { k: "□", at: 12.5, kind: "sq", note: "ATTACK" }], ko: 13.4 },
  { name: "BODY SLAM", src: "f3", accent: C.red, mode: "swing", ins: [{ k: "R2", at: 16.7, kind: "pill", note: "GRAB" }, { k: "□", at: 17.48, kind: "sq", note: "ATTACK" }], ko: 18.9 },
  { name: "DROPKICK", src: "f4", accent: C.blue, mode: "glitch", ins: [{ k: "🏃", at: 21.6, kind: "run", note: "SPRINT" }, { k: "□", at: 22.96, kind: "sq", note: "ATTACK" }], ko: 23.2 },
  { name: "SPEAR", src: "f5", accent: C.pink, mode: "flip", ins: [{ k: "🏃", at: 25.36, kind: "run", note: "SPRINT" }, { k: "□", at: 26.2, kind: "sq", note: "ATTACK" }], ko: 27.3 },
  { name: "SLEEPER HOLD", src: "f6", accent: C.purple2, mode: "unfold", ins: [{ k: "R2", at: 30.96, kind: "pill", note: "GRAB BEHIND" }, { k: "□", at: 31.92, kind: "sq", note: "HOLD = CHOKE" }], ko: 33.2 },
];
const SEC = [3.66, 9.28, 14.54, 19.94, 23.76, 27.86, 33.74, 36.64];

/** enemy health bar that drains with each input of the current move */
const HUD: React.FC<{ t: number; i: number; a: number; b: number }> = ({ t, i, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const mv = MOVES[i];
  const hits = mv.ins.filter((x) => t >= x.at).length + (t >= mv.ko ? 1 : 0);
  const hp = Math.max(0, 1 - hits / (mv.ins.length + 1));
  const last = Math.max(a, ...mv.ins.filter((x) => t >= x.at).map((x) => x.at), t >= mv.ko ? mv.ko : -1);
  const shake = t - last < 0.25 ? Math.sin((t - last) * 90) * 10 : 0;
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: 250, opacity: v, transform: `translateX(${shake}px)` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 8 }}>
        <div style={T(34, { color: C.yellow, textShadow: STROKE })}>MOVE {i + 1}/6</div>
        <div style={T(30, { textShadow: STROKE })}>ENEMY</div>
      </div>
      <div style={{ height: 40, borderRadius: 10, background: "#3a0a12", border: "4px solid #fff", overflow: "hidden", boxShadow: SHADOW, transform: "skewX(-14deg)" }}>
        <div style={{ height: "100%", width: `${hp * 100}%`, marginLeft: `${(1 - hp) * 100}%`, background: hp > 0.5 ? "linear-gradient(90deg,#16A34A,#7CFC6B)" : hp > 0 ? `linear-gradient(90deg,${C.orange},${C.yellow})` : "transparent", transition: "none" }} />
      </div>
    </div>
  );
};

/** arcade input display: buttons slide in from the right, flash on press */
const Inputs: React.FC<{ t: number; a: number; b: number; y: number; ins: In[]; accent: string }> = ({ t, a, b, y, ins, accent }) => {
  const v = vis(t, a + 0.3, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "flex-start", gap: 30, opacity: v }}>
      {ins.map((x, i) => {
        const on = t >= x.at - 0.12;
        const k = on ? p(t, x.at - 0.12, x.at + 0.25, BOUNCE) : 0;
        const flash = t >= x.at && t < x.at + 0.2;
        const btn: React.CSSProperties = x.kind === "pill" ? { padding: "14px 30px", borderRadius: 22, background: "#fff", ...T(60, { color: "#111" }) }
          : x.kind === "sq" ? { width: 120, height: 120, borderRadius: "50%", background: "#1d1a26", border: "6px solid #fff", display: "flex", alignItems: "center", justifyContent: "center" }
          : x.kind === "run" ? { width: 120, height: 120, borderRadius: "50%", background: C.green, border: "6px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64 }
          : { width: 120, height: 120, borderRadius: "50%", background: "#2b2735", border: "6px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", ...T(42) };
        return (
          <React.Fragment key={i}>
            {i > 0 && <div style={{ marginTop: 34, opacity: on ? 1 : 0.2, ...T(64, { color: C.yellow, textShadow: STROKE }) }}>+</div>}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: on ? 1 : 0.15, transform: `translateX(${(1 - k) * 300}px) scale(${flash ? 0.85 : 1})` }}>
              <div style={{ ...btn, boxShadow: on ? `0 0 ${flash ? 50 : 24}px ${accent}, ${SHADOW}` : SHADOW }}>
                {x.kind === "sq" ? <div style={{ width: 54, height: 54, border: "9px solid #FF7EC8", borderRadius: 6 }} /> : x.k}
              </div>
              <div style={{ padding: "4px 14px 6px", borderRadius: 12, background: "rgba(10,8,16,.9)", ...T(28) }}>{x.note}</div>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

const KO: React.FC<{ t: number; at: number; b: number }> = ({ t, at, b }) => {
  const v = vis(t, at, Math.min(b, at + 1.0), 0.12);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.3, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", opacity: v, pointerEvents: "none" }}>
      <div style={{ transform: `scale(${2.2 - 1.2 * k}) rotate(-8deg)`, ...T(180, { color: C.yellow, WebkitTextStroke: "8px #000", textShadow: `0 0 40px ${C.red}, 0 10px 0 #000` }) }}>K.O.!</div>
    </div>
  );
};

export const ShadowFight: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 38.6, subAt = 38.7, tapT = 39.9;
  const LIST: ListItem[] = MOVES.map((m, i) => ({ a: SEC[i], b: SEC[i + 1], src: `shadowfight/${m.src}.png`, accent: m.accent }));
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.12], [1.2, "boom", 0.08],
    ...SEC.slice(0, 6).map((x) => [x, "bell", 0.06] as [number, string, number]),
    ...MOVES.flatMap((m) => [...m.ins.map((x) => [x.at, "tick", 0.12] as [number, string, number]), [m.ko, "impact", 0.11] as [number, string, number]]),
    [SEC[6], "pop", 0.08], [SEC[7], "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : FIGHT_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={SEC[0]} y={360} size={80} text="6 SECRET FIGHTING MOVES" hl={["FIGHTING"]} />
      <ImgCard t={t} a={0.4} b={SEC[0]} src="shadowfight/f1.png" top={620} w={900} ratio={2.65} accent={C.yellow} mode="glitch" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1000, display: "flex", justifyContent: "center", opacity: vis(t, 1.2, SEC[0]) }}>
        <div style={{ transform: `scale(${pop(t, 1.2)}) rotate(-6deg)`, ...T(120, { color: C.yellow, WebkitTextStroke: "6px #000", textShadow: `0 0 30px ${C.red}` }) }}>FIGHT!</div>
      </div>

      {MOVES.map((m, i) => {
        const a = SEC[i], b = SEC[i + 1];
        return (
          <React.Fragment key={i}>
            <HUD t={t} i={i} a={a} b={b} />
            <Title t={t} at={a} b={b} y={420} size={70} text={m.name} hl={[m.name.split(" ").slice(-1)[0]]} />
            <ImgCard t={t} a={a} b={b} src={`shadowfight/${m.src}.png`} top={510} w={920} ratio={2.65} accent={m.accent} mode={m.mode} />
            <KO t={t} at={m.ko} b={b} />
            <Inputs t={t} a={a} b={b} y={930} ins={m.ins} accent={m.accent} />
          </React.Fragment>
        );
      })}

      {/* pro tip */}
      <Title t={t} at={SEC[6]} b={SEC[7]} y={560} size={70} text="PRO TIP 💡" hl={["TIP"]} />
      <Chip t={t} at={34.44} b={SEC[7]} y={820} bg={C.green} size={50} from="pop">🏟️ FIGHT IN OPEN AREAS</Chip>
      <Chip t={t} at={35.54} b={SEC[7]} y={940} bg="rgba(10,8,16,.92)" size={46} from="right">= SMOOTHER MOVES</Chip>

      {/* outro */}
      <Title t={t} at={SEC[7]} b={stop} y={540} size={60} text="WHICH ONE ARE YOU TRYING FIRST?" hl={["FIRST?"]} />
      <Thumbs t={t} items={LIST} a={SEC[7]} b={stop} top={720} numbered />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowfight/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
