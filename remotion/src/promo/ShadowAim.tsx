/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): never miss a shot — 6 GTA 6 aim settings to change first.
 * Soft-blurred mixed gameplay/trailer background; the reference's only picture (the bandana gunman) is cropped
 * on its own; every setting is rebuilt as our own animated menu widget (no infographic, no header/watermark).
 * New bits: typed settings breadcrumb, segmented targeting picker, assist slider, three toggles, deadzone
 * stepper, sensitivity dial, big accessible-combat switch, crosshair hit-marker.
 * Mike VO (sped 1.06x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AIM_WORDS } from "./shadowAimWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, ImgCard, SHADOW, STROKE, Stamp, Subscribe, T, TR, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const AIM_DURATION = 38.4;
export const AIM_SRC: ["f" | "t", number][] = [["t", 142], ["f", 92], ["t", 106], ["f", 311], ["t", 148], ["f", 663.5], ["t", 22], ["f", 818.5], ["t", 58], ["f", 986.5], ["t", 134]];
const SHOTS = AIM_SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.5, s));
const PAGES = makePages(AIM_WORDS);
const s = (x: number) => x / 1.06;
const PANEL: React.CSSProperties = { borderRadius: 34, background: "rgba(12,9,22,.86)", border: `5px solid ${C.pink}`, boxShadow: `0 0 36px rgba(255,46,136,.45), ${SHADOW}` };

/** settings path typed out */
const Crumb: React.FC<{ t: number; a: number; b: number; y: number; path: string[] }> = ({ t, a, b, y, path }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", gap: 10, opacity: v }}>
      {path.map((x, i) => {
        const k = pop(t, a + i * 0.14);
        return <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, transform: `scale(${k})` }}>
          {i > 0 && <span style={T(34, { color: C.pink, textShadow: STROKE })}>›</span>}
          <span style={{ padding: "6px 16px 9px", borderRadius: 14, background: i === path.length - 1 ? C.pink : "rgba(10,8,16,.85)", ...T(30) }}>{x}</span>
        </div>;
      })}
    </div>
  );
};

/** 1: segmented picker */
const Picker: React.FC<{ t: number; a: number; b: number; y: number; marks: [number, number, string][] }> = ({ t, a, b, y, marks }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const opts = ["LOCK-ON", "PARTIAL", "FREE AIM"];
  const cur = marks.reduce((acc, m) => (t >= m[0] ? m : acc), [0, 1, ""] as [number, number, string]);
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: y, padding: 18, ...PANEL, opacity: v, transform: `scale(${pop(t, a)})` }}>
      <div style={{ position: "relative", display: "flex", gap: 0, borderRadius: 24, background: "rgba(255,255,255,.08)", height: 120 }}>
        <div style={{ position: "absolute", top: 0, bottom: 0, width: "33.33%", left: `${cur[1] * 33.33}%`, borderRadius: 24, background: cur[1] === 1 ? C.green : C.pink, boxShadow: SHADOW }} />
        {opts.map((o, i) => <div key={i} style={{ position: "relative", flex: 1, display: "flex", alignItems: "center", justifyContent: "center", ...T(42) }}>{o}</div>)}
      </div>
      <div style={{ textAlign: "center", marginTop: 16, ...T(48, { color: cur[1] === 1 ? C.green : C.yellow }) }}>{cur[2] || " "}</div>
    </div>
  );
};

/** 2 / 5: slider 0..10 */
const Slider: React.FC<{ t: number; a: number; b: number; y: number; label: string; to: number; set: number; ghost?: [number, number] }> = ({ t, a, b, y, label, to, set, ghost }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, set, set + 0.7, BOUNCE);
  const val = 5 + (to - 5) * (t >= set ? k : 0);
  const g = ghost && t >= ghost[0] ? ghost[1] : null;
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: y, padding: "26px 34px 34px", ...PANEL, opacity: v, transform: `scale(${pop(t, a)})` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={T(44)}>{label}</div>
        <div style={{ padding: "6px 22px 10px", borderRadius: 18, background: t >= set + 0.3 ? C.yellow : "rgba(0,0,0,.6)", ...T(64, { color: t >= set + 0.3 ? "#111" : "#fff", fontVariantNumeric: "tabular-nums" }) }}>{Math.round(val)}</div>
      </div>
      <div style={{ position: "relative", marginTop: 28, height: 26, borderRadius: 13, background: "rgba(255,255,255,.12)" }}>
        <div style={{ width: `${val * 10}%`, height: "100%", borderRadius: 13, background: `linear-gradient(90deg, ${C.pink}, ${C.yellow})` }} />
        <div style={{ position: "absolute", top: -17, left: `calc(${val * 10}% - 30px)`, width: 60, height: 60, borderRadius: "50%", background: "#fff", boxShadow: SHADOW }} />
        {g !== null && <div style={{ position: "absolute", top: -17, left: `calc(${g * 10}% - 30px)`, width: 60, height: 60, borderRadius: "50%", border: `5px dashed ${C.yellow}`, opacity: 0.5 + 0.5 * Math.sin(t * 8) }} />}
      </div>
    </div>
  );
};

/** 3 / 6: toggles */
const Toggles: React.FC<{ t: number; a: number; b: number; y: number; rows: [number, string][]; big?: boolean }> = ({ t, a, b, y, rows, big }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: y, padding: "18px 30px", ...PANEL, opacity: v, transform: `scale(${pop(t, a)})` }}>
      {rows.map(([at, label], i) => {
        const k = p(t, at, at + 0.3, BOUNCE);
        const on = t >= at;
        const tw = big ? 200 : 150, th = big ? 100 : 76;
        return (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderTop: i ? "2px solid rgba(255,255,255,.12)" : undefined }}>
            <div style={T(big ? 50 : 42)}>{label}</div>
            <div style={{ position: "relative", width: tw, height: th, borderRadius: th / 2, background: on ? C.green : "rgba(255,255,255,.18)", boxShadow: on ? `0 0 24px ${C.green}` : undefined }}>
              <div style={{ position: "absolute", top: 6, left: 6 + (tw - th) * (on ? Math.min(1, k) : 0), width: th - 12, height: th - 12, borderRadius: "50%", background: "#fff" }} />
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: on ? "flex-start" : "flex-end", padding: "0 20px", ...T(big ? 34 : 26, { color: on ? "#fff" : "#ddd" }) }}>{on ? "ON" : "OFF"}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** 4: stepper 4 -> 2 */
const Stepper: React.FC<{ t: number; a: number; b: number; y: number; set: number; cross: number }> = ({ t, a, b, y, set, cross }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const box = (n: number, on: boolean, crossed: boolean) => (
    <div style={{ position: "relative", width: 190, height: 190, borderRadius: 30, background: on ? C.green : "rgba(255,255,255,.1)", border: `6px solid ${on ? "#fff" : "rgba(255,255,255,.3)"}`, display: "flex", alignItems: "center", justifyContent: "center", ...T(110), transform: `scale(${on ? pop(t, set) : 1})` }}>
      {n}
      {crossed && <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 14, background: C.red, transform: `rotate(-35deg) scaleX(${p(t, cross, cross + 0.25)})`, borderRadius: 7 }} />}
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: y, padding: "26px 30px", ...PANEL, opacity: v, transform: `scale(${pop(t, a)})` }}>
      <div style={{ textAlign: "center", ...T(42) }}>🕹️ DEADZONE · LEFT & RIGHT STICK</div>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 40, marginTop: 22 }}>
        {box(4, false, t >= cross)}
        <div style={T(80, { color: C.yellow })}>→</div>
        {box(2, t >= set, false)}
      </div>
    </div>
  );
};

/** crosshair snaps on and hit-marker */
const Hit: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.5, BOUNCE);
  const hit = t > at + 0.6;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v, transform: "translateY(-50%)" }}>
      <div style={{ position: "relative", width: 220, height: 220, transform: `scale(${1.8 - 0.8 * k}) rotate(${(1 - k) * 90}deg)` }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `8px solid ${hit ? C.red : "#fff"}` }} />
        <div style={{ position: "absolute", left: 104, top: -20, width: 12, height: 260, background: hit ? C.red : "#fff" }} />
        <div style={{ position: "absolute", top: 104, left: -20, height: 12, width: 260, background: hit ? C.red : "#fff" }} />
        {hit && <div style={{ position: "absolute", inset: -40, display: "flex", alignItems: "center", justifyContent: "center", ...T(70, { color: C.yellow, textShadow: STROKE }), transform: `scale(${pop(t, at + 0.6)})` }}>✖</div>}
      </div>
    </div>
  );
};

export const ShadowAim: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const subAt = 35.75, tapT = 36.95;
  const SEC = [s(5.12), s(12.64), s(18.4), s(22.8), s(28.92), s(31.44), s(35.2)];
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.4, "pop", 0.08], [1.3, "boom", 0.09], [s(2.88), "pop", 0.08],
    ...SEC.slice(0, 6).map((x) => [x, "ding", 0.08] as [number, string, number]),
    [s(7.36), "tick", 0.12], [s(8.96), "tick", 0.12], [s(10.4), "pop", 0.09], [s(14.56), "ding", 0.08], [s(16.4), "glitch", 0.07],
    [s(19.52), "pop", 0.08], [s(20.48), "pop", 0.08], [s(21.84), "pop", 0.08], [s(24.72), "pop", 0.09], [s(25.68), "glitch", 0.08],
    [s(30.8), "ding", 0.08], [s(34.04), "boom", 0.08], [SEC[6], "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const W = { y: 700 };
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : AIM_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={SEC[0]} y={350} size={84} text="NEVER MISS A SHOT 🎯" hl={["NEVER"]} />
      <ImgCard t={t} a={0.3} b={SEC[0]} src="shadowaim/gunman.png" top={470} w={760} ratio={1.45} accent={C.pink} mode="zoom" />
      <Hit t={t} at={0.9} b={2.6} y={1250} />
      <Chip t={t} at={s(2.88)} b={SEC[0]} y={1080} bg={C.pink} size={52} from="pop">⚙️ 6 SETTINGS TO CHANGE FIRST</Chip>

      {/* 1 targeting */}
      <Title t={t} at={SEC[0]} b={SEC[1]} y={410} size={64} text="1. TARGETING" hl={["TARGETING"]} />
      <Crumb t={t} a={SEC[0] + 0.1} b={SEC[1]} y={510} path={["SETTINGS", "GAMEPLAY", "COMBAT", "TARGETING"]} />
      <Picker t={t} a={SEC[0] + 0.2} b={SEC[1]} y={W.y} marks={[[s(7.36), 0, "EASIEST"], [s(8.96), 2, "HARDEST"], [s(10.4), 1, "✅ BEST FOR MOST"]]} />

      {/* 2 aim assist */}
      <Title t={t} at={SEC[1]} b={SEC[2]} y={410} size={64} text="2. AIM ASSIST" hl={["ASSIST"]} />
      <Crumb t={t} a={SEC[1] + 0.1} b={SEC[2]} y={510} path={["SETTINGS", "GAMEPLAY", "COMBAT"]} />
      <Slider t={t} a={SEC[1] + 0.2} b={SEC[2]} y={W.y} label="🎯 STRENGTH (PARTIAL)" to={4} set={s(14.56)} ghost={[s(16.4), 3]} />
      <Chip t={t} at={s(16.4)} b={SEC[2]} y={1060} bg="rgba(10,8,16,.92)" size={44} from="pop">🧲 TOO STICKY? DROP TO 3</Chip>

      {/* 3 toggles */}
      <Title t={t} at={SEC[2]} b={SEC[3]} y={410} size={64} text="3. FLIP THESE ON" hl={["ON"]} />
      <Crumb t={t} a={SEC[2] + 0.1} b={SEC[3]} y={510} path={["SETTINGS", "GAMEPLAY", "COMBAT"]} />
      <Toggles t={t} a={SEC[2] + 0.2} b={SEC[3]} y={W.y - 40} rows={[[s(19.52), "SHOOTING ASSIST"], [s(20.48), "DRIVE-BY ASSIST"], [s(21.84), "QUICK DRAW"]]} />

      {/* 4 deadzone */}
      <Title t={t} at={SEC[3]} b={SEC[4]} y={410} size={64} text="4. KILL THE DELAY" hl={["DELAY"]} />
      <Crumb t={t} a={SEC[3] + 0.1} b={SEC[4]} y={510} path={["SETTINGS", "CONTROLLER"]} />
      <Stepper t={t} a={SEC[3] + 0.2} b={SEC[4]} y={W.y - 40} set={s(24.72)} cross={s(25.68)} />
      <Chip t={t} at={s(26.32)} b={SEC[4]} y={1100} bg="rgba(10,8,16,.92)" size={42} from="pop">⚠ CAMERA MOVING ALONE? GO UP 1</Chip>

      {/* 5 sensitivity */}
      <Title t={t} at={SEC[4]} b={SEC[5]} y={410} size={64} text="5. TURN FASTER" hl={["FASTER"]} />
      <Crumb t={t} a={SEC[4] + 0.1} b={SEC[5]} y={510} path={["SETTINGS", "CONTROLLER", "AIM & LOOK"]} />
      <Slider t={t} a={SEC[4] + 0.2} b={SEC[5]} y={W.y} label="🔄 LOOK SENSITIVITY" to={8} set={s(30.8)} />

      {/* 6 accessible combat */}
      <Title t={t} at={SEC[5]} b={SEC[6]} y={410} size={64} text="6. STILL DYING? 💀" hl={["DYING?"]} />
      <Crumb t={t} a={SEC[5] + 0.1} b={SEC[6]} y={510} path={["SETTINGS", "GAMEPLAY"]} />
      <Toggles t={t} a={SEC[5] + 0.2} b={SEC[6]} y={W.y} big rows={[[s(34.04), "ACCESSIBLE COMBAT"]]} />

      {/* outro */}
      <Title t={t} at={SEC[6]} b={35.65} y={560} size={66} text="WHICH ONE HELPED MOST? 👇" hl={["HELPED"]} />
      <ImgCard t={t} a={SEC[6]} b={35.65} src="shadowaim/gunman.png" top={680} w={620} ratio={1.45} accent={C.purple} mode="flip" />
      <Stamp t={t} at={SEC[6] + 0.4} b={35.65} y={1200} text="COMMENT 👇" color={C.purple2} size={66} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={35.65} />
      <Audio src={staticFile("shadowaim/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
