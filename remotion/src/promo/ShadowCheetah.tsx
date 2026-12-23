/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): free Grotti Cheetah + secret garage via the five 1010 murals.
 * Soft-blurred mixed gameplay/trailer background; car, map, each mural and the towing garage are cropped on
 * their own from the reference (no infographic/header/watermark). Per guides.
 * New bits: phone notification slide-in, map with sequential pin pulses, camera viewfinder with shutter flash,
 * film-strip progress 1/5..5/5, keypad typing 1010, garage door roll-up, keep/sell split, save bar.
 * Mike VO (sped 1.15x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CHEETAH_WORDS } from "./shadowCheetahWords";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, Chip, CutFlash, Dots, F, Gameplay, ImgCard, ListItem, SHADOW, STROKE, Stamp, Subscribe, T, TR, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const CHEETAH_DURATION = 43.0;
export const CHEETAH_SRC: ["f" | "t", number][] = [["f", 44], ["t", 10], ["f", 165.5], ["t", 28], ["f", 263], ["t", 56], ["f", 359], ["t", 90], ["f", 460.5], ["t", 142], ["f", 608.5], ["t", 118]];
const SHOTS = CHEETAH_SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.6, s));
const PAGES = makePages(CHEETAH_WORDS);
const s = (x: number) => x / 1.15;
const PANEL: React.CSSProperties = { borderRadius: 30, background: "rgba(12,9,22,.88)", border: `5px solid ${C.pink}`, boxShadow: `0 0 36px rgba(255,46,136,.45), ${SHADOW}` };

/** phone notification */
const Notif: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.5, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: y, opacity: v, transform: `translateY(${(1 - k) * -400}px)` }}>
      <div style={{ ...PANEL, padding: "22px 26px", display: "flex", gap: 22, alignItems: "center" }}>
        <div style={{ width: 110, height: 110, borderRadius: 26, background: `linear-gradient(135deg, ${C.pink}, ${C.purple})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, flexShrink: 0 }}>📸</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}><span style={T(36, { color: C.yellow })}>SNAPMATIC · @1010</span><span style={T(26, { color: "#aaa" })}>now</span></div>
          <div style={{ ...T(40), marginTop: 8 }}>🎁 GIVEAWAY! Snap all 5 of our murals 👀</div>
        </div>
      </div>
    </div>
  );
};

/** map with sequential pin pulses */
const PINS: [number, number][] = [[0.843, 0.364], [0.378, 0.816], [0.189, 0.506], [0.397, 0.71], [0.486, 0.201]];
const MapPins: React.FC<{ t: number; a: number; b: number; top: number; w: number }> = ({ t, a, b, top, w }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const h = w / 0.8;
  const k = pop(t, a);
  return (
    <div style={{ position: "absolute", left: (1080 - w) / 2, top, width: w, height: h, borderRadius: 30, overflow: "hidden", boxShadow: `0 0 0 6px #fff, 0 0 40px ${C.pink}, ${SHADOW}`, opacity: v, transform: `scale(${k}) rotate(${(1 - k) * 8}deg)` }}>
      <Img src={staticFile("shadowcheetah/map.png")} style={{ width: "100%", height: "100%" }} />
      {PINS.map(([x, y], i) => {
        const at = a + 0.5 + i * 0.35;
        if (t < at) return null;
        const r = ((t - at) % 1) * 120;
        return <div key={i} style={{ position: "absolute", left: x * w - r / 2, top: y * h - r / 2, width: r, height: r, borderRadius: "50%", border: `6px solid ${C.yellow}`, opacity: 1 - r / 120 }} />;
      })}
    </div>
  );
};

/** camera viewfinder over a mural + shutter flash */
const Viewfinder: React.FC<{ t: number; a: number; b: number; top: number; src: string; ratio: number; snap: number; n: number }> = ({ t, a, b, top, src, ratio, snap, n }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const w = 880, h = w / ratio;
  const z = 1.25 - 0.25 * p(t, a, snap);
  const flash = t >= snap ? 1 - p(t, snap, snap + 0.35) : 0;
  const br = (pos: React.CSSProperties) => <div style={{ position: "absolute", width: 80, height: 80, ...pos }} />;
  const line = `8px solid ${t >= snap ? C.green : "#fff"}`;
  return (
    <div style={{ position: "absolute", left: (1080 - w) / 2, top, width: w, height: h, opacity: v, transform: `scale(${pop(t, a) * 0.1 + 0.9})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 24, overflow: "hidden", boxShadow: SHADOW }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${z})` }} />
        <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: flash }} />
      </div>
      {br({ left: -14, top: -14, borderLeft: line, borderTop: line })}
      {br({ right: -14, top: -14, borderRight: line, borderTop: line })}
      {br({ left: -14, bottom: -14, borderLeft: line, borderBottom: line })}
      {br({ right: -14, bottom: -14, borderRight: line, borderBottom: line })}
      <div style={{ position: "absolute", left: 20, top: 16, display: "flex", alignItems: "center", gap: 10, ...T(30, { textShadow: STROKE }) }}>
        <div style={{ width: 22, height: 22, borderRadius: "50%", background: C.red, opacity: Math.floor(t * 3) % 2 ? 1 : 0.3 }} />MURAL {n}/5
      </div>
      {t >= snap && <div style={{ position: "absolute", right: 18, top: 12, padding: "4px 16px 8px", borderRadius: 14, background: C.green, ...T(32), transform: `scale(${pop(t, snap + 0.1)})` }}>📸 SNAPPED</div>}
    </div>
  );
};

/** film strip progress */
const Strip: React.FC<{ t: number; a: number; b: number; y: number; snaps: number[] }> = ({ t, a, b, y, snaps }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: y, padding: "18px 14px", borderRadius: 20, background: "#111", boxShadow: SHADOW, display: "flex", gap: 12, opacity: v, borderTop: "10px dashed #444", borderBottom: "10px dashed #444" }}>
      {snaps.map((at, i) => {
        const on = t >= at;
        return (
          <div key={i} style={{ position: "relative", flex: 1, height: 96, borderRadius: 10, overflow: "hidden", background: "#2a2a2a", border: `3px solid ${on ? C.green : "#555"}` }}>
            {on && <Img src={staticFile(`shadowcheetah/m${i + 1}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${2 - pop(t, at)})` }} />}
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...T(40, { color: on ? "#fff" : "#777", textShadow: on ? STROKE : undefined }) }}>{on ? "✓" : i + 1}</div>
          </div>
        );
      })}
    </div>
  );
};

/** keypad typing 1010 */
const Keypad: React.FC<{ t: number; a: number; b: number; y: number; type: number; ok: number }> = ({ t, a, b, y, type, ok }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const good = t >= ok;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", gap: 16, opacity: v, transform: `scale(${pop(t, a)})` }}>
      <div style={{ display: "flex", gap: 16, padding: 20, borderRadius: 28, background: "rgba(12,9,22,.9)", border: `5px solid ${good ? C.green : C.yellow}`, boxShadow: `0 0 40px ${good ? C.green : C.yellow}, ${SHADOW}` }}>
        {"1010".split("").map((d, i) => {
          const at = type + i * 0.16;
          return <div key={i} style={{ width: 130, height: 150, borderRadius: 20, background: t >= at ? (good ? C.green : "#fff") : "rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center", ...T(100, { color: t >= at ? (good ? "#fff" : "#111") : "#555" }), transform: `scale(${t >= at ? pop(t, at) * 0.2 + 0.8 : 1})` }}>{t >= at ? d : "•"}</div>;
        })}
      </div>
      {good && <div style={{ ...T(52, { color: C.green, textShadow: STROKE }), transform: `scale(${pop(t, ok)})` }}>🔓 GARAGE UNLOCKED</div>}
    </div>
  );
};

/** keep vs sell */
const Choice: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const box = (txt: string, col: string, dir: number, d: number) => (
    <div style={{ flex: 1, padding: "20px 10px 24px", borderRadius: 24, background: col, textAlign: "center", ...T(46), boxShadow: SHADOW, transform: `translateX(${(1 - pop(t, a + d)) * dir * 700}px) rotate(${dir * -3}deg)` }}>{txt}</div>
  );
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: y, display: "flex", gap: 24, alignItems: "center", opacity: v }}>
      {box("🏎️ KEEP IT", C.purple, -1, 0)}
      <div style={T(44, { textShadow: STROKE })}>OR</div>
      {box("💰 SELL IT", C.green, 1, 0.15)}
    </div>
  );
};

/** save bar */
const Save: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a + 0.3, a + 1.6);
  return (
    <div style={{ position: "absolute", left: 120, right: 120, top: y, padding: "20px 28px 26px", ...PANEL, borderColor: C.yellow, opacity: v, transform: `scale(${pop(t, a)})` }}>
      <div style={{ display: "flex", justifyContent: "space-between", ...T(40) }}><span>💾 {k >= 1 ? "SAVED ✅" : "SAVING..."}</span><span style={{ color: C.yellow }}>{Math.round(k * 100)}%</span></div>
      <div style={{ marginTop: 16, height: 26, borderRadius: 13, background: "rgba(255,255,255,.12)" }}><div style={{ width: `${k * 100}%`, height: "100%", borderRadius: 13, background: k >= 1 ? C.green : C.yellow }} /></div>
    </div>
  );
};

const MUR: { name: string; size: number; tip: string; ratio: number; mode: CardMode }[] = [
  { name: "1. NORTH VICE BEACH", size: 60, tip: "🌉 BUILDING BY THE BRIDGE · LOOK UP", ratio: 1.99, mode: "flip" },
  { name: "2. CROSSTOWN STATION", size: 58, tip: "🚆 WAIT FOR THE PAINTED TRAIN", ratio: 2.06, mode: "flip" },
  { name: "3. ROCKRIDGE PARLOR", size: 60, tip: "🔵 ON THE ROUND ROOFTOP", ratio: 2.01, mode: "flip" },
  { name: "4. PIKER FINANCIAL", size: 62, tip: "🏙️ CLIMB TO THE TOP · LOOK DOWN", ratio: 1.95, mode: "flip" },
  { name: "5. NEW QUAY PLAZA", size: 62, tip: "🌳 ROOFTOP BY THE PARK", ratio: 1.95, mode: "flip" },
];

export const ShadowCheetah: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 40.3, subAt = 40.4, tapT = 41.6;
  const START = s(5.6), MAP = s(10), CODE = s(35.84), WARN = s(41.76), OUT = s(44.4);
  const M = [13.6, 18.4, 22.4, 26.4, 30.48, 35.84].map(s);
  const SNAP = [s(17.44), s(21.6), s(25.12), s(29.44), s(34.96)];
  const ITEMS: ListItem[] = MUR.map((_, i) => ({ a: M[i], b: M[i + 1], src: `shadowcheetah/m${i + 1}.png`, accent: C.pink }));
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.4, "pop", 0.08], [s(2.24), "boom", 0.08],
    [START + 0.4, "ding", 0.09], [MAP, "whoosh", 0.08], ...[0, 1, 2, 3, 4].map((i) => [MAP + 0.5 + i * 0.35, "pop", 0.06] as [number, string, number]),
    ...M.slice(0, 5).map((x) => [x, "ding", 0.07] as [number, string, number]),
    ...SNAP.map((x) => [x, "tick", 0.14] as [number, string, number]),
    ...[0, 1, 2, 3].map((i) => [s(37.76) + i * 0.16, "tick", 0.1] as [number, string, number]),
    [s(38.84), "bell", 0.08], [s(39.12), "whoosh", 0.07], [WARN, "glitch", 0.07], [OUT, "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : CHEETAH_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={START} y={350} size={66} text="FREE GROTTI CHEETAH" hl={["FREE"]} />
      <ImgCard t={t} a={0.3} b={START} src="shadowcheetah/car.png" top={480} w={920} ratio={2.53} accent={C.pink} mode="swing" />
      <Chip t={t} at={s(3.6)} b={START} y={900} bg={C.purple} size={54} from="pop">+ 🔑 A SECRET GARAGE</Chip>
      <Stamp t={t} at={s(1.28)} b={START} y={1090} text="GTA 6 SECRET 🤫" color={C.pink} size={70} />

      {/* how it starts */}
      <Title t={t} at={START} b={MAP} y={410} size={66} text="HOW IT STARTS" hl={["STARTS"]} />
      <Chip t={t} at={START + 0.1} b={MAP} y={520} bg={C.pink} size={48} from="left">📖 CHAPTER 3</Chip>
      <Notif t={t} a={s(6.88)} b={MAP} y={680} />
      <Title t={t} at={MAP} b={M[0]} y={350} size={66} text="SNAP ALL 5 MURALS" hl={["5"]} />
      <MapPins t={t} a={MAP} b={M[0]} top={470} w={560} />

      {/* murals */}
      <Dots t={t} items={ITEMS} y={255} />
      {MUR.map((m, i) => (
        <React.Fragment key={i}>
          <Title t={t} at={M[i]} b={M[i + 1]} y={410} size={m.size} text={m.name} hl={[m.name.split(" ")[1]]} />
          <Viewfinder t={t} a={M[i]} b={M[i + 1]} top={490} src={`shadowcheetah/m${i + 1}.png`} ratio={m.ratio} snap={SNAP[i]} n={i + 1} />
          <Chip t={t} at={M[i] + 0.6} b={M[i + 1]} y={990} bg="rgba(10,8,16,.92)" size={42} from={i % 2 ? "right" : "left"}>{m.tip}</Chip>
        </React.Fragment>
      ))}
      <Strip t={t} a={M[0]} b={M[5]} y={1140} snaps={SNAP} />

      {/* code */}
      <Title t={t} at={CODE} b={WARN} y={350} size={66} text="SECRET GARAGE 🔑" hl={["GARAGE"]} />
      <ImgCard t={t} a={CODE} b={WARN} src="shadowcheetah/tow.png" top={460} w={660} ratio={1.62} accent={C.yellow} mode="drop" />
      <Keypad t={t} a={s(36.4)} b={WARN} y={890} type={s(37.76)} ok={s(38.6)} />
      <Choice t={t} a={s(39.12)} b={WARN} y={1250} />

      {/* warning */}
      <Title t={t} at={WARN} b={OUT} y={410} size={66} text="CHAPTER 3 ONLY ⚠️" hl={["ONLY"]} />
      <ImgCard t={t} a={WARN} b={OUT} src="shadowcheetah/car.png" top={530} w={880} ratio={2.53} accent={C.red} mode="glitch" />
      <Save t={t} a={s(43.2)} b={OUT} y={960} />

      {/* outro */}
      <Title t={t} at={OUT} b={stop} y={560} size={70} text="DID YOU GET IT? 👇" hl={["GET"]} />
      <ImgCard t={t} a={OUT} b={stop} src="shadowcheetah/car.png" top={690} w={880} ratio={2.53} accent={C.purple} mode="zoom" />
      <Stamp t={t} at={OUT + 0.3} b={stop} y={1140} text="COMMENT 👇" color={C.purple2} size={66} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowcheetah/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
