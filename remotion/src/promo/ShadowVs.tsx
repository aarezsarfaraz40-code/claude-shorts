/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): GTA 5 vs GTA 6, fan scorecard (20–2).
 * Pictures = the owner's "GTA 5 vs GTA 6" post: the two header halves + each category picture cropped on their own
 * (no titles / tags / handles).
 * New bits: live scoreboard at the top, VS split slam, ticking category checklists, "GTA 6 WINS" ribbon, 20–2 final slam.
 * Mike VO (1.0x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { VS_WORDS } from "./shadowVsWords";
import { BG_SOFT, BOUNCE, C, Captions, CardMode, Chip, CutFlash, F, Gameplay, ImgCard, Poll, SHADOW, Stamp, Subscribe, T, TR, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const VS_DURATION = 40.4;
const SRC: ["f" | "t", number][] = [["f", 210.5], ["t", 138], ["f", 480.5], ["t", 42], ["f", 36.5], ["t", 92], ["f", 560.5], ["t", 124], ["f", 270.5], ["t", 18], ["f", 640.5], ["f", 120.5]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.4, s));
const PAGES = makePages(VS_WORDS);

type Cat = { a: number; b: number; win: number; name: string; src: string; col: string; mode: CardMode; items: string[]; ticks: number[] };
const CATS: Cat[] = [
  { a: 6.24, b: 11.8, win: 8.24, name: "STORY & MISSIONS", src: "shadowvs/story.png", col: C.pink, mode: "flip", items: ["Best story", "Jason & Lucia", "Story pacing", "Mission freedom", "Side missions"], ticks: [8.4, 8.96, 10.24, 11.04, 11.3] },
  { a: 11.84, b: 17.4, win: 13.6, name: "WORLD & ACTIVITIES", src: "shadowvs/world.png", col: C.green, mode: "swing", items: ["Open world", "Side activities", "Hunting & fishing", "Scale", "Graphics & details"], ticks: [13.9, 14.2, 14.4, 15.84, 16.56] },
  { a: 17.44, b: 23.16, win: 22.08, name: "ACTION & CRIME", src: "shadowvs/action.png", col: C.orange, mode: "glitch", items: ["Gunplay", "Movement", "Wanted system", "Robberies", "Heists"], ticks: [18.56, 19.28, 20.16, 20.6, 20.96] },
  { a: 23.2, b: 26.36, win: 25.04, name: "ECONOMY & EXTRAS", src: "shadowvs/econ.png", col: C.purple2, mode: "unfold", items: ["Spend money", "Make money", "Economy balance", "Soundtrack", "Minigames"], ticks: [24.0, 24.2, 24.4, 24.6, 24.8] },
];
const G5 = 26.4, FINAL = 33.36, ASK = 35.6;

/** live score at the top */
const Board: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, CATS[0].a, ASK);
  if (v <= 0) return null;
  const six = CATS.filter((c) => t >= c.win).length * 5;
  const five = (t >= 30.24 ? 1 : 0) + (t >= 32.24 ? 1 : 0);
  const lastSix = [...CATS].reverse().find((c) => t >= c.win)?.win ?? -9;
  const lastFive = t >= 32.24 ? 32.24 : t >= 30.24 ? 30.24 : -9;
  const box = (label: string, n: number, bg: string, bump: number) => (
    <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "10px 24px 14px", borderRadius: 22, background: bg, boxShadow: SHADOW }}>
      <div style={T(32, { whiteSpace: "nowrap" })}>{label}</div>
      <div style={T(64, { transform: `scale(${1 + 0.35 * (1 - p(t, bump, bump + 0.4))})`, minWidth: 70, textAlign: "center" })}>{n}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 205, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, opacity: v }}>
      {box("GTA 5", five, "#2a2233", lastFive)}
      <div style={T(40, { textShadow: "0 4px 0 #000" })}>–</div>
      {box("GTA 6", six, C.pink, lastSix)}
    </div>
  );
};

/** two halves slam together with a VS badge */
const Split: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k1 = p(t, a, a + 0.55, BOUNCE), k2 = p(t, a + 1.2, a + 1.75, BOUNCE);
  const card = (src: string, k: number, side: number, col: string, top: number) => (
    <div style={{ position: "absolute", left: 90, width: 900, height: 900 / 2.7, top, transform: `translateX(${(1 - k) * side * 1100}px) rotate(${side * -2 + Math.sin(t * 1.5 + side) * 1.2}deg)`, borderRadius: 28, overflow: "hidden", boxShadow: `0 0 0 6px #fff, 0 0 40px ${col}, ${SHADOW}` }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, opacity: v }}>
      {card("shadowvs/gta5.png", k1, -1, "#888", 470)}
      {card("shadowvs/gta6.png", k2, 1, C.pink, 870)}
      <div style={{ position: "absolute", left: 540 - 85, top: 775, width: 170, height: 170, borderRadius: "50%", background: C.yellow, border: "8px solid #fff", boxShadow: SHADOW, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, a + 0.95)}) rotate(${Math.sin(t * 5) * 8}deg)`, ...T(78, { color: "#111" }) }}>VS</div>
    </div>
  );
};

/** five check rows, tick as each is said */
const Checks: React.FC<{ t: number; c: Cat }> = ({ t, c }) => {
  const v = vis(t, c.a + 0.3, c.b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 150, right: 150, top: 880, display: "flex", flexDirection: "column", gap: 12, opacity: v }}>
      {c.items.map((s, i) => {
        const at = c.a + 0.35 + i * 0.1;
        const k = p(t, at, at + 0.4, BOUNCE);
        const on = t >= c.ticks[i];
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, padding: "8px 20px 10px", borderRadius: 18, background: on ? "rgba(10,8,16,.92)" : "rgba(10,8,16,.6)", borderLeft: `12px solid ${on ? c.col : "#555"}`, transform: `translateX(${(1 - k) * (i % 2 ? 900 : -900)}px)` }}>
            <div style={{ width: 46, height: 46, borderRadius: 12, background: on ? C.green : "rgba(255,255,255,.15)", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${on ? pop(t, c.ticks[i]) : 1})`, ...T(34) }}>{on ? "✓" : ""}</div>
            <div style={T(40, { whiteSpace: "nowrap", opacity: on ? 1 : 0.7 })}>{s}</div>
          </div>
        );
      })}
    </div>
  );
};

/** ribbon across the category card */
const Ribbon: React.FC<{ t: number; at: number; b: number; col: string }> = ({ t, at, b, col }) => {
  const v = vis(t, at, b, 0.15);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.3);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 720, display: "flex", justifyContent: "center", opacity: v }}>
      <div style={{ padding: "8px 40px 12px", background: col, border: "5px solid #fff", borderRadius: 14, boxShadow: SHADOW, transform: `rotate(-4deg) scaleX(${k})`, ...T(52, { whiteSpace: "nowrap" }) }}>GTA 6 WINS ✓</div>
    </div>
  );
};

/** 20 – 2 slam */
const Final: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const n20 = Math.round(20 * p(t, a + 1.1, a + 1.5)), k = p(t, a + 1.1, a + 1.4);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: v }}>
      <div style={T(48, { letterSpacing: 6, textShadow: "0 4px 0 #000" })}>FINAL SCORE</div>
      <div style={{ display: "flex", alignItems: "center", gap: 30, transform: `scale(${2 - k}) rotate(${(1 - k) * -8}deg)`, opacity: Math.max(0.15, k) }}>
        <div style={{ textAlign: "center" }}><div style={{ fontSize: 90, transform: `translateY(${Math.sin(t * 5) * 6}px)` }}>👑</div><div style={T(190, { color: C.pink, textShadow: "0 8px 0 #000" })}>{n20}</div><div style={T(40)}>GTA 6</div></div>
        <div style={T(120, { textShadow: "0 6px 0 #000" })}>–</div>
        <div style={{ textAlign: "center", marginTop: 100 }}><div style={T(190, { color: "#bbb", textShadow: "0 8px 0 #000" })}>2</div><div style={T(40)}>GTA 5</div></div>
      </div>
    </div>
  );
};

export const ShadowVs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 37.55, subAt = 37.65, tapT = 38.95;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.06] as [number, string, number]),
    [0.2, "swish_long", 0.08], [0.7, "impact", 0.08], [1.4, "impact", 0.08], [1.15, "boom", 0.05], [4.08, "pop", 0.07],
    ...CATS.map((c) => [c.a, "whoosh", 0.07] as [number, string, number]),
    ...CATS.flatMap((c) => c.ticks.map((x) => [x, "tick", 0.09] as [number, string, number])),
    ...CATS.map((c) => [c.win, "ding", 0.07] as [number, string, number]),
    [G5, "whoosh", 0.07], [30.24, "pop", 0.08], [32.24, "pop", 0.08], [FINAL + 1.1, "impact", 0.09], [FINAL + 1.3, "bell", 0.07],
    [ASK, "pop", 0.08], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : VS_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={CATS[0].a} y={360} size={86} text="GTA 5 VS GTA 6" hl={["VS"]} />
      <Split t={t} a={0.3} b={CATS[0].a} />
      <Chip t={t} at={4.08} b={CATS[0].a} y={1330} bg={C.purple} size={42} from="pop">🗳️ FAN SCORECARD · 22 CATEGORIES</Chip>

      {/* categories */}
      <Board t={t} />
      {CATS.map((c, i) => (
        <React.Fragment key={i}>
          <Title t={t} at={c.a} b={c.b} y={355} size={62} text={c.name} hl={[c.name.split(" ")[0]]} />
          <ImgCard t={t} a={c.a + 0.05} b={c.b} src={c.src} top={450} w={900} ratio={4.12} accent={c.col} mode={c.mode} />
          <Ribbon t={t} at={c.win} b={c.b} col={c.col} />
          <Checks t={t} c={c} />
        </React.Fragment>
      ))}

      {/* where GTA 5 wins */}
      <Title t={t} at={G5} b={FINAL} y={360} size={66} text="WHERE GTA 5 STILL WINS" hl={["GTA", "5"]} />
      <ImgCard t={t} a={G5 + 0.1} b={FINAL} src="shadowvs/gta5.png" top={470} w={900} ratio={2.75} accent="#9ca3af" mode="drop" />
      <Stamp t={t} at={29.2} b={FINAL} y={900} text="ONLY 2" color={C.red} size={72} rot={-5} />
      <Chip t={t} at={30.24} b={FINAL} y={1060} bg="#3b3346" size={46} from="left">🏠 POST-STORY SAFEHOUSES</Chip>
      <Chip t={t} at={32.24} b={FINAL} y={1170} bg="#3b3346" size={46} from="right">🏢 BUYING PROPERTIES</Chip>

      {/* final */}
      <Final t={t} a={FINAL} b={ASK} />

      {/* ask */}
      <Title t={t} at={ASK} b={stop} y={620} size={84} text="DO YOU AGREE? 👇" hl={["AGREE?"]} />
      <Poll t={t} at={35.9} b={stop} y={880} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowvs/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
