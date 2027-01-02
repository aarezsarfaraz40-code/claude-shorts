/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): GTA 6 tiny details, grouped in 5 categories.
 * Pictures = the owner's category tiles, each cropped on its own (no header / handles).
 * New bits: category tab bar, 50→ counter hook with fanned tile deck, ticking checklist rows,
 * running "details spotted" meter.
 * Mike VO (sped 1.1x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, Img } from "remotion";
import { TINY_WORDS } from "./shadowTinyWords";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, Chip, CutFlash, F, Gameplay, ImgCard, ListItem, SHADOW, STROKE, Subscribe, T, TR, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const TINY_DURATION = 41.7;
const SRC: ["f" | "t", number][] = [["f", 212.5], ["t", 18], ["f", 296.5], ["t", 44], ["f", 371.5], ["t", 66], ["f", 455.5], ["t", 102], ["f", 538.5], ["t", 126], ["f", 611.5], ["t", 148]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.5, s));
const PAGES = makePages(TINY_WORDS);

type Cat = { name: string; icon: string; src: string; ratio: number; accent: string; mode: CardMode; rows: [string, number][] };
const CATS: Cat[] = [
  { name: "VEHICLES", icon: "🚗", src: "c1", ratio: 1.31, accent: C.orange, mode: "flip", rows: [["🔥 BRAKE DISCS GLOW", 4.95], ["💥 PANELS BUCKLE", 6.91], ["🛞 WHEELS COME OFF", 8.87]] },
  { name: "NPCS", icon: "🧍", src: "c2", ratio: 1.22, accent: C.pink, mode: "swing", rows: [["👂 THEY CATCH EAVESDROPPERS", 12.07], ["👀 REACT IF YOU FOLLOW", 13.85], ["🤬 YELL AT BAD DRIVERS", 15.27]] },
  { name: "WEATHER & WATER", icon: "🌧️", src: "c3", ratio: 1.35, accent: C.blue, mode: "zoom", rows: [["💧 RAIN RIPPLES OVERLAP", 18.11], ["🚁 HELIS STIR THE WATER", 19.93], ["👕 WET UP TO THE WATERLINE", 21.67]] },
  { name: "ANIMALS", icon: "🐕", src: "c4", ratio: 1.39, accent: C.green, mode: "polaroid", rows: [["🛡️ DOGS DEFEND OWNERS", 24.73], ["🦌 WILDLIFE GETS SPOOKED", 26.33], ["🫶 PET & PRAISE DOGS", 28.07]] },
  { name: "EXTRAS", icon: "🥚", src: "c5", ratio: 1.22, accent: C.purple2, mode: "glitch", rows: [["📱 TOMORROW'S FORECAST", 31.27], ["🎵 SHOPS PLAY MUSIC", 33.05], ["🎸 BANDS PLAY COVERS", 34.25]] },
];
const SEC = [4.07, 10.98, 16.87, 23.93, 30.4, 36.15];

/** top tab bar: 5 category icons, current one grows + glows */
const Tabs: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, SEC[0], SEC[5]);
  if (v <= 0) return null;
  const cur = SEC.findIndex((s, i) => i < 5 && t >= s && t < SEC[i + 1]);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", justifyContent: "center", gap: 18, opacity: v }}>
      {CATS.map((c, i) => {
        const on = i === cur, done = t >= SEC[i + 1];
        const k = on ? pop(t, SEC[i]) : 1;
        return (
          <div key={i} style={{ width: on ? 120 : 84, height: on ? 120 : 84, borderRadius: 26, background: on ? c.accent : done ? "rgba(22,163,74,.85)" : "rgba(0,0,0,.6)", border: "4px solid #fff", boxShadow: on ? `0 0 34px ${c.accent}, ${SHADOW}` : SHADOW, display: "flex", alignItems: "center", justifyContent: "center", fontSize: on ? 66 : 42, transform: `scale(${0.7 + 0.3 * k}) translateY(${on ? Math.sin(t * 5) * 4 : 0}px)` }}>
            {done ? "✅" : c.icon}
          </div>
        );
      })}
    </div>
  );
};

/** checklist row: box ticks on the word, row slides up */
const Row: React.FC<{ t: number; at: number; b: number; y: number; text: string; accent: string }> = ({ t, at, b, y, text, accent }) => {
  const v = vis(t, at - 0.1, b);
  if (v <= 0) return null;
  const k = p(t, at - 0.1, at + 0.35, BOUNCE);
  const tick = p(t, at + 0.1, at + 0.35);
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: y, display: "flex", alignItems: "center", gap: 22, padding: "16px 26px", borderRadius: 24, background: "rgba(12,9,22,.88)", borderLeft: `10px solid ${accent}`, boxShadow: SHADOW, opacity: v, transform: `translateY(${(1 - k) * 120}px) scale(${0.85 + 0.15 * k})` }}>
      <div style={{ width: 64, height: 64, flex: "none", borderRadius: 14, border: `5px solid ${tick > 0 ? C.green : "#fff"}`, background: tick > 0 ? C.green : "transparent", display: "flex", alignItems: "center", justifyContent: "center", ...T(50) }}>
        <span style={{ transform: `scale(${tick})` }}>✓</span>
      </div>
      <div style={T(44)}>{text}</div>
    </div>
  );
};

/** running meter of spotted details (15 total in the reel) */
const Meter: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, SEC[0] + 0.3, SEC[5]);
  if (v <= 0) return null;
  const all = CATS.flatMap((c) => c.rows.map((r) => r[1]));
  const n = all.filter((x) => t >= x + 0.1).length;
  return (
    <div style={{ position: "absolute", right: 40, top: 285, opacity: v, padding: "8px 20px", borderRadius: 18, background: C.yellow, boxShadow: SHADOW, transform: `rotate(4deg) scale(${1 + 0.12 * Math.max(0, 1 - (t - Math.max(...all.filter((x) => t >= x + 0.1), -9) - 0.1) * 4)})`, ...T(36, { color: "#111" }) }}>
      👁️ {n}/15
    </div>
  );
};

/** hook: counter 0→50 with a fanned deck of the 5 tiles */
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, 0.1, SEC[0]);
  if (v <= 0) return null;
  const n = Math.round(50 * p(t, 0.3, 1.6));
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, top: 360, display: "flex", justifyContent: "center", opacity: v }}>
        {CATS.map((c, i) => {
          const k = p(t, 0.15 + i * 0.12, 0.65 + i * 0.12, BOUNCE);
          const ang = (i - 2) * 11 * k;
          return (
            <div key={i} style={{ position: "absolute", width: 360, height: 360 / c.ratio, marginLeft: -180, left: "50%", borderRadius: 22, overflow: "hidden", boxShadow: `0 0 0 5px #fff, 0 0 26px ${c.accent}, ${SHADOW}`, transformOrigin: "50% 160%", transform: `translateY(${(1 - k) * 900}px) rotate(${ang}deg)` }}>
              <Img src={staticFile(`shadowtiny/${c.src}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, display: "flex", justifyContent: "center", alignItems: "center", gap: 24, opacity: v, transform: `scale(${pop(t, 0.3)})` }}>
        <div style={{ width: 230, height: 210, borderRadius: 40, background: C.pink, boxShadow: `0 0 50px ${C.pink}, ${SHADOW}`, display: "flex", alignItems: "center", justifyContent: "center", ...T(150) }}>{n}</div>
        <div style={T(70, { textShadow: STROKE, lineHeight: 1.05 })}>TINY<br />DETAILS 🔍</div>
      </div>
    </>
  );
};

export const ShadowTiny: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 38.7, subAt = 38.8, tapT = 40.0;
  const LIST: ListItem[] = CATS.map((c, i) => ({ a: SEC[i], b: SEC[i + 1], src: `shadowtiny/${c.src}.png`, accent: c.accent }));
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], ...CATS.map((_, i) => [0.15 + i * 0.12, "pop", 0.06] as [number, string, number]), [1.6, "boom", 0.08],
    ...SEC.slice(0, 5).map((x) => [x, "ding", 0.07] as [number, string, number]),
    ...CATS.flatMap((c) => c.rows.map((r) => [r[1] + 0.1, "tick", 0.12] as [number, string, number])),
    [SEC[5], "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : TINY_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      <Hook t={t} />
      <Chip t={t} at={2.75} b={SEC[0]} y={1110} bg={C.red} size={48} from="pop">YOU PROBABLY MISSED 👀</Chip>

      <Tabs t={t} />
      <Meter t={t} />
      {CATS.map((c, i) => {
        const a = SEC[i], b = SEC[i + 1];
        const w = 700;
        return (
          <React.Fragment key={i}>
            <Title t={t} at={a} b={b} y={400} size={64} text={c.name} hl={[c.name.split(" ")[0]]} />
            <ImgCard t={t} a={a} b={b} src={`shadowtiny/${c.src}.png`} top={480} w={w} ratio={c.ratio} accent={c.accent} mode={c.mode} />
            {c.rows.map(([txt, at], j) => <Row key={j} t={t} at={at} b={b} y={1020 + j * 118} text={txt} accent={c.accent} />)}
          </React.Fragment>
        );
      })}

      {/* outro */}
      <Title t={t} at={SEC[5]} b={stop} y={540} size={60} text="WHICH ONE BLEW YOUR MIND?" hl={["MIND?"]} />
      <Thumbs t={t} items={LIST} a={SEC[5]} b={stop} top={700} numbered />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowtiny/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
