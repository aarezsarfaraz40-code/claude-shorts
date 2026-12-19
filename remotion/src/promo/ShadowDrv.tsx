/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 5 driving settings players recommend in GTA 6.
 * Full-screen gameplay; the reference's ONLY picture (the purple car) is cropped on its own — the list rows
 * are rebuilt as our own animated settings menu (no header/logo/infographic). New bits: game-style
 * settings panel whose rows light up and slide to their value in sync with the voice, stick deadzone demo,
 * camera-lag demo, balance scale.
 * Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DRV_WORDS } from "./shadowDrvWords";
import { BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, TR, BG_SOFT, ImgCard, SHADOW, STROKE, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const DRV_DURATION = 36.3;
export const DRV_SRC: ["f" | "t", number][] = [["f", 189.5], ["t", 34], ["f", 213.5], ["f", 263], ["t", 28], ["f", 311], ["f", 335], ["t", 152], ["f", 460.5], ["f", 532.5]];
const SHOTS = DRV_SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.63, s));
const PAGES = makePages(DRV_WORDS);

type Row = { icon: string; name: string; sub: string; on: number; set: number; from: number; to: number; max: number; label?: (v: number) => string };
const ROWS: Row[] = [
  { icon: "🕹️", name: "DEADZONE (LEFT STICK)", sub: "more precise control", on: 6.88, set: 8.88, from: 50, to: 1, max: 100 },
  { icon: "🚗", name: "HEIGHT (ALL VEHICLES)", sub: "steadier ride", on: 11.2, set: 13.92, from: 1, to: 3, max: 3, label: (v) => (Math.round(v) >= 3 ? "HIGH 3/3" : Math.round(v) === 2 ? "MID 2/3" : "LOW 1/3") },
  { icon: "↔️", name: "HORIZONTAL FOLLOW SPEED", sub: "driver · smoother steering", on: 14.8, set: 18.32, from: 5, to: 10, max: 10 },
  { icon: "↕️", name: "VERTICAL FOLLOW SPEED", sub: "driver · balanced camera", on: 19.2, set: 21.52, from: 5, to: 10, max: 10 },
  { icon: "⏱️", name: "FOLLOW DELAY", sub: "driver · less camera lag", on: 23.76, set: 25.44, from: 5, to: 0, max: 10 },
];

/** our own game-style settings menu */
const Settings: React.FC<{ t: number; a: number; b: number; top: number }> = ({ t, a, b, top }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const cur = ROWS.reduce((acc, r, i) => (t >= r.on - 0.05 ? i : acc), -1);
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top, opacity: v, transform: `translateY(${(1 - p(t, a, a + 0.5, BOUNCE)) * 900}px)`,
      borderRadius: 34, background: "rgba(12,9,22,.82)", border: `5px solid ${C.purple2}`, boxShadow: `0 0 40px rgba(139,44,245,.55), ${SHADOW}`, padding: "18px 18px 22px" }}>
      {ROWS.map((r, i) => {
        const on = i === cur;
        const shown = t >= r.on - 0.05;
        const kv = p(t, r.set, r.set + 0.6, BOUNCE);
        const val = r.from + (r.to - r.from) * (t >= r.set ? Math.min(1, kv) : 0);
        const done = t >= r.set + 0.3;
        const kin = p(t, r.on - 0.05, r.on + 0.35, BOUNCE);
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, height: 140, marginTop: i ? 10 : 0, padding: "0 20px", borderRadius: 24,
            background: on ? "linear-gradient(90deg, rgba(139,44,245,.95), rgba(255,46,136,.85))" : "rgba(255,255,255,.06)",
            border: `4px solid ${on ? "#fff" : "transparent"}`, opacity: shown ? 1 : 0.28, transform: `scale(${on ? 1 + 0.03 * kin : 0.97})` }}>
            <div style={{ width: 70, height: 70, borderRadius: 18, background: on ? C.yellow : "rgba(0,0,0,.5)", display: "flex", alignItems: "center", justifyContent: "center", ...T(38, { color: "#111" }) }}>{i + 1}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ ...T(33), whiteSpace: "nowrap" }}>{r.icon} {r.name}</div>
              <div style={{ ...T(26, { fontWeight: 700, color: "rgba(255,255,255,.8)", marginTop: 6 }) }}>{r.sub}</div>
              <div style={{ marginTop: 10, height: 14, borderRadius: 7, background: "rgba(0,0,0,.55)", overflow: "hidden" }}>
                <div style={{ width: `${shown ? (val / r.max) * 100 : 0}%`, height: "100%", background: done ? C.yellow : "#fff" }} />
              </div>
            </div>
            <div style={{ minWidth: 136, textAlign: "center", padding: "8px 14px 12px", borderRadius: 18, background: done ? C.yellow : "rgba(0,0,0,.6)",
              transform: `scale(${t >= r.set ? 1 + 0.25 * (1 - p(t, r.set, r.set + 0.5)) : 1})`, ...T(r.label ? 34 : 54, { color: done ? "#111" : "#fff", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }) }}>
              {shown ? (r.label ? r.label(val) : Math.round(val)) : "–"}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** stick + deadzone ring shrinking */
const StickDemo: React.FC<{ t: number; at: number; b: number; y: number; set: number }> = ({ t, at, b, y, set }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, set, set + 0.8);
  const dz = 120 - 104 * k;
  const nub = Math.sin(t * 5) * 70;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 34, opacity: v, transform: `translateY(-50%) scale(${pop(t, at)})` }}>
      <div style={{ position: "relative", width: 250, height: 250, borderRadius: "50%", background: "rgba(10,8,16,.85)", border: "6px solid #fff", boxShadow: SHADOW }}>
        <div style={{ position: "absolute", left: 125 - dz, top: 125 - dz, width: dz * 2, height: dz * 2, borderRadius: "50%", background: "rgba(229,36,59,.35)", border: `4px dashed ${C.red}` }} />
        <div style={{ position: "absolute", left: 125 - 45 + nub, top: 125 - 45, width: 90, height: 90, borderRadius: "50%", background: Math.abs(nub) > dz - 20 ? C.green : "#666", border: "5px solid #fff" }} />
      </div>
      <div style={{ ...T(50, { textShadow: STROKE, color: k > 0.9 ? C.green : "#fff", width: 360 }) }}>{k > 0.9 ? "✅ INSTANT RESPONSE" : "DEAD ZONE = IGNORED INPUT"}</div>
    </div>
  );
};

/** camera frame trailing a car: lag -> locked */
const LagDemo: React.FC<{ t: number; at: number; b: number; y: number; set: number }> = ({ t, at, b, y, set }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, set, set + 0.6);
  const carX = Math.sin((t - at) * 2.4) * 260;
  const lag = (1 - k) * 0.45;
  const camX = Math.sin((t - at - lag) * 2.4) * 260;
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top: y, height: 230, transform: `translateY(-50%) scale(${pop(t, at)})`, opacity: v, borderRadius: 30, background: "rgba(10,8,16,.8)", border: "5px solid #fff", boxShadow: SHADOW, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: "50%", top: 30, transform: `translateX(calc(-50% + ${camX}px))`, width: 200, height: 150, border: `6px solid ${k > 0.9 ? C.green : C.red}`, borderRadius: 16 }} />
      <div style={{ position: "absolute", left: "50%", top: 50, transform: `translateX(calc(-50% + ${carX}px)) scaleX(${Math.cos((t - at) * 2.4) > 0 ? -1 : 1})`, fontSize: 100 }}>🚗</div>
      <div style={{ position: "absolute", left: 24, bottom: 14, ...T(34, { color: k > 0.9 ? C.green : C.red }) }}>{k > 0.9 ? "CAMERA LOCKED ✅" : "CAMERA LAG ❌"}</div>
    </div>
  );
};

/** balance scale wobbling then settling */
const Balance: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const damp = Math.max(0, 1 - (t - at) / 1.8);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v, transform: "translateY(-50%)" }}>
      <div style={{ fontSize: 190, transform: `scale(${pop(t, at)}) rotate(${Math.sin((t - at) * 9) * 22 * damp}deg)` }}>⚖️</div>
    </div>
  );
};

export const ShadowDrv: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 33.6, tapT = 34.8;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.4, "pop", 0.08], [1.7, "glitch", 0.07], [2.48, "pop", 0.08], [4.24, "pop", 0.08], [6.6, "whoosh", 0.08],
    ...ROWS.map((r) => [r.on, "tick", 0.12] as [number, string, number]),
    ...ROWS.map((r) => [r.set, "ding", 0.08] as [number, string, number]),
    [28.28, "pop", 0.08], [28.96, "riser", 0.05], [30.96, "pop", 0.08], [31.4, "impact", 0.09],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : DRV_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={6.75} y={360} size={80} text="DRIVING FEELS CLUNKY? 🚗" hl={["CLUNKY?"]} />
      <ImgCard t={t} a={0.35} b={6.75} src="shadowdrv/car.png" top={500} w={900} ratio={2.4} accent={C.purple} mode="swing" />
      <Stamp t={t} at={1.68} b={2.45} y={1010} text="CLUNKY 😩" color={C.red} size={70} />
      <Chip t={t} at={2.48} b={6.75} y={1010} bg={C.purple} size={52} from="left">⚙️ CHANGE THESE 5 SETTINGS</Chip>
      <Chip t={t} at={4.24} b={6.75} y={1130} bg="rgba(10,8,16,.92)" size={46} from="right">🎮 PLAYERS: HUGE DIFFERENCE</Chip>

      {/* settings menu */}
      <Title t={t} at={6.7} b={28.2} y={300} size={62} text="⚙️ DRIVING SETTINGS" hl={["DRIVING"]} />
      <Settings t={t} a={6.7} b={28.2} top={370} />
      <StickDemo t={t} at={7.6} b={11.1} y={1330} set={8.88} />
      <Chip t={t} at={13.92} b={14.75} y={1330} bg={C.green} size={54} from="pop">🚗 STEADIER RIDE</Chip>
      <Chip t={t} at={18.32} b={19.15} y={1330} bg={C.blue} size={54} from="pop">↔️ MAX = 10</Chip>
      <Chip t={t} at={21.52} b={23.7} y={1330} bg={C.blue} size={54} from="pop">↕️ ALSO 10</Chip>
      <LagDemo t={t} at={24.4} b={28.2} y={1330} set={25.44} />

      {/* find your balance */}
      <ImgCard t={t} a={28.28} b={30.9} src="shadowdrv/car.png" top={500} w={900} ratio={2.4} accent={C.green} mode="flip" />
      <Chip t={t} at={28.4} b={30.9} y={1010} bg={C.green} size={54} from="pop">💡 FIND YOUR BALANCE</Chip>
      <Balance t={t} at={28.96} b={30.9} y={1220} />

      {/* outro */}
      <Title t={t} at={30.96} b={33.4} y={600} size={70} text="DID IT FIX YOUR DRIVING? 👇" hl={["FIX"]} />
      <Stamp t={t} at={31.4} b={33.4} y={860} text="COMMENT 👇" color={C.purple2} size={72} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={33.4} />
      <Audio src={staticFile("shadowdrv/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
