/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 8 GTA 6 beginner mistakes (players' guide).
 * Full-screen gameplay; each mistake's OWN icon is cropped separately from the owner's reference (no title,
 * logo, header, number badges or text panels). New bits: red MISTAKE badge, bank vault slam, save slots,
 * cash-buffer bar, house repair checklist, map legend swatches, fuel gauge refill, unlock padlocks.
 * Mike VO (sped 1.15x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { MIS_WORDS } from "./shadowMisWords";
import { BOUNCE, C, Captions, Chip, CutFlash, Dots, F, Gameplay, TR, BG_SOFT, ImgCard, SHADOW, STROKE, Stamp, Subscribe, T, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const MIS_DURATION = 43.6;
export const MIS_SRC: ["f" | "t", number][] = [["f", 663.5], ["t", 6], ["f", 687.5], ["t", 20], ["f", 735.5], ["t", 36], ["f", 842.5], ["t", 82], ["f", 914.5], ["t", 140], ["f", 962.5], ["t", 142]];
const SHOTS = MIS_SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.63, s));
const PAGES = makePages(MIS_WORDS);
const s = (x: number) => x / 1.15;
const ITEMS = [
  { a: 3.27, b: 8.64, src: "shadowmis/m1.png", accent: C.red, title: "TOO MUCH CASH 💰", r: 1.3 },
  { a: 8.66, b: 13.61, src: "shadowmis/m2.png", accent: C.blue, title: "AUTOSAVE ONLY 💾", r: 1.4 },
  { a: 13.63, b: 17.16, src: "shadowmis/m3.png", accent: C.purple, title: "SPENDING IT ALL 💸", r: 1.5 },
  { a: 17.18, b: 23.0, src: "shadowmis/m4.png", accent: C.green, title: "SKIPPING HOUSE TASKS", r: 1.38 },
  { a: 23.03, b: 26.97, src: "shadowmis/m5.png", accent: C.orange, title: "IGNORING THE MINIMAP", r: 1.2 },
  { a: 26.99, b: 31.9, src: "shadowmis/m6.png", accent: C.pink, title: "ALL BUILDINGS OPEN?", r: 1.38 },
  { a: 31.93, b: 35.46, src: "shadowmis/m7.png", accent: C.red, title: "FORGETTING FUEL ⛽", r: 1.55 },
  { a: 35.48, b: 39.0, src: "shadowmis/m8.png", accent: C.purple, title: "RUSHING THE STORY", r: 1.4 },
];

/** bank vault door slams shut over the cash */
const Vault: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.35, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 24, opacity: v, transform: "translateY(-50%)" }}>
      <div style={{ fontSize: 130, transform: `scale(${k}) rotate(${(1 - k) * -180}deg)` }}>🏦</div>
      <div style={{ padding: "12px 28px 16px", borderRadius: 22, background: C.green, border: "5px solid #fff", boxShadow: SHADOW, transform: `scale(${pop(t, at + 0.15)})`, ...T(54) }}>STASH IT IN THE BANK</div>
    </div>
  );
};

/** three save slots fill one by one */
const SaveSlots: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", gap: 22, opacity: v }}>
      {[0, 1, 2].map((i) => {
        const on = t >= at + 0.3 + i * 0.35;
        const k = on ? pop(t, at + 0.3 + i * 0.35) : 1;
        return (
          <div key={i} style={{ width: 250, height: 150, borderRadius: 22, background: on ? C.blue : "rgba(10,8,16,.85)", border: "5px solid #fff", boxShadow: SHADOW, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${k})` }}>
            <div style={{ fontSize: 60 }}>{on ? "💾" : "▫️"}</div>
            <div style={T(30)}>{on ? `SLOT ${i + 1} ✓` : "EMPTY"}</div>
          </div>
        );
      })}
    </div>
  );
};

/** cash buffer: spending stops above a safety line */
const Buffer: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at, at + 1.2);
  const lvl = 1 - 0.65 * k;
  return (
    <div style={{ position: "absolute", left: 140, right: 140, top: y, opacity: v, transform: `scale(${pop(t, at)})` }}>
      <div style={{ position: "relative", height: 70, borderRadius: 35, background: "rgba(10,8,16,.85)", border: "5px solid #fff", overflow: "hidden", boxShadow: SHADOW }}>
        <div style={{ width: `${lvl * 100}%`, height: "100%", background: `linear-gradient(90deg, ${C.green}, #7CE495)` }} />
        <div style={{ position: "absolute", left: "35%", top: 0, bottom: 0, width: 8, background: C.yellow }} />
      </div>
      <div style={{ ...T(50, { textAlign: "center", marginTop: 16, textShadow: STROKE, color: k > 0.98 ? C.yellow : "#fff" }) }}>{k > 0.98 ? "🛡️ KEEP A CASH BUFFER" : "SPEND…"}</div>
    </div>
  );
};

/** checklist rows tick in */
const Checks: React.FC<{ t: number; b: number; y: number; rows: [number, string, string][] }> = ({ t, b, y, rows }) => {
  const v = vis(t, rows[0][0], b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: v }}>
      {rows.map(([at, label, col], i) => {
        const k = p(t, at, at + 0.4, BOUNCE);
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 26px 16px", borderRadius: 22, background: "rgba(10,8,16,.9)", border: `5px solid ${col}`, boxShadow: SHADOW, opacity: t >= at - 0.05 ? 1 : 0, transform: `translateX(${(1 - k) * (i % 2 ? 800 : -800)}px)`, ...T(46) }}>{label}</div>
        );
      })}
    </div>
  );
};

/** map legend: dark blue enterable vs light blue not */
const Legend: React.FC<{ t: number; at: number; at2: number; b: number; y: number }> = ({ t, at, at2, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const row = (on: number, col: string, label: string, ok: boolean) => (
    <div style={{ display: "flex", alignItems: "center", gap: 20, opacity: t >= on - 0.05 ? 1 : 0, transform: `scale(${pop(t, on)})` }}>
      <div style={{ width: 120, height: 90, borderRadius: 16, background: col, border: "5px solid #fff", boxShadow: SHADOW }} />
      <div style={T(50, { textShadow: STROKE })}>{label}</div>
      <div style={{ fontSize: 66 }}>{ok ? "✅" : "❌"}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, opacity: v }}>
      {row(at, "#1F3FA8", "DARKER BLUE = ENTER", true)}
      {row(at2, "#8FC8FF", "LIGHTER BLUE = NO", false)}
    </div>
  );
};

/** fuel gauge drops to E, then refills */
const Fuel: React.FC<{ t: number; at: number; fill: number; b: number; y: number }> = ({ t, at, fill, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const lvl = t < fill ? 1 - p(t, at, fill - 0.2) : p(t, fill, fill + 0.8);
  const ang = -70 + 140 * lvl;
  const low = lvl < 0.2;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 30, opacity: v, transform: "translateY(-50%)" }}>
      <div style={{ position: "relative", width: 300, height: 180, borderRadius: "150px 150px 20px 20px", background: "rgba(10,8,16,.88)", border: `6px solid ${low ? C.red : "#fff"}`, boxShadow: low ? `0 0 34px ${C.red}` : SHADOW, overflow: "hidden", transform: `scale(${pop(t, at)})` }}>
        <div style={{ position: "absolute", left: 22, bottom: 14, ...T(40, { color: C.red }) }}>E</div>
        <div style={{ position: "absolute", right: 22, bottom: 14, ...T(40, { color: C.green }) }}>F</div>
        <div style={{ position: "absolute", left: 147, bottom: 10, width: 8, height: 140, background: C.yellow, borderRadius: 4, transformOrigin: "50% 100%", transform: `rotate(${ang}deg)` }} />
      </div>
      <div style={{ padding: "12px 26px 16px", borderRadius: 22, background: t >= fill ? C.green : C.red, border: "5px solid #fff", boxShadow: SHADOW, ...T(50) }}>{t >= fill ? "⛽ FILL UP FIRST" : "⚠ LOW FUEL"}</div>
    </div>
  );
};

/** padlocks open one by one */
const Unlocks: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", gap: 20, opacity: v }}>
      <div style={{ display: "flex", gap: 30 }}>
        {["💵", "💎", "🏎️", "🏠"].map((e, i) => {
          const open = t >= at + 0.25 + i * 0.3;
          return (
            <div key={i} style={{ width: 170, height: 170, borderRadius: 28, background: open ? "rgba(22,163,74,.9)" : "rgba(10,8,16,.85)", border: "5px solid #fff", boxShadow: SHADOW, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 90, transform: `scale(${open ? pop(t, at + 0.25 + i * 0.3) : 0.9})` }}>{open ? e : "🔒"}</div>
          );
        })}
      </div>
      <div style={{ padding: "10px 26px 14px", borderRadius: 22, background: C.purple, boxShadow: SHADOW, transform: `scale(${pop(t, at)})`, ...T(46) }}>🔓 MORE MONEY OPTIONS UNLOCK</div>
    </div>
  );
};

export const ShadowMis: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const subAt = 40.9, tapT = 42.1;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.5, "pop", 0.08], [2.2, "riser", 0.05],
    ...ITEMS.map((x) => [x.a, "ding", 0.08] as [number, string, number]),
    [s(6.24), "glitch", 0.08], [s(9.28), "boom", 0.09], [s(12.08), "glitch", 0.07], [s(14.12), "tick", 0.12], [s(18.24), "ding", 0.08],
    [s(22.28), "pop", 0.08], [s(23.04), "pop", 0.08], [s(25.2), "glitch", 0.08], [s(29.04), "pop", 0.08], [s(29.96), "pop", 0.08],
    [s(34.44), "pop", 0.08], [s(35.36), "pop", 0.08], [s(38.64), "ding", 0.09], [s(42.72), "pop", 0.08], [39.03, "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const badge = <div style={{ padding: "6px 18px 10px", borderRadius: 14, background: C.red, border: "4px solid #fff", ...T(34) }}>❌ MISTAKE</div>;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : MIS_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={3.2} y={420} size={92} text="8 BEGINNER MISTAKES ❌" hl={["MISTAKES"]} />
      <Chip t={t} at={0.6} b={3.2} y={620} bg={C.red} size={52} from="pop">GTA 6 · DON'T DO THESE</Chip>
      <Thumbs t={t} items={ITEMS} a={0.9} b={3.2} top={780} />

      {/* list */}
      <Dots t={t} items={ITEMS} y={255} />
      {ITEMS.map((x, i) => (
        <React.Fragment key={i}>
          <Title t={t} at={x.a + 0.1} b={x.b} y={410} size={x.title.length > 16 ? 56 : 64} text={x.title} hl={[x.title.split(" ")[0]]} />
          <ImgCard t={t} a={x.a} b={x.b} src={x.src} top={480} w={520} ratio={x.r} accent={x.accent} badge={badge}
            mode={(["drop", "flip", "swing", "unfold", "zoom", "glitch", "polaroid", "drop"] as const)[i]} />
        </React.Fragment>
      ))}

      {/* 1 */}
      <Chip t={t} at={s(6.24)} b={8.64} y={1000} bg={C.red} size={48} from="left">💀 DIE / 🚔 BUSTED = CASH LOST</Chip>
      <Vault t={t} at={s(8.64)} b={8.64 + 0.02} y={1160} />
      {/* 2 */}
      <Chip t={t} at={s(12.08)} b={13.61} y={1000} bg={C.red} size={46} from="left">🚫 STORY MISSIONS: NO REPLAY</Chip>
      <SaveSlots t={t} at={s(14.12)} b={13.61} y={1080} />
      {/* 3 */}
      <Buffer t={t} at={s(16.24)} b={17.16} y={1020} />
      {/* 4 */}
      <Checks t={t} b={23.0} y={960} rows={[[s(22.28), "🔨 FINISH THE REPAIRS", C.green], [s(23.04), "👩 BEFORE LUCIA MOVES IN", C.pink], [s(25.2), "⚠ SOME BECOME UNAVAILABLE", C.red]]} />
      {/* 5 */}
      <Checks t={t} b={26.97} y={1000} rows={[[s(29.04), "🚪 BACK ENTRANCES", C.orange], [s(29.96), "🗺️ HIDDEN ROUTES", C.orange]]} />
      {/* 6 */}
      <Legend t={t} at={s(34.44)} at2={s(35.36)} b={31.9} y={1000} />
      {/* 7 */}
      <Fuel t={t} at={32.4} fill={s(38.64)} b={35.46} y={1110} />
      {/* 8 */}
      <Unlocks t={t} at={s(42.72)} b={39.0} y={980} />

      {/* outro */}
      <Title t={t} at={39.03} b={40.85} y={560} size={68} text="WHICH ONE DID YOU DO? 👇" hl={["YOU"]} />
      <Thumbs t={t} items={ITEMS} a={39.08} b={40.85} top={700} numbered />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={40.85} />
      <Audio src={staticFile("shadowmis/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
