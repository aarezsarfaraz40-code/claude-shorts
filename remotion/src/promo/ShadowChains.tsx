/**
 * Shadow GTA Plays — Reel #41 (1080x1920, 30 fps): 10 best chains in GTA 6 and where to get them.
 * Pictures = the owner's post: each chain photo cropped on its own (no header, no map pins, no handles).
 * New bits: jewellery display case whose lid opens, sweeping spotlight + sparkles on each chain, swinging shop tag,
 * "CHAINS x/10" gold counter, gold shimmer text.
 * Mike VO (1.1x). Background music is mixed in after the render (see CLAUDE.md).
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CHAINS_WORDS } from "./shadowChainsWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, SHADOW, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const CHAINS_DURATION = 44.0;
const S = (x: number) => x / 1.1;
const SRC = [150, 20, 280, 90, 330, 210, 60, 240, 120, 300, 180, 40, 270, 100];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.2, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(CHAINS_WORDS);
const SAVE = S(42.32), ASK = S(43.04), END = S(45.36);
const GOLD = "#F5C542";

type It = { a: number; name: string; shop: string; where: string; img: string; ratio: number; n: number };
const IT: It[] = [
  { a: S(5.0), name: "BOXING GLOVE PENDANT", shop: "🎯 MISSION REWARD", where: "HOME SWEET HOME / WHAT'S IN THE BAG? · WARDROBE ONLY", img: "c1", ratio: 1.5, n: 1 },
  { a: S(13.0), name: "CLASSIC & FINE CURB CHAINS", shop: "🏬 THIS / THAT", where: "4 LOCATIONS", img: "c2", ratio: 1.436, n: 2 },
  { a: S(18.36), name: "BEJEWELED BODY CHAINS & CLASSIC CUBAN", shop: "🏬 DE'LUGE SWIMWEAR", where: "📍 OCEAN BEACH", img: "c3", ratio: 1.431, n: 2 },
  { a: S(23.44), name: "SOVEREIGN PENDANT", shop: "🏬 MID", where: "3 LOCATIONS", img: "c4", ratio: 1.557, n: 1 },
  { a: S(26.72), name: "SMALL DOUBLE PENDANT", shop: "🏬 BARGAIN WORLD", where: "📍 GELLHORN", img: "c5", ratio: 1.923, n: 1 },
  { a: S(30.0), name: "DOUBLE CHAIN NECKLACE", shop: "🏬 STOCK 305", where: "📍 STOCKYARD", img: "c6", ratio: 1.908, n: 1 },
  { a: S(33.76), name: "CHUNKY CURB CHAIN", shop: "👑 ULTIMATE EDITION", where: "EDITION EXCLUSIVE", img: "c7", ratio: 1.491, n: 1 },
  { a: S(37.227), name: "FULL GRILL SET", shop: "🏬 BLACK SPOT / BLOOD SUGAR TATTOO", where: "+ 8 MORE SHOPS", img: "c8", ratio: 1.566, n: 1 },
];
const endOf = (i: number) => (i + 1 < IT.length ? IT[i + 1].a : SAVE);
const upTo = (i: number) => IT.slice(0, i + 1).reduce((s, x) => s + x.n, 0);

const Sparkles: React.FC<{ t: number; a: number }> = ({ t, a }) => <>{Array.from({ length: 7 }).map((_, j) => {
  const ph = ((t - a) * 1.3 + j * 0.37) % 1;
  return <div key={j} style={{ position: "absolute", left: `${(j * 37) % 90 + 5}%`, top: `${(j * 53) % 80 + 8}%`, fontSize: 40, opacity: Math.sin(ph * Math.PI), transform: `scale(${0.5 + Math.sin(ph * Math.PI)}) rotate(${ph * 90}deg)`, color: "#fff", textShadow: `0 0 14px ${GOLD}` }}>✦</div>;
})}</>;

export const ShadowChains: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.035] as [number, string, number]),
    [0.1, "swish_long", 0.08], [0.6, "ding", 0.07],
    ...IT.map((it) => [it.a, "swish_short", 0.07] as [number, string, number]), ...IT.map((it) => [it.a + 0.5, "ding", 0.06] as [number, string, number]),
    [SAVE, "pop", 0.08], [ASK, "pop", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : CHAINS_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.5), rgba(0,0,0,.15) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook: case opening */}
      <Title t={t} at={0.05} b={IT[0].a} y={300} size={70} text="10 BEST CHAINS" hl={["CHAINS"]} />
      <Title t={t} at={S(2.96)} b={IT[0].a} y={395} size={54} text="+ WHERE TO GET THEM 📍" hl={["WHERE"]} />
      {(() => {
        const v = vis(t, 0.2, IT[0].a, 0.2);
        if (v <= 0) return null;
        const lid = p(t, 0.5, 1.3);
        return <div style={{ position: "absolute", left: 190, top: 620, width: 700, height: 420, opacity: v, perspective: 1400 }}>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 300, borderRadius: 24, background: "linear-gradient(180deg, #3a0f24, #1c0712)", border: `6px solid ${GOLD}`, boxShadow: SHADOW, overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 60, right: 60, top: 40, bottom: 40, borderRadius: 16, background: "radial-gradient(circle, #5b1a3a, #2b0a1b)", overflow: "hidden", boxShadow: `0 0 ${20 + 30 * lid}px ${GOLD}` }}><Img src={staticFile("shadowchains/c7.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
            {lid > 0.5 && <Sparkles t={t} a={0.8} />}
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 130, borderRadius: 24, background: "linear-gradient(180deg, #4a1430, #2a0a1a)", border: `6px solid ${GOLD}`, transform: `translateY(${120 - lid * 300}px)`, opacity: 1 - lid }} />
        </div>;
      })()}

      {/* counter */}
      {(() => {
        const v = vis(t, IT[0].a - 0.2, SAVE, 0.2);
        if (v <= 0) return null;
        const i = IT.findIndex((_, k) => t >= IT[k].a && t < endOf(k));
        const n = i < 0 ? 10 : upTo(i);
        return <div style={{ position: "absolute", left: 0, right: 0, top: 235, display: "flex", justifyContent: "center", opacity: v }}>
          <div style={{ padding: "10px 30px", borderRadius: 40, background: "rgba(10,8,16,.88)", border: `4px solid ${GOLD}`, ...T(40, { color: GOLD }) }}>💎 CHAINS {n}/10</div>
        </div>;
      })()}

      {IT.map((it, i) => {
        const b = endOf(i);
        const v = vis(t, it.a, b, 0.18);
        if (v <= 0) return null;
        const k = p(t, it.a, it.a + 0.45, BOUNCE);
        const W = 820, h = W / it.ratio;
        const spot = p(t, it.a + 0.3, it.a + 1.4);
        return <React.Fragment key={i}>
          <div style={{ position: "absolute", left: 40, right: 40, top: 340, textAlign: "center", opacity: v, ...T(it.name.length > 26 ? 44 : it.name.length > 18 ? 54 : 62) }}>
            <span style={{ color: GOLD }}>#{i + 1}</span> {it.name}
          </div>
          <div style={{ position: "absolute", left: (1080 - W) / 2, top: 470, width: W, height: h, borderRadius: 26, overflow: "hidden", border: `6px solid ${GOLD}`, boxShadow: `0 0 40px rgba(245,197,66,.45), ${SHADOW}`, opacity: v, transform: `scale(${k}) translateY(${(1 - k) * 200}px)` }}>
            <Img src={staticFile(`shadowchains/${it.img}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", top: 0, bottom: 0, left: `${-40 + spot * 140}%`, width: "30%", background: "linear-gradient(90deg, transparent, rgba(255,240,200,.35), transparent)", transform: "skewX(-20deg)" }} />
            <Sparkles t={t} a={it.a} />
          </div>
          {/* swinging shop tag */}
          {(() => {
            const at = it.a + 0.5;
            if (t < at) return null;
            const sw = Math.sin((t - at) * 5) * 12 * Math.exp(-(t - at) * 0.9);
            return <div style={{ position: "absolute", left: 0, right: 0, top: 470 + h + 10, display: "flex", justifyContent: "center", opacity: v }}>
              <div style={{ transformOrigin: "50% 0%", transform: `rotate(${sw}deg) scale(${pop(t, at)})`, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: 4, height: 40, background: GOLD }} />
                <div style={{ padding: "16px 30px", borderRadius: 18, background: "#fff8e6", border: `5px solid ${GOLD}`, ...T(it.shop.length > 24 ? 36 : 44, { color: "#1a0d00", textShadow: "none" }) }}>{it.shop}</div>
              </div>
            </div>;
          })()}
          <Chip t={t} at={it.a + 1.0} b={b} y={470 + h + 180} bg={C.ink} size={it.where.length > 30 ? 30 : 40} from={i % 2 ? "right" : "left"}>{it.where}</Chip>
        </React.Fragment>;
      })}

      <Chip t={t} at={SAVE} b={stop} y={600} bg={C.pink} size={52} from="pop">📌 SAVE THIS GUIDE</Chip>
      <Title t={t} at={ASK} b={stop} y={720} size={62} text="WHICH CHAIN ARE YOU" hl={["CHAIN"]} />
      <Title t={t} at={ASK + 0.15} b={stop} y={810} size={62} text="ROCKING FIRST? 💎" hl={["FIRST?"]} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowchains/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
