/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): after ~1 month, the 6 main flaws players found in GTA 6.
 * Soft-blurred mixed gameplay/trailer background; each flaw's picture is cropped on its own from the reference
 * (no infographic/header/watermark). Framed as what players say.
 * New bits: millions counter + "nothing to buy" stamp, repeat-loop ring with x-counter, snail loading bar with
 * clock, 30 vs 60 FPS bars with a flicker counter, self-drawing story-hype graph, wanted stars with siren bar,
 * agree/perfect vote bars.
 * Mike VO (sped 1.06x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FLAW_WORDS } from "./shadowFlawWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, Dots, F, Gameplay, ImgCard, ListItem, SHADOW, STROKE, Stamp, Subscribe, T, TR, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const FLAW_DURATION = 40.2;
export const FLAW_SRC: ["f" | "t", number][] = [["f", 20], ["t", 50], ["f", 239], ["t", 66], ["f", 287], ["t", 84], ["f", 388.5], ["t", 120], ["f", 556.5], ["t", 138], ["f", 890.5]];
const SHOTS = FLAW_SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.65, s));
const PAGES = makePages(FLAW_WORDS);
const s = (x: number) => x / 1.06;
const PANEL: React.CSSProperties = { borderRadius: 34, background: "rgba(12,9,22,.86)", border: `5px solid ${C.pink}`, boxShadow: `0 0 36px rgba(255,46,136,.45), ${SHADOW}` };

/** 1: counter racing up to millions */
const Cash: React.FC<{ t: number; a: number; b: number; y: number; run: number }> = ({ t, a, b, y, run }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, run, run + 1.3);
  const n = Math.round(12500000 * k);
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top: y, padding: "24px 30px", ...PANEL, borderColor: C.green, boxShadow: `0 0 36px rgba(22,163,74,.5), ${SHADOW}`, opacity: v, transform: `scale(${pop(t, a)})`, textAlign: "center" }}>
      <div style={T(38, { color: "#bbb" })}>💰 BANK BALANCE</div>
      <div style={{ ...T(96, { color: C.green, fontVariantNumeric: "tabular-nums" }), marginTop: 8, transform: `scale(${1 + 0.05 * Math.sin(t * 30) * (k > 0 && k < 1 ? 1 : 0)})` }}>${n.toLocaleString("en-US")}</div>
    </div>
  );
};

/** 2: loop ring with repeat counter */
const Loop: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const n = Math.min(9, 1 + Math.floor(Math.max(0, t - a - 0.3) / 0.35));
  const labels = ["DELIVERY", "RACE", "DELIVERY", "RACE", "DELIVERY", "RACE", "DELIVERY", "RACE", "DELIVERY"];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 40, opacity: v, transform: `scale(${pop(t, a)})` }}>
      <div style={{ position: "relative", width: 300, height: 300 }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `22px solid ${C.yellow}`, borderTopColor: "transparent", transform: `rotate(${(t - a) * 420}deg)`, boxShadow: SHADOW }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...T(64, { textShadow: STROKE }) }}>🔁</div>
      </div>
      <div style={{ ...PANEL, padding: "22px 34px", textAlign: "center" }}>
        <div style={T(40)}>{labels[n - 1]}</div>
        <div style={{ ...T(110, { color: C.yellow }), transform: `scale(${1 + 0.25 * (1 - p(t, a + 0.3 + (n - 1) * 0.35, a + 0.5 + (n - 1) * 0.35))})` }}>x{n}</div>
      </div>
    </div>
  );
};

/** 3: snail loading bar + clock */
const Slow: React.FC<{ t: number; a: number; b: number; y: number; tired: number }> = ({ t, a, b, y, tired }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = Math.min(0.92, Math.max(0, (t - a - 0.3) * 0.17));
  const mins = Math.floor(k * 14), secs = Math.floor((k * 14 * 60) % 60);
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: y, padding: "26px 34px 34px", ...PANEL, opacity: v, transform: `scale(${pop(t, a)})` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={T(40)}>🎣 ACTIVITY LOADING...</div>
        <div style={{ ...T(52, { color: C.yellow, fontVariantNumeric: "tabular-nums" }) }}>{String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}</div>
      </div>
      <div style={{ position: "relative", marginTop: 54, height: 34, borderRadius: 17, background: "rgba(255,255,255,.12)" }}>
        <div style={{ width: `${k * 100}%`, height: "100%", borderRadius: 17, background: `linear-gradient(90deg, ${C.orange}, ${C.yellow})` }} />
        <div style={{ position: "absolute", top: -62, left: `calc(${k * 100}% - 46px)`, fontSize: 80, transform: `translateY(${Math.sin(t * 6) * 4}px)` }}>🐌</div>
      </div>
      {t >= tired && <div style={{ position: "absolute", left: -30, top: -70, fontSize: 100, transform: `scale(${pop(t, tired)}) rotate(12deg)` }}>😴</div>}
    </div>
  );
};

/** 4: 30 vs 60 FPS bars */
const Fps: React.FC<{ t: number; a: number; b: number; y: number; perf: number }> = ({ t, a, b, y, perf }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a + 0.2, a + 0.9, BOUNCE);
  const live = 29 + (Math.floor(t * 9) % 3) - 1;
  const bar = (label: string, val: number, max: number, col: string, ghost: boolean) => (
    <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 18 }}>
      <div style={{ width: 210, ...T(36) }}>{label}</div>
      <div style={{ flex: 1, height: 70, borderRadius: 16, background: "rgba(255,255,255,.08)", overflow: "hidden" }}>
        <div style={{ width: `${(val / max) * 100 * k}%`, height: "100%", borderRadius: 16, background: ghost ? "transparent" : col, border: ghost ? `5px dashed ${col}` : undefined, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 18px", boxSizing: "border-box", ...T(40, { color: ghost ? col : "#111" }) }}>{ghost ? "60" : live}</div>
      </div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: y, padding: "22px 30px 30px", ...PANEL, opacity: v, transform: `scale(${pop(t, a)})` }}>
      <div style={{ textAlign: "center", ...T(42) }}>🎮 CONSOLE FRAME RATE</div>
      {bar("NOW", 30, 60, C.yellow, false)}
      {bar("WANTED", 60, 60, "#aaa", true)}
      {t >= perf && <div style={{ marginTop: 22, textAlign: "center", ...T(44, { color: C.red }), transform: `scale(${pop(t, perf)})` }}>PERFORMANCE MODE ❌</div>}
    </div>
  );
};

/** 5: self-drawing story hype graph with a flat, slow stretch */
const Pace: React.FC<{ t: number; a: number; b: number; y: number; slow: number }> = ({ t, a, b, y, slow }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a + 0.2, a + 2.2);
  const d = "M 20 60 L 120 40 L 200 200 L 280 210 L 360 205 L 440 215 L 520 208 L 600 70 L 680 30 L 760 190 L 840 200";
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: y, padding: "22px 30px 26px", ...PANEL, opacity: v, transform: `scale(${pop(t, a)})` }}>
      <div style={{ textAlign: "center", ...T(42) }}>📖 STORY HYPE</div>
      <svg width={860} height={250} viewBox="0 0 860 250" style={{ display: "block", marginTop: 10 }}>
        {t >= slow && <rect x={190} y={20} width={340} height={225} rx={18} fill="rgba(229,36,59,.25)" stroke={C.red} strokeWidth={4} strokeDasharray="14 10" opacity={p(t, slow, slow + 0.3)} />}
        <path d={d} fill="none" stroke={C.yellow} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
      </svg>
      {t >= slow && <div style={{ position: "absolute", left: 300, top: 110, ...T(50, { color: "#fff", textShadow: STROKE }), transform: `scale(${pop(t, slow + 0.1)})` }}>SLOW 😴</div>}
    </div>
  );
};

/** 6: wanted stars + siren bar */
const Wanted: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const blink = Math.floor(t * 6) % 2;
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: y, opacity: v, transform: `scale(${pop(t, a)})` }}>
      <div style={{ display: "flex", height: 34, borderRadius: 17, overflow: "hidden", boxShadow: `0 0 50px ${blink ? C.red : C.blue}` }}>
        <div style={{ flex: 1, background: blink ? C.red : "#300" }} />
        <div style={{ flex: 1, background: blink ? "#002" : C.blue }} />
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 14, marginTop: 30 }}>
        {[0, 1, 2, 3, 4].map((i) => {
          const at = a + 0.3 + i * 0.3;
          const on = t >= at;
          return <div key={i} style={{ fontSize: 120, filter: on ? `drop-shadow(0 0 18px ${C.yellow})` : "grayscale(1) brightness(.5)", transform: `scale(${on ? pop(t, at) : 0.85})`, opacity: on && i === 4 && blink ? 0.6 : 1 }}>⭐</div>;
        })}
      </div>
    </div>
  );
};

/** outro: agree vs perfect vote */
const Vote: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a + 0.4, a + 1.6);
  const row = (label: string, pct: number, col: string, i: number) => (
    <div style={{ position: "relative", height: 96, borderRadius: 24, background: "rgba(12,9,22,.88)", border: `5px solid ${col}`, overflow: "hidden", marginTop: i ? 20 : 0, transform: `translateX(${(1 - pop(t, a + i * 0.15)) * (i ? 700 : -700)}px)` }}>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: `${pct * k}%`, background: col, opacity: 0.55 }} />
      <div style={{ position: "relative", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 30px", ...T(46) }}><span>{label}</span><span>?</span></div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top: y, opacity: v, boxShadow: SHADOW }}>
      {row("👍 I AGREE", 64, C.green, 0)}
      {row("🔥 GAME IS PERFECT", 36, C.pink, 1)}
    </div>
  );
};

export const ShadowFlaw: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 37.5, subAt = 37.6, tapT = 38.8;
  const SEC = [s(5.6), s(11.44), s(14.96), s(20.88), s(25.96), s(30.8), s(36.4)];
  const ITEMS: ListItem[] = [1, 2, 3, 4, 5, 6].map((n, i) => ({ a: SEC[i], b: SEC[i + 1], src: `shadowflaw/f${n}.png`, accent: C.pink }));
  const CARD = { top: 470, w: 920, ratio: 3.34 };
  const W = 820;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.4, "pop", 0.08], [s(3.76), "boom", 0.08],
    ...SEC.slice(0, 6).map((x) => [x, "ding", 0.08] as [number, string, number]),
    [s(8.56), "riser", 0.06], [s(10.4), "boom", 0.08],
    [SEC[1] + 0.3, "tick", 0.1], [SEC[1] + 1.0, "tick", 0.1], [SEC[1] + 1.7, "tick", 0.1],
    [s(19.68), "pop", 0.09], [s(24.0), "glitch", 0.08], [s(28.16), "pop", 0.08],
    ...[0, 1, 2, 3, 4].map((i) => [SEC[5] + 0.3 + i * 0.3, "pop", 0.07] as [number, string, number]),
    [SEC[6], "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : FLAW_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={SEC[0]} y={350} size={74} text="GTA 6'S 6 BIGGEST FLAWS" hl={["FLAWS"]} />
      <ImgCard t={t} a={0.3} b={SEC[0]} src="shadowflaw/hero.png" top={470} w={920} ratio={3.46} accent={C.red} mode="unfold" />
      <Chip t={t} at={s(1.12)} b={SEC[0]} y={820} bg="rgba(10,8,16,.92)" size={46} from="left">📅 AFTER ~1 MONTH OF PLAYING</Chip>
      <Stamp t={t} at={s(2.96)} b={SEC[0]} y={1010} text="PLAYERS SAY 🗣️" color={C.red} size={78} />

      <Dots t={t} items={ITEMS} y={255} />

      {/* 1 money */}
      <Title t={t} at={SEC[0]} b={SEC[1]} y={410} size={62} text="1. MONEY IS USELESS" hl={["USELESS"]} />
      <ImgCard t={t} a={SEC[0]} b={SEC[1]} src="shadowflaw/f1.png" {...CARD} accent={C.green} mode="flip" />
      <Cash t={t} a={SEC[0] + 0.3} b={SEC[1]} y={W} run={s(8.4)} />
      <Stamp t={t} at={s(10.24)} b={SEC[1]} y={1170} text="NOTHING TO BUY 🛒" color={C.red} size={66} />

      {/* 2 repetitive */}
      <Title t={t} at={SEC[1]} b={SEC[2]} y={410} size={62} text="2. GETS REPETITIVE" hl={["REPETITIVE"]} />
      <ImgCard t={t} a={SEC[1]} b={SEC[2]} src="shadowflaw/f2.png" {...CARD} accent={C.yellow} mode="swing" />
      <Loop t={t} a={SEC[1] + 0.2} b={SEC[2]} y={W + 20} />

      {/* 3 realism */}
      <Title t={t} at={SEC[2]} b={SEC[3]} y={410} size={62} text="3. TOO MUCH REALISM" hl={["REALISM"]} />
      <ImgCard t={t} a={SEC[2]} b={SEC[3]} src="shadowflaw/f3.png" {...CARD} accent={C.orange} mode="zoom" />
      <Slow t={t} a={SEC[2] + 0.2} b={SEC[3]} y={W + 60} tired={s(19.68)} />
      <Chip t={t} at={s(18.24)} b={SEC[3]} y={1180} bg="rgba(10,8,16,.92)" size={46} from="pop">SLOW · LONG · TIRING</Chip>

      {/* 4 fps */}
      <Title t={t} at={SEC[3]} b={SEC[4]} y={410} size={62} text="4. STUCK AT 30 FPS" hl={["30", "FPS"]} />
      <ImgCard t={t} a={SEC[3]} b={SEC[4]} src="shadowflaw/f4.png" {...CARD} accent={C.purple} mode="glitch" />
      <Fps t={t} a={SEC[3] + 0.2} b={SEC[4]} y={W} perf={s(24.0)} />

      {/* 5 pacing */}
      <Title t={t} at={SEC[4]} b={SEC[5]} y={410} size={62} text="5. UNEVEN STORY PACE" hl={["PACE"]} />
      <ImgCard t={t} a={SEC[4]} b={SEC[5]} src="shadowflaw/f5.png" {...CARD} ratio={3.5} accent={C.blue} mode="drop" />
      <Pace t={t} a={SEC[4] + 0.2} b={SEC[5]} y={W} slow={s(28.16)} />

      {/* 6 police */}
      <Title t={t} at={SEC[5]} b={SEC[6]} y={410} size={62} text="6. AGGRESSIVE COPS" hl={["COPS"]} />
      <ImgCard t={t} a={SEC[5]} b={SEC[6]} src="shadowflaw/f6.png" {...CARD} ratio={3.5} accent={C.red} mode="flip" />
      <Wanted t={t} a={SEC[5] + 0.2} b={SEC[6]} y={W + 20} />
      <Chip t={t} at={s(35.2)} b={SEC[6]} y={1180} bg={C.red} size={48} from="pop">🚓 HARD TO LOSE</Chip>

      {/* outro */}
      <Title t={t} at={SEC[6]} b={stop} y={560} size={70} text="DO YOU AGREE? 👇" hl={["AGREE?"]} />
      <ImgCard t={t} a={SEC[6]} b={stop} src="shadowflaw/hero.png" top={680} w={900} ratio={3.46} accent={C.purple} mode="zoom" />
      <Vote t={t} a={SEC[6] + 0.3} b={stop} y={1030} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowflaw/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
