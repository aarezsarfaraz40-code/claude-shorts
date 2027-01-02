/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): top 10 best sneakers in GTA 6 and where to buy them (countdown 10 → 1).
 * Pictures = the owner's post: only the in-game sneaker shots, each cropped on its own
 * (no header / real product photos / map strips / page name).
 * New bits: hook grid of all 10 pairs, countdown rail at the top, spinning rank badge, store pin chip,
 * "same store" repeat tag, gold crown + shine for #1.
 * Mike VO (1.15x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SNEAK10_WORDS } from "./shadowSneak10Words";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, Chip, CutFlash, F, Gameplay, ImgCard, SHADOW, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const SNEAK10_DURATION = 44.4;
const S = (x: number) => x / 1.15;
const SRC = [90, 250, 20, 180, 300, 66, 214, 140, 34, 280, 120, 196, 316, 80];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.2, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(SNEAK10_WORDS);
const SAVE = S(45.24), ASK = S(46.68), END = S(47.92);

// rank, start, name, store, area, img, ratio, mode, colour, repeat-store
type Sh = { r: number; a: number; name: string; store: string; img: string; ratio: number; mode: CardMode; col: string; again?: boolean };
const SH: Sh[] = [
  { r: 10, a: S(4.48), name: "JORDAN 1 COURT PURPLE", store: "ENDZONE · OCEAN BEACH", img: "s10", ratio: 2.479, mode: "flip", col: C.purple2 },
  { r: 9, a: S(9.56), name: "PLAYSTATION AF1", store: "ERIS · SAHARA ARENA", img: "s9", ratio: 2.479, mode: "swing", col: C.blue },
  { r: 8, a: S(14.24), name: "SUPREME JORDAN 5", store: "PODIUM SPORTS · DOWNTOWN", img: "s8", ratio: 2.458, mode: "drop", col: C.orange },
  { r: 7, a: S(18.48), name: "JORDAN 1 POLLEN", store: "DR FROOGAL · STOCKYARD", img: "s7", ratio: 2.458, mode: "zoom", col: C.yellow },
  { r: 6, a: S(22.8), name: "TIFFANY DUNK", store: "SUBURBAN · DOWNTOWN", img: "s6", ratio: 2.479, mode: "flip", col: "#19d3c5" },
  { r: 5, a: S(26.32), name: "YEEZY TURTLE DOVE", store: "PODIUM SPORTS · DOWNTOWN", img: "s5", ratio: 2.479, mode: "unfold", col: "#bfbfbf", again: true },
  { r: 4, a: S(29.84), name: "JORDAN 1 GOLD TOE", store: "ALINE'S THRIFT STORE · LA PERLE", img: "s4", ratio: 2.164, mode: "glitch", col: "#e0b33c" },
  { r: 3, a: S(34.44), name: "JORDAN 5 GRAPE", store: "PODIUM SPORTS · DOWNTOWN", img: "s3", ratio: 2.164, mode: "flip", col: C.purple, again: true },
  { r: 2, a: S(38.0), name: "WHAT THE P-ROD DUNK", store: "DR FROOGAL · STOCKYARD", img: "s2", ratio: 2.164, mode: "swing", col: C.pink },
  { r: 1, a: S(40.48), name: "FREDDY KRUEGER DUNK", store: "DR FROOGAL · STOCKYARD", img: "s1", ratio: 2.164, mode: "zoom", col: C.red, again: true },
];
const endOf = (i: number) => (i + 1 < SH.length ? SH[i + 1].a : SAVE);
const IMG_W = 920, IMG_TOP = 560;

const Rail: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, SH[0].a - 0.2, SAVE, 0.2);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 250, display: "flex", gap: 10, opacity: v }}>
      {SH.map((s, i) => {
        const on = t >= s.a && t < endOf(i), past = t >= endOf(i);
        return <div key={i} style={{ flex: 1, height: 64, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", background: on ? s.col : past ? "rgba(255,255,255,.25)" : "rgba(10,8,16,.85)", border: `3px solid ${on ? "#fff" : "#555"}`, transform: `scale(${on ? 1.15 : 1})`, ...T(30, { textShadow: "none", color: on && (s.col === C.yellow || s.col === "#bfbfbf") ? "#111" : "#fff" }) }}>{s.r === 1 ? "👑" : s.r}</div>;
      })}
    </div>
  );
};

export const ShadowSneak10: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.04] as [number, string, number]),
    [0.1, "swish_long", 0.08], ...Array.from({ length: 10 }).map((_, i) => [0.4 + i * 0.12, "tick", 0.04] as [number, string, number]),
    ...SH.map((s) => [s.a, "swish_short", 0.07] as [number, string, number]), ...SH.map((s) => [s.a + 0.7, "pop", 0.05] as [number, string, number]),
    [SH[9].a, "riser", 0.05], [SH[9].a + 0.5, "bell", 0.07],
    [SAVE, "pop", 0.08], [ASK, "pop", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const shine = ((t - SH[9].a) * 0.8) % 1;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : SNEAK10_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook: grid of all 10 */}
      <Title t={t} at={0.05} b={SH[0].a} y={300} size={64} text="10 BEST SNEAKERS" hl={["BEST"]} />
      <Title t={t} at={S(1.24)} b={SH[0].a} y={400} size={64} text="IN GTA 6 👟" hl={["GTA", "6"]} />
      {(() => {
        const v = vis(t, 0.3, SH[0].a, 0.2);
        if (v <= 0) return null;
        return <div style={{ position: "absolute", left: 50, right: 50, top: 520, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14, opacity: v }}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n, i) => (
            <div key={n} style={{ height: 150, borderRadius: 18, overflow: "hidden", border: "4px solid #fff", boxShadow: SHADOW, transform: `scale(${pop(t, 0.4 + i * 0.12)}) rotate(${(i % 2 ? 2 : -2)}deg)` }}>
              <Img src={staticFile(`shadowsneak10/s${n}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          ))}
        </div>;
      })()}
      <Chip t={t} at={S(2.96)} b={SH[0].a} y={1360} bg={C.yellow} size={46} from="pop"><span style={{ color: "#111" }}>📍 + WHERE TO BUY THEM</span></Chip>

      <Rail t={t} />

      {/* countdown */}
      {SH.map((s, i) => {
        const b = endOf(i);
        const v = vis(t, s.a, b, 0.18);
        if (v <= 0) return null;
        const k = p(t, s.a, s.a + 0.45, BOUNCE);
        const top = s.r === 1;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 360, display: "flex", alignItems: "center", justifyContent: "center", gap: 24, opacity: v }}>
              <div style={{ width: 150, height: 150, borderRadius: "50%", background: s.col, border: "6px solid #fff", boxShadow: `0 0 ${top ? 50 : 24}px ${s.col}`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k}) rotateY(${(1 - k) * 360}deg)`, ...T(top ? 70 : 76, { color: s.col === C.yellow || s.col === "#bfbfbf" || s.col === "#e0b33c" || s.col === "#19d3c5" ? "#111" : "#fff", textShadow: "none" }) }}>{top ? "👑" : `#${s.r}`}</div>
            </div>
            <div style={{ position: "relative" }}>
              <ImgCard t={t} a={s.a + 0.1} b={b} src={`shadowsneak10/${s.img}.png`} top={IMG_TOP} w={IMG_W} ratio={s.ratio} accent={s.col} mode={s.mode} />
              {top && t > s.a + 0.6 && <div style={{ position: "absolute", left: 80 + IMG_W * shine - 60, top: IMG_TOP, width: 80, height: IMG_W / s.ratio, background: "linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent)", transform: "skewX(-20deg)", opacity: v }} />}
            </div>
            <div style={{ position: "absolute", left: 40, right: 40, top: IMG_TOP + IMG_W / s.ratio + 34, textAlign: "center", opacity: v, transform: `translateY(${(1 - k) * 60}px)`, ...T(top ? 62 : 56, { color: top ? "#ffd84d" : "#fff" }) }}>{s.name}</div>
            <Chip t={t} at={s.a + 0.7} b={b} y={IMG_TOP + IMG_W / s.ratio + 140} bg={s.col === C.yellow || s.col === "#bfbfbf" || s.col === "#e0b33c" || s.col === "#19d3c5" ? C.ink : s.col} size={42} from={i % 2 ? "right" : "left"}>📍 {s.store}</Chip>
            {s.again && <Chip t={t} at={s.a + 1.2} b={b} y={IMG_TOP + IMG_W / s.ratio + 240} bg={C.green} size={36} from="pop">{s.r === 1 ? "🔁 SAME STORE AS #2 & #7" : "🔁 SAME STORE AGAIN"}</Chip>}
          </React.Fragment>
        );
      })}

      {/* outro */}
      <Chip t={t} at={SAVE} b={stop} y={600} bg={C.pink} size={52} from="pop">📌 SAVE THIS LIST</Chip>
      <Title t={t} at={ASK} b={stop} y={720} size={66} text="WHICH PAIR" hl={["PAIR"]} />
      <Title t={t} at={ASK + 0.15} b={stop} y={810} size={66} text="ARE YOU COPPING? 👟" hl={["COPPING?"]} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowsneak10/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
