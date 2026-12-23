/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 8 GTA 6 settings to change first.
 * The reference post is a text table (no pictures), so every setting is shown as an animated
 * in-game-style settings control (slider slides to the value, toggle flips OFF, option picker clicks).
 * Ends with a recap "settings menu" of all 8 so viewers can screenshot it.
 * Mike VO (1.1x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SET8_WORDS } from "./shadowSet8Words";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, SHADOW, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const SET8_DURATION = 30.4;
const S = (x: number) => x / 1.1;
const SRC = [40, 92, 160, 206, 280, 66, 136, 236, 190, 300];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.1, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(SET8_WORDS);

type Ctl = { kind: "slider"; from: number; to: number; max: number; range?: [number, number] } | { kind: "toggle" } | { kind: "pick"; opts: string[]; sel: number };
type Set = { a: number; b: number; menu: string; icon: string; name: string; value: string; col: string; ctl: Ctl; valAt: number; note?: string; noteAt?: number };
const SETS: Set[] = [
  { a: S(4.64), b: S(6.9), menu: "DISPLAY", icon: "🖥️", name: "MOTION BLUR STRENGTH", value: "0", col: C.blue, ctl: { kind: "slider", from: 6, to: 0, max: 10 }, valAt: S(6.08) },
  { a: S(6.96), b: S(9.15), menu: "CONTROLLER", icon: "🎮", name: "LOOK SENSITIVITY (H/V)", value: "8–9", col: C.purple2, ctl: { kind: "slider", from: 5, to: 8.5, max: 10, range: [8, 9] }, valAt: S(8.16) },
  { a: S(9.2), b: S(13.4), menu: "CONTROLLER", icon: "🎮", name: "STICK DEADZONES (L/R)", value: "2–3", col: C.purple2, ctl: { kind: "slider", from: 6, to: 2.5, max: 10, range: [2, 3] }, valAt: S(10.48), note: "⚠️ STICK DRIFT? RAISE IT", noteAt: S(11.6) },
  { a: S(13.44), b: S(15.64), menu: "CONTROLLER", icon: "🎯", name: "AIM RESPONSE CURVE", value: "LINEAR", col: C.pink, ctl: { kind: "pick", opts: ["STANDARD", "LINEAR", "DYNAMIC"], sel: 1 }, valAt: S(14.8) },
  { a: S(15.68), b: S(17.56), menu: "GAMEPLAY", icon: "🏃", name: "MOVEMENT SPEED", value: "RUN", col: C.green, ctl: { kind: "pick", opts: ["WALK", "JOG", "RUN"], sel: 2 }, valAt: S(16.8) },
  { a: S(17.6), b: S(19.32), menu: "CAMERA", icon: "📷", name: "CAMERA SHAKE", value: "OFF", col: C.orange, ctl: { kind: "toggle" }, valAt: S(18.76) },
  { a: S(19.36), b: S(21.52), menu: "CAMERA", icon: "📷", name: "CAMERA BOB", value: "3–5", col: C.orange, ctl: { kind: "slider", from: 9, to: 4, max: 10, range: [3, 5] }, valAt: S(20.4) },
  { a: S(21.56), b: S(23.95), menu: "CAMERA", icon: "🚗", name: "HEIGHT (ALL VEHICLES)", value: "HIGH", col: C.yellow, ctl: { kind: "pick", opts: ["LOW", "MEDIUM", "HIGH"], sel: 2 }, valAt: S(23.28) },
];
const TIP = S(24.0), ASK = S(27.36);

/** the animated control for one setting */
const Control: React.FC<{ t: number; s: Set }> = ({ t, s }) => {
  const k = p(t, s.a + 0.25, s.valAt + 0.15);
  if (s.ctl.kind === "slider") {
    const { from, to, max, range } = s.ctl;
    const val = from + (to - from) * k;
    const W = 760;
    return (
      <div style={{ position: "relative", width: W, height: 90 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 37, height: 16, borderRadius: 8, background: "rgba(255,255,255,.18)" }} />
        {range && <div style={{ position: "absolute", left: (range[0] / max) * W, width: ((range[1] - range[0]) / max) * W, top: 29, height: 32, borderRadius: 10, background: s.col, opacity: 0.35 * pop(t, s.valAt) }} />}
        <div style={{ position: "absolute", left: 0, width: (val / max) * W, top: 37, height: 16, borderRadius: 8, background: s.col, boxShadow: `0 0 18px ${s.col}` }} />
        {[...Array(max + 1)].map((_, i) => <div key={i} style={{ position: "absolute", left: (i / max) * W - 2, top: 64, width: 4, height: 14, background: "rgba(255,255,255,.5)" }} />)}
        <div style={{ position: "absolute", left: (val / max) * W - 32, top: 13, width: 64, height: 64, borderRadius: "50%", background: "#fff", border: `6px solid ${s.col}`, boxShadow: SHADOW }} />
      </div>
    );
  }
  if (s.ctl.kind === "toggle") {
    const on = 1 - k;
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ position: "relative", width: 220, height: 110, borderRadius: 55, background: on > 0.5 ? C.green : "#3a3446", boxShadow: `0 0 0 5px #fff, ${SHADOW}` }}>
          <div style={{ position: "absolute", top: 10, left: 10 + on * 110, width: 90, height: 90, borderRadius: "50%", background: "#fff" }} />
        </div>
        <div style={{ ...T(60, { color: on > 0.5 ? C.green : "#ff6b6b" }) }}>{on > 0.5 ? "ON" : "OFF"}</div>
      </div>
    );
  }
  const { opts, sel } = s.ctl;
  const clicked = t >= s.valAt;
  return (
    <div style={{ display: "flex", gap: 18 }}>
      {opts.map((o, i) => {
        const on = clicked && i === sel;
        const hover = !clicked && i === Math.min(sel, Math.floor(k * (sel + 1)));
        return <div key={i} style={{ padding: "14px 24px 18px", borderRadius: 18, background: on ? s.col : "rgba(255,255,255,.1)", border: `4px solid ${on || hover ? "#fff" : "rgba(255,255,255,.25)"}`, transform: `scale(${on ? 1 + 0.12 * (1 - p(t, s.valAt, s.valAt + 0.3)) + 0.06 : 1})`, ...T(38, { color: on && s.col === C.yellow ? "#111" : "#fff" }) }}>{o}</div>;
      })}
    </div>
  );
};

/** one setting panel: menu pill, name, control, big value badge */
const Panel: React.FC<{ t: number; s: Set; i: number }> = ({ t, s, i }) => {
  const v = vis(t, s.a, s.b, 0.18);
  if (v <= 0) return null;
  const k = p(t, s.a, s.a + 0.45, BOUNCE);
  const dir = i % 2 ? 1 : -1;
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: 470, opacity: v, transform: `translateX(${dir * (1 - k) * 1100}px) rotate(${dir * (1 - k) * 6}deg)` }}>
      <div style={{ position: "relative", padding: "40px 40px 50px", borderRadius: 36, background: "rgba(14,10,22,.9)", boxShadow: `0 0 0 5px ${s.col}, 0 0 50px ${s.col}66, ${SHADOW}`, display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
        <div style={{ position: "absolute", left: 30, top: -34, padding: "8px 22px 12px", borderRadius: 16, background: s.col, ...T(34, { color: s.col === C.yellow ? "#111" : "#fff" }) }}>{s.icon} {s.menu}</div>
        <div style={{ position: "absolute", right: 30, top: -34, width: 68, height: 68, borderRadius: "50%", background: C.yellow, border: "4px solid #111", display: "flex", alignItems: "center", justifyContent: "center", ...T(38, { color: "#111" }) }}>{i + 1}</div>
        <div style={{ ...T(s.name.length > 20 ? 54 : 62, { textAlign: "center", marginTop: 18 }) }}>{s.name}</div>
        <Control t={t} s={s} />
      </div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 46 }}>
        <div style={{ padding: "8px 40px 16px", borderRadius: 26, background: "#fff", border: `7px solid ${s.col}`, boxShadow: SHADOW, transform: `scale(${pop(t, s.valAt)}) rotate(-3deg)`, ...T(96, { color: "#111" }) }}>{s.value}</div>
      </div>
    </div>
  );
};

/** recap menu of all 8 (screenshot me) */
const Recap: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 470, opacity: v, padding: "26px 30px", borderRadius: 30, background: "rgba(14,10,22,.92)", boxShadow: `0 0 0 5px ${C.purple}, ${SHADOW}` }}>
      {SETS.map((s, i) => {
        const k = p(t, a + 0.05 + i * 0.07, a + 0.35 + i * 0.07, BOUNCE);
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "13px 6px", borderBottom: i < 7 ? "2px solid rgba(255,255,255,.12)" : "none", transform: `translateX(${(1 - k) * (i % 2 ? 900 : -900)}px)` }}>
            <div style={{ ...T(32) }}>{s.icon} {s.name}</div>
            <div style={{ ...T(40, { color: s.col }) }}>{s.value}</div>
          </div>
        );
      })}
    </div>
  );
};

export const ShadowSet8: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = S(29.95), subAt = stop + 0.05, tapT = stop + 1.2;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.05] as [number, string, number]),
    [0.15, "swish_long", 0.08], [1.0, "pop", 0.07],
    ...SETS.map((s) => [s.a, "whoosh", 0.07] as [number, string, number]),
    ...SETS.map((s) => [s.valAt, s.ctl.kind === "slider" ? "ding" : "tick", s.ctl.kind === "slider" ? 0.06 : 0.12] as [number, string, number]),
    [S(11.6), "pop", 0.07], [TIP, "swish_short", 0.08], [ASK, "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : SET8_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.05} b={SETS[0].a} y={420} size={84} text="CHANGE THESE 8" hl={["8"]} />
      <Title t={t} at={0.5} b={SETS[0].a} y={530} size={70} text="GTA 6 SETTINGS FIRST" hl={["SETTINGS"]} />
      <Chip t={t} at={1.0} b={SETS[0].a} y={760} bg={C.pink} size={48} from="pop">🎮 GAME FEELS SO MUCH BETTER</Chip>
      <Chip t={t} at={1.8} b={SETS[0].a} y={880} size={40} from="left">PS5 · XBOX SERIES X|S</Chip>

      {/* progress */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", gap: 14, opacity: vis(t, SETS[0].a, TIP) }}>
        {SETS.map((s, i) => { const on = t >= s.a && t < s.b, done = t >= s.b; return <div key={i} style={{ width: on ? 90 : 60, height: 16, borderRadius: 8, background: on ? C.yellow : done ? s.col : "rgba(0,0,0,.6)", border: "3px solid #fff" }} />; })}
      </div>

      {SETS.map((s, i) => <Panel key={i} t={t} s={s} i={i} />)}
      {SETS[2].note && <Chip t={t} at={SETS[2].noteAt!} b={SETS[2].b} y={1290} bg={C.red} size={42} from="pop">{SETS[2].note}</Chip>}

      {/* recap + ask */}
      <Title t={t} at={TIP} b={stop} y={360} size={62} text="📸 SCREENSHOT THIS" hl={["SCREENSHOT"]} />
      <Recap t={t} a={TIP + 0.1} b={stop} />
      <Chip t={t} at={TIP + 0.9} b={ASK} y={1330} bg={C.orange} size={38} from="pop">🧪 STARTING VALUES · TEST ONE AT A TIME</Chip>
      <Chip t={t} at={ASK} b={stop} y={1330} bg={C.purple} size={42} from="pop">💬 WHICH ONE DO YOU CHANGE FIRST?</Chip>

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowset8/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
