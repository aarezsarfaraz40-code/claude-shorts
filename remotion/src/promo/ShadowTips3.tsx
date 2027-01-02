/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 8 things to do before finishing Chapter 3 (no story spoilers).
 * Pictures = the owner's tip pictures, each cropped on its own (no header / handles).
 * New bits: "Chapter 3 progress" bar racing toward a FINALE flag, keypad that types the codes digit by digit,
 * reward ribbon, stacked where/how chips.
 * Mike VO (sped 1.4x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TIPS3_WORDS } from "./shadowTips3Words";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, Chip, CutFlash, F, Gameplay, ImgCard, ListItem, SHADOW, STROKE, Subscribe, T, TR, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const TIPS3_DURATION = 43.4;
const SRC: ["f" | "t", number][] = [["f", 1228.5], ["t", 14], ["f", 1308.5], ["t", 40], ["f", 1388.5], ["t", 68], ["f", 1468.5], ["t", 100], ["f", 1530.5], ["t", 128], ["f", 1060.5], ["t", 152]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.6, s));
const PAGES = makePages(TIPS3_WORDS);

type Tip = { name: string; src: string; ratio: number; accent: string; mode: CardMode; chips: [string, number][]; code?: [string, number] };
const TIPS: Tip[] = [
  { name: "1. PINK GROWLER", src: "t1", ratio: 1.09, accent: C.pink, mode: "drop", chips: [["🎁 PINK GROWLER + GARAGE", 4.12], ["📍 BAYSIDE APARTMENT 201", 5.5]], code: ["92665", 9.48] },
  { name: "2. $100K IN SAVINGS", src: "t2", ratio: 1.09, accent: C.purple2, mode: "flip", chips: [["📱 BUCKME › FAMILY SAVINGS", 12.7], ["🎁 20% OFF GARAGES", 13.82], ["⚠️ TRANSFERS CAN'T BE UNDONE", 14.4]] },
  { name: "3. CALL HALIFAX", src: "t3", ratio: 1.26, accent: C.red, mode: "swing", chips: [["🗿 ONLY IF YOU KEPT THE STATUE", 16.08], ["📞 KEEP CALLING HIM", 16.86], ["🎁 SHOT AT THE '32 HUSTLER", 18.56]] },
  { name: "4. ROBBERY TIP", src: "t4", ratio: 1.26, accent: C.yellow, mode: "zoom", chips: [["🎙️ RECORDING STUDIO", 20.38], ["📍 NORTH OF CLIP & FADE", 21.42]] },
  { name: "5. GET THE SNAP GUN", src: "t5", ratio: 1.19, accent: C.blue, mode: "glitch", chips: [["📍 CASA DE EMPEÑO SAFE", 23.7], ["⛓️ CHAIN → YASMANI = SNAP GUN", 26.5]], code: ["1680", 24.84] },
  { name: "6. KEEP IT CLEAN", src: "t6", ratio: 1.29, accent: C.green, mode: "polaroid", chips: [["🚗 RANDY'S DELIVERY", 29.06], ["🚫 ZERO DAMAGE", 29.76], ["💵 +$7,500 BONUS", 30.62]] },
  { name: "7. READ BOTH BOOKS", src: "t7", ratio: 1.4, accent: C.orange, mode: "unfold", chips: [["📍 BAYSIDE APARTMENT 201", 33.54], ["⏳ BEFORE YOU LOSE ACCESS", 34.1]] },
  { name: "8. SAVE & BANK CASH", src: "t8", ratio: 1.11, accent: "#22D3EE", mode: "flip", chips: [["💾 SAVE YOUR GAME", 36.0], ["🏧 BANK IT AT AN ATM", 36.56], ["⏰ BEFORE THE STOCKYARD MEETING", 37.6]] },
];
const SEC = [3.42, 11.38, 15.38, 19.54, 22.78, 27.94, 32.12, 35.24, 38.92];

/** chapter progress bar racing toward the finale flag */
const Progress: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, SEC[0], SEC[8]);
  if (v <= 0) return null;
  const done = SEC.filter((s, i) => i < 8 && t >= s).length;
  const fill = (done - 1 + p(t, SEC[Math.max(0, done - 1)], SEC[Math.max(0, done - 1)] + 0.5)) / 8;
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top: 262, opacity: v }}>
      <div style={{ position: "relative", height: 44, borderRadius: 22, background: "rgba(0,0,0,.65)", border: "4px solid #fff", boxShadow: SHADOW, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${fill * 100}%`, background: `linear-gradient(90deg, ${C.pink}, ${C.yellow})` }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...T(26, { textShadow: STROKE }) }}>CHAPTER 3 · {done}/8 DONE</div>
      </div>
      <div style={{ position: "absolute", right: -64, top: -14, fontSize: 60 }}>🏁</div>
    </div>
  );
};

/** keypad: digits pop in one by one, then a green OPEN */
const Keypad: React.FC<{ t: number; at: number; b: number; y: number; code: string; accent: string }> = ({ t, at, b, y, code, accent }) => {
  const v = vis(t, at - 0.1, b);
  if (v <= 0) return null;
  const step = 0.2;
  const ok = t >= at + code.length * step + 0.1;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v, transform: `scale(${pop(t, at - 0.1)})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 22px", borderRadius: 26, background: "rgba(12,9,22,.92)", border: `5px solid ${ok ? C.green : accent}`, boxShadow: `0 0 26px ${ok ? C.green : accent}, ${SHADOW}` }}>
        <div style={{ fontSize: 56 }}>{ok ? "🔓" : "🔒"}</div>
        {code.split("").map((d, i) => {
          const on = t >= at + i * step;
          return <div key={i} style={{ width: 82, height: 100, borderRadius: 16, background: on ? "#fff" : "rgba(255,255,255,.12)", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${on ? p(t, at + i * step, at + i * step + 0.2, BOUNCE) : 1})`, ...T(70, { color: "#111" }) }}>{on ? d : ""}</div>;
        })}
      </div>
    </div>
  );
};

export const ShadowTips3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 40.4, subAt = 40.5, tapT = 41.7;
  const LIST: ListItem[] = TIPS.map((tp, i) => ({ a: SEC[i], b: SEC[i + 1], src: `shadowtips3/${tp.src}.png`, accent: tp.accent }));
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [1.0, "glitch", 0.06], [2.4, "boom", 0.08],
    ...SEC.slice(0, 8).map((x) => [x, "ding", 0.07] as [number, string, number]),
    ...TIPS.flatMap((tp) => [...tp.chips.map((c) => [c[1], "pop", 0.07] as [number, string, number]), ...(tp.code ? tp.code[0].split("").map((_, i) => [tp.code![1] + i * 0.2, "tick", 0.1] as [number, string, number]) : [])]),
    [SEC[8], "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : TIPS3_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={SEC[0]} y={420} size={84} text="DON'T FINISH CHAPTER 3" hl={["CHAPTER", "3"]} />
      <Chip t={t} at={1.0} b={SEC[0]} y={760} bg={C.red} size={56} from="pop">⛔ BEFORE YOU DO THESE</Chip>
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, display: "flex", justifyContent: "center", opacity: vis(t, 2.3, SEC[0]) }}>
        <div style={{ width: 230, height: 230, borderRadius: 44, background: C.pink, boxShadow: `0 0 50px ${C.pink}, ${SHADOW}`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, 2.3)}) rotate(-5deg)`, ...T(170) }}>8</div>
      </div>
      <Chip t={t} at={2.7} b={SEC[0]} y={1180} bg={C.purple} size={44} from="right">NO STORY SPOILERS ✅</Chip>

      <Progress t={t} />
      {TIPS.map((tp, i) => {
        const a = SEC[i], b = SEC[i + 1];
        const w = Math.min(640, 560 * tp.ratio);
        const bottom = 480 + w / tp.ratio;
        let y = bottom + 60;
        const rows: React.ReactNode[] = [];
        tp.chips.forEach(([txt, at], j) => {
          if (tp.code && j === 1) { rows.push(<Keypad key="k" t={t} at={tp.code[1]} b={b} y={y - 10} code={tp.code[0]} accent={tp.accent} />); y += 150; }
          rows.push(<Chip key={j} t={t} at={at} b={b} y={y + 30} bg={j === 0 ? tp.accent === C.yellow || tp.accent === "#22D3EE" ? C.orange : tp.accent : "rgba(10,8,16,.92)"} size={40} from={j % 2 ? "right" : "left"}>{txt}</Chip>);
          y += 88;
        });
        return (
          <React.Fragment key={i}>
            <Title t={t} at={a} b={b} y={400} size={tp.name.length > 17 ? 54 : 62} text={tp.name} hl={[tp.name.split(" ").slice(-1)[0]]} />
            <ImgCard t={t} a={a} b={b} src={`shadowtips3/${tp.src}.png`} top={480} w={w} ratio={tp.ratio} accent={tp.accent} mode={tp.mode} />
            {rows}
          </React.Fragment>
        );
      })}

      {/* outro */}
      <Title t={t} at={SEC[8]} b={stop} y={540} size={60} text="WHICH ONE DID YOU MISS?" hl={["MISS?"]} />
      <Thumbs t={t} items={LIST} a={SEC[8]} b={stop} top={700} numbered />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowtips3/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
