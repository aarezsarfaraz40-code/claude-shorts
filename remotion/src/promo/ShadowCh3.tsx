/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 7 GTA 6 Chapter 3 choices worth knowing.
 * Classic Shadow edit: full-screen GTA 6 gameplay, small AI image cards pop over it with number badges,
 * A/B choice tiles, relationship meter, cash counter, tower checklist + timer. Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CH3_WORDS } from "./shadowCh3Words";
import { BOUNCE, C, CardMode, Captions, Chip, CutFlash, Dots, F, Gameplay, ImgCard, SHADOW, STROKE, Subscribe, T, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const CH3_DURATION = 42.0;
const SHOTS = [F(0, 547), F(3.59, 575), F(7.0, 592), F(10.03, 607), F(12.5, 622), F(14.71, 660), F(17.3, 682), F(19.8, 712), F(22.3, 745), F(24.81, 770), F(27.0, 790), F(29.15, 828), F(31.4, 865), F(34.54, 933), F(37.0, 968), F(39.25, 1000), F(40.27, 1038)];
const PAGES = makePages(CH3_WORDS);

type Chp = { at: number; text: string; bg?: string };
type Item = { a: number; b: number; src: string; title: string; hl: string[]; tAt: number; mode: CardMode; accent: string; chips: Chp[] };
const ITEMS: Item[] = [
  { a: 3.59, b: 10.0, src: "shadowch3/c1.png", title: "CHECK ON KYLE", hl: ["KYLE"], tAt: 3.8, mode: "flip", accent: "#3B82F6", chips: [] },
  { a: 10.03, b: 14.68, src: "shadowch3/c2.png", title: "CHOOSE PURE", hl: ["PURE"], tAt: 10.4, mode: "drop", accent: C.green,
    chips: [{ at: 11.59, text: "✅ BUYERS ACCEPT THE PURE BATCH", bg: C.green }, { at: 13.49, text: "❌ THEY SPOT THE CUT ONE", bg: C.red }] },
  { a: 14.71, b: 19.77, src: "shadowch3/c3.png", title: "GIVE HALIFAX THE STATUE", hl: ["STATUE"], tAt: 15.19, mode: "swing", accent: C.yellow,
    chips: [{ at: 16.85, text: "⌚ GET HIS WATCH", bg: C.orange }, { at: 17.32, text: "📞 REFUSED? CALL HIM BEFORE CH. 3 ENDS" }] },
  { a: 19.8, b: 24.78, src: "shadowch3/c4.png", title: "ORDER SURF AND TURF", hl: ["SURF", "TURF"], tAt: 20.47, mode: "polaroid", accent: C.pink,
    chips: [{ at: 21.76, text: "💗 IT'S LUCIA'S PICK", bg: C.pink }] },
  { a: 24.81, b: 29.12, src: "shadowch3/c5.png", title: "DECLINE THE OFFER", hl: ["DECLINE"], tAt: 25.36, mode: "glitch", accent: C.orange,
    chips: [{ at: 26.51, text: "💗 BOND WITH LUCIA ⬆", bg: C.green }, { at: 27.93, text: "💔 JOINING HURTS IT", bg: C.red }] },
  { a: 29.15, b: 34.5, src: "shadowch3/c6.png", title: "TAKE THE RED BAG", hl: ["RED", "BAG"], tAt: 29.76, mode: "zoom", accent: C.red,
    chips: [{ at: 30.64, text: "📍 MISSION: BRICKED UP" }, { at: 33.08, text: "⭐ + PROFESSIONAL BONUS", bg: C.purple }] },
  { a: 34.54, b: 39.2, src: "shadowch3/c7.png", title: "COMPLETE ALL 3 TOWERS", hl: ["3", "TOWERS"], tAt: 34.98, mode: "unfold", accent: "#22D3EE",
    chips: [{ at: 36.07, text: "📍 MISSION: HIDDEN CHARGES" }] },
];

/** A/B choice tiles for item 1 */
const Choice: React.FC<{ t: number; at: number; b: number; x: number; icon: string; head: string; sub: string; color: string; from: number }> = ({ t, at, b, x, icon, head, sub, color, from }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.5, BOUNCE);
  return (
    <div style={{ position: "absolute", left: x - 200, top: 1050, width: 400, opacity: v, perspective: 900 }}>
      <div style={{ transform: `rotateY(${(1 - k) * from}deg) scale(${0.6 + 0.4 * k}) rotate(${Math.sin((t - at) * 2) * 1.5}deg)`, borderRadius: 26, padding: "16px 18px 20px", background: "rgba(10,8,16,.93)", border: `5px solid ${color}`, boxShadow: `0 0 30px ${color}, ${SHADOW}`, textAlign: "center" }}>
        <div style={{ fontSize: 60 }}>{icon}</div>
        <div style={T(40, { color, marginTop: 4 })}>{head}</div>
        <div style={T(30, { marginTop: 8, lineHeight: 1.15 })}>{sub}</div>
      </div>
    </div>
  );
};
/** relationship meter with a small boost */
const RelMeter: React.FC<{ t: number; at: number; b: number }> = ({ t, at, b }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const fill = 0.55 + 0.15 * p(t, at + 0.3, at + 1.1, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 140, right: 140, top: 1190, opacity: v, transform: `translateY(-50%) scale(${0.6 + 0.4 * pop(t, at)})` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <div style={T(36, { textShadow: STROKE })}>💗 RELATIONSHIP</div>
        <div style={{ padding: "4px 16px 8px", borderRadius: 12, background: C.green, opacity: p(t, at + 0.6, at + 0.9), ...T(32) }}>+ SMALL BOOST</div>
      </div>
      <div style={{ height: 40, borderRadius: 20, background: "rgba(0,0,0,.7)", border: "4px solid #fff", overflow: "hidden" }}>
        <div style={{ width: `${fill * 100}%`, height: "100%", background: `linear-gradient(90deg, ${C.pink}, #FF8CC6)`, boxShadow: "0 0 20px #FF2E88" }} />
      </div>
    </div>
  );
};
const Cash: React.FC<{ t: number; at: number; b: number }> = ({ t, at, b }) => {
  if (t < at || t > b) return null;
  const n = Math.round(3500 * p(t, at, at + 1.1));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1320, display: "flex", justifyContent: "center", opacity: vis(t, at, b) }}>
      <div style={{ transform: `translateY(-50%) scale(${pop(t, at)}) rotate(-3deg)`, padding: "8px 34px 12px", borderRadius: 22, background: C.green, border: "5px solid #fff", boxShadow: SHADOW, ...T(80) }}>+${n.toLocaleString("en-US")}</div>
    </div>
  );
};
const Towers: React.FC<{ t: number; at: number; b: number }> = ({ t, at, b }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const mins = Math.round(11 * p(t, 37.29, 38.3));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1200, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: v, transform: "translateY(-50%)" }}>
      {[0, 1, 2].map((i) => { const k = pop(t, at + i * 0.18); return <div key={i} style={{ width: 92, height: 92, borderRadius: 20, background: C.green, border: "5px solid #fff", boxShadow: SHADOW, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k}) rotate(${(1 - k) * 90}deg)`, ...T(56) }}>✓</div>; })}
      {t > 37.2 && <div style={{ marginLeft: 12, padding: "8px 22px 12px", borderRadius: 20, background: "#111", border: `5px solid ${C.yellow}`, boxShadow: SHADOW, transform: `scale(${pop(t, 37.25)})`, textAlign: "center" }}>
        <div style={T(52, { color: C.yellow })}>⏱ ~{mins}:00</div>
        <div style={T(20, { letterSpacing: 2 })}>IN THE CARTEL HEIST</div>
      </div>}
    </div>
  );
};

export const ShadowCh3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 40.27, tapT = 41.35;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "pop", 0.08], [1.0, "riser", 0.05], ...[0, 1, 2, 3, 4, 5, 6].map((i) => [1.1 + i * 0.09, "pop", 0.05] as [number, string, number]),
    ...ITEMS.flatMap((it) => [[it.a, "whoosh", 0.1], [it.tAt, "pop", 0.08], ...it.chips.map((c) => [c.at, "pop", 0.07])] as [number, string, number][]),
    [5.12, "impact", 0.1], [7.02, "impact", 0.1], [23.25, "ding", 0.09], [31.39, "riser", 0.05], [32.5, "ding", 0.1],
    [35.63, "tick", 0.12], [35.81, "tick", 0.12], [35.99, "tick", 0.12], [38.3, "ding", 0.09],
    [39.25, "whoosh", 0.09], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : CH3_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((s) => s.at)} />

      {/* 0-3.5 hook */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, opacity: vis(t, 0.1, 3.5), transform: `translateY(-50%) scale(${pop(t, 0.1)})` }}>
        <div style={T(190, { color: C.yellow, textShadow: "0 10px 0 #7A2A00, 0 18px 34px rgba(0,0,0,.6)" })}>7</div>
        <div style={T(66, { textShadow: STROKE, lineHeight: 1 })}>CHAPTER 3<br />CHOICES</div>
      </div>
      <Thumbs t={t} items={ITEMS} a={1.0} b={3.5} top={520} />
      <Chip t={t} at={2.2} b={3.5} y={930} bg={C.pink} size={52}>WORTH KNOWING 👀</Chip>

      <Dots t={t} items={ITEMS} />
      {ITEMS.map((it, i) => (
        <React.Fragment key={i}>
          <ImgCard t={t} a={it.a} b={it.b} src={it.src} top={370} w={it.mode === "polaroid" ? 800 : 880} mode={it.mode} accent={it.accent}
            badge={<div style={{ position: "absolute", left: 14, top: -34, width: 110, height: 110, borderRadius: "50%", background: C.yellow, border: "6px solid #fff", boxShadow: SHADOW, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, it.a + 0.25)}) rotate(${(1 - pop(t, it.a + 0.25)) * -180}deg)`, ...T(64, { color: "#111" }) }}>{i + 1}</div>} />
          <Title t={t} at={it.tAt} b={it.b} y={965} size={it.title.length > 18 ? 62 : 74} text={it.title} hl={it.hl} />
          {it.chips.map((c, j) => <Chip key={j} t={t} at={c.at} b={it.b} y={1090 + j * 105} bg={c.bg} size={c.text.length > 30 ? 38 : 44} from={j % 2 ? "right" : "left"}>{c.text}</Chip>)}
        </React.Fragment>
      ))}
      {/* item extras */}
      <Choice t={t} at={5.12} b={9.95} x={315} icon="👮" head="HELP POLICE" sub="EARN $5,000" color="#3B82F6" from={80} />
      <Choice t={t} at={7.02} b={9.95} x={765} icon="💚" head="LET KYLE WIN" sub="KYLE LIVES · NO PAYOUT" color={C.green} from={-80} />
      {t > 7.0 && t < 9.95 && <div style={{ position: "absolute", left: 0, right: 0, top: 1150, textAlign: "center", opacity: vis(t, 7.0, 9.95), transform: `scale(${pop(t, 7.0)})`, ...T(56, { color: C.yellow, textShadow: STROKE }) }}>OR</div>}
      <RelMeter t={t} at={23.25} b={24.75} />
      <Cash t={t} at={31.39} b={34.45} />
      <Towers t={t} at={35.63} b={39.15} />

      {/* outro */}
      <Title t={t} at={39.25} b={40.2} y={360} size={66} text="WHICH DID YOU PICK? 👇" hl={["YOU"]} />
      <Thumbs t={t} items={ITEMS} a={39.3} b={40.2} top={520} numbered />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={40.2} />
      <Audio src={staticFile("shadowch3/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
