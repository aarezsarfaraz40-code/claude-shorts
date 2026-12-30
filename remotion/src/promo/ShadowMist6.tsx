/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 6 mistakes every GTA 6 player is making (and the fix for each).
 * Pictures = the owner's post: each mistake picture cropped on its own (no header / poster art / page name / text).
 * New bits: 6-step ❌→✅ tracker, mistake banner that flips to a FIX banner, per-fix widgets:
 * brightness reveal + settings path, strength/cardio bars, incoming call, garage slot fill, timing dial
 * that stops in the pink zone, calorie meter → sleep → trophy.
 * Mike VO (1.15x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { MIST6_WORDS } from "./shadowMist6Words";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, Chip, CutFlash, F, Gameplay, ImgCard, SHADOW, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const MIST6_DURATION = 45.4;
const S = (x: number) => x / 1.15;
const SRC = [140, 300, 60, 220, 10, 176, 284, 88, 236, 30, 156, 318, 110, 200];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.2, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(MIST6_WORDS);
const SAVE = S(46.2), ASK = S(47.68), END = S(49.12);

type M = { a: number; fixAt: number; bad: string; fix: string; img: string; ratio: number; mode: CardMode; col: string };
const MS: M[] = [
  { a: S(3.68), fixAt: S(6.24), bad: "PLAYING WAY TOO DARK", fix: "CALIBRATE YOUR HDR", img: "m1", ratio: 1.761, mode: "zoom", col: C.blue },
  { a: S(11.6), fixAt: S(13.84), bad: "SKIPPING WORKOUTS", fix: "TRAIN + PROTEIN SHAKE", img: "m2", ratio: 1.578, mode: "drop", col: C.orange },
  { a: S(17.76), fixAt: S(20.24), bad: "RUSHING TO CHAPTER 2", fix: "WAIT FOR SHIRLEY'S CALL", img: "m3", ratio: 1.583, mode: "swing", col: C.yellow },
  { a: S(26.16), fixAt: S(28.72), bad: "NOT REGISTERING CARS", fix: "REGISTER AT PAY 'N' SPRAY", img: "m4", ratio: 1.702, mode: "flip", col: C.purple2 },
  { a: S(32.64), fixAt: S(35.08), bad: "MISSING THE PINK SPOT", fix: "STOP IN THE PINK ZONE", img: "m5", ratio: 1.821, mode: "glitch", col: C.pink },
  { a: S(38.8), fixAt: S(41.32), bad: "NEVER EATING AT MARBLES", fix: "EAT → SURPLUS → SLEEP", img: "m6", ratio: 1.609, mode: "unfold", col: C.green },
];
const endOf = (i: number) => (i + 1 < MS.length ? MS[i + 1].a : SAVE);
const IMG_W = 640, IMG_TOP = 520;

/** tracker: ❌ while mistake shown, ✅ once its fix lands */
const Tracker: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, MS[0].a - 0.2, SAVE, 0.2);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 120, right: 120, top: 250, display: "flex", gap: 14, opacity: v }}>
      {MS.map((m, i) => {
        const on = t >= m.a && t < endOf(i);
        const fixed = t >= m.fixAt;
        return <div key={i} style={{ flex: 1, height: 70, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", background: fixed ? C.green : t >= m.a ? C.red : "rgba(10,8,16,.85)", border: `4px solid ${on ? "#fff" : "transparent"}`, transform: `scale(${on ? 1.12 : 1})`, ...T(36, { textShadow: "none" }) }}>{fixed ? "✓" : t >= m.a ? "✕" : i + 1}</div>;
      })}
    </div>
  );
};

/** banner that shows the mistake then flips to the fix */
const Banner: React.FC<{ t: number; m: M; i: number }> = ({ t, m, i }) => {
  const b = endOf(i);
  const v = vis(t, m.a, b, 0.18);
  if (v <= 0) return null;
  const k = p(t, m.a, m.a + 0.35, BOUNCE);
  const fl = p(t, m.fixAt, m.fixAt + 0.4);
  const showFix = fl > 0.5;
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top: 360, height: 130, opacity: v, transform: `scale(${k}) rotateX(${(showFix ? 1 - fl : fl) * 90}deg)` }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 26, background: showFix ? C.green : C.red, border: "5px solid #fff", boxShadow: SHADOW, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ ...T(30, { color: "rgba(255,255,255,.85)" }) }}>{showFix ? "✅ THE FIX" : `❌ MISTAKE #${i + 1}`}</div>
        <div style={{ ...T(50) }}>{showFix ? m.fix : m.bad}</div>
      </div>
    </div>
  );
};

const Bar: React.FC<{ label: string; at: number; t: number; col: string }> = ({ label, at, t, col }) => {
  const f = p(t, at, at + 1.0);
  return (
    <div style={{ marginBottom: 18, opacity: t > at ? 1 : 0.35 }}>
      <div style={{ ...T(38), marginBottom: 8 }}>{label}</div>
      <div style={{ height: 40, borderRadius: 20, background: "rgba(10,8,16,.85)", border: "4px solid #fff", overflow: "hidden" }}>
        <div style={{ width: `${20 + 80 * f}%`, height: "100%", background: col }} />
      </div>
    </div>
  );
};

export const ShadowMist6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.04] as [number, string, number]),
    [0.1, "swish_long", 0.08], [S(0.32), "impact", 0.06],
    ...MS.map((m) => [m.a, "glitch", 0.05] as [number, string, number]), ...MS.map((m) => [m.fixAt, "ding", 0.07] as [number, string, number]),
    [S(8.08), "tick", 0.06], [S(8.8), "tick", 0.06], [S(9.76), "tick", 0.06], [S(14.24), "riser", 0.04], [S(15.92), "pop", 0.06],
    [S(21.92), "bell", 0.05], [S(25.2), "pop", 0.06], [S(29.04), "pop", 0.06], [S(31.28), "impact", 0.05],
    [S(35.52), "tick", 0.08], [S(37.04), "bell", 0.06], [S(43.88), "ding", 0.06], [S(45.28), "pop", 0.06],
    [SAVE, "pop", 0.08], [ASK, "pop", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const left = (1080 - IMG_W) / 2;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : MIST6_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      {(() => {
        const v = vis(t, 0.05, MS[0].a, 0.2);
        if (v <= 0) return null;
        return <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", opacity: v, transform: `scale(${pop(t, 0.05)}) rotate(-4deg)`, ...T(320, { color: C.pink }) }}>6</div>;
      })()}
      <Title t={t} at={S(0.32)} b={MS[0].a} y={760} size={76} text="MISTAKES" hl={["MISTAKES"]} />
      <Title t={t} at={S(0.88)} b={MS[0].a} y={860} size={52} text="EVERY GTA 6 PLAYER MAKES" hl={["EVERY"]} />

      <Tracker t={t} />
      {MS.map((m, i) => (
        <React.Fragment key={i}>
          <Banner t={t} m={m} i={i} />
          <div style={{ filter: i === 0 ? `brightness(${0.35 + 0.65 * p(t, S(9.76), S(11.0))})` : undefined }}>
            <ImgCard t={t} a={m.a + 0.1} b={endOf(i)} src={`shadowmist6/${m.img}.png`} top={IMG_TOP} w={IMG_W} ratio={m.ratio} accent={m.col} mode={m.mode} />
          </div>
        </React.Fragment>
      ))}

      {/* 1: settings path */}
      {[["⚙️ SETTINGS", 8.08], ["🖥️ DISPLAY", 8.8], ["🌗 HDR CALIBRATION", 9.76]].map(([txt, at], j) => (
        <Chip key={j} t={t} at={S(at as number)} b={MS[1].a} y={1000 + j * 95} bg={j === 2 ? C.blue : undefined} size={44} from="left">{(j ? "› " : "") + (txt as string)}</Chip>
      ))}

      {/* 2: bars */}
      {(() => {
        const v = vis(t, S(13.84), MS[2].a, 0.2);
        if (v <= 0) return null;
        return <div style={{ position: "absolute", left: 140, right: 140, top: 960, opacity: v }}>
          <Bar label="💪 STRENGTH" at={S(14.24)} t={t} col={C.orange} />
          <Bar label="🏃 CARDIO" at={S(14.72)} t={t} col={C.blue} />
        </div>;
      })()}
      <Chip t={t} at={S(15.92)} b={MS[2].a} y={1230} bg={C.green} size={44} from="pop">🥤 PROTEIN SHAKE AFTER</Chip>

      {/* 3: shirley */}
      <Chip t={t} at={S(20.24)} b={MS[3].a} y={1000} bg={C.yellow} size={44} from="left"><span style={{ color: "#111" }}>🍾 FINISH "GET SHIRLEY'S RUM"</span></Chip>
      {t > S(21.92) && t < MS[3].a && (() => {
        const wob = Math.sin(t * 40) * (Math.floor(t * 2) % 2 ? 4 : 0);
        return <div style={{ position: "absolute", left: 0, right: 0, top: 1100, display: "flex", justifyContent: "center" }}>
          <div style={{ padding: "18px 40px", borderRadius: 30, background: "rgba(10,8,16,.92)", border: `5px solid ${C.green}`, transform: `scale(${pop(t, S(21.92))}) rotate(${wob}deg)`, ...T(46) }}>📞 SHIRLEY CALLING…</div>
        </div>;
      })()}
      <Chip t={t} at={S(25.2)} b={MS[3].a} y={1260} bg={C.green} size={44} from="pop">🛵 SHOT AT THE SCOOTER</Chip>

      {/* 4: garage slots */}
      {(() => {
        const v = vis(t, S(28.72), MS[4].a, 0.2);
        if (v <= 0) return null;
        const inK = p(t, S(30.32), S(30.9), BOUNCE);
        return <div style={{ position: "absolute", left: 110, right: 110, top: 990, display: "flex", gap: 16, opacity: v }}>
          {[0, 1, 2, 3].map((j) => (
            <div key={j} style={{ flex: 1, height: 150, borderRadius: 18, background: "rgba(10,8,16,.85)", border: `4px ${j === 3 ? "dashed" : "solid"} ${j === 3 ? C.green : "#666"}`, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", fontSize: 64 }}>
              {j < 3 ? "🚗" : t > S(30.32) ? <span style={{ transform: `translateX(${(1 - inK) * 200}px)` }}>🚙</span> : <span style={{ ...T(30, { color: "#8ce99a" }) }}>FREE</span>}
            </div>
          ))}
        </div>;
      })()}
      <Chip t={t} at={S(31.28)} b={MS[4].a} y={1180} bg={C.purple2} size={44} from="pop">🏷️ REGISTERED ✅</Chip>

      {/* 5: timing dial */}
      {(() => {
        const v = vis(t, S(35.08), MS[5].a, 0.2);
        if (v <= 0) return null;
        const stopAt = S(36.4);
        const ang = t < stopAt ? (t - S(35.08)) * 520 : (stopAt - S(35.08)) * 520 + 0;
        const lock = t > stopAt;
        return <div style={{ position: "absolute", left: 540 - 140, top: 970, width: 280, height: 280, opacity: v }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: `conic-gradient(rgba(255,255,255,.18) 0 ${(ang % 360) - 25}deg, ${C.pink} ${(ang % 360) - 25}deg ${(ang % 360) + 25}deg, rgba(255,255,255,.18) 0)`, border: "6px solid #fff" }} />
          <div style={{ position: "absolute", inset: 40, borderRadius: "50%", background: "#14121c", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80 }}>{lock ? "🔓" : "🔒"}</div>
          <div style={{ position: "absolute", left: 136, top: -6, width: 8, height: 60, background: C.yellow, transformOrigin: "4px 146px", transform: `rotate(${ang}deg)` }} />
        </div>;
      })()}
      <Chip t={t} at={S(36.4)} b={MS[5].a} y={1290} bg={C.pink} size={44} from="pop">⚡ UNLOCKS CARS FASTER</Chip>

      {/* 6: calories */}
      <Chip t={t} at={S(41.6)} b={SAVE} y={990} bg={C.yellow} size={42} from="left"><span style={{ color: "#111" }}>🏆 "PERSONAL BEST" TROPHY</span></Chip>
      {(() => {
        const v = vis(t, S(42.96), SAVE, 0.2);
        if (v <= 0) return null;
        const fill = p(t, S(42.96), S(44.2));
        return <div style={{ position: "absolute", left: 140, right: 140, top: 1090, opacity: v }}>
          <div style={{ height: 50, borderRadius: 25, background: "rgba(10,8,16,.85)", border: "4px solid #fff", overflow: "hidden" }}>
            <div style={{ width: `${fill * 100}%`, height: "100%", background: `linear-gradient(90deg, ${C.green}, ${C.yellow}, ${C.orange})` }} />
          </div>
          <div style={{ ...T(40, { color: fill >= 1 ? "#ffd84d" : "#fff" }), textAlign: "center", marginTop: 10 }}>{fill >= 1 ? "🍔 CALORIE SURPLUS!" : "🍔 EATING…"}</div>
        </div>;
      })()}
      <Chip t={t} at={S(45.28)} b={SAVE} y={1300} bg={C.purple2} size={44} from="pop">😴 THEN SLEEP</Chip>

      {/* outro */}
      <Chip t={t} at={SAVE} b={stop} y={600} bg={C.pink} size={52} from="pop">📌 SAVE THIS</Chip>
      <Title t={t} at={ASK} b={stop} y={720} size={66} text="WHICH MISTAKE" hl={["MISTAKE"]} />
      <Title t={t} at={ASK + 0.15} b={stop} y={810} size={66} text="WERE YOU MAKING?" hl={["YOU"]} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowmist6/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
