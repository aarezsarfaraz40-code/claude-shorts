/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): build your own Batmobile (Zorrusso build, player-reported).
 * Pictures = the owner's post: hero car, rear car and the map cropped on their own (no header / logo / handles).
 * New bits: STEP 1 / STEP 2 tabs, upgrade checklist with a "build progress" bar that fills per upgrade,
 * stat bars that race up with counters, yes/no poll outro.
 * Mike VO (1.1x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BAT_WORDS } from "./shadowBatmobileWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, ImgCard, Poll, SHADOW, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const BAT_DURATION = 33.0;
const S = (x: number) => x / 1.1;
const SRC = [70, 150, 200, 34, 228, 284, 90, 176, 310, 130, 244];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.1, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(BAT_WORDS);

const STEP1 = S(3.2), ZOR = S(4.6), GAR = S(5.36), MAP = S(6.32), COST = S(8.16), STEP2 = S(10.96), STATS = S(19.44), REP = S(27.68), ASK = S(30.32), END = S(33.12);
const UPS = [
  { at: S(13.36), text: "🛞 EXTREME OFF-ROAD TIRES" },
  { at: S(15.12), text: "🖤 MATTE BLACK PAINT" },
  { at: S(16.32), text: "🕶️ BLACKED-OUT WINDOWS" },
  { at: S(17.84), text: "🪽 HUGE REAR SPOILER" },
];
const STAT = [
  { at: S(20.88), name: "ROAD RATING", v: 810, max: 1000, fmt: (n: number) => `${Math.round(n)}`, col: C.yellow },
  { at: S(22.76), name: "OFF-ROAD", v: 726, max: 1000, fmt: (n: number) => `${Math.round(n)}`, col: C.green },
  { at: S(24.96), name: "SPEED & ACCEL", v: 8.8, max: 10, fmt: (n: number) => n.toFixed(1), col: C.pink },
];

const StepTab: React.FC<{ t: number; at: number; b: number; n: number; col: string }> = ({ t, at, b, n, col }) => {
  const v = vis(t, at, b, 0.2);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", opacity: v }}>
      <div style={{ padding: "8px 34px 14px", borderRadius: 40, background: col, boxShadow: `0 0 0 5px #fff, ${SHADOW}`, transform: `scale(${pop(t, at)}) rotate(${Math.sin((t - at) * 3) * 2}deg)`, ...T(54) }}>STEP {n}</div>
    </div>
  );
};

const Money: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b, 0.18);
  if (v <= 0) return null;
  const n = Math.round(87400 * p(t, at, at + 1.0));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, opacity: v }}>
      <div style={{ padding: "6px 30px 12px", borderRadius: 24, background: C.green, boxShadow: `0 0 0 5px #fff, 0 0 40px ${C.green}, ${SHADOW}`, transform: `scale(${pop(t, at)}) rotate(-3deg)`, ...T(76) }}>${n.toLocaleString("en-US")}</div>
      <div style={{ ...T(40, { textShadow: "0 4px 0 #000" }), opacity: p(t, at + 0.6, at + 0.9) }}>TO REGISTER</div>
    </div>
  );
};

const Checklist: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const v = vis(t, a, b, 0.2);
  if (v <= 0) return null;
  const done = UPS.filter((u) => t >= u.at + 0.3).length;
  const prog = UPS.reduce((s, u) => s + p(t, u.at, u.at + 0.5), 0) / UPS.length;
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top: y, opacity: v }}>
      {UPS.map((u, i) => {
        const k = p(t, u.at, u.at + 0.35, BOUNCE);
        const tick = pop(t, u.at + 0.3);
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 18, padding: "14px 24px 18px", borderRadius: 22, background: t >= u.at ? "rgba(10,8,16,.92)" : "rgba(10,8,16,.45)", borderLeft: `10px solid ${t >= u.at ? C.pink : "#555"}`, boxShadow: SHADOW, transform: `translateX(${(1 - k) * (i % 2 ? 900 : -900)}px)`, opacity: 0.35 + 0.65 * Math.min(1, k) }}>
            <div style={{ width: 52, height: 52, borderRadius: "50%", background: C.pink, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${tick})`, ...T(32), flex: "none" }}>✓</div>
            <div style={{ ...T(42, { whiteSpace: "nowrap" }) }}>{u.text}</div>
          </div>
        );
      })}
      <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ flex: 1, height: 30, borderRadius: 15, background: "rgba(0,0,0,.6)", border: "4px solid #fff", overflow: "hidden" }}>
          <div style={{ width: `${prog * 100}%`, height: "100%", background: `linear-gradient(90deg, ${C.purple}, ${C.pink})` }} />
        </div>
        <div style={{ ...T(40, { textShadow: "0 4px 0 #000" }) }}>{done === 4 ? "🦇 DONE" : `${done}/4`}</div>
      </div>
    </div>
  );
};

const Stats: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const v = vis(t, a, b, 0.2);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: y, opacity: v, padding: "30px 34px 14px", borderRadius: 30, background: "rgba(10,8,16,.92)", boxShadow: `0 0 0 5px ${C.pink}, ${SHADOW}`, transform: `scale(${0.7 + 0.3 * p(t, a, a + 0.4, BOUNCE)})` }}>
      {STAT.map((s, i) => {
        const k = p(t, s.at, s.at + 0.9);
        return (
          <div key={i} style={{ marginBottom: 26, opacity: t >= s.at - 0.05 ? 1 : 0.35 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
              <div style={{ ...T(40) }}>{s.name}</div>
              <div style={{ ...T(64, { color: s.col }), transform: `scale(${t >= s.at ? 1 + 0.25 * (1 - p(t, s.at + 0.9, s.at + 1.2)) * p(t, s.at + 0.7, s.at + 0.9) : 1})` }}>{s.fmt(s.v * k)}</div>
            </div>
            <div style={{ height: 26, borderRadius: 13, background: "rgba(255,255,255,.15)", overflow: "hidden" }}>
              <div style={{ width: `${(s.v / s.max) * 100 * k}%`, height: "100%", background: s.col, boxShadow: `0 0 18px ${s.col}` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const ShadowBatmobile: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.05] as [number, string, number]),
    [0.1, "swish_long", 0.08], [0.5, "boom", 0.05], [STEP1, "pop", 0.08], [ZOR, "whoosh", 0.07], [GAR, "pop", 0.06], [MAP, "whoosh", 0.07], [COST, "riser", 0.05],
    [STEP2, "pop", 0.08], ...UPS.map((u) => [u.at + 0.3, "ding", 0.06] as [number, string, number]),
    [STATS, "swish_short", 0.08], ...STAT.map((s) => [s.at, "riser", 0.04] as [number, string, number]), ...STAT.map((s) => [s.at + 0.9, "tick", 0.1] as [number, string, number]),
    [REP, "impact", 0.06], [ASK, "pop", 0.08], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : BAT_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.05} b={STEP1} y={360} size={76} text="BUILD YOUR OWN 🦇" hl={[]} />
      <Title t={t} at={0.35} b={STEP1} y={490} size={110} text="BATMOBILE" hl={["BATMOBILE"]} />
      <ImgCard t={t} a={0.4} b={STEP1} src="shadowbatmobile/b1.png" top={620} w={980} ratio={3.017} accent={C.pink} mode="zoom" />

      {/* step 1 */}
      <StepTab t={t} at={STEP1} b={STEP2} n={1} col={C.purple} />
      <ImgCard t={t} a={ZOR - 0.1} b={STEP2} src="shadowbatmobile/b2.png" top={420} w={900} ratio={2.882} accent={C.purple2} mode="flip" />
      <Title t={t} at={ZOR} b={STEP2} y={820} size={70} text="FIND THE ZORRUSSO" hl={["ZORRUSSO"]} />
      <Chip t={t} at={GAR} b={MAP} y={930} size={40} from="left">🏠 PEACOCK ESTATES · MANSION GARAGE</Chip>
      <ImgCard t={t} a={MAP} b={STEP2} src="shadowbatmobile/b3.png" top={900} w={640} ratio={2.656} accent={C.blue} mode="drop" />
      <Money t={t} at={COST} b={STEP2} y={1210} />

      {/* step 2 */}
      <StepTab t={t} at={STEP2} b={STATS} n={2} col={C.pink} />
      <ImgCard t={t} a={STEP2} b={STATS} src="shadowbatmobile/b1.png" top={410} w={900} ratio={3.017} accent={C.pink} mode="swing" />
      <Title t={t} at={STEP2 + 0.2} b={STATS} y={780} size={68} text="ADD THESE UPGRADES" hl={["UPGRADES"]} />
      <Checklist t={t} a={STEP2 + 0.3} b={STATS} y={880} />

      {/* stats */}
      <Title t={t} at={STATS} b={REP + 0.4} y={340} size={84} text="THE STATS 📊" hl={["STATS"]} />
      <ImgCard t={t} a={STATS} b={ASK} src="shadowbatmobile/b2.png" top={450} w={820} ratio={2.882} accent={C.yellow} mode="unfold" />
      <Stats t={t} a={STATS + 0.3} b={REP} y={790} />

      {/* player-reported + poll */}
      <Stamp t={t} at={REP} b={ASK} y={900} text="PLAYER-REPORTED" color={C.orange} size={76} rot={-7} />
      <Chip t={t} at={S(29.2)} b={ASK} y={1060} size={44} from="pop">🧪 TEST IT YOURSELF</Chip>
      <Title t={t} at={ASK} b={stop} y={360} size={76} text="WOULD YOU DRIVE THIS?" hl={["DRIVE"]} />
      <Poll t={t} at={S(31.52)} b={stop} y={1000} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowbatmobile/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
