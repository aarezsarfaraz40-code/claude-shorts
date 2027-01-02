/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): Jason's Winter Soldier outfit guide.
 * Pictures = the owner's guide pieces, each cropped on its own (title area painted out, no handles).
 * New bits: full-body "scanner" hook, loadout layout (Jason on the left, a target ring jumps to each body
 * part while the piece slides in on the right), attachment chips, printed receipt with counting total.
 * Mike VO (sped 1.2x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { WS_WORDS } from "./shadowWsWords";
import { BG_SOFT, BOUNCE, C, Captions, CutFlash, F, Gameplay, IN, ListItem, SHADOW, STROKE, Stamp, Subscribe, T, TR, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const WS_DURATION = 42.6;
const SRC: ["f" | "t", number][] = [["f", 690.5], ["t", 12], ["f", 1130.5], ["t", 38], ["f", 1210.5], ["t", 58], ["f", 1290.5], ["t", 90], ["f", 1370.5], ["t", 116], ["f", 1450.5], ["t", 138]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.55, s));
const PAGES = makePages(WS_WORDS);

type Line = [string, number, string?];
type Piece = { name: string; src: string; ratio: number; accent: string; fy: number; fx: number; lines: Line[]; price?: [string, number] };
const PIECES: Piece[] = [
  { name: "HAIR", src: "hair1", ratio: 1.5, accent: C.orange, fy: 0.04, fx: 0.5, lines: [["✂️ LAYERED FLOW", 4.8], ["📍 SALON PEREZ", 5.6], ["🟤 BROWN HIGHLIGHTS", 7.23]] },
  { name: "NECK GAITER", src: "gaiter", ratio: 2.18, accent: C.red, fy: 0.1, fx: 0.5, lines: [["⬛ BLACK", 12.6], ["📍 PHIL'S AMMU-NATION", 14.4]], price: ["$35", 13.4] },
  { name: "TACTICAL SHIRT", src: "shirt", ratio: 1.95, accent: C.blue, fy: 0.22, fx: 0.55, lines: [["🤐 QUARTER ZIP", 15.73], ["🩶 GRAY CAMO", 16.93]] },
  { name: "KNEEPAD CARGOS", src: "pants", ratio: 2.0, accent: C.purple2, fy: 0.6, fx: 0.55, lines: [["🦵 UTILITY CARGOS", 18.2], ["🖤 BLACK CAMO", 19.13]] },
  { name: "TACTICAL BOOTS", src: "boots", ratio: 1.88, accent: C.yellow, fy: 0.93, fx: 0.5, lines: [["🥾 LIGHTWEIGHT", 20.0]], price: ["$165", 21.13] },
  { name: "DUKE 556", src: "gun", ratio: 2.41, accent: C.green, fy: 0.36, fx: 0.42, lines: [["+ HANDGUARD $225", 25.27], ["+ HOLO SIGHT $280", 25.9], ["+ 30-ROUND MAG $180", 26.57], ["+ MUZZLE BRAKE $205", 27.47]], price: ["$1,450", 24.3] },
  { name: "GUNRUNNER KAMACHO", src: "truck", ratio: 1.5, accent: C.pink, fy: -1, fx: 0.5, lines: [["1️⃣ BEAT THE GUNRUNNERS", 29.4], ["2️⃣ CARRIER YARD, BALSERO", 31.13], ["3️⃣ RESPRAY EBONY MATTE", 32.87]], price: ["$550", 33.33] },
];
const SEC = [4.2, 12.0, 15.47, 17.73, 19.87, 22.27, 28.27, 34.67, 37.73];
const HAIR2 = 8.6;
const RECEIPT: [string, number][] = [["HAIR", 63], ["NECK GAITER", 35], ["TACTICAL BOOTS", 165], ["DUKE 556", 1450], ["HANDGUARD", 225], ["HOLO SIGHT", 280], ["30-ROUND MAG", 180], ["MUZZLE BRAKE", 205], ["KAMACHO RESPRAY", 550]];

const MAIN_W = 300, MAIN_H = MAIN_W / 0.296, MAIN_L = 40, MAIN_T = 370;

/** Jason full body on the left; target ring jumps to the current part */
const Body: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, SEC[0], SEC[7]);
  if (v <= 0) return null;
  const i = SEC.findIndex((s, k) => k < 7 && t >= s && t < SEC[k + 1]);
  const pc = PIECES[i];
  const k = pop(t, SEC[i]);
  const slide = p(t, SEC[0], SEC[0] + 0.5);
  const truck = pc && pc.fy < 0;
  return (
    <div style={{ position: "absolute", left: MAIN_L, top: MAIN_T, width: MAIN_W, height: MAIN_H, opacity: v * (truck ? 0.45 : 1), transform: `translateX(${(1 - slide) * -500}px)` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 26, overflow: "hidden", boxShadow: `0 0 0 5px #fff, ${SHADOW}` }}>
        <Img src={staticFile("shadowws/main.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      {pc && !truck && (
        <div style={{ position: "absolute", left: pc.fx * MAIN_W - 70, top: pc.fy * MAIN_H - 70 + (pc.fy < 0.06 ? 40 : 0), width: 140, height: 140, borderRadius: "50%", border: `7px solid ${pc.accent}`, boxShadow: `0 0 30px ${pc.accent}, inset 0 0 20px ${pc.accent}`, transform: `scale(${(0.3 + 0.7 * k) * (1 + 0.06 * Math.sin(t * 8))})` }}>
          <div style={{ position: "absolute", left: 63, top: -26, width: 6, height: 26, background: pc.accent }} />
          <div style={{ position: "absolute", left: 63, bottom: -26, width: 6, height: 26, background: pc.accent }} />
          <div style={{ position: "absolute", top: 63, left: -26, width: 26, height: 6, background: pc.accent }} />
          <div style={{ position: "absolute", top: 63, right: -26, width: 26, height: 6, background: pc.accent }} />
        </div>
      )}
    </div>
  );
};

/** right-hand column card (slides in from the right) */
const RCard: React.FC<{ t: number; a: number; b: number; src: string; ratio: number; accent: string; top: number }> = ({ t, a, b, src, ratio, accent, top }) => {
  const v = vis(t, a, b, 0.2);
  if (v <= 0) return null;
  const w = 620, h = w / ratio;
  const k = p(t, a, a + 0.5, BOUNCE);
  const out = p(t, b - 0.25, b, IN);
  return (
    <div style={{ position: "absolute", left: 400, top, width: w, height: h, borderRadius: 26, overflow: "hidden", opacity: v, boxShadow: `0 0 0 6px #fff, 0 0 36px ${accent}, ${SHADOW}`, transform: `translateX(${(1 - k) * 700 + out * 700}px) rotate(${(1 - k) * 8}deg) translateY(${Math.sin((t - a) * 2) * 5}px)` }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.03 + 0.05 * p(t, a, b)})` }} />
    </div>
  );
};

const RLine: React.FC<{ t: number; at: number; b: number; y: number; text: string; accent: string; size?: number }> = ({ t, at, b, y, text, accent, size = 38 }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.35, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 400, width: 620, top: y, display: "flex", opacity: v, transform: `translateX(${(1 - k) * 400}px)` }}>
      <div style={{ padding: "10px 22px 14px", borderRadius: 18, background: "rgba(10,8,16,.9)", borderLeft: `9px solid ${accent}`, boxShadow: SHADOW, whiteSpace: "nowrap", ...T(size) }}>{text}</div>
    </div>
  );
};

const Price: React.FC<{ t: number; at: number; b: number; y: number; text: string }> = ({ t, at, b, y, text }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 760, top: y, opacity: v, transform: `rotate(-8deg) scale(${pop(t, at)})`, padding: "6px 22px 10px", borderRadius: 16, background: C.green, border: "4px solid #fff", boxShadow: SHADOW, ...T(62) }}>{text}</div>
  );
};

/** scanner hook: full body with a sweeping scan line */
const Scan: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const v = vis(t, 0.1, b);
  if (v <= 0) return null;
  const w = 330, h = w / 0.296;
  const k = p(t, 0.1, 0.7, BOUNCE);
  const ly = ((t - 0.4) * 0.55 % 1) * h;
  return (
    <div style={{ position: "absolute", left: (1080 - w) / 2, top: 470, width: w, height: h, opacity: v, transform: `scale(${0.4 + 0.6 * k})`, transformOrigin: "50% 0" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 26, overflow: "hidden", boxShadow: `0 0 0 6px #fff, 0 0 50px ${C.blue}, ${SHADOW}` }}>
        <Img src={staticFile("shadowws/main.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        {t > 0.4 && <div style={{ position: "absolute", left: 0, right: 0, top: ly, height: 8, background: "#6FE3FF", boxShadow: "0 0 30px 10px rgba(111,227,255,.7)" }} />}
      </div>
    </div>
  );
};

/** receipt printing out, total counts up */
const Receipt: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const roll = p(t, a, a + 1.1);
  const total = RECEIPT.reduce((s, r) => s + r[1], 0);
  const cnt = Math.round(total * p(t, a + 0.6, a + 1.6));
  const shown = RECEIPT.filter((_, i) => t >= a + 0.1 + i * 0.1);
  return (
    <div style={{ position: "absolute", left: 210, width: 660, top: 470, opacity: v }}>
      <div style={{ height: 22, borderRadius: 11, background: "#222", boxShadow: SHADOW }} />
      <div style={{ margin: "-8px 24px 0", background: "#FBF8F0", padding: "30px 34px 24px", clipPath: `inset(0 0 ${(1 - roll) * 100}% 0)`, boxShadow: SHADOW, fontFamily: "monospace" }}>
        <div style={T(40, { color: "#111", textAlign: "center" })}>❄️ WINTER SOLDIER</div>
        <div style={{ borderTop: "4px dashed #999", margin: "16px 0" }} />
        {shown.map(([n, pr], i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", ...T(30, { color: "#333", lineHeight: 1.45 }) }}><span>{n}</span><span>${pr.toLocaleString("en-US")}</span></div>
        ))}
        <div style={{ borderTop: "4px dashed #999", margin: "16px 0" }} />
        <div style={{ display: "flex", justifyContent: "space-between", ...T(50, { color: "#111" }) }}><span>TOTAL</span><span style={{ color: C.green }}>${cnt.toLocaleString("en-US")}</span></div>
      </div>
    </div>
  );
};

export const ShadowWs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 39.6, subAt = 39.7, tapT = 40.9;
  const LIST: ListItem[] = PIECES.map((pc, i) => ({ a: SEC[i], b: SEC[i + 1], src: `shadowws/${pc.src}.png`, accent: pc.accent }));
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.4, "glitch", 0.06], [2.0, "boom", 0.08],
    ...SEC.slice(0, 7).map((x) => [x, "ding", 0.07] as [number, string, number]), [HAIR2, "whoosh", 0.07],
    ...PIECES.flatMap((pc) => [...pc.lines.map((l) => [l[1], "pop", 0.07] as [number, string, number]), ...(pc.price ? [[pc.price[1], "tick", 0.12] as [number, string, number]] : [])]),
    [10.8, "tick", 0.12],
    ...RECEIPT.map((_, i) => [SEC[7] + 0.1 + i * 0.1, "tick", 0.06] as [number, string, number]), [SEC[7] + 1.6, "bell", 0.09],
    [SEC[8], "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : WS_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.15} b={SEC[0]} y={300} size={70} text="JASON = WINTER SOLDIER" hl={["WINTER", "SOLDIER"]} />
      <Scan t={t} b={SEC[0]} />
      <Stamp t={t} at={2.9} b={SEC[0]} y={1100} text="FULL LOOK ❄️" color={C.blue} size={84} />

      <Body t={t} />
      {PIECES.map((pc, i) => {
        const a = SEC[i], b = SEC[i + 1];
        const truck = pc.fy < 0;
        const ct = truck ? 470 : 500;
        const ch = 620 / pc.ratio;
        const ly = ct + ch + 40;
        return (
          <React.Fragment key={i}>
            <Title t={t} at={a} b={b} y={300} size={60} text={pc.name} hl={[pc.name.split(" ").slice(-1)[0]]} />
            {pc.src === "hair1" ? (
              <>
                <RCard t={t} a={a} b={HAIR2} src="shadowws/hair1.png" ratio={1.5} accent={pc.accent} top={ct} />
                <RCard t={t} a={HAIR2} b={b} src="shadowws/hair2.png" ratio={1.71} accent={C.yellow} top={ct} />
              </>
            ) : <RCard t={t} a={a} b={b} src={`shadowws/${pc.src}.png`} ratio={pc.ratio} accent={pc.accent} top={ct} />}
            {pc.lines.map(([txt, at], j) => <RLine key={j} t={t} at={at} b={b} y={ly + j * 92} text={txt} accent={pc.accent} size={pc.lines.length > 3 ? 34 : 38} />)}
            {pc.price && <Price t={t} at={pc.price[1]} b={b} y={ct - 40} text={pc.price[0]} />}
          </React.Fragment>
        );
      })}
      {/* hair: no-Ultimate alternative */}
      <RLine t={t} at={HAIR2} b={SEC[1]} y={500 + 620 / 1.5 + 40 + 3 * 92} text="NO ULTIMATE? LONG SLICK BACK" accent={C.yellow} size={32} />
      <Price t={t} at={10.8} b={SEC[1]} y={460} text="$63" />

      {/* total */}
      <Title t={t} at={SEC[7]} b={SEC[8]} y={330} size={64} text="TOTAL COST" hl={["COST"]} />
      <Receipt t={t} a={SEC[7]} b={SEC[8]} />

      {/* outro */}
      <Title t={t} at={SEC[8]} b={stop} y={540} size={60} text="WOULD YOU ROCK THIS LOOK?" hl={["LOOK?"]} />
      <Thumbs t={t} items={LIST} a={SEC[8]} b={stop} top={700} numbered />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowws/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
