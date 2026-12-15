/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): Capri's dark secret (6-step hidden side story → legendary shotgun).
 * Pictures = the owner's step pictures, each cropped on its own (no header / handles).
 * New bits: drawn mission path (line draws between 6 icon nodes), TIP vs TAKE choice buttons,
 * status stamps (ARRESTED / ESCAPED), glowing legendary-loot reveal.
 * Mike VO (sped 1.12x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CAPRI_WORDS } from "./shadowCapriWords";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, Chip, CutFlash, F, Gameplay, ImgCard, ListItem, SHADOW, STROKE, Stamp, Subscribe, T, TR, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const CAPRI_DURATION = 41.1;
const SRC: ["f" | "t", number][] = [["t", 20], ["f", 186.5], ["t", 48], ["f", 266.5], ["t", 75], ["f", 346.5], ["t", 104], ["f", 426.5], ["t", 136], ["f", 506.5], ["t", 158], ["f", 586.5]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.5, s));
const PAGES = makePages(CAPRI_WORDS);

type Step = { name: string; icon: string; src: string; ratio: number; accent: string; mode: CardMode; chips: [string, number][] };
const STEPS: Step[] = [
  { name: "VISIT CAPRI", icon: "☀️", src: "s1", ratio: 2.5, accent: C.yellow, mode: "unfold", chips: [["👩 PLAY AS LUCIA", 4.7], ["🌞 TOWN CENTRE, DAYTIME", 5.98]] },
  { name: "THE LIVING STATUE", icon: "🗿", src: "s2", ratio: 2.5, accent: C.orange, mode: "flip", chips: [["👮 2 COPS CHASE HER", 11.32], ["😜 TAUNT THEM", 12.64]] },
  { name: "THE STREET DRUMMER", icon: "🥁", src: "s3", ratio: 3.07, accent: C.pink, mode: "swing", chips: [["🥁 FIND THE DRUMMER", 15.06], ["😜 TAUNT THE 2 OFFICERS", 16.3]] },
  { name: "LOCKED IN A CAGE", icon: "🔒", src: "s4", ratio: 3.07, accent: C.blue, mode: "drop", chips: [["📍 OUTSIDE CAPRI", 20.84], ["⏳ WAIT FOR THE STATUE TO GO", 22.0]] },
  { name: "BREAK OUT", icon: "🏃", src: "s5", ratio: 2.77, accent: C.green, mode: "glitch", chips: [["👊 PROVOKE THE NEXT OFFICER", 25.44], ["🔓 FREE THE 2 PRISONERS", 27.26]] },
  { name: "THE REWARD", icon: "🔫", src: "s6", ratio: 2.77, accent: C.purple2, mode: "zoom", chips: [["🎒 COLLECT YOUR GEAR", 30.68], ["🚓 BOOT OF THE POLICE SUV", 33.0]] },
];
const SEC = [4.08, 8.14, 14.28, 19.24, 24.38, 28.86, 35.0];

/** mission path: 6 nodes, the line draws to the current one */
const Path: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, SEC[0], SEC[6]);
  if (v <= 0) return null;
  const cur = SEC.findIndex((s, i) => i < 6 && t >= s && t < SEC[i + 1]);
  const L = 110, R = 970, gap = (R - L) / 5;
  const draw = cur <= 0 ? 0 : (cur - 1 + p(t, SEC[cur], SEC[cur] + 0.6)) / 5;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 250, height: 110, opacity: v }}>
      <div style={{ position: "absolute", left: L, width: R - L, top: 50, height: 8, borderRadius: 4, background: "rgba(255,255,255,.3)" }} />
      <div style={{ position: "absolute", left: L, width: (R - L) * draw, top: 50, height: 8, borderRadius: 4, background: C.yellow, boxShadow: `0 0 16px ${C.yellow}` }} />
      {STEPS.map((s, i) => {
        const on = i === cur, done = i < cur;
        const k = on ? pop(t, SEC[i]) : 1;
        const sz = on ? 100 : 70;
        return (
          <div key={i} style={{ position: "absolute", left: L + i * gap - sz / 2, top: 54 - sz / 2, width: sz, height: sz, borderRadius: "50%", background: on ? s.accent : done ? "#fff" : "rgba(0,0,0,.65)", border: "4px solid #fff", boxShadow: on ? `0 0 30px ${s.accent}, ${SHADOW}` : SHADOW, display: "flex", alignItems: "center", justifyContent: "center", fontSize: on ? 54 : 34, transform: `scale(${0.6 + 0.4 * k})`, opacity: done || on ? 1 : 0.6 }}>
            {done ? "✔️" : s.icon}
          </div>
        );
      })}
    </div>
  );
};

/** TIP or TAKE choice */
const Choice: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const opts: [string, string, number][] = [["💵 TIP HER", C.green, at], ["💰 TAKE IT", C.red, at + 1.1]];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 24, opacity: v }}>
      {opts.map(([s, c, a], i) => (
        <React.Fragment key={i}>
          {i === 1 && <div style={{ opacity: t >= a ? 1 : 0, ...T(46, { textShadow: STROKE }) }}>OR</div>}
          <div style={{ padding: "14px 30px 18px", borderRadius: 24, background: c, boxShadow: `0 0 0 5px #fff, ${SHADOW}`, opacity: t >= a ? 1 : 0, transform: `scale(${t >= a ? pop(t, a) : 0}) rotate(${(i ? 3 : -3) * Math.sin((t - a) * 3)}deg)`, ...T(50) }}>{s}</div>
        </React.Fragment>
      ))}
    </div>
  );
};

/** legendary loot reveal: rays + glow */
const Loot: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.5, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v }}>
      <div style={{ position: "relative", transform: `scale(${k})` }}>
        <div style={{ position: "absolute", left: "50%", top: "50%", width: 640, height: 640, marginLeft: -320, marginTop: -320, borderRadius: "50%", background: `repeating-conic-gradient(rgba(255,212,0,.35) 0 10deg, transparent 10deg 24deg)`, transform: `rotate(${t * 40}deg)`, WebkitMaskImage: "radial-gradient(circle, #000 30%, transparent 70%)" }} />
        <div style={{ position: "relative", padding: "18px 36px 22px", borderRadius: 26, background: "linear-gradient(135deg,#FFE680,#F2A91D)", border: "5px solid #fff", boxShadow: `0 0 50px ${C.yellow}, ${SHADOW}`, textAlign: "center" }}>
          <div style={T(34, { color: "#5a3a00" })}>★ LEGENDARY ★</div>
          <div style={T(64, { color: "#111" })}>🔫 SHOTGUN</div>
        </div>
      </div>
    </div>
  );
};

export const ShadowCapri: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 38.1, subAt = 38.2, tapT = 39.4;
  const LIST: ListItem[] = STEPS.map((s, i) => ({ a: SEC[i], b: SEC[i + 1], src: `shadowcapri/${s.src}.png`, accent: s.accent }));
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [1.0, "glitch", 0.07], [2.8, "boom", 0.08],
    ...SEC.slice(0, 6).map((x) => [x, "ding", 0.07] as [number, string, number]),
    ...STEPS.flatMap((s) => s.chips.map((c) => [c[1], "pop", 0.07] as [number, string, number])),
    [8.8, "tick", 0.12], [9.9, "tick", 0.12], [18.3, "impact", 0.1], [26.52, "impact", 0.1], [32.08, "bell", 0.1],
    [SEC[6], "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : CAPRI_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.5), rgba(0,0,0,.15) 55%, rgba(0,0,0,.5))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={SEC[0]} y={380} size={86} text="CAPRI'S DARK SECRET" hl={["DARK", "SECRET"]} />
      <ImgCard t={t} a={0.6} b={SEC[0]} src="shadowcapri/s4.png" top={620} w={900} ratio={3.07} accent={C.red} mode="glitch" />
      <Chip t={t} at={2.8} b={SEC[0]} y={1010} bg={C.red} size={52} from="pop">🕵️ HERE'S HOW TO FIND IT</Chip>

      <Path t={t} />
      {STEPS.map((s, i) => {
        const a = SEC[i], b = SEC[i + 1];
        const h = 920 / s.ratio;
        const y0 = 480 + h + 70;
        return (
          <React.Fragment key={i}>
            <Title t={t} at={a} b={b} y={400} size={s.name.length > 14 ? 46 : s.name.length > 11 ? 54 : 62} text={`STEP ${i + 1}: ${s.name}`} hl={[s.name.split(" ").slice(-1)[0]]} />
            <ImgCard t={t} a={a} b={b} src={`shadowcapri/${s.src}.png`} top={480} w={920} ratio={s.ratio} accent={s.accent} mode={s.mode} />
            {s.chips.map(([txt, at], j) => <Chip key={j} t={t} at={at} b={b} y={y0 + (i === 1 ? 130 : 0) + j * 92} bg={j === 0 ? s.accent === C.yellow ? C.orange : s.accent : "rgba(10,8,16,.92)"} size={42} from={j % 2 ? "right" : "left"}>{txt}</Chip>)}
          </React.Fragment>
        );
      })}
      <Choice t={t} at={8.8} b={SEC[2]} y={480 + 920 / 2.5 + 50} />
      <Stamp t={t} at={18.3} b={SEC[3]} y={600} text="ARRESTED" color={C.red} size={96} />
      <Stamp t={t} at={26.52} b={SEC[5]} y={600} text="ESCAPED" color={C.green} size={96} rot={6} />
      <Loot t={t} at={32.08} b={SEC[6]} y={1150} />

      {/* outro */}
      <Title t={t} at={SEC[6]} b={stop} y={540} size={60} text="TIP THE STATUE OR TAKE HER MONEY?" hl={["TIP", "TAKE"]} />
      <Thumbs t={t} items={LIST} a={SEC[6]} b={stop} top={720} numbered />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowcapri/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
