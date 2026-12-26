/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): GTA 6 Focus Mode — what the colours mean (blue / green / red).
 * Pictures = the owner's post: the three Focus Mode shots cropped on their own (no header / labels / handles).
 * New bits: radar-pulse hook, grey-to-colour "focus scan" sweep over each picture, colour word that fills like a bar,
 * HUD-style legend recap, YES/NO poll.
 * Mike VO (1.0x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FOCUS_WORDS } from "./shadowFocusWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, Poll, SHADOW, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const FOCUS_DURATION = 30.6;
const S = (x: number) => x / 1.0;
const SRC = [120, 270, 30, 200, 300, 160, 64, 240, 140, 90];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.1, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(FOCUS_WORDS);

type Col = { key: string; word: string; mean: string; icon: string; col: string; a: number; b: number; img: string; ratio: number; chips: [number, string][] };
const COLS: Col[] = [
  { key: "blue", word: "BLUE", mean: "POLICE", icon: "👮", col: "#4c6ef5", a: S(4.48), b: S(10.3), img: "blue", ratio: 0.412, chips: [[S(7.44), "🚓 COP OR SECURITY"], [S(8.88), "👀 WATCH YOURSELF"]] },
  { key: "green", word: "GREEN", mean: "CASH", icon: "💵", col: "#2fbf5b", a: S(10.4), b: S(15.85), img: "green", ratio: 0.412, chips: [[S(13.4), "💰 CARRYING MONEY"], [S(14.56), "🎯 YOUR TARGET"]] },
  { key: "red", word: "RED", mean: "DANGER", icon: "⚠️", col: "#f03e3e", a: S(15.92), b: S(20.74), img: "red", ratio: 0.415, chips: [[S(18.4), "😡 HOSTILE"], [S(19.2), "🏃 THEY COME FOR YOU"]] },
];
const RECAP = S(20.76), ASK = S(24.64), FOLLOW = S(25.68), END = S(27.84);

/** picture that starts grey and gets a colour scan sweep */
const ScanCard: React.FC<{ t: number; c: Col; x: number; top: number; w: number }> = ({ t, c, x, top, w }) => {
  const v = vis(t, c.a, c.b, 0.2);
  if (v <= 0) return null;
  const h = w / c.ratio;
  const k = p(t, c.a + 0.2, c.a + 1.0);
  const s = p(t, c.a, c.a + 0.4, BOUNCE);
  return (
    <div style={{ position: "absolute", left: x, top, width: w, height: h, opacity: v, transform: `translateX(${(1 - s) * -700}px) rotate(${-2 * s}deg)` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 28, overflow: "hidden", boxShadow: `0 0 0 6px #fff, 0 0 ${20 + 30 * k}px ${c.col}, ${SHADOW}` }}>
        <Img src={staticFile(`shadowfocus/${c.img}.png`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", filter: "grayscale(1) brightness(.7)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${k * 100}%`, overflow: "hidden" }}>
          <Img src={staticFile(`shadowfocus/${c.img}.png`)} style={{ position: "absolute", left: 0, bottom: 0, width: w, height: h }} />
        </div>
        {k > 0 && k < 1 && <div style={{ position: "absolute", left: 0, right: 0, bottom: `${k * 100}%`, height: 8, background: c.col, boxShadow: `0 0 30px 8px ${c.col}` }} />}
      </div>
      <div style={{ position: "absolute", left: -14, top: -28, padding: "4px 16px 8px", borderRadius: 12, background: "#111", border: `3px solid ${c.col}`, ...T(26) }}>🎯 FOCUS MODE</div>
    </div>
  );
};

/** colour word that fills left-to-right like a bar */
const FillWord: React.FC<{ t: number; c: Col; x: number; y: number }> = ({ t, c, x, y }) => {
  const v = vis(t, c.a + 0.1, c.b, 0.2);
  if (v <= 0) return null;
  const k = p(t, c.a + 0.1, c.a + 0.6);
  const st: React.CSSProperties = { ...T(118, { letterSpacing: 2 }), whiteSpace: "nowrap" };
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: v, transform: `scale(${pop(t, c.a + 0.1)})`, transformOrigin: "0 50%" }}>
      <div style={{ ...st, color: "transparent", WebkitTextStroke: `4px ${c.col}`, textShadow: "none" }}>{c.word}</div>
      <div style={{ position: "absolute", left: 0, top: 0, width: `${k * 100}%`, overflow: "hidden" }}><div style={{ ...st, color: c.col }}>{c.word}</div></div>
    </div>
  );
};

export const ShadowFocus: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.05] as [number, string, number]),
    [0.05, "riser", 0.05], [0.6, "boom", 0.05], ...[0, 1, 2].map((i) => [S(2.4) + i * 0.18, "pop", 0.06] as [number, string, number]),
    ...COLS.map((c) => [c.a, "swish_short", 0.08] as [number, string, number]), ...COLS.map((c) => [c.a + 0.25, "riser", 0.04] as [number, string, number]),
    ...COLS.map((c) => [c.a + 0.9, "ding", 0.06] as [number, string, number]), ...COLS.flatMap((c) => c.chips.map(([a]) => [a, "pop", 0.06] as [number, string, number])),
    [COLS[2].a, "impact", 0.05], [RECAP, "whoosh", 0.07], ...[0, 1, 2].map((i) => [RECAP + 0.2 + i * 0.15, "tick", 0.09] as [number, string, number]),
    [ASK, "pop", 0.08], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const pulse = (t * 0.9) % 1;
  const redOn = t > COLS[2].a && t < COLS[2].b;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : FOCUS_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />
      {redOn && <AbsoluteFill style={{ boxShadow: `inset 0 0 ${120 + 80 * Math.sin(t * 8)}px rgba(240,62,62,.55)` }} />}

      {/* hook: radar pulse + 3 fanned cards */}
      {t < COLS[0].a && <div style={{ position: "absolute", left: 540 - 450 * pulse, top: 830 - 450 * pulse, width: 900 * pulse, height: 900 * pulse, borderRadius: "50%", border: `6px solid ${C.pink}`, opacity: (1 - pulse) * vis(t, 0, COLS[0].a, 0.2) }} />}
      <Title t={t} at={0.05} b={COLS[0].a} y={320} size={76} text="GTA 6 FOCUS MODE" hl={["FOCUS"]} />
      <Title t={t} at={S(2.4)} b={COLS[0].a} y={440} size={52} text="WHAT THE COLORS MEAN" hl={["COLORS"]} />
      {COLS.map((c, i) => {
        const at = S(2.4) + i * 0.18;
        const v = vis(t, at, COLS[0].a, 0.2);
        if (v <= 0) return null;
        const w = 260, h = w / c.ratio;
        return (
          <div key={i} style={{ position: "absolute", left: 540 - w / 2 + (i - 1) * 290, top: 580 + (i === 1 ? -20 : 20), width: w, height: h, borderRadius: 22, overflow: "hidden", border: `6px solid ${c.col}`, boxShadow: `0 0 26px ${c.col}, ${SHADOW}`, opacity: v, transform: `scale(${pop(t, at)}) rotate(${(i - 1) * 6}deg)` }}>
            <Img src={staticFile(`shadowfocus/${c.img}.png`)} style={{ width: "100%", height: "100%" }} />
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "6px 0 10px", background: "rgba(0,0,0,.75)", textAlign: "center", ...T(38, { color: c.col }) }}>{c.word}</div>
          </div>
        );
      })}

      {/* the three colours */}
      {COLS.map((c, i) => (
        <React.Fragment key={i}>
          <ScanCard t={t} c={c} x={60} top={360} w={420} />
          <FillWord t={t} c={c} x={520} y={420} />
          <div style={{ position: "absolute", left: 525, top: 580, opacity: vis(t, c.a + 0.5, c.b, 0.2), transform: `scale(${pop(t, c.a + 0.5)})`, transformOrigin: "0 50%", display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ fontSize: 80 }}>{c.icon}</span>
            <span style={{ ...T(74) }}>= {c.mean}</span>
          </div>
          {c.chips.map(([at, txt], j) => {
            const v = vis(t, at, c.b, 0.2);
            if (v <= 0) return null;
            const k = p(t, at, at + 0.35, BOUNCE);
            return <div key={j} style={{ position: "absolute", left: 520, width: 500, top: 760 + j * 130, padding: "16px 20px 20px", borderRadius: 20, background: "rgba(10,8,16,.92)", borderLeft: `10px solid ${c.col}`, boxShadow: SHADOW, opacity: v, transform: `translateX(${(1 - k) * 600}px)`, ...T(36) }}>{txt}</div>;
          })}
        </React.Fragment>
      ))}

      {/* recap legend */}
      <Title t={t} at={RECAP} b={ASK} y={360} size={66} text="READ THE COLORS 🎯" hl={["COLORS"]} />
      {COLS.map((c, i) => {
        const at = RECAP + 0.2 + i * 0.15;
        const v = vis(t, at, ASK, 0.2);
        if (v <= 0) return null;
        return (
          <div key={i} style={{ position: "absolute", left: 120, right: 120, top: 490 + i * 170, height: 140, display: "flex", alignItems: "center", gap: 26, padding: "0 26px", borderRadius: 26, background: "rgba(10,8,16,.92)", border: `5px solid ${c.col}`, boxShadow: `0 0 22px ${c.col}`, opacity: v, transform: `scale(${pop(t, at)})` }}>
            <div style={{ width: 70, height: 70, borderRadius: "50%", background: c.col, boxShadow: `0 0 24px ${c.col}`, flex: "none" }} />
            <div style={{ ...T(56, { color: c.col }), width: 260 }}>{c.word}</div>
            <div style={{ ...T(52) }}>{c.icon} {c.mean}</div>
          </div>
        );
      })}
      <Chip t={t} at={S(22.2)} b={ASK} y={1030} bg={C.pink} size={42} from="pop">🔛 SWITCH ON FOCUS MODE FIRST</Chip>

      <Title t={t} at={ASK} b={stop} y={480} size={84} text="DID YOU KNOW? 🤔" hl={["KNOW?"]} />
      <Poll t={t} at={ASK + 0.3} b={stop} y={680} />
      <Chip t={t} at={FOLLOW} b={stop} y={880} size={44} from="pop">➕ FOLLOW FOR MORE GTA 6 TIPS</Chip>

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowfocus/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
