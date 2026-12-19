/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): money truck spawn timetable (player-reported).
 * Pictures = the owner's timetable post: the truck and each location picture cropped on their own (no title, no logo text).
 * New bits: truck card that drives in, spinning analog clock + 08→17 timeline with a moving 🚚,
 * phone in-game clock, SPOT → FOLLOW → GRAB step row with cash rain, mini timetable recap.
 * Mike VO (1.0x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TRUCK_WORDS } from "./shadowTruckWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, IN, ImgCard, SHADOW, Stamp, Subscribe, T, TR, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const TRUCK_DURATION = 31.8;
const SRC: ["f" | "t", number][] = [["f", 372.5], ["t", 92], ["f", 168.5], ["t", 124], ["f", 456.5], ["t", 18], ["f", 236.5], ["f", 590.5], ["f", 300.5], ["f", 110.5]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.3, s));
const PAGES = makePages(TRUCK_WORDS);

type Slot = { at: number; b: number; time: string; place: string; src: string; ratio: number; h0: number; h1: number; col: string };
const SLOTS: Slot[] = [
  { at: 7.2, b: 10.24, time: "08:00 – 10:00", place: "OCEAN BEACH", src: "shadowtruck/l1.png", ratio: 3.902, h0: 8, h1: 10, col: C.blue },
  { at: 10.24, b: 13.08, time: "10:00 – 12:00", place: "DOWNTOWN VICE CITY", src: "shadowtruck/l2.png", ratio: 4.0, h0: 10, h1: 12, col: C.purple2 },
  { at: 13.08, b: 15.68, time: "12:00 – 14:00", place: "OCEAN BEACH", src: "shadowtruck/l3.png", ratio: 4.0, h0: 12, h1: 14, col: C.green },
  { at: 15.68, b: 20.2, time: "14:00 – 17:00", place: "TEQUESTA & VC AIRPORT", src: "shadowtruck/l4.png", ratio: 3.78, h0: 14, h1: 17, col: C.orange },
];
const PHONE = 20.24, STEPS = 23.36, SAVE = 26.52;

/** truck picture drives in from the right with speed lines */
const DriveIn: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.9);
  const w = 900, h = w / 2.151;
  const brake = t - a > 0.9 && t - a < 1.2 ? Math.sin((t - a - 0.9) * 30) * 4 : 0;
  return (
    <div style={{ position: "absolute", left: 90 + (1 - k) * 1100, top: 560, width: w, height: h, opacity: v, transform: `rotate(${brake}deg) translateY(${Math.abs(Math.sin(t * 14)) * (k < 1 ? 6 : 1.5)}px)` }}>
      {k < 1 && [0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: w + 20, top: 60 + i * 80, width: 200 * (1 - k), height: 8, borderRadius: 4, background: "rgba(255,255,255,.8)" }} />)}
      <div style={{ width: "100%", height: "100%", borderRadius: 28, overflow: "hidden", boxShadow: `0 0 0 6px #fff, 0 0 40px ${C.green}, ${SHADOW}` }}><Img src={staticFile("shadowtruck/truck.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
    </div>
  );
};

/** analog clock + digital range, hands spin to each slot */
const Clock: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, SLOTS[0].at, SLOTS[3].b);
  if (v <= 0) return null;
  let i = 0;
  SLOTS.forEach((s, j) => { if (t >= s.at) i = j; });
  const s = SLOTS[i], prev = SLOTS[Math.max(0, i - 1)];
  const hr = (i === 0 ? s.h0 - 2 : prev.h0) + (s.h0 - (i === 0 ? s.h0 - 2 : prev.h0)) * p(t, s.at, s.at + 0.7, BOUNCE);
  const D = 250;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", justifyContent: "center", alignItems: "center", gap: 34, opacity: v }}>
      <div style={{ position: "relative", width: D, height: D, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #fff, #e6e1ee)", border: `10px solid ${s.col}`, boxShadow: `0 0 30px ${s.col}, ${SHADOW}` }}>
        {[...Array(12)].map((_, k) => <div key={k} style={{ position: "absolute", left: D / 2 - 13, top: D / 2 - 3, width: 16, height: 6, borderRadius: 3, background: "#222", transformOrigin: "-87px 3px", transform: `translateX(108px) rotate(${k * 30}deg)` }} />)}
        <div style={{ position: "absolute", left: D / 2 - 6, top: D / 2 - 70, width: 12, height: 76, borderRadius: 6, background: "#111", transformOrigin: "6px 70px", transform: `rotate(${hr * 30}deg)` }} />
        <div style={{ position: "absolute", left: D / 2 - 4, top: D / 2 - 98, width: 8, height: 104, borderRadius: 4, background: C.red, transformOrigin: "4px 98px", transform: `rotate(${hr * 360}deg)` }} />
        <div style={{ position: "absolute", left: D / 2 - 14, top: D / 2 - 14, width: 28, height: 28, borderRadius: "50%", background: "#111" }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={T(30, { color: "rgba(255,255,255,.8)", letterSpacing: 3, textShadow: "0 3px 0 #000" })}>SLOT {i + 1}/4</div>
        <div key={i} style={{ padding: "10px 22px 14px", borderRadius: 18, background: s.col, boxShadow: SHADOW, transform: `scale(${pop(t, s.at)})`, ...T(52, { whiteSpace: "nowrap" }) }}>{s.time}</div>
      </div>
    </div>
  );
};

/** 08→17 timeline with moving truck */
const Timeline: React.FC<{ t: number; y: number }> = ({ t, y }) => {
  const v = vis(t, SLOTS[0].at, SLOTS[3].b);
  if (v <= 0) return null;
  const x0 = 120, x1 = 960, hx = (h: number) => x0 + ((h - 8) / 9) * (x1 - x0);
  let i = 0;
  SLOTS.forEach((s, j) => { if (t >= s.at) i = j; });
  const s = SLOTS[i];
  const pos = s.h0 + (s.h1 - s.h0) * p(t, s.at, s.b, (z) => z);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, height: 110, opacity: v }}>
      {SLOTS.map((sl, j) => <div key={j} style={{ position: "absolute", left: hx(sl.h0) + 3, width: hx(sl.h1) - hx(sl.h0) - 6, top: 50, height: 20, borderRadius: 10, background: t >= sl.at ? sl.col : "rgba(0,0,0,.55)", border: "2px solid rgba(255,255,255,.7)" }} />)}
      {[8, 10, 12, 14, 17].map((h) => <div key={h} style={{ position: "absolute", left: hx(h) - 40, width: 80, top: 78, textAlign: "center", ...T(26, { textShadow: "0 3px 0 #000" }) }}>{h}:00</div>)}
      <div style={{ position: "absolute", left: hx(pos) - 34, top: -6, fontSize: 56, transform: "scaleX(-1)" }}>🚚</div>
    </div>
  );
};

/** phone showing the in-game clock */
const Phone: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const mins = Math.floor(p(t, a, b, (z) => z) * 59);
  return (
    <div style={{ position: "absolute", left: 540 - 190, top: 520, width: 380, height: 660, borderRadius: 54, background: "#111", border: "8px solid #3a3a44", boxShadow: `0 0 40px ${C.purple}, ${SHADOW}`, opacity: v, transform: `scale(${pop(t, a)}) rotate(${Math.sin((t - a) * 2) * 3}deg)`, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 14, borderRadius: 42, background: "linear-gradient(170deg, #ff5fa2, #7b2cf5 55%, #1c1033)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center", ...T(30, { letterSpacing: 4, color: "rgba(255,255,255,.85)" }) }}>IN-GAME TIME</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", ...T(120, { textShadow: "0 6px 0 rgba(0,0,0,.35)" }) }}>08:{String(mins).padStart(2, "0")}</div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 380, padding: "18px 20px", borderRadius: 22, background: "rgba(255,255,255,.18)", ...T(30) }}>🚚 Money truck window open</div>
    </div>
  );
};

/** spot → follow → grab */
const StepRow: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const items: [string, string, number][] = [["🔍", "SPOT", a], ["🚚", "FOLLOW", 24.4], ["💵", "GRAB", 25.32]];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: v }}>
      {items.map(([e, l, at], i) => (
        <React.Fragment key={i}>
          <div style={{ width: 240, height: 260, borderRadius: 30, background: t >= at ? "rgba(22,163,74,.92)" : "rgba(10,8,16,.75)", border: "5px solid #fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, boxShadow: SHADOW, transform: `scale(${t >= at ? 0.7 + 0.3 * pop(t, at) : 0.7})` }}>
            <div style={{ fontSize: 100 }}>{e}</div>
            <div style={T(42)}>{l}</div>
          </div>
          {i < 2 && <div style={T(60, { opacity: t >= items[i + 1][2] ? 1 : 0.3, textShadow: "0 4px 0 #000" })}>→</div>}
        </React.Fragment>
      ))}
    </div>
  );
};

const CashRain: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  if (t < a || t > b) return null;
  return <>{[...Array(14)].map((_, i) => { const st = a + i * 0.12; const ph = (t - st) / 1.6; if (ph < 0 || ph > 1) return null; return <div key={i} style={{ position: "absolute", left: 60 + ((i * 137) % 940), top: 200 + ph * 1100, fontSize: 64, transform: `rotate(${ph * 360 * (i % 2 ? 1 : -1)}deg)`, opacity: 1 - ph * 0.6 }}>💵</div>; })}</>;
};

/** mini recap of all 4 slots */
const Recap: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 110, right: 110, top: 560, display: "flex", flexDirection: "column", gap: 16, opacity: v }}>
      {SLOTS.map((s, i) => {
        const k = p(t, a + 0.1 + i * 0.12, a + 0.45 + i * 0.12, BOUNCE);
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, padding: "14px 20px", borderRadius: 22, background: "rgba(10,8,16,.9)", borderLeft: `14px solid ${s.col}`, boxShadow: SHADOW, transform: `translateX(${(1 - k) * (i % 2 ? 900 : -900)}px)` }}>
            <div style={T(38, { color: s.col === C.purple2 ? "#d7b3ff" : s.col, whiteSpace: "nowrap" })}>{s.time.replace(/:00/g, "")}</div>
            <div style={T(34, { whiteSpace: "nowrap" })}>{s.place}</div>
          </div>
        );
      })}
    </div>
  );
};

export const ShadowTruck: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 28.95, subAt = 29.05, tapT = 30.3;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.06] as [number, string, number]),
    [0.3, "swish_long", 0.08], [1.25, "impact", 0.08], [2.72, "pop", 0.08],
    ...SLOTS.map((s) => [s.at, "tick", 0.12] as [number, string, number]),
    ...SLOTS.map((s) => [s.at + 0.6, "ding", 0.06] as [number, string, number]),
    [PHONE, "pop", 0.08], [STEPS, "pop", 0.07], [24.4, "pop", 0.07], [25.32, "bell", 0.07],
    [SAVE, "whoosh", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : TRUCK_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={SLOTS[0].at} y={420} size={74} text="MONEY TRUCK SPAWN TIMES" hl={["MONEY", "TRUCK"]} />
      <DriveIn t={t} a={0.3} b={SLOTS[0].at} />
      <Chip t={t} at={2.72} b={SLOTS[0].at} y={1080} bg={C.green} size={42} from="left">💰 PLAYERS SAY IT'S ON A SCHEDULE</Chip>
      <Chip t={t} at={5.04} b={SLOTS[0].at} y={1185} bg={C.pink} size={42} from="right">📍 WHERE + ⏰ WHEN</Chip>

      {/* timetable */}
      <Clock t={t} />
      {SLOTS.map((s, i) => (
        <React.Fragment key={i}>
          <ImgCard t={t} a={s.at + 0.05} b={s.b} src={s.src} top={600} w={900} ratio={s.ratio} accent={s.col} mode={(["flip", "swing", "zoom", "unfold"] as const)[i]} />
          <Chip t={t} at={s.at + 0.45} b={s.b} y={920} bg={s.col} size={54} from={i % 2 ? "right" : "left"}>📍 {s.place}</Chip>
        </React.Fragment>
      ))}
      <Timeline t={t} y={1010} />

      {/* in-game time */}
      <Title t={t} at={PHONE} b={STEPS} y={430} size={70} text="IN-GAME TIME!" hl={["IN-GAME"]} />
      <Phone t={t} a={PHONE + 0.1} b={STEPS} />

      {/* spot follow grab */}
      <Title t={t} at={STEPS} b={SAVE} y={450} size={70} text="THEN…" hl={["THEN…"]} />
      <StepRow t={t} a={STEPS} b={SAVE} />
      <CashRain t={t} a={25.3} b={SAVE + 0.4} />
      <Stamp t={t} at={25.8} b={SAVE} y={1080} text="$$$ CASH" color={C.green} size={76} rot={-6} />

      {/* save */}
      <Chip t={t} at={SAVE} b={stop} y={430} bg={C.yellow} size={50} from="pop"><span style={{ color: "#111" }}>📌 SAVE THIS TIMETABLE</span></Chip>
      <Recap t={t} a={SAVE} b={stop} />
      <Chip t={t} at={27.64} b={stop} y={1130} bg={C.purple} size={40} from="pop">💬 DID IT WORK FOR YOU?</Chip>

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowtruck/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
