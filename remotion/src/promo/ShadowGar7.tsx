/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 7 secret garages with codes (player-reported).
 * Pictures = the owner's post: each garage / car picture cropped on its own (no header / poster car / page handles / text).
 * New bits: code typed digit-by-digit into a keypad display with beeps, ACCESS GRANTED, a roll-up shutter that lifts
 * to reveal the car, 7 garage-door tracker.
 * Mike VO (1.3x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { GAR7_WORDS } from "./shadowGar7Words";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, SHADOW, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";
import { Img } from "remotion";

export const GAR7_DURATION = 51.4;
const S = (x: number) => x / 1.3;
const SRC = [100, 260, 30, 190, 306, 70, 222, 150, 284, 16, 174, 238, 90, 320, 130, 204];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.2, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(GAR7_WORDS);
const REP = S(57.24), SAVE = S(60.04), ASK = S(60.88), END = S(63.2);

type G = { a: number; codeAt: number; name: string; where: string; code: string; tip?: [number, string]; img: string; ratio: number; col: string };
const GS: G[] = [
  { a: S(4.5), codeAt: S(9.98), name: "VANESSA'S GROWLER", where: "📍 LA PERLE · NEXT TO AUNTIE'S PLACE", code: "92665", tip: [S(8.6), "⚠️ CHAPTER 3 ONLY"], img: "g1", ratio: 1.765, col: C.pink },
  { a: S(12.92), codeAt: S(17.02), name: "SPIDERWEB COQUETTE", where: "📍 PARTY HOUSE · DOLPHIN DRIVE", code: "092319", tip: [S(20.18), "0️⃣ KEEP THE LEADING ZERO"], img: "g2", ratio: 2.284, col: C.red },
  { a: S(21.8), codeAt: S(26.02), name: "EMANCIPATOR STALLION", where: "📍 WEST OF AMBROSIA", code: "120113", tip: [S(28.68), "🛡️ BULLETPROOF · DRIVE STRAIGHT OUT"], img: "g3", ratio: 2.276, col: C.blue },
  { a: S(30.94), codeAt: S(33.84), name: "NANCY'S CRAWLER", where: "📍 NORTHEAST OF GRAYSON", code: "6156", img: "g4", ratio: 2.146, col: C.green },
  { a: S(36.36), codeAt: S(40.3), name: "APPLESAUCE BOBCAT", where: "📍 RED APPLE ORCHARD BARN", code: "360782", img: "g5", ratio: 2.451, col: C.orange },
  { a: S(43.46), codeAt: S(48.22), name: "'74 DECLASSE VAMOS", where: "📍 EAST OF GRAYSON · RAIL LINE", code: "2727", img: "g6", ratio: 2.436, col: C.yellow },
  { a: S(50.74), codeAt: S(55.22), name: "PEACOCK SOVEREIGN", where: "📍 BEHIND XERO GAS · NEAR CAPRI", code: "", tip: [S(55.22), "🚪 NO CODE · REAR ROLL-UP DOOR"], img: "g7", ratio: 2.14, col: C.purple2 },
];
const endOf = (i: number) => (i + 1 < GS.length ? GS[i + 1].a : REP);
const DIG = 0.32; // seconds per typed digit
const typedDone = (g: G) => g.codeAt + 0.2 + g.code.length * DIG;
const W = 900, TOP = 560;

const Tracker: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, GS[0].a - 0.2, SAVE, 0.2);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 110, right: 110, top: 250, display: "flex", gap: 12, opacity: v }}>
      {GS.map((g, i) => {
        const open = t >= typedDone(g), on = t >= g.a && t < endOf(i);
        return (
          <div key={i} style={{ flex: 1, height: 70, borderRadius: "14px 14px 4px 4px", overflow: "hidden", position: "relative", background: open ? g.col : "rgba(10,8,16,.85)", border: `3px solid ${on ? "#fff" : "#555"}`, transform: `scale(${on ? 1.12 : 1})`, display: "flex", alignItems: "center", justifyContent: "center", ...T(30, { textShadow: "none" }) }}>
            {open ? "🔓" : i + 1}
            {!open && <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(180deg, rgba(255,255,255,.12) 0 6px, transparent 6px 12px)" }} />}
          </div>
        );
      })}
    </div>
  );
};

export const ShadowGar7: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.035] as [number, string, number]),
    [0.1, "swish_long", 0.08], [S(1.5), "impact", 0.05],
    ...GS.map((g) => [g.a, "swish_short", 0.07] as [number, string, number]),
    ...GS.flatMap((g) => g.code.split("").map((_, j) => [g.codeAt + 0.2 + j * DIG, "tick", 0.07] as [number, string, number])),
    ...GS.map((g) => [typedDone(g), "ding", 0.07] as [number, string, number]), ...GS.map((g) => [typedDone(g) + 0.2, "riser", 0.035] as [number, string, number]),
    [REP, "impact", 0.06], [SAVE, "pop", 0.08], [ASK, "pop", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : GAR7_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook: wall of 7 shut doors */}
      <Title t={t} at={0.05} b={GS[0].a} y={310} size={62} text="7 SECRET GARAGES" hl={["SECRET"]} />
      <Title t={t} at={S(1.5)} b={GS[0].a} y={410} size={58} text="+ THE CODES 🔐" hl={["CODES"]} />
      {(() => {
        const v = vis(t, 0.3, GS[0].a, 0.2);
        if (v <= 0) return null;
        return <div style={{ position: "absolute", left: 90, right: 90, top: 540, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18, opacity: v }}>
          {GS.map((g, i) => (
            <div key={i} style={{ height: 200, borderRadius: "22px 22px 6px 6px", background: "repeating-linear-gradient(180deg,#5a5f66 0 14px,#41454b 14px 28px)", border: `5px solid ${g.col}`, boxShadow: SHADOW, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, 0.4 + i * 0.12)})`, ...T(70) }}>{i + 1}</div>
          ))}
          <div style={{ height: 200, borderRadius: 22, background: C.yellow, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 90, transform: `scale(${pop(t, 1.3)})` }}>🔐</div>
        </div>;
      })()}

      <Tracker t={t} />

      {GS.map((g, i) => {
        const b = endOf(i);
        const v = vis(t, g.a, b, 0.18);
        if (v <= 0) return null;
        const k = p(t, g.a, g.a + 0.4, BOUNCE);
        const done = typedDone(g);
        const lift = p(t, done + 0.1, done + 1.0);
        const h = W / g.ratio;
        const typed = g.code.length ? Math.max(0, Math.min(g.code.length, Math.floor((t - g.codeAt - 0.2) / DIG) + 1)) : 0;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: 40, right: 40, top: 350, textAlign: "center", opacity: v, transform: `translateY(${(1 - k) * -80}px)`, ...T(60, { color: "#fff" }) }}>
              <span style={{ color: g.col }}>#{i + 1}</span> {g.name}
            </div>
            <Chip t={t} at={g.a + 0.3} b={b} y={450} bg={C.ink} size={38} from={i % 2 ? "right" : "left"}>{g.where}</Chip>
            {/* garage frame with shutter */}
            <div style={{ position: "absolute", left: (1080 - W) / 2, top: TOP, width: W, height: h, borderRadius: 22, overflow: "hidden", border: `7px solid ${g.col}`, boxShadow: `0 0 30px ${g.col}, ${SHADOW}`, opacity: v, transform: `scale(${0.7 + 0.3 * k})` }}>
              <Img src={staticFile(`shadowgar7/${g.img}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: `${(1 - lift) * 100}%`, background: "repeating-linear-gradient(180deg,#6b7078 0 16px,#4a4e55 16px 32px)", borderBottom: lift < 1 ? "8px solid #2a2d31" : "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {lift < 0.2 && <div style={{ fontSize: 90, opacity: 1 - lift * 5 }}>🔒</div>}
              </div>
            </div>
            {/* keypad display */}
            {g.code.length > 0 && t >= g.codeAt && (
              <div style={{ position: "absolute", left: 0, right: 0, top: TOP + h + 40, display: "flex", justifyContent: "center", gap: 12, opacity: v, transform: `scale(${pop(t, g.codeAt)})` }}>
                {g.code.split("").map((d, j) => {
                  const shown = j < typed;
                  return <div key={j} style={{ width: 100, height: 130, borderRadius: 18, background: "rgba(8,12,10,.95)", border: `4px solid ${t >= done ? C.green : shown ? C.yellow : "#444"}`, display: "flex", alignItems: "center", justifyContent: "center", ...T(84, { color: t >= done ? "#5cff8d" : "#ffe066", textShadow: "none", fontFamily: "monospace" }), transform: `scale(${shown && t - (g.codeAt + 0.2 + j * DIG) < 0.15 ? 1.12 : 1})` }}>{shown ? d : ""}</div>;
                })}
              </div>
            )}
            {t >= done && g.code.length > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: TOP + h + 195, textAlign: "center", opacity: v, transform: `scale(${pop(t, done)})`, ...T(48, { color: "#5cff8d" }) }}>✅ ACCESS GRANTED</div>}
            {g.tip && <Chip t={t} at={g.tip[0]} b={b} y={g.code.length ? TOP + h + 330 : TOP + h + 60} bg={g.col === C.yellow ? C.ink : g.col} size={40} from="pop">{g.tip[1]}</Chip>}
          </React.Fragment>
        );
      })}

      {/* outro */}
      <Stamp t={t} at={REP} b={SAVE} y={680} text="PLAYER-REPORTED" color={C.orange} size={74} rot={-6} />
      <Chip t={t} at={REP + 0.8} b={SAVE} y={860} size={44} from="pop">🔍 CHECK THEM YOURSELF</Chip>
      <Chip t={t} at={SAVE} b={stop} y={600} bg={C.pink} size={52} from="pop">📌 SAVE THESE CODES</Chip>
      <Title t={t} at={ASK} b={stop} y={720} size={66} text="WHICH GARAGE" hl={["GARAGE"]} />
      <Title t={t} at={ASK + 0.15} b={stop} y={810} size={66} text="ARE YOU HITTING FIRST?" hl={["FIRST?"]} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowgar7/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
