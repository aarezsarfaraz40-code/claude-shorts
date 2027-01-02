/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): every one of GTA 6's 8 wins at The Game Awards 2026.
 * Classic Shadow edit: full-screen GTA 6 gameplay, the owner's own reference poster cropped into cards
 * (cover art, the 8 award labels, the poster). New bits: giant "8" with trophy rain, trophy shelf that
 * lights up one award at a time with a counter, GOTY zoom + confetti, 8-of-9 trophy row.
 * Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AW_WORDS } from "./shadowAwWords";
import { BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, ImgCard, SHADOW, STROKE, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const AW_DURATION = 33.8;
const SHOTS = [F(0, 36.0), F(3.5, 58.1), F(7.0, 105.7), F(9.3, 113.8), F(11.15, 220.9), F(12.9, 296.0), F(14.85, 325.6), F(16.7, 340.7),
  F(19.0, 370.8), F(22.05, 415.9), F(25.1, 504.0), F(27.95, 516.1), F(29.9, 595.7), F(31.1, 610.8)];
const PAGES = makePages(AW_WORDS);

// shelf order = order Mike reads them
const AW = [
  { at: 7.04, src: "shadowaw/a_perf.png", r: 304 / 114 },
  { at: 9.36, src: "shadowaw/a_dir.png", r: 324 / 96 },
  { at: 11.2, src: "shadowaw/a_nar.png", r: 268 / 96 },
  { at: 12.96, src: "shadowaw/a_music.png", r: 302 / 90 },
  { at: 14.88, src: "shadowaw/a_audio.png", r: 304 / 102 },
  { at: 16.72, src: "shadowaw/a_act.png", r: 322 / 102 },
  { at: 19.07, src: "shadowaw/a_pc.png", r: 264 / 98 },
  { at: 23.36, src: "shadowaw/a_goty.png", r: 324 / 124 },
];

/** giant 8 slams in, trophies rain behind it */
const BigEight: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.45, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, opacity: v }}>
      {Array.from({ length: 14 }, (_, i) => {
        const q = ((t - at) * 0.55 + i * 0.137) % 1;
        return <div key={i} style={{ position: "absolute", left: 60 + ((i * 137) % 900), top: 350 + q * 1000, fontSize: 60 + (i % 3) * 20, opacity: Math.min(1, (1 - q) * 2) * 0.9, transform: `rotate(${(i % 2 ? 1 : -1) * q * 200}deg)` }}>🏆</div>;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 10, transform: `translateY(-50%) scale(${0.3 + 0.7 * k})` }}>
        <div style={T(420, { color: C.yellow, textShadow: `0 0 50px rgba(255,212,0,.8), ${STROKE}`, lineHeight: 1 })}>8</div>
        <div style={T(96, { textShadow: STROKE, lineHeight: 1.0 })}>AWARDS<br /><span style={{ color: C.pink }}>WON</span></div>
      </div>
    </div>
  );
};

/** 2x4 shelf: each award label lights up when Mike says it; counter underneath */
const Shelf: React.FC<{ t: number; a: number; b: number; top: number; allOn?: boolean }> = ({ t, a, b, top, allOn }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const got = allOn ? 8 : AW.filter((x) => t >= x.at).length;
  const cur = allOn ? -1 : got - 1;
  const w = 430;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", flexDirection: "column", alignItems: "center", gap: 26, opacity: v }}>
      <div style={{ display: "grid", gridTemplateColumns: `${w}px ${w}px`, gap: 22 }}>
        {AW.map((x, i) => {
          const on = t >= x.at || allOn;
          const isCur = i === cur;
          const k = allOn ? p(t, a + i * 0.06, a + 0.4 + i * 0.06, BOUNCE) : p(t, x.at, x.at + 0.45, BOUNCE);
          return (
            <div key={i} style={{ position: "relative", width: w, height: 150, borderRadius: 20, background: "rgba(10,8,16,.72)", border: `4px dashed ${on ? "transparent" : "rgba(255,255,255,.45)"}`, display: "flex", alignItems: "center", justifyContent: "center", transform: isCur ? `scale(${1.06 + 0.02 * Math.sin(t * 8)})` : undefined, zIndex: isCur ? 2 : 1 }}>
              {!on && <div style={T(60, { color: "rgba(255,255,255,.35)" })}>?</div>}
              {on && (
                <div style={{ position: "absolute", inset: -4, borderRadius: 20, overflow: "hidden", transform: `scale(${0.4 + 0.6 * k}) rotate(${(1 - k) * (i % 2 ? 20 : -20)}deg)`, boxShadow: isCur ? `0 0 0 5px #fff, 0 0 36px ${C.yellow}` : `0 0 0 3px rgba(255,255,255,.8), ${SHADOW}` }}>
                  <Img src={staticFile(x.src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", right: 8, top: 8, width: 46, height: 46, borderRadius: 23, background: C.green, border: "3px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, (allOn ? a : x.at) + 0.25)})`, ...T(28) }}>✓</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {!allOn && (
        <div style={{ padding: "8px 34px 14px", borderRadius: 24, background: C.yellow, border: "5px solid #fff", boxShadow: SHADOW, transform: `scale(${1 + 0.15 * (1 - p(t, AW[Math.max(0, got - 1)].at, AW[Math.max(0, got - 1)].at + 0.3))})`, ...T(60, { color: "#111" }) }}>🏆 {got}/8</div>
      )}
    </div>
  );
};

/** confetti burst */
const Confetti: React.FC<{ t: number; at: number; b: number }> = ({ t, at, b }) => {
  if (t < at || t > b) return null;
  const cols = [C.yellow, C.pink, C.blue, C.green, "#fff", C.orange];
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: 60 }, (_, i) => {
        const s = t - at;
        const ang = (i * 137.5) % 360 * (Math.PI / 180);
        const sp = 500 + (i % 7) * 120;
        const x = 540 + Math.cos(ang) * sp * Math.min(s, 1.2);
        const y = 760 + Math.sin(ang) * sp * Math.min(s, 1.2) * 0.8 + 420 * s * s;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 18, height: 30, borderRadius: 4, background: cols[i % cols.length], transform: `rotate(${s * 400 + i * 30}deg)`, opacity: 1 - p(t, b - 0.5, b) }} />;
      })}
    </AbsoluteFill>
  );
};

/** 9 nominations: 8 gold trophies + 1 grey cross */
const NineRow: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", gap: 8, opacity: v }}>
      {Array.from({ length: 9 }, (_, i) => {
        const k = pop(t, at + i * 0.12);
        const win = i < 8;
        return <div key={i} style={{ width: 104, height: 120, borderRadius: 20, background: win ? "rgba(255,212,0,.22)" : "rgba(120,120,120,.4)", border: `4px solid ${win ? C.yellow : "#888"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, transform: `scale(${k}) translateY(${win ? Math.sin(t * 4 + i) * 5 : 0}px)`, filter: win ? `drop-shadow(0 0 12px ${C.yellow})` : "grayscale(1)" }}>{win ? "🏆" : "✖"}</div>;
      })}
    </div>
  );
};

/** spinning trophy under a spotlight while we wait for the big one */
const Spotlight: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b, 0.15);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, opacity: v }}>
      <div style={{ position: "absolute", left: 540 - 300, top: 0, width: 600, height: y + 200, background: "linear-gradient(180deg, rgba(255,240,180,0) 0%, rgba(255,240,180,.28) 100%)", clipPath: "polygon(42% 0, 58% 0, 100% 100%, 0 100%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", transform: "translateY(-50%)" }}>
        <div style={{ fontSize: 300, transform: `scale(${pop(t, at)}) rotateY(${(t - at) * 360}deg)`, filter: `drop-shadow(0 0 40px ${C.yellow})` }}>🏆</div>
      </div>
    </div>
  );
};

export const ShadowAwards: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 31.1, tapT = 32.3;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.3, "pop", 0.08], [3.6, "riser", 0.05], [4.16, "boom", 0.1], [5.7, "pop", 0.08],
    ...AW.slice(0, 7).map((x) => [x.at, "ding", 0.09] as [number, string, number]),
    [8.28, "pop", 0.07], [20.16, "pop", 0.07],
    [22.08, "riser", 0.06], [22.6, "tick", 0.1], [22.9, "tick", 0.1], [23.36, "boom", 0.1], [23.4, "bell", 0.09],
    [25.12, "pop", 0.08], [26.44, "glitch", 0.07], [28.0, "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : AW_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((s) => s.at)} />

      {/* 0-3.45: not just GOTY */}
      <Title t={t} at={0.1} b={3.45} y={320} size={80} text="NOT JUST GOTY... 🏆" hl={["GOTY..."]} />
      <ImgCard t={t} a={0.2} b={3.45} src="shadowaw/art.png" top={420} w={760} ratio={732 / 636} mode="zoom" accent={C.pink}
        badge={<div style={{ position: "absolute", right: 0, top: -30, padding: "6px 20px 10px", borderRadius: 16, background: C.yellow, border: "4px solid #fff", boxShadow: SHADOW, transform: `scale(${pop(t, 1.0)}) rotate(6deg)`, ...T(38, { color: "#111" }) }}>TGA 2026</div>} />

      {/* 3.5-6.95: 8 awards */}
      <BigEight t={t} at={3.52} b={6.95} y={760} />
      <Chip t={t} at={5.68} b={6.95} y={1080} bg={C.purple} size={50} from="pop">👇 LET'S COUNT THEM</Chip>

      {/* 7-21.9: the shelf */}
      <Title t={t} at={7.0} b={21.95} y={300} size={60} text="GTA 6 WON 👇" hl={["WON"]} />
      <Shelf t={t} a={6.98} b={21.95} top={390} />
      <Chip t={t} at={8.28} b={9.3} y={1250} bg={C.pink} size={44} from="pop">💗 MANNI L. PEREZ AS LUCIA</Chip>
      <Chip t={t} at={20.16} b={21.95} y={1250} bg={C.blue} size={44} from="pop">🗳 PLAYERS' VOICE = FANS VOTED</Chip>

      {/* 22-25: the big one */}
      <Title t={t} at={22.08} b={25.05} y={320} size={74} text="AND THE BIG ONE..." hl={["BIG"]} />
      <Spotlight t={t} at={22.1} b={23.4} y={780} />
      <ImgCard t={t} a={23.36} b={25.05} src="shadowaw/a_goty.png" top={560} w={920} ratio={324 / 124} mode="drop" accent={C.yellow} />
      <Confetti t={t} at={23.36} b={25.05} />
      <Stamp t={t} at={23.7} b={25.05} y={1080} text="🏆 #8" color={C.yellow} size={90} rot={-4} />

      {/* 25.1-27.9: 8 of 9 */}
      <Title t={t} at={25.12} b={27.95} y={560} size={96} text="8 WINS" hl={["8"]} />
      <NineRow t={t} at={25.4} b={27.95} y={720} />
      <Chip t={t} at={26.44} b={27.95} y={920} bg="rgba(10,8,16,.92)" size={50} from="right">OUT OF 9 NOMINATIONS</Chip>

      {/* outro */}
      <Title t={t} at={28.0} b={31.05} y={300} size={58} text="WHICH ONE DESERVED IT MOST? 👇" hl={["MOST?"]} />
      <Shelf t={t} a={28.05} b={31.05} top={420} allOn />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={31.05} />
      <Audio src={staticFile("shadowaw/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
