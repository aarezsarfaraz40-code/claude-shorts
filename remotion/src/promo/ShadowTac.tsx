/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): Black Tactical outfit — where to buy every piece in GTA 6.
 * Pictures = the owner's outfit guide, model / maps / each clothing item cropped on its own (no title, no handles).
 * New bits: 6-slot "LOADOUT" bar that fills as items fly into it, neon store-sign banner with flicker,
 * map card with pulsing pin ring, "FULL FIT" finale with items orbiting the model.
 * Mike VO (1.0x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TAC_WORDS } from "./shadowTacWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, IN, ImgCard, SHADOW, Stamp, Subscribe, T, TR, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const TAC_DURATION = 30.6;
const SRC: ["f" | "t", number][] = [["f", 452.5], ["t", 92], ["f", 188.5], ["t", 124], ["f", 274.5], ["t", 18], ["f", 362.5], ["f", 520.5], ["f", 140.5]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.4, s));
const PAGES = makePages(TAC_WORDS);

type Piece = { key: string; label: string; at: number; ratio: number; store: 0 | 1 };
const PIECES: Piece[] = [
  { key: "top", label: "DARK TACTICAL TOP", at: 11.2, ratio: 1.282, store: 0 },
  { key: "vest", label: "BLACK VEST", at: 12.56, ratio: 1.25, store: 0 },
  { key: "boots", label: "BLACK BOOTS", at: 13.64, ratio: 1.266, store: 0 },
  { key: "bandana", label: "DARK BANDANA", at: 14.8, ratio: 1.242, store: 0 },
  { key: "cap", label: "BLACK CAP", at: 20.08, ratio: 2.713, store: 1 },
  { key: "pants", label: "DARK CAMO PANTS", at: 21.2, ratio: 2.852, store: 1 },
];
const STORES = [
  { name: "IRON & OAK", sub: "STOCKYARD WATERFRONT", a: 7.28, b: 16.08, map: "shadowtac/map1.png", mr: 1.117, col: C.pink },
  { name: "PHIL'S AMMU-NATION", sub: "SOUTH OF THE AIRPORT", a: 16.08, b: 22.48, map: "shadowtac/map2.png", mr: 1.14, col: C.blue },
];
const FIT = 22.48;
const HOLD = 1.0; // seconds an item stays big before flying into its slot

/** 6-slot loadout bar */
const SLOT = 128, GAP = 14, BAR_Y = 215;
const slotX = (i: number) => (1080 - (6 * SLOT + 5 * GAP)) / 2 + i * (SLOT + GAP);
const Loadout: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, 2.9, FIT + 0.3);
  if (v <= 0) return null;
  const got = PIECES.filter((pc) => t >= pc.at + HOLD + 0.35).length;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: BAR_Y, height: SLOT + 60, opacity: v }}>
      {PIECES.map((pc, i) => {
        const done = t >= pc.at + HOLD + 0.35;
        const k = done ? pop(t, pc.at + HOLD + 0.35) : 0;
        return (
          <div key={i} style={{ position: "absolute", left: slotX(i), top: 0, width: SLOT, height: SLOT, borderRadius: 18, background: done ? "#EDEAE4" : "rgba(10,8,16,.7)", border: `4px ${done ? "solid" : "dashed"} ${done ? C.green : "rgba(255,255,255,.55)"}`, overflow: "hidden", boxShadow: done ? `0 0 ${18 * k}px ${C.green}` : undefined, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {done ? <Img src={staticFile(`shadowtac/${pc.key}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${0.6 + 0.4 * k})` }} /> : <div style={T(46, { color: "rgba(255,255,255,.45)" })}>?</div>}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: SLOT + 12, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "4px 18px 8px", borderRadius: 12, background: got === 6 ? C.green : "rgba(10,8,16,.9)", ...T(30, { letterSpacing: 2 }) }}>LOADOUT {got}/6</div>
      </div>
    </div>
  );
};

/** each clothing item: pops big in the centre, then shrinks and flies up into its slot */
const PieceFly: React.FC<{ t: number; pc: Piece; i: number }> = ({ t, pc, i }) => {
  const a = pc.at, fly = a + HOLD, end = fly + 0.35;
  if (t < a || t > end) return null;
  const k = p(t, a, a + 0.45, BOUNCE);
  const f = p(t, fly, end, IN);
  const bigW = pc.ratio > 2 ? 760 : 460, bigH = bigW / pc.ratio;
  const cx = 540, cy = 1210;
  const tx = slotX(i) + SLOT / 2, ty = BAR_Y + SLOT / 2;
  const x = cx + (tx - cx) * f, y = cy + (ty - cy) * f;
  const s = (0.4 + 0.6 * k) * (1 - f * (1 - SLOT / bigW));
  return (
    <div style={{ position: "absolute", left: x - bigW / 2, top: y - bigH / 2, width: bigW, height: bigH, transform: `scale(${s}) rotate(${(1 - k) * (i % 2 ? 20 : -20) + f * 10}deg)` }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 26, overflow: "hidden", boxShadow: `0 0 0 6px #fff, 0 0 30px ${C.yellow}, ${SHADOW}` }}><Img src={staticFile(`shadowtac/${pc.key}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: -34, display: "flex", justifyContent: "center", opacity: 1 - f }}>
        <div style={{ padding: "8px 22px 12px", borderRadius: 14, background: C.yellow, whiteSpace: "nowrap", ...T(40, { color: "#111" }) }}>{pc.label}</div>
      </div>
    </div>
  );
};

/** neon store sign with flicker */
const Sign: React.FC<{ t: number; a: number; b: number; name: string; sub: string; col: string }> = ({ t, a, b, name, sub, col }) => {
  const v = vis(t, a + 0.95, b);
  if (v <= 0) return null;
  const fl = t - a - 0.95 < 0.5 ? (Math.floor((t - a) * 24) % 3 === 0 ? 0.3 : 1) : 1;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 428, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: v }}>
      <div style={{ padding: "8px 34px 14px", borderRadius: 18, border: `5px solid ${col}`, background: "rgba(8,6,14,.85)", boxShadow: `0 0 ${30 * fl}px ${col}, inset 0 0 ${20 * fl}px ${col}`, transform: `scale(${0.7 + 0.3 * p(t, a + 0.95, a + 1.3, BOUNCE)})`, ...T(name.length > 12 ? 60 : 72, { color: "#fff", textShadow: `0 0 ${18 * fl}px ${col}, 0 0 4px ${col}`, opacity: fl }) }}>{name}</div>
      <div style={{ ...T(34, { color: col === C.blue ? "#7FD3FF" : "#FF8AC2", letterSpacing: 3, textShadow: "0 3px 0 #000" }), opacity: p(t, a + 2.0, a + 2.3) }}>{sub}</div>
    </div>
  );
};

export const ShadowTac: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 27.75, subAt = 27.85, tapT = 29.1;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.06] as [number, string, number]),
    [0.1, "impact", 0.1], [2.96, "pop", 0.08], [3.92, "pop", 0.08],
    ...STORES.map((s) => [s.a, "riser", 0.05] as [number, string, number]),
    ...STORES.map((s) => [s.a + 0.95, "glitch", 0.05] as [number, string, number]),
    ...PIECES.map((pc) => [pc.at, "pop", 0.08] as [number, string, number]),
    ...PIECES.map((pc) => [pc.at + HOLD + 0.3, "ding", 0.06] as [number, string, number]),
    [FIT, "whoosh", 0.08], [FIT + 1.2, "impact", 0.1],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : TAC_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={2.85} y={420} size={78} text="THE BLACK TACTICAL LOOK" hl={["BLACK", "TACTICAL"]} />
      <ImgCard t={t} a={0.25} b={STORES[0].a} src="shadowtac/man.png" top={560} w={720} ratio={1.391} accent={C.blue} mode="unfold" />
      <Chip t={t} at={2.96} b={STORES[0].a} y={1215} bg={C.pink} size={50} from="left">👕 6 PIECES</Chip>
      <Chip t={t} at={3.92} b={STORES[0].a} y={1320} bg={C.blue} size={50} from="right">🏪 2 STORES</Chip>
      <Title t={t} at={4.88} b={STORES[0].a} y={470} size={58} text="WHERE TO GET EVERY ONE" hl={["EVERY"]} />

      <Loadout t={t} />
      {STORES.map((s, i) => (
        <React.Fragment key={i}>
          <Chip t={t} at={s.a} b={s.a + 0.95} y={420} bg={s.col} size={56} from="pop">STOP {i + 1}</Chip>
          <Sign t={t} a={s.a} b={s.b} name={s.name} sub={s.sub} col={s.col} />
          <ImgCard t={t} a={s.a + 0.6} b={PIECES.find((pc) => pc.store === i)!.at} src={s.map} top={600} w={500} ratio={s.mr} accent={s.col} mode={i ? "swing" : "flip"}>
            <div style={{ position: "absolute", width: 120, height: 120, marginLeft: -60, marginTop: -60, borderRadius: "50%", border: `6px solid ${C.yellow}`, opacity: 1 - ((t * 1.2) % 1), transform: `scale(${0.4 + ((t * 1.2) % 1) * 1.4})`, left: i ? "60%" : "57%", top: i ? "49%" : "47%" }} />
          </ImgCard>
        </React.Fragment>
      ))}
      {PIECES.map((pc, i) => <PieceFly key={i} t={t} pc={pc} i={i} />)}

      {/* full fit finale */}
      <ImgCard t={t} a={FIT} b={stop} src="shadowtac/man.png" top={520} w={760} ratio={1.391} accent={C.green} mode="zoom" />
      <Stamp t={t} at={FIT + 1.2} b={stop} y={1150} text="FULL FIT ✓" color={C.green} size={80} rot={-6} />
      <Chip t={t} at={FIT + 1.9} b={stop} y={1320} bg={C.red} size={46} from="pop">🎯 READY FOR ANY HEIST</Chip>
      {PIECES.map((pc, i) => {
        const v = vis(t, FIT + 0.4, stop);
        if (v <= 0) return null;
        const ang = (i / 6) * Math.PI * 2 + (t - FIT) * 0.9;
        const r = 430 * p(t, FIT + 0.4, FIT + 1.0, BOUNCE);
        return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(ang) * r - 60, top: 793 + Math.sin(ang) * r * 0.62 - 60, width: 120, height: 120, borderRadius: 18, overflow: "hidden", opacity: v, boxShadow: `0 0 0 4px #fff, ${SHADOW}` }}><Img src={staticFile(`shadowtac/${pc.key}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>;
      })}
      <Chip t={t} at={25.24} b={stop} y={420} bg={C.yellow} size={46} from="pop"><span style={{ color: "#111" }}>📌 SAVE THIS GUIDE</span></Chip>

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowtac/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
