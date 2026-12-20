/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): GTA 6 one month later (sales milestones).
 * Pictures = the owner's "one month later" post: hero art + each milestone picture cropped on their own.
 * Official numbers (Take-Two: 32.5M pre-launch, $3.79B day one) vs analyst ESTIMATES (61M+, $5.4B+).
 * New bits: day 1→30 calendar flip, rolling odometer counters, side-by-side estimate cards, trophy + confetti.
 * Mike VO (1.0x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { MONTH_WORDS } from "./shadowMonthWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, ImgCard, Poll, SHADOW, Stamp, Subscribe, T, TR, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const MONTH_DURATION = 34.4;
const SRC: ["f" | "t", number][] = [["t", 42], ["f", 520.5], ["t", 138], ["f", 140.5], ["t", 92], ["f", 402.5], ["t", 18], ["f", 610.5], ["t", 124], ["f", 330.5], ["f", 70.5]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.2, s));
const PAGES = makePages(MONTH_WORDS);
const OFF = 5.0, EST = 13.4, US = 20.92, GOTY = 24.64, ASK = 27.68;

/** calendar page flipping day 1 → 30 */
const Calendar: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const day = Math.max(1, Math.round(1 + 29 * p(t, a + 0.3, a + 3.2, (z) => z * z)));
  const flip = ((t - a) * 9) % 1;
  return (
    <div style={{ position: "absolute", left: 540 - 150, top: 1010, width: 300, height: 300, opacity: v, transform: `scale(${pop(t, a)}) rotate(-4deg)` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 30, background: "#fff", boxShadow: SHADOW, overflow: "hidden" }}>
        <div style={{ height: 80, background: C.red, display: "flex", alignItems: "center", justifyContent: "center", ...T(40, { letterSpacing: 4 }) }}>DAY</div>
        <div style={{ textAlign: "center", marginTop: 14, ...T(150, { color: "#111", transform: day < 30 ? `rotateX(${flip * 50}deg)` : undefined }) }}>{day}</div>
      </div>
      {[70, 230].map((x) => <div key={x} style={{ position: "absolute", left: x - 12, top: -18, width: 24, height: 50, borderRadius: 12, background: "#333" }} />)}
    </div>
  );
};

/** rolling odometer number */
const Odo: React.FC<{ t: number; at: number; b: number; top: number; to: number; fmt: (n: number) => string; label: string; col: string; from?: "left" | "right" }> = ({ t, at, b, top, to, fmt, label, col, from = "left" }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.45, BOUNCE);
  const n = to * p(t, at + 0.1, at + 1.5);
  const done = t > at + 1.5;
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top, opacity: v, transform: `translateX(${(1 - k) * (from === "left" ? -1000 : 1000)}px)` }}>
      <div style={{ borderRadius: 34, background: "rgba(10,8,16,.88)", border: `6px solid ${col}`, boxShadow: `0 0 ${done ? 50 : 20}px ${col}, ${SHADOW}`, padding: "18px 30px 24px", textAlign: "center" }}>
        <div style={T(132, { color: col, textShadow: "0 6px 0 #000", transform: `scale(${done ? 1 + 0.08 * (1 - p(t, at + 1.5, at + 1.9)) : 1})` })}>{fmt(n)}</div>
        <div style={T(40, { marginTop: 4, letterSpacing: 1 })}>{label}</div>
      </div>
    </div>
  );
};

/** two picture cards side by side with a stat under each */
const Pair: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const cards: [string, number, string, number, (n: number) => string, string, string][] = [
    ["shadowmonth/m1.png", 0.836, C.pink, 2.6, (n) => `${Math.round(n)}M+`, "COPIES", "left"],
    ["shadowmonth/m2.png", 0.928, C.yellow, 4.84, (n) => `$${n.toFixed(1)}B+`, "REVENUE", "right"],
  ];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 470, display: "flex", justifyContent: "center", gap: 36, opacity: v }}>
      {cards.map(([src, r, col, d, fmt, lab, side], i) => {
        const at = a + d;
        const k = p(t, at, at + 0.55, BOUNCE);
        const to = i === 0 ? 61 : 5.4;
        const n = to * p(t, at + 0.2, at + 1.6);
        return (
          <div key={i} style={{ width: 430, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: t < at ? 0 : 1, transform: `translateY(${(1 - k) * 700}px) rotate(${(1 - k) * (side === "left" ? -20 : 20) + Math.sin((t - a) * 1.6 + i) * 2}deg)` }}>
            <div style={{ width: 380, height: 380 / r, borderRadius: 26, overflow: "hidden", boxShadow: `0 0 0 6px #fff, 0 0 36px ${col}, ${SHADOW}` }}><Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <div style={{ padding: "8px 22px 14px", borderRadius: 20, background: col, boxShadow: SHADOW, textAlign: "center" }}>
              <div style={T(76, { color: i === 1 ? "#111" : "#fff", whiteSpace: "nowrap" })}>{fmt(n)}</div>
              <div style={T(30, { color: i === 1 ? "#111" : "#fff", letterSpacing: 3 })}>{lab}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** trophy that drops + confetti */
const Trophy: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.5, BOUNCE);
  return (
    <>
      {[...Array(22)].map((_, i) => { const ph = (t - a - (i % 6) * 0.08) / 2.2; if (ph < 0 || ph > 1) return null; const col = [C.yellow, C.pink, C.purple2, C.green][i % 4]; return <div key={i} style={{ position: "absolute", left: 40 + ((i * 173) % 1000), top: 180 + ph * 1150, width: 22, height: 34, borderRadius: 5, background: col, transform: `rotate(${ph * 720 * (i % 2 ? 1 : -1)}deg)`, opacity: v * (1 - ph * 0.5) }} />; })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1090, textAlign: "center", fontSize: 170, opacity: v, transform: `translateY(${(1 - k) * -600}px) rotate(${Math.sin((t - a) * 3) * 6}deg)` }}>🏆</div>
    </>
  );
};

export const ShadowMonth: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 31.4, subAt = 31.5, tapT = 32.8;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.06] as [number, string, number]),
    [0.2, "swish_long", 0.08], [1.0, "impact", 0.08], [2.1, "pop", 0.07], [5.0, "ding", 0.06],
    [6.0, "riser", 0.05], [7.5, "ding", 0.07], [9.44, "riser", 0.05], [10.9, "ding", 0.07],
    [EST, "whoosh", 0.07], [16.0, "pop", 0.08], [17.5, "ding", 0.07], [18.24, "pop", 0.08], [19.7, "ding", 0.07], [15.36, "impact", 0.07],
    [US, "boom", 0.06], [22.3, "impact", 0.07], [GOTY, "bell", 0.08], [25.5, "pop", 0.07],
    [ASK, "pop", 0.08], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : MONTH_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={OFF} y={400} size={80} text="GTA 6: ONE MONTH LATER" hl={["ONE", "MONTH"]} />
      <ImgCard t={t} a={0.25} b={OFF} src="shadowmonth/hero.png" top={540} w={900} ratio={2.109} accent={C.pink} mode="unfold" />
      <Calendar t={t} a={1.0} b={OFF} />

      {/* official */}
      <Chip t={t} at={OFF} b={EST} y={400} bg={C.green} size={46} from="pop">✅ CONFIRMED BY TAKE-TWO</Chip>
      <Odo t={t} at={6.0} b={EST} top={520} to={32.5} fmt={(n) => `${n.toFixed(1)}M`} label="COPIES SOLD BEFORE LAUNCH" col={C.purple2} />
      <Odo t={t} at={9.44} b={EST} top={840} to={3.79} fmt={(n) => `$${n.toFixed(2)}B`} label="BY THE END OF DAY ONE" col={C.green} from="right" />

      {/* estimates */}
      <Chip t={t} at={EST} b={US} y={385} bg={C.pink} size={46} from="pop">📊 ONE MONTH IN…</Chip>
      <Pair t={t} a={EST} b={US} />
      <Stamp t={t} at={15.36} b={US} y={1310} text="ESTIMATE" color={C.orange} size={70} rot={-6} />

      {/* biggest US launch */}
      <ImgCard t={t} a={US} b={GOTY} src="shadowmonth/m3.png" top={400} w={500} ratio={0.836} accent={C.blue} mode="swing" />
      <Title t={t} at={22.0} b={GOTY} y={1150} size={68} text="BIGGEST U.S. LAUNCH 🇺🇸" hl={["BIGGEST"]} />
      <Chip t={t} at={23.2} b={GOTY} y={1290} bg={C.blue} size={36} from="right">📈 IN VIDEO GAME HISTORY · REPORTED</Chip>

      {/* GOTY */}
      <ImgCard t={t} a={GOTY} b={ASK} src="shadowmonth/m4.png" top={400} w={470} ratio={0.884} accent={C.yellow} mode="zoom" />
      <Trophy t={t} a={25.4} b={ASK} />
      <Title t={t} at={25.5} b={ASK} y={1370} size={66} text="GAME OF THE YEAR 2026" hl={["YEAR"]} />

      {/* ask */}
      <Title t={t} at={ASK} b={stop} y={560} size={76} text="THE BIGGEST GAME EVER MADE?" hl={["BIGGEST", "EVER"]} />
      <Poll t={t} at={28.4} b={stop} y={860} />
      <Chip t={t} at={30.4} b={stop} y={1040} bg={C.purple} size={44} from="pop">💬 COMMENT BELOW</Chip>

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowmonth/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
