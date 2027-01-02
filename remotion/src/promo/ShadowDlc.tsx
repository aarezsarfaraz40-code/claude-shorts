/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): the GTA 6 story DLC ideas fans want most (fan wishlist, not confirmed).
 * Pictures = the owner's character panels, each cropped on its own (no handles / header).
 * New bits: fighting-game "character select" bar with a P1 cursor, tall portrait + wish card layout,
 * mystery silhouette for the brand-new protagonist, NOT CONFIRMED stamp, 2x2 pick grid outro.
 * Mike VO (1.0x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DLC_WORDS } from "./shadowDlcWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, IN, SHADOW, STROKE, Stamp, Subscribe, T, TR, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const DLC_DURATION = 37.3;
const SRC: ["f" | "t", number][] = [["t", 5], ["f", 1515.5], ["t", 26], ["f", 1545.5], ["t", 62], ["f", 140.5], ["t", 92], ["f", 120.5], ["t", 150], ["f", 95.5], ["t", 160]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.45, s));
const PAGES = makePages(DLC_WORDS);

type Wish = { name: string; src?: string; ratio: number; accent: string; lines: [string, number][] };
const WISHES: Wish[] = [
  { name: "RAUL'S\nBACKSTORY", src: "shadowdlc/raul.png", ratio: 0.39, accent: C.orange, lines: [["🕵️ HIS PAST JOBS", 10.16], ["💥 WHAT WENT WRONG?", 11.76]] },
  { name: "NIKO\nBELLIC", src: "shadowdlc/old.png", ratio: 0.41, accent: C.blue, lines: [["🌴 IN VICE CITY", 15.44], ["🗽 OR LIBERTY CITY", 16.56]] },
  { name: "JASON &\nLUCIA", src: "shadowdlc/jl.png", ratio: 0.49, accent: C.pink, lines: [["❤️ THEIR STORY", 20.16], ["⏩ CONTINUED", 21.2]] },
  { name: "BRAND NEW\nHERO", ratio: 0.42, accent: C.purple2, lines: [["🆕 NEW PROTAGONIST", 24.24], ["📖 WHOLE NEW STORY", 25.52]] },
];
const SEC = [7.92, 13.84, 18.08, 22.84, 26.96];
const DISC = 26.96, OUT0 = 32.0;

const Mystery: React.FC<{ w: number; h: number; t: number }> = ({ w, h, t }) => (
  <div style={{ width: w, height: h, background: "radial-gradient(circle at 50% 35%, #3b2366, #0b0716 75%)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
    <div style={{ position: "absolute", bottom: 0, width: w * 0.8, height: h * 0.55, borderRadius: `${w * 0.4}px ${w * 0.4}px 0 0`, background: "#05030a" }} />
    <div style={{ position: "absolute", top: h * 0.2, width: w * 0.42, height: w * 0.42, borderRadius: "50%", background: "#05030a" }} />
    <div style={{ ...T(220, { color: C.purple2, textShadow: `0 0 40px ${C.purple2}` }), transform: `scale(${1 + 0.06 * Math.sin(t * 5)})`, zIndex: 2 }}>?</div>
  </div>
);

const Pic: React.FC<{ wi: Wish; w: number; h: number; t: number }> = ({ wi, w, h, t }) =>
  wi.src ? <Img src={staticFile(wi.src)} style={{ width: w, height: h, objectFit: "cover", objectPosition: "50% 15%" }} /> : <Mystery w={w} h={h} t={t} />;

/** character-select bar: 4 slots, P1 cursor hops to the current one */
const Select: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, 1.0, DISC);
  if (v <= 0) return null;
  const cur = SEC.findIndex((s, i) => i < 4 && t >= s && t < SEC[i + 1]);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", justifyContent: "center", gap: 20, opacity: v }}>
      {WISHES.map((wi, i) => {
        const on = i === cur;
        const k = p(t, 1.0 + i * 0.12, 1.4 + i * 0.12, BOUNCE);
        return (
          <div key={i} style={{ position: "relative", width: 150, height: 150, borderRadius: 20, overflow: "hidden", border: `6px solid ${on ? C.yellow : "#fff"}`, boxShadow: on ? `0 0 34px ${C.yellow}, ${SHADOW}` : SHADOW, opacity: cur >= 0 && !on ? 0.55 : 1, transform: `translateY(${(1 - k) * -300}px) scale(${on ? 1.08 : 1})` }}>
            <Pic wi={wi} w={150} h={150} t={t} />
            {on && <div style={{ position: "absolute", left: 6, top: 6, padding: "2px 10px 4px", borderRadius: 10, background: C.red, ...T(26) }}>P1</div>}
          </div>
        );
      })}
    </div>
  );
};

const Line: React.FC<{ t: number; at: number; b: number; y: number; text: string; accent: string }> = ({ t, at, b, y, text, accent }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.35, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 470, width: 570, top: y, opacity: v, transform: `translateX(${(1 - k) * 500}px)` }}>
      <div style={{ display: "inline-block", padding: "10px 22px 14px", borderRadius: 18, background: "rgba(10,8,16,.9)", borderLeft: `9px solid ${accent}`, boxShadow: SHADOW, whiteSpace: "nowrap", ...T(38) }}>{text}</div>
    </div>
  );
};

/** one wish: tall portrait slides from left, name slams in on the right */
const WishCard: React.FC<{ t: number; i: number }> = ({ t, i }) => {
  const wi = WISHES[i], a = SEC[i], b = SEC[i + 1];
  const v = vis(t, a, b, 0.2);
  if (v <= 0) return null;
  const w = 380, h = Math.min(860, w / wi.ratio);
  const k = p(t, a, a + 0.5, BOUNCE), out = p(t, b - 0.25, b, IN);
  const nk = pop(t, a + 0.25);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 450, width: w, height: h, borderRadius: 28, overflow: "hidden", opacity: v, boxShadow: `0 0 0 6px #fff, 0 0 40px ${wi.accent}, ${SHADOW}`, transform: `translateX(${(1 - k) * -600 - out * 600}px) rotate(${(1 - k) * -8 + Math.sin((t - a) * 1.5) * 1.2}deg)` }}>
        <Pic wi={wi} w={w} h={h} t={t} />
      </div>
      <div style={{ position: "absolute", left: 470, top: 470, opacity: v }}>
        <div style={{ display: "inline-block", padding: "4px 18px 8px", borderRadius: 14, background: wi.accent, transform: `scale(${nk})`, ...T(40) }}>WISH #{i + 1}</div>
        {wi.name.split("\n").map((ln, j) => (
          <div key={j} style={{ marginTop: 10, transform: `translateX(${(1 - p(t, a + 0.3 + j * 0.12, a + 0.7 + j * 0.12, BOUNCE)) * 600}px)`, ...T(78, { textShadow: STROKE, color: j ? wi.accent === C.blue ? "#7FB2FF" : wi.accent : "#fff" }) }}>{ln}</div>
        ))}
      </div>
    </>
  );
};

/** outro: 2x2 pick grid */
const Grid: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 620, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 26, padding: "0 150px", opacity: v }}>
      {WISHES.map((wi, i) => {
        const k = p(t, a + i * 0.1, a + 0.4 + i * 0.1, BOUNCE);
        return (
          <div key={i} style={{ position: "relative", width: 340, height: 340, borderRadius: 26, overflow: "hidden", boxShadow: `0 0 0 6px ${wi.accent}, ${SHADOW}`, transform: `scale(${k}) rotate(${Math.sin(t * 2 + i) * 2}deg)` }}>
            <Pic wi={wi} w={340} h={340} t={t} />
            <div style={{ position: "absolute", left: 10, top: 10, width: 64, height: 64, borderRadius: "50%", background: C.yellow, display: "flex", alignItems: "center", justifyContent: "center", ...T(40, { color: "#111" }) }}>{i + 1}</div>
          </div>
        );
      })}
    </div>
  );
};

export const ShadowDlc: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 34.3, subAt = 34.4, tapT = 35.6;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], ...WISHES.map((_, i) => [1.0 + i * 0.12, "pop", 0.06] as [number, string, number]),
    ...SEC.slice(0, 4).map((x) => [x, "ding", 0.07] as [number, string, number]),
    ...WISHES.flatMap((wi) => wi.lines.map((l) => [l[1], "tick", 0.11] as [number, string, number])),
    [27.84, "impact", 0.1], [30.9, "pop", 0.07], [OUT0, "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : DLC_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Select t={t} />
      <Title t={t} at={0.15} b={SEC[0]} y={580} size={86} text="GTA 6 STORY DLC?" hl={["DLC?"]} />
      <Chip t={t} at={3.36} b={SEC[0]} y={820} bg={C.pink} size={50} from="pop">WHAT SHOULD IT BE ABOUT? 🤔</Chip>
      <Chip t={t} at={5.4} b={SEC[0]} y={950} bg={C.purple} size={50} from="left">🔥 TOP 4 FAN IDEAS</Chip>

      {WISHES.map((wi, i) => (
        <React.Fragment key={i}>
          <WishCard t={t} i={i} />
          {wi.lines.map(([txt, at], j) => <Line key={j} t={t} at={at} b={SEC[i + 1]} y={720 + j * 100} text={txt} accent={wi.accent} />)}
        </React.Fragment>
      ))}

      {/* honest framing */}
      <Stamp t={t} at={27.84} b={OUT0} y={760} text="NOT CONFIRMED" color={C.red} size={88} />
      <Chip t={t} at={30.9} b={OUT0} y={960} bg="rgba(10,8,16,.92)" size={50} from="pop">📝 JUST THE FAN WISHLIST</Chip>

      {/* outro */}
      <Title t={t} at={OUT0} b={stop} y={470} size={64} text="WHICH ONE WOULD YOU PICK?" hl={["PICK?"]} />
      <Grid t={t} a={OUT0} b={stop} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowdlc/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
