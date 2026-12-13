/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): pawn shop toilet tanks can hide jewelry (players' tip).
 * Full-screen gameplay; the reference's two pictures (bathroom + open tank) are cropped separately
 * (no header, no "QUICK TIP" banner, no handles). New bits: 3-step path, sparkle burst on the loot,
 * counter-vs-bathroom split, respawn spinner.
 * Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { PAWN_WORDS } from "./shadowPawnWords";
import { BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, TR, BG_SOFT, ImgCard, SHADOW, STROKE, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const PAWN_DURATION = 30.2;
export const PAWN_SRC: ["f" | "t", number][] = [["f", 412.5], ["t", 54], ["f", 484.5], ["t", 130], ["f", 508.5], ["t", 90], ["f", 580.5], ["t", 62], ["f", 635.5]];
const SHOTS = PAWN_SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.36, s));
const PAGES = makePages(PAWN_WORDS);

/** hook: toilet with orbiting question marks */
const Mystery: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, height: 1, opacity: v }}>
      <div style={{ position: "absolute", left: 540 - 120, top: -130, fontSize: 230, transform: `scale(${pop(t, at)}) rotate(${Math.sin(t * 5) * 6}deg)` }}>🚽</div>
      {[0, 1, 2, 3, 4].map((i) => {
        const k = p(t, at + 0.2 + i * 0.1, at + 0.7 + i * 0.1, BOUNCE);
        const ang = t * 1.4 + (i / 5) * Math.PI * 2;
        return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(ang) * 300 * k - 40, top: Math.sin(ang) * 170 * k - 50, transform: `scale(${k})`, ...T(110, { color: i % 2 ? C.yellow : C.pink, textShadow: STROKE }) }}>{i === 2 ? "💎" : "?"}</div>;
      })}
    </div>
  );
};

/** 3 steps joined by arrows, each lights on its word */
const StepPath: React.FC<{ t: number; b: number; y: number; steps: [number, string][] }> = ({ t, b, y, steps }) => {
  const v = vis(t, steps[0][0], b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: v }}>
      {steps.map(([at, label], i) => {
        const k = p(t, at, at + 0.4, BOUNCE);
        const on = t >= at && (i === steps.length - 1 || t < steps[i + 1][0]);
        return (
          <React.Fragment key={i}>
            {i > 0 && <div style={{ ...T(50, { textShadow: STROKE, color: t >= at ? C.yellow : "#888" }), opacity: k }}>⬇</div>}
            <div style={{ padding: "10px 30px 14px", borderRadius: 22, background: on ? C.pink : "rgba(10,8,16,.9)", border: `5px solid ${on ? "#fff" : "transparent"}`, boxShadow: SHADOW, opacity: k, transform: `scale(${0.5 + 0.5 * k})`, ...T(50) }}>{label}</div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** sparkles around a rect */
const Sparkles: React.FC<{ t: number; at: number; b: number; cx: number; cy: number; rx: number; ry: number }> = ({ t, at, b, cx, cy, rx, ry }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: v, pointerEvents: "none" }}>
      {Array.from({ length: 10 }).map((_, i) => {
        const ang = (i / 10) * Math.PI * 2 + 0.3;
        const tw = 0.5 + 0.5 * Math.sin(t * 7 + i * 1.7);
        const k = p(t, at + i * 0.05, at + i * 0.05 + 0.4, BOUNCE);
        return <div key={i} style={{ position: "absolute", left: cx + Math.cos(ang) * rx * k - 30, top: cy + Math.sin(ang) * ry * k - 30, fontSize: 60, opacity: tw, transform: `scale(${0.6 + 0.6 * tw})` }}>✨</div>;
      })}
    </div>
  );
};

/** loot items pop in a row */
const Loot: React.FC<{ t: number; b: number; y: number; items: [number, string, string][] }> = ({ t, b, y, items }) => {
  const v = vis(t, items[0][0], b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", gap: 22, opacity: v }}>
      {items.map(([at, e, label], i) => {
        const k = pop(t, at);
        return (
          <div key={i} style={{ width: 250, padding: "14px 0 16px", borderRadius: 26, background: "rgba(10,8,16,.88)", border: `5px solid ${C.yellow}`, boxShadow: `0 0 26px rgba(255,212,0,.5), ${SHADOW}`, textAlign: "center", transform: `scale(${k}) translateY(${Math.sin(t * 3 + i) * 6}px)` }}>
            <div style={{ fontSize: 90 }}>{e}</div>
            <div style={T(34, { color: C.yellow })}>{label}</div>
          </div>
        );
      })}
    </div>
  );
};

/** counter vs bathroom */
const VsSplit: React.FC<{ t: number; a: number; a2: number; b: number; y: number }> = ({ t, a, a2, b, y }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const box = (at: number, e: string, label: string, ok: boolean, i: number) => {
    const k = p(t, at, at + 0.45, BOUNCE);
    return (
      <div style={{ width: 400, height: 380, borderRadius: 34, background: ok ? "rgba(22,163,74,.9)" : "rgba(229,36,59,.85)", border: "6px solid #fff", boxShadow: SHADOW, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8,
        transform: `translateX(${(1 - k) * (i ? 800 : -800)}px) rotate(${(i ? 3 : -3) * k}deg) scale(${ok && t > at + 0.5 ? 1 + 0.04 * Math.sin(t * 6) : 1})`, opacity: t >= at - 0.05 ? 1 : 0 }}>
        <div style={{ fontSize: 140 }}>{e}</div>
        <div style={T(46)}>{label}</div>
        <div style={{ fontSize: 80 }}>{ok ? "✅" : "❌"}</div>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", gap: 40, opacity: v }}>
      {box(a, "🏪", "COUNTER", false, 0)}
      {box(a2, "🚽", "BATHROOM", true, 1)}
    </div>
  );
};

/** respawn spinner with countdown ring */
const Respawn: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const r = 110, c = 2 * Math.PI * r;
  const k = ((t - at) / 1.6) % 1;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 30, opacity: v, transform: "translateY(-50%)" }}>
      <div style={{ position: "relative", width: 260, height: 260, transform: `scale(${pop(t, at)})` }}>
        <svg width={260} height={260} style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}>
          <circle cx={130} cy={130} r={r} stroke="rgba(10,8,16,.85)" strokeWidth={28} fill="rgba(10,8,16,.7)" />
          <circle cx={130} cy={130} r={r} stroke={C.green} strokeWidth={20} fill="none" strokeDasharray={c} strokeDashoffset={c * (1 - k)} strokeLinecap="round" />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 120, transform: `rotate(${(t - at) * 220}deg)` }}>🔁</div>
      </div>
      <div style={{ padding: "12px 26px 16px", borderRadius: 22, background: C.green, border: "5px solid #fff", boxShadow: SHADOW, transform: `scale(${pop(t, at + 0.2)})`, ...T(50) }}>IT RESPAWNS!</div>
    </div>
  );
};

export const ShadowPawn: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 27.5, tapT = 28.7;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.4, "pop", 0.08], [2.4, "riser", 0.05],
    [4.08, "whoosh", 0.08], [4.64, "pop", 0.08], [5.84, "pop", 0.08], [6.8, "pop", 0.08], [8.48, "boom", 0.09],
    [10.4, "whoosh", 0.08], [11.2, "ding", 0.1], [12.44, "pop", 0.08], [13.12, "pop", 0.08], [14.2, "pop", 0.08], [14.88, "ding", 0.08],
    [16.96, "glitch", 0.08], [19.17, "ding", 0.09], [21.28, "riser", 0.05], [24.12, "ding", 0.09], [25.04, "pop", 0.08], [25.4, "impact", 0.09],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : PAWN_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={4.0} y={360} size={84} text="SECRET LOOT SPOT 💎" hl={["LOOT"]} />
      <Chip t={t} at={1.7} b={4.0} y={510} bg={C.pink} size={48} from="pop">MOST PLAYERS WALK PAST IT</Chip>
      <Mystery t={t} at={0.5} b={4.0} y={930} />

      {/* steps */}
      <Title t={t} at={4.1} b={10.3} y={410} size={66} text="PAWN SHOP TIP 🚻" hl={["TIP"]} />
      <ImgCard t={t} a={4.1} b={10.3} src="shadowpawn/toilet.png" top={470} w={900} ratio={2.17} accent={C.pink} mode="drop" />
      <StepPath t={t} b={10.3} y={940} steps={[[4.64, "🏪 PAWN SHOP"], [5.84, "🚻 BATHROOM"], [6.8, "🚽 OPEN THE TANK"]]} />
      <Stamp t={t} at={8.48} b={10.3} y={1380} text="YES, THE TOILET 😂" color={C.yellow} size={62} rot={-6} />

      {/* loot */}
      <Title t={t} at={10.4} b={15.6} y={410} size={66} text="JEWELRY INSIDE 💍" hl={["JEWELRY"]} />
      <ImgCard t={t} a={10.4} b={15.6} src="shadowpawn/tank.png" top={470} w={560} ratio={1.08} accent={C.yellow} mode="zoom" />
      <Sparkles t={t} at={11.2} b={15.6} cx={540} cy={730} rx={330} ry={300} />
      <Loot t={t} b={15.6} y={1050} items={[[12.44, "💍", "RINGS"], [13.12, "📿", "NECKLACES"], [14.2, "💎", "VALUABLES"]]} />
      <Chip t={t} at={14.88} b={15.6} y={1340} bg={C.green} size={52} from="pop">💵 SELL IT</Chip>

      {/* counter vs bathroom */}
      <Title t={t} at={15.64} b={19.8} y={410} size={66} text="THE HIDDEN LOOT 👀" hl={["HIDDEN"]} />
      <VsSplit t={t} a={16.96} a2={19.17} b={19.8} y={560} />

      {/* respawn */}
      <Title t={t} at={19.82} b={24.98} y={410} size={66} text="BEST PART? 🔥" hl={["BEST"]} />
      <ImgCard t={t} a={19.82} b={24.98} src="shadowpawn/tank.png" top={470} w={470} ratio={1.08} accent={C.green} mode="flip" />
      <Respawn t={t} at={21.28} b={24.98} y={1110} />
      <Chip t={t} at={22.4} b={24.98} y={1320} bg="rgba(10,8,16,.92)" size={46} from="left">⏳ COME BACK LATER</Chip>
      <Chip t={t} at={24.12} b={24.98} y={1430} bg={C.green} size={50} from="pop">💰 FREE MONEY</Chip>

      {/* outro */}
      <Title t={t} at={25.04} b={27.4} y={600} size={76} text="DID YOU KNOW? 👇" hl={["KNOW?"]} />
      <Stamp t={t} at={25.4} b={27.4} y={820} text="COMMENT 👇" color={C.purple2} size={72} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={27.4} />
      <Audio src={staticFile("shadowpawn/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
