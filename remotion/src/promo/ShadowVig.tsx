/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): the GTA 6 "vignette" (dark screen edges) is a tiredness indicator.
 * Soft-blurred mixed gameplay/trailer background; pictures cropped on their own from the owner's reference
 * (hero, tired shot, rested shot) — no infographic/header/handles.
 * New bits: card whose edges darken live, energy bar draining/refilling, bed with floating zZz,
 * before/after wipe from tired to rested.
 * Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { VIG_WORDS } from "./shadowVigWords";
import { BG_SOFT, C, Captions, Chip, CutFlash, F, Gameplay, ImgCard, SHADOW, STROKE, Stamp, Subscribe, T, TR, Title, W, fontCSS, makePages, p, pop, vis } from "./popKit";

export const VIG_DURATION = 26.6;
const SRC: ["f" | "t", number][] = [["f", 213.5], ["t", 20], ["f", 388.5], ["t", 46], ["f", 532.5], ["t", 88], ["f", 663.5], ["t", 118]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.4, s));
const PAGES = makePages(VIG_WORDS);

/** dark-edge overlay that grows with strength k */
const Vig: React.FC<{ k: number }> = ({ k }) => (
  <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) ${62 - 32 * k}%, rgba(0,0,0,${0.92 * k}) 100%)` }} />
);

/** energy bar: level 0..1 */
const Energy: React.FC<{ t: number; a: number; b: number; y: number; level: number }> = ({ t, a, b, y, level }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const col = level < 0.3 ? C.red : level < 0.6 ? C.orange : C.green;
  const blink = level < 0.3 ? 0.6 + 0.4 * Math.abs(Math.sin(t * 8)) : 1;
  return (
    <div style={{ position: "absolute", left: 140, right: 140, top: y, opacity: v, transform: `scale(${pop(t, a)})` }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
        <span style={T(36, { textShadow: STROKE })}>⚡ ENERGY</span>
        <span style={T(36, { color: col, textShadow: STROKE })}>{Math.round(level * 100)}%</span>
      </div>
      <div style={{ height: 46, borderRadius: 23, background: "rgba(10,8,16,.85)", border: "4px solid #fff", overflow: "hidden", boxShadow: SHADOW }}>
        <div style={{ width: `${level * 100}%`, height: "100%", background: col, opacity: blink, boxShadow: `0 0 24px ${col}` }} />
      </div>
    </div>
  );
};

/** bed with floating zZz */
const Bed: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v }}>
      <div style={{ position: "relative", width: 300, height: 250, transform: `scale(${pop(t, a)})` }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 50, background: C.pink, boxShadow: `0 0 40px ${C.pink}, ${SHADOW}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 150 }}>🛏️</div>
        {[0, 1, 2].map((i) => {
          const ph = ((t - a) * 0.7 + i / 3) % 1;
          return <div key={i} style={{ position: "absolute", left: 220 + ph * 90, top: 10 - ph * 150, opacity: Math.sin(ph * Math.PI), ...T(46 + i * 14, { color: "#fff", textShadow: STROKE }) }}>Z</div>;
        })}
      </div>
    </div>
  );
};

/** before/after wipe: tired underneath, rested wiped in from the left */
const Wipe: React.FC<{ t: number; a: number; at: number; b: number; top: number }> = ({ t, a, at, b, top }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const w = 900, h = w / 1.83;
  const k = p(t, at, at + 1.4);
  return (
    <div style={{ position: "absolute", left: (W - w) / 2, top, width: w, height: h, opacity: v, transform: `scale(${0.8 + 0.2 * pop(t, a)})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 30, overflow: "hidden", boxShadow: `0 0 0 6px #fff, 0 0 40px ${k > 0.5 ? C.green : C.red}, ${SHADOW}` }}>
        <Img src={staticFile("shadowvig/tired.png")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover" }} />
        <Vig k={0.55 * (1 - k)} />
        <Img src={staticFile("shadowvig/rested.png")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", clipPath: `inset(0 ${100 - k * 100}% 0 0)` }} />
      </div>
      {k > 0 && k < 1 && <div style={{ position: "absolute", top: -14, bottom: -14, left: `calc(${k * 100}% - 5px)`, width: 10, borderRadius: 5, background: "#fff", boxShadow: "0 0 20px #fff" }} />}
      <div style={{ position: "absolute", left: 20, top: -34, padding: "8px 22px", borderRadius: 16, background: k > 0.5 ? C.green : C.red, ...T(36), boxShadow: SHADOW }}>{k > 0.5 ? "RESTED ✓ VIGNETTE OFF" : "TIRED 😴 VIGNETTE ON"}</div>
    </div>
  );
};

export const ShadowVig: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const S1 = 4.4, S2 = 11.05, S3 = 20.3, stop = 23.25, subAt = 23.35, tapT = 24.55;
  const drain = 1 - 0.85 * p(t, S1 + 0.5, 10.8);
  const level = t < 17.1 ? drain : 0.15 + 0.85 * p(t, 17.3, 18.8);
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.4, "pop", 0.08], [3.3, "boom", 0.08], [S1, "ding", 0.07], [6.68, "pop", 0.08], [8.88, "pop", 0.07],
    [S2, "ding", 0.07], [12.96, "pop", 0.08], [13.92, "tick", 0.1], [14.56, "tick", 0.1], [15.44, "tick", 0.1],
    [17.12, "whoosh", 0.08], [18.6, "bell", 0.08], [S3, "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : VIG_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      {/* the whole screen darkens at the edges during the tired part */}
      <AbsoluteFill style={{ opacity: Math.min(p(t, 0.8, 3.0), 1 - p(t, 17.2, 18.6)) * 0.85 }}><Vig k={0.8} /></AbsoluteFill>
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={S1} y={360} size={70} text="SCREEN GOING DARK?" hl={["DARK?"]} />
      <ImgCard t={t} a={0.3} b={S1} src="shadowvig/hero.png" top={470} w={700} ratio={1.525} accent={C.pink} mode="flip">
        <Vig k={p(t, 1.6, 3.1)} />
      </ImgCard>
      <Stamp t={t} at={3.3} b={S1} y={1080} text="NOT A BUG ❌" color={C.red} size={80} />

      {/* what it is */}
      <Title t={t} at={S1} b={S2} y={360} size={62} text="TIREDNESS INDICATOR" hl={["TIREDNESS"]} />
      <ImgCard t={t} a={S1 + 0.1} b={S2} src="shadowvig/tired.png" top={470} w={880} ratio={1.83} accent={C.red} mode="glitch">
        <Vig k={0.3 + 0.3 * p(t, S1 + 0.5, 10.8)} />
        <div style={{ position: "absolute", left: 20, top: 16, padding: "6px 18px", borderRadius: 14, background: C.red, ...T(32) }}>TIRED 😴</div>
      </ImgCard>
      <Energy t={t} a={6.68} b={S2} y={1000} level={level} />
      <Chip t={t} at={8.88} b={S2} y={1190} bg={C.purple} size={46} from="pop">JASON OR LUCIA IS TIRED</Chip>

      {/* the fix */}
      <Title t={t} at={S2} b={16.95} y={360} size={70} text="HOW TO FIX IT" hl={["FIX"]} />
      <Bed t={t} a={S2 + 0.2} b={16.95} y={500} />
      <Chip t={t} at={12.96} b={16.95} y={800} bg={C.pink} size={56} from="pop">SLEEP IN A BED 💤</Chip>
      <Chip t={t} at={13.92} b={16.95} y={930} from="left" size={46}>🏠 YOUR HOME</Chip>
      <Chip t={t} at={14.56} b={16.95} y={1040} from="right" size={46}>🔐 A SAFEHOUSE</Chip>
      <Chip t={t} at={15.44} b={16.95} y={1150} from="left" size={46}>🏨 A MOTEL</Chip>

      <Title t={t} at={16.95} b={S3} y={360} size={66} text="EFFECT CLEARED" hl={["CLEARED"]} />
      <Wipe t={t} a={16.95} at={17.3} b={S3} top={520} />
      <Energy t={t} a={17.1} b={S3} y={1100} level={level} />

      {/* outro */}
      <Title t={t} at={S3} b={stop} y={560} size={66} text="THOUGHT IT WAS A BUG?" hl={["BUG?"]} />
      <Chip t={t} at={21.0} b={stop} y={760} bg={C.purple} size={54} from="pop">TELL ME DOWN BELOW 👇</Chip>

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowvig/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
