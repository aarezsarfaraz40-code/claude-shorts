/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): story completion per chapter — most players haven't finished Chapter 3.
 * Pictures = the owner's post: the five chapter portraits cropped on their own (no logo / percentages / headline).
 * New bits: tear-off calendar hook ("1 MONTH"), progress bars that grow to each % on Mike's number with a count-up,
 * red "DROP" arrow that slams on Chapter 3, trophy badge for the top 11%.
 * Mike VO (1.0x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CHSTATS_WORDS } from "./shadowChStatsWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, SHADOW, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const CHSTATS_DURATION = 31.5;
const S = (x: number) => x / 1.0;
const SRC = [300, 112, 196, 40, 236, 150, 274, 88, 180, 12];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.2, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(CHSTATS_WORDS);

const ROWS: [string, number, number, number, string][] = [
  ["CHAPTER 1", 66, S(7.44), S(8.48), "#f59f00"],
  ["CHAPTER 2", 57, S(10.0), S(11.04), "#22b8cf"],
  ["CHAPTER 3", 28, S(12.64), S(14.8), "#e64980"],
  ["CHAPTER 4", 13, S(16.4), S(17.84), "#4c6ef5"],
  ["THE ENDING", 11, S(19.36), S(20.64), "#fd7e14"],
];
const LOOK = S(5.68), TOP = S(22.8), ASK = S(26.48), END = S(28.8);

export const ShadowChStats: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.05] as [number, string, number]),
    [0.1, "swish_long", 0.08], [S(1.28), "swish_short", 0.07], [S(2.16), "impact", 0.05], [LOOK, "whoosh", 0.07],
    ...ROWS.map(([, , a]) => [a, "pop", 0.06] as [number, string, number]), ...ROWS.map(([, , , n]) => [n, "riser", 0.035] as [number, string, number]),
    ...ROWS.map(([, , , n]) => [n + 0.8, "ding", 0.06] as [number, string, number]), [S(13.28), "boom", 0.06],
    [TOP, "impact", 0.06], [TOP + 0.3, "bell", 0.07], [ASK, "pop", 0.08], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const cal = p(t, S(1.28), S(2.4));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : CHSTATS_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.5), rgba(0,0,0,.2) 55%, rgba(0,0,0,.5))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook: calendar + headline */}
      {t < LOOK && (
        <div style={{ position: "absolute", left: 340, top: 360, width: 400, height: 400, opacity: vis(t, 0.1, LOOK, 0.2), transform: `scale(${pop(t, 0.1)}) rotate(-3deg)` }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 30, background: "#fff", boxShadow: SHADOW, overflow: "hidden" }}>
            <div style={{ height: 100, background: C.red, display: "flex", alignItems: "center", justifyContent: "center", ...T(46) }}>GTA 6 OUT FOR</div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center", ...T(150, { color: "#111", textShadow: "none" }) }}>{Math.round(1 + cal * 29)}+</div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center", ...T(56, { color: "#c92a2a", textShadow: "none" }) }}>{t > S(2.16) ? "1 MONTH+" : "DAYS"}</div>
          </div>
        </div>
      )}
      <Title t={t} at={S(2.92)} b={LOOK} y={820} size={64} text="MOST PLAYERS STILL" hl={["MOST"]} />
      <Title t={t} at={S(3.84)} b={LOOK} y={900} size={62} text="HAVEN'T FINISHED" />
      <Title t={t} at={S(4.56)} b={LOOK} y={990} size={96} text="CHAPTER 3 😳" hl={["CHAPTER", "3"]} />

      {/* chart */}
      <Title t={t} at={LOOK} b={TOP} y={300} size={60} text="📊 STORY COMPLETION" hl={["COMPLETION"]} />
      {ROWS.map(([name, pct, a, n, col], i) => {
        const v = vis(t, a, TOP, 0.2);
        if (v <= 0) return null;
        const k = p(t, n, n + 0.8);
        const s = p(t, a, a + 0.35, BOUNCE);
        const y = 400 + i * 205;
        const drop = i === 2 && t > S(13.28);
        return (
          <div key={i} style={{ position: "absolute", left: 50, right: 50, top: y, height: 180, borderRadius: 26, background: "rgba(10,8,16,.9)", border: `4px solid ${col}`, boxShadow: SHADOW, opacity: v, transform: `translateX(${(1 - s) * 1100}px)` }}>
            <div style={{ position: "absolute", left: 14, top: 14, width: 290, height: 146, borderRadius: 18, overflow: "hidden" }}><Img src={staticFile(`shadowchstats/p${i + 1}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <div style={{ position: "absolute", left: 326, top: 18, ...T(40) }}>{name}</div>
            <div style={{ position: "absolute", right: 22, top: 4, ...T(78, { color: i === 2 ? C.yellow : "#fff" }) }}>{Math.round(pct * k)}%</div>
            <div style={{ position: "absolute", left: 326, right: 22, bottom: 26, height: 36, borderRadius: 18, background: "rgba(255,255,255,.14)", overflow: "hidden" }}>
              <div style={{ width: `${pct * k}%`, height: "100%", borderRadius: 18, background: col, boxShadow: `0 0 18px ${col}` }} />
            </div>
            {drop && <div style={{ position: "absolute", left: 610, top: 16, padding: "2px 16px 6px", borderRadius: 14, background: C.red, boxShadow: SHADOW, transform: `scale(${pop(t, S(13.28))}) rotate(-4deg)`, ...T(32) }}>📉 BIG DROP</div>}
          </div>
        );
      })}

      {/* top 11% */}
      {(() => {
        const v = vis(t, TOP, ASK, 0.2);
        if (v <= 0) return null;
        const k = p(t, TOP, TOP + 0.45, BOUNCE);
        return (
          <div style={{ position: "absolute", left: 0, right: 0, top: 470, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: v }}>
            <div style={{ ...T(60) }}>FINISHED THE STORY?</div>
            <div style={{ fontSize: 220, transform: `scale(${k}) rotate(${(1 - k) * 30}deg)`, filter: "drop-shadow(0 0 40px #ffd43b)" }}>🏆</div>
            <div style={{ padding: "12px 40px 18px", borderRadius: 30, background: "linear-gradient(180deg,#ffe066,#f59f00)", border: "6px solid #fff", boxShadow: `0 0 50px #ffd43b, ${SHADOW}`, transform: `scale(${pop(t, TOP + 0.3)})`, ...T(80, { color: "#111", textShadow: "none" }) }}>YOU'RE TOP 11%</div>
          </div>
        );
      })()}

      {/* ask */}
      <Title t={t} at={ASK} b={stop} y={420} size={72} text="WHICH CHAPTER ARE YOU ON? 👇" hl={["CHAPTER"]} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 640, display: "flex", justifyContent: "center", gap: 18, flexWrap: "wrap" }}>
        {["1", "2", "3", "4", "🏁"].map((x, i) => {
          const at = ASK + 0.2 + i * 0.08;
          const v = vis(t, at, stop, 0.2);
          return <div key={i} style={{ width: 160, height: 160, borderRadius: 30, background: ROWS[i][4], border: "6px solid #fff", boxShadow: SHADOW, display: "flex", alignItems: "center", justifyContent: "center", opacity: v, transform: `scale(${v > 0 ? pop(t, at) : 0})`, ...T(84) }}>{x}</div>;
        })}
      </div>
      <Chip t={t} at={S(28.0)} b={stop} y={860} bg={C.pink} size={44} from="pop">💬 COMMENT YOUR CHAPTER</Chip>

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowchstats/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
