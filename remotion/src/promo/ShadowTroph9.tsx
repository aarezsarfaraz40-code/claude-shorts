/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 9 hidden trophy references in GTA 6 (what each nods to + how to unlock).
 * Pictures = the owner's post: each trophy picture cropped on its own (no header / page handles / text panels).
 * New bits: "TROPHY UNLOCKED" toast that slides down per item, 3x3 trophy cabinet that fills, NOD TO / UNLOCK cards
 * with game/movie/music icon, final platinum-style shine.
 * Mike VO (1.25x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TROPH9_WORDS } from "./shadowTroph9Words";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, CutFlash, F, Gameplay, ImgCard, SHADOW, Subscribe, T, Title, Chip, fontCSS, makePages, p, pop, vis } from "./popKit";

export const TROPH9_DURATION = 47.6;
const S = (x: number) => x / 1.25;
const SRC = [210, 40, 280, 120, 10, 186, 300, 64, 240, 150, 30, 318, 96, 170, 260];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.2, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(TROPH9_WORDS);
const SAVE = S(53.44), ASK = S(54.3), END = S(55.78);

type Tr = { a: number; u: number; name: string; nod: string; icon: string; how: string; img: string; ratio: number; mode: CardMode; col: string };
const TR: Tr[] = [
  { a: S(4.84), u: S(8.1), name: "IN THE BEGINNING...", nod: "VICE CITY'S FIRST MISSION", icon: "🎮", how: "🍸 APPLE MARTINI · OCEAN VIEW ROOFTOP BAR", img: "t1", ratio: 1.662, mode: "flip", col: C.pink },
  { a: S(11.5), u: S(14.54), name: "LET'S GO BOWLING", nod: "ROMAN · GTA IV", icon: "🎳", how: "💰 FINISH THE KINGPIN BOWLING ROBBERY", img: "t2", ratio: 1.642, mode: "swing", col: C.orange },
  { a: S(16.82), u: S(19.9), name: "A CLASSIC BLITZ PLAY", nod: "GTA V", icon: "🎮", how: "🚚 ROB AN ARMORED TRUCK OR A BIG VAULT", img: "t3", ratio: 1.667, mode: "drop", col: C.green },
  { a: S(22.42), u: S(24.8), name: "A LONG ROAD", nod: "TOM PETTY SONG", icon: "🎵", how: "💯 REACH 100% COMPLETION", img: "t4", ratio: 1.953, mode: "unfold", col: C.yellow },
  { a: S(26.54), u: S(29.92), name: "HOT TOGETHER", nod: "POINTER SISTERS · TRAILER 2", icon: "🎵", how: "⭐ LOSE 4 STARS WITH YOUR PARTNER", img: "t5", ratio: 1.93, mode: "zoom", col: C.purple2 },
  { a: S(32.12), u: S(35.4), name: "THIS WAS NO BOAT ACCIDENT", nod: "JAWS", icon: "🦈", how: "⚓ FINISH KENTON'S MARITIME DISPUTE", img: "t6", ratio: 1.959, mode: "glitch", col: C.blue },
  { a: S(37.6), u: S(38.6), name: "CATCH ME IF YOU CAN", nod: "THE FILM", icon: "🎬", how: "✈️ FLY A JET OUT OF VICE CITY INTERNATIONAL", img: "t7", ratio: 2.101, mode: "flip", col: C.red },
  { a: S(41.76), u: S(43.6), name: "TREAT YO SELF", nod: "PARKS AND RECREATION", icon: "📺", how: "🛍️ SPEND $100,000 IN SHOPS", img: "t8", ratio: 2.075, mode: "swing", col: C.pink },
  { a: S(46.1), u: S(48.6), name: "THE TRUTH IS OUT THERE", nod: "THE X-FILES", icon: "👽", how: "🛸 UFO EVENT · STARLET MOTEL · SOLO · AFTER 2 AM", img: "t9", ratio: 2.107, mode: "zoom", col: C.green },
];
const endOf = (i: number) => (i + 1 < TR.length ? TR[i + 1].a : SAVE);
const W = 760, TOP = 560;

/** 3x3 cabinet at top-right */
const Cabinet: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, TR[0].a - 0.2, SAVE, 0.2);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 60, top: 250, display: "flex", alignItems: "center", gap: 16, opacity: v }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(9, 1fr)", gap: 8 }}>
        {TR.map((tr, i) => {
          const got = t >= tr.u, on = t >= tr.a && t < endOf(i);
          return <div key={i} style={{ width: 92, height: 70, borderRadius: 14, background: got ? "linear-gradient(180deg,#ffe27a,#d39b1d)" : "rgba(10,8,16,.85)", border: `3px solid ${on ? "#fff" : got ? "#ffd84d" : "#555"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, transform: `scale(${on ? 1.12 : got ? pop(t, tr.u) : 1})` }}>{got ? "🏆" : <span style={{ ...T(28, { textShadow: "none" }) }}>{i + 1}</span>}</div>;
        })}
      </div>
    </div>
  );
};

export const ShadowTroph9: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.035] as [number, string, number]),
    [0.1, "swish_long", 0.08], [S(1.4), "impact", 0.05],
    ...TR.map((tr) => [tr.a, "swish_short", 0.07] as [number, string, number]), ...TR.map((tr) => [tr.u, "ding", 0.07] as [number, string, number]),
    [TR[8].u + 0.4, "bell", 0.07], [SAVE, "pop", 0.08], [ASK, "pop", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : TROPH9_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      {(() => {
        const v = vis(t, 0.05, TR[0].a, 0.2);
        if (v <= 0) return null;
        const spin = p(t, 0.05, 1.0);
        return <div style={{ position: "absolute", left: 0, right: 0, top: 520, textAlign: "center", fontSize: 300, opacity: v, transform: `rotateY(${(1 - spin) * 720}deg) scale(${0.4 + 0.6 * spin})`, filter: `drop-shadow(0 0 ${30 + 20 * Math.sin(t * 5)}px #ffd84d)` }}>🏆</div>;
      })()}
      <Title t={t} at={0.05} b={TR[0].a} y={300} size={72} text="9 HIDDEN TROPHY" hl={["HIDDEN"]} />
      <Title t={t} at={S(1.4)} b={TR[0].a} y={395} size={64} text="REFERENCES" hl={["REFERENCES"]} />
      <Chip t={t} at={S(3.0)} b={TR[0].a} y={940} bg={C.purple2} size={44} from="pop">🎮 GAMES · 🎬 MOVIES · 🎵 SONGS</Chip>

      <Cabinet t={t} />

      {TR.map((tr, i) => {
        const b = endOf(i);
        const v = vis(t, tr.a, b, 0.18);
        if (v <= 0) return null;
        const toast = p(t, tr.a, tr.a + 0.4, BOUNCE);
        const h = W / tr.ratio;
        return (
          <React.Fragment key={i}>
            {/* trophy toast */}
            <div style={{ position: "absolute", left: 60, right: 60, top: 350, height: 160, borderRadius: 26, background: "rgba(12,10,20,.94)", border: `5px solid ${tr.col}`, boxShadow: `0 0 26px ${tr.col}`, display: "flex", alignItems: "center", gap: 22, padding: "0 26px", opacity: v, transform: `translateY(${(1 - toast) * -300}px)` }}>
              <div style={{ width: 110, height: 110, borderRadius: 22, background: t >= tr.u ? "linear-gradient(180deg,#ffe27a,#d39b1d)" : "#2a2733", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 66, flex: "none", transform: `scale(${t >= tr.u ? pop(t, tr.u) : 1})` }}>{t >= tr.u ? "🏆" : "🔒"}</div>
              <div>
                <div style={{ ...T(30, { color: t >= tr.u ? "#ffd84d" : "#aaa" }) }}>{t >= tr.u ? "TROPHY UNLOCKED" : `TROPHY ${i + 1} OF 9`}</div>
                <div style={{ ...T(tr.name.length > 20 ? 44 : 52) }}>{tr.name}</div>
              </div>
            </div>
            <ImgCard t={t} a={tr.a + 0.15} b={b} src={`shadowtroph9/${tr.img}.png`} top={TOP} w={W} ratio={tr.ratio} accent={tr.col} mode={tr.mode} />
            {/* nod to */}
            {(() => {
              const at = tr.a + 0.6;
              const k = p(t, at, at + 0.4, BOUNCE);
              return <div style={{ position: "absolute", left: 80, right: 80, top: TOP + h + 36, display: "flex", alignItems: "center", gap: 18, padding: "16px 24px", borderRadius: 22, background: "rgba(10,8,16,.9)", border: "4px solid #fff", opacity: v * (t > at ? 1 : 0), transform: `translateX(${(1 - k) * -900}px)` }}>
                <div style={{ fontSize: 60 }}>{tr.icon}</div>
                <div>
                  <div style={{ ...T(28, { color: tr.col === C.yellow ? "#ffe066" : "#ff9be0" }) }}>NOD TO</div>
                  <div style={{ ...T(42) }}>{tr.nod}</div>
                </div>
              </div>;
            })()}
            <Chip t={t} at={tr.u} b={b} y={TOP + h + 210} bg={tr.col === C.yellow ? C.ink : tr.col} size={tr.how.length > 34 ? 34 : 38} from="right">{tr.how}</Chip>
          </React.Fragment>
        );
      })}

      {/* outro */}
      <Chip t={t} at={SAVE} b={stop} y={600} bg={C.pink} size={52} from="pop">📌 SAVE THIS</Chip>
      <Title t={t} at={ASK} b={stop} y={720} size={66} text="WHICH ONE" hl={["ONE"]} />
      <Title t={t} at={ASK + 0.15} b={stop} y={810} size={66} text="DID YOU GET? 🏆" hl={["GET?"]} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowtroph9/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
