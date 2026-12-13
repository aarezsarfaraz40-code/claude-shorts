/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 5 GTA 6 controls most players don't know.
 * Full-screen gameplay; each control's OWN picture is cropped separately from the owner's reference
 * (never the whole infographic, no header/logo). New bits: PS + Xbox button combos that press in sync
 * with the voice, NPC rage burst, flying cash, shoulder-swap crosshair, spinning wheel, drift HOLD meter.
 * Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CTL_WORDS } from "./shadowCtlWords";
import { BOUNCE, C, Captions, Chip, CutFlash, Dots, F, Gameplay, TR, BG_SOFT, ImgCard, SHADOW, STROKE, Stamp, Subscribe, T, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const CTL_DURATION = 40.4;
export const CTL_SRC: ["f" | "t", number][] = [["f", 20], ["t", 10], ["f", 44], ["t", 18], ["f", 68], ["t", 38], ["f", 92], ["t", 56], ["f", 165.5], ["t", 88], ["t", 118]];
const SHOTS = CTL_SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.67, s));
const PAGES = makePages(CTL_WORDS);
const TIPS = [
  { a: 3.55, b: 9.79, src: "shadowctl/flip.png", accent: C.pink },
  { a: 9.81, b: 15.38, src: "shadowctl/rob.png", accent: C.green },
  { a: 15.4, b: 21.34, src: "shadowctl/swap.png", accent: C.orange },
  { a: 21.36, b: 27.0, src: "shadowctl/drive.png", accent: C.blue },
  { a: 27.02, b: 35.38, src: "shadowctl/drift.png", accent: C.purple },
];

const BTN: Record<string, { bg: string; fg: string; round?: boolean }> = {
  L2: { bg: "#2B2B33", fg: "#fff" }, R1: { bg: "#2B2B33", fg: "#fff" }, LT: { bg: "#2B2B33", fg: "#fff" }, RB: { bg: "#2B2B33", fg: "#fff" },
  "△": { bg: "#1E1E24", fg: "#3DDC97", round: true }, "✕": { bg: "#1E1E24", fg: "#5AA9FF", round: true },
  Y: { bg: "#E8B500", fg: "#111", round: true }, A: { bg: "#16A34A", fg: "#fff", round: true },
  "✚": { bg: "#2B2B33", fg: "#fff", round: true },
};
/** one button that presses down at `at` */
const Btn: React.FC<{ t: number; k: string; at: number; hold?: number }> = ({ t, k, at, hold }) => {
  const s = BTN[k] ?? BTN.L2;
  const pressed = t >= at && t < at + (hold ?? 0.35);
  const flash = t >= at ? Math.max(0, 1 - (t - at) / 0.5) : 0;
  return (
    <div style={{ minWidth: s.round ? 104 : 140, height: 104, padding: s.round ? 0 : "0 22px", borderRadius: s.round ? 52 : 26, background: s.bg, border: `5px solid ${t >= at ? C.yellow : "#fff"}`,
      display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 ${pressed ? 2 : 10}px 0 #000, 0 0 ${30 * flash}px ${C.yellow}`, transform: `translateY(${pressed ? 8 : 0}px) scale(${1 + 0.12 * flash})`, ...T(k.length > 1 && !s.round ? 56 : 62, { color: s.fg }) }}>{k}</div>
  );
};
/** PS row + Xbox row of a combo */
const Combo: React.FC<{ t: number; a: number; b: number; y: number; ps: string[]; xb: string[]; at: number[]; hold?: number }> = ({ t, a, b, y, ps, xb, at, hold }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const row = (keys: string[], icon: string, i: number) => (
    <div style={{ display: "flex", alignItems: "center", gap: 20, transform: `translateX(${(1 - p(t, a + i * 0.15, a + i * 0.15 + 0.45, BOUNCE)) * (i ? 900 : -900)}px)` }}>
      <div style={{ width: 118, padding: "8px 0 12px", borderRadius: 18, background: i ? "#107C10" : "#003791", border: "4px solid #fff", textAlign: "center", ...T(34) }}>{icon}</div>
      {keys.map((k, j) => (
        <React.Fragment key={j}>
          {j > 0 && <div style={T(64, { textShadow: STROKE })}>+</div>}
          <Btn t={t} k={k} at={at[j]} hold={hold} />
        </React.Fragment>
      ))}
      {hold && <div style={{ ...T(40, { color: C.yellow, textShadow: STROKE }) }}>HOLD</div>}
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, opacity: v }}>
      {row(ps, "PS", 0)}
      {row(xb, "XBOX", 1)}
    </div>
  );
};

/** angry NPC reaction burst */
const Rage: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const items = ["😡", "💢", "🤬", "💢", "😤"];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, height: 1, opacity: v }}>
      {items.map((e, i) => {
        const k = p(t, at + i * 0.08, at + i * 0.08 + 0.5, BOUNCE);
        const ang = (-150 + i * 30) * Math.PI / 180;
        return <div key={i} style={{ position: "absolute", left: 540 - 50 + Math.cos(ang) * 300 * k, top: -50 + Math.sin(ang) * 130 * k, fontSize: 100, transform: `scale(${k}) rotate(${Math.sin(t * 9 + i) * 12}deg)` }}>{e}</div>;
      })}
    </div>
  );
};

/** cash bills fly up + counter */
const CashFly: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, height: 1, opacity: v }}>
      {Array.from({ length: 9 }).map((_, i) => {
        const tt = t - at - i * 0.09;
        if (tt < 0) return null;
        const x = 540 + (i - 4) * 95 + Math.sin(tt * 4 + i) * 30;
        return <div key={i} style={{ position: "absolute", left: x - 45, top: -tt * 260 + 60, fontSize: 90, opacity: Math.max(0, 1 - tt / 1.6), transform: `rotate(${(i - 4) * 9 + tt * 60}deg)` }}>💵</div>;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 40, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "10px 30px 14px", borderRadius: 24, background: C.green, border: "6px solid #fff", boxShadow: `0 0 30px ${C.green}, ${SHADOW}`, transform: `scale(${pop(t, at)}) rotate(-3deg)`, ...T(66) }}>💰 CASH + VALUABLES</div>
      </div>
    </div>
  );
};

/** crosshair hops left <-> right */
const ShoulderSwap: React.FC<{ t: number; at: number; b: number; y: number; l: number; r: number }> = ({ t, at, b, y, l, r }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const side = t < l ? 0 : t < r ? -1 : 1;
  const k = t < l ? 0 : t < r ? p(t, l, l + 0.3, BOUNCE) : p(t, r, r + 0.3, BOUNCE);
  const x = side === 0 ? 0 : side < 0 ? -230 * k : -230 + 460 * k;
  return (
    <div style={{ position: "absolute", left: 140, right: 140, top: y, height: 170, transform: `translateY(-50%) scale(${pop(t, at)})`, opacity: v, borderRadius: 30, background: "rgba(10,8,16,.8)", border: "5px solid #fff", boxShadow: SHADOW }}>
      <div style={{ position: "absolute", left: 30, top: 50, ...T(56, { color: side < 0 ? C.yellow : "#777" }) }}>◀ L</div>
      <div style={{ position: "absolute", right: 30, top: 50, ...T(56, { color: side > 0 ? C.yellow : "#777" }) }}>R ▶</div>
      <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(calc(-50% + ${x}px), -50%)`, fontSize: 110 }}>🎯</div>
    </div>
  );
};

/** steering wheel spins, partner badge */
const Wheel: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 26, opacity: v, transform: "translateY(-50%)" }}>
      <div style={{ fontSize: 150, transform: `scale(${pop(t, at)}) rotate(${Math.sin((t - at) * 3) * 70}deg)` }}>🛞</div>
      <div style={{ padding: "12px 28px 16px", borderRadius: 22, background: C.blue, border: "5px solid #fff", boxShadow: SHADOW, transform: `scale(${pop(t, at + 0.2)})`, ...T(56) }}>👩 PARTNER DRIVES</div>
    </div>
  );
};

/** drift hold meter fills while L2 held */
const DriftMeter: React.FC<{ t: number; at: number; b: number; y: number; full: number }> = ({ t, at, b, y, full }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at, full);
  const done = t >= full;
  return (
    <div style={{ position: "absolute", left: 150, right: 150, top: y, opacity: v, transform: `scale(${pop(t, at)})` }}>
      <div style={{ ...T(52, { textAlign: "center", textShadow: STROKE, color: done ? C.yellow : "#fff" }) }}>{done ? "💨 LONGER DRIFTS!" : "DRIFT…"}</div>
      <div style={{ marginTop: 14, height: 50, borderRadius: 25, background: "rgba(10,8,16,.85)", border: "5px solid #fff", overflow: "hidden", boxShadow: done ? `0 0 34px ${C.purple2}` : SHADOW }}>
        <div style={{ width: `${k * 100}%`, height: "100%", background: `linear-gradient(90deg, ${C.purple}, ${C.pink})` }} />
      </div>
    </div>
  );
};

/** hook: buttons orbit a pad */
const PadOrbit: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const keys = ["L2", "R1", "△", "✕", "✚"];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, height: 1, opacity: v }}>
      <div style={{ position: "absolute", left: 540 - 110, top: -110, fontSize: 200, transform: `scale(${pop(t, at)}) rotate(${Math.sin(t * 3) * 8}deg)` }}>🎮</div>
      {keys.map((k, i) => {
        const kk = p(t, at + 0.3 + i * 0.1, at + 0.8 + i * 0.1, BOUNCE);
        const ang = t * 1.1 + (i / keys.length) * Math.PI * 2;
        return (
          <div key={i} style={{ position: "absolute", left: 540 + Math.cos(ang) * 330 * kk - 60, top: Math.sin(ang) * 190 * kk - 50, transform: `scale(${kk * 0.85})` }}>
            <Btn t={t} k={k} at={1e9} />
          </div>
        );
      })}
    </div>
  );
};

export const ShadowCtl: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 37.8, tapT = 39.0;
  const s = (x: number) => x / 1.06; // raw VO time -> sped-up time
  const PRESS: number[] = [s(6.24), s(7.36), s(12.8), s(13.84), s(18.96), s(19.92), s(25.44), s(26.32), s(31.36)];
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.5, "pop", 0.08], [2.4, "riser", 0.05],
    ...TIPS.map((x) => [x.a, "ding", 0.08] as [number, string, number]),
    ...PRESS.map((x) => [x, "tick", 0.13] as [number, string, number]),
    [s(9.36), "boom", 0.08], [s(15.36), "ding", 0.09], [s(21.36), "pop", 0.08], [s(21.84), "pop", 0.08], [s(27.2), "whoosh", 0.08],
    [s(33.36), "riser", 0.06], [s(34.72), "impact", 0.09], [35.4, "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const cardTop = 470;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : CTL_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={3.5} y={360} size={84} text="5 SECRET CONTROLS 🎮" hl={["SECRET"]} />
      <Chip t={t} at={0.5} b={3.5} y={520} bg={C.pink} size={50} from="pop">MOST PLAYERS DON'T KNOW</Chip>
      <PadOrbit t={t} at={0.6} b={3.5} y={900} />

      {/* tips */}
      <Dots t={t} items={TIPS} y={255} />
      {TIPS.map((x, i) => (
        <ImgCard key={i} t={t} a={x.a} b={x.b} src={x.src} top={cardTop} w={i === 4 ? 840 : 680} ratio={i === 4 ? 2.07 : 1.4} accent={x.accent}
          mode={(["drop", "swing", "glitch", "unfold", "zoom"] as const)[i]} />
      ))}

      {/* 1 flip them off */}
      <Title t={t} at={4.0} b={9.79} y={410} size={66} text="FLIP THEM OFF 🖕" hl={["FLIP"]} />
      <Combo t={t} a={4.9} b={9.79} y={1040} ps={["L2", "R1"]} xb={["LT", "RB"]} at={[s(6.24), s(7.36)]} />
      <Rage t={t} at={s(9.36)} b={9.79} y={1400} />

      {/* 2 rob anyone */}
      <Title t={t} at={10.3} b={15.38} y={410} size={66} text="ROB ANYONE 🔫" hl={["ROB"]} />
      <Combo t={t} a={11.3} b={15.38} y={1040} ps={["L2", "△"]} xb={["LT", "Y"]} at={[s(12.8), s(13.84)]} />
      <CashFly t={t} at={s(15.36)} b={15.38 + 0.01} y={1300} />

      {/* 3 swap shoulders */}
      <Title t={t} at={16.4} b={21.34} y={410} size={64} text="SWAP SHOULDERS 🎯" hl={["SWAP"]} />
      <Combo t={t} a={16.9} b={21.34} y={1040} ps={["L2", "✚"]} xb={["LT", "✚"]} at={[s(18.96), s(19.92)]} />
      <ShoulderSwap t={t} at={19.6} b={21.34} y={1390} l={s(21.36)} r={s(21.84)} />

      {/* 4 let them drive */}
      <Title t={t} at={22.4} b={27.0} y={410} size={66} text="LET THEM DRIVE 🚗" hl={["DRIVE"]} />
      <Combo t={t} a={22.9} b={27.0} y={1040} ps={["✚", "✕"]} xb={["✚", "A"]} at={[s(25.44), s(26.32)]} />
      <Wheel t={t} at={s(27.2)} b={27.0} y={1390} />

      {/* 5 drift */}
      <Title t={t} at={27.9} b={35.38} y={410} size={64} text="DRIFT LIKE A PRO 💨" hl={["DRIFT"]} />
      <Combo t={t} a={28.6} b={35.38} y={930} ps={["L2"]} xb={["LT"]} at={[s(31.36)]} hold={s(34.48) - s(31.36)} />
      <DriftMeter t={t} at={s(31.36)} b={35.38} y={1210} full={s(33.8)} />
      <Stamp t={t} at={s(34.72)} b={35.38} y={1440} text="XBOX = LT" color={C.green} size={64} rot={-5} />

      {/* outro */}
      <Title t={t} at={35.4} b={37.75} y={600} size={66} text="WHICH ONE DID YOU NOT KNOW? 👇" hl={["NOT"]} />
      <Thumbs t={t} items={TIPS} a={35.45} b={37.75} top={760} numbered />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={37.75} />
      <Audio src={staticFile("shadowctl/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
