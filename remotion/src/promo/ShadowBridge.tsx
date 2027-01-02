/**
 * Shadow GTA Plays — Reel #38 (1080x1920, 30 fps): giant stone creature under the Flamingo Island bridge (scan it +
 * the magazine beside it = tattoo). Player-reported.
 * Pictures = the owner's post: the two creature photos cropped on their own (no header, no map arrow, no handles).
 * New bits: slow cinematic pan with a rumble shake, phone camera frame with a circular scan ring, flipping magazine
 * card, ink-splash TATTOO UNLOCKED badge.
 * Mike VO (1.0x). Background music is mixed in after the render (see CLAUDE.md).
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BRIDGE_WORDS } from "./shadowBridgeWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, SHADOW, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const BRIDGE_DURATION = 31.0;
const SRC = [120, 280, 30, 210, 340, 90, 250, 160, 60, 300];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.2, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(BRIDGE_WORDS);
const LOC = 5.76, SEE = 9.04, SCAN = 13.84, MAG = 15.64, SCANMAG = 18.72, TAT = 20.48, REP = 21.6, SAVE = 24.64, ASK = 25.6, END = 28.16;

export const ShadowBridge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.035] as [number, string, number]),
    [0.1, "swish_long", 0.08], [0.4, "boom", 0.06], [LOC, "swish_short", 0.07], [SEE + 0.7, "impact", 0.06],
    [SCAN, "swish_short", 0.07], [SCAN + 0.4, "glitch", 0.04], [SCAN + 1.3, "ding", 0.07], [MAG, "swish_short", 0.07],
    [SCANMAG, "glitch", 0.04], [TAT, "boom", 0.06], [TAT + 0.1, "ding", 0.08], [REP, "impact", 0.06],
    [SAVE, "pop", 0.08], [ASK, "pop", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const rumble = (a: number) => (t > a && t < a + 0.6 ? Math.sin((t - a) * 70) * 10 * (1 - (t - a) / 0.6) : 0);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : BRIDGE_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook + wide pan card (hook → scan) */}
      <Title t={t} at={0.05} b={LOC} y={300} size={70} text="GIANT CREATURE" hl={["GIANT"]} />
      <Title t={t} at={1.7} b={LOC} y={395} size={62} text="UNDER A BRIDGE 😱" hl={["BRIDGE"]} />
      <Chip t={t} at={4.2} b={LOC} y={1150} bg={C.pink} size={46} from="pop">🎁 FREE TATTOO</Chip>
      {(() => {
        const v = vis(t, 0.3, SCAN, 0.2);
        if (v <= 0) return null;
        const k = p(t, 0.3, 0.8, BOUNCE);
        const pan = p(t, 0.3, SCAN);
        const W = 940, H = 560;
        return <div style={{ position: "absolute", left: 70, top: 540, width: W, height: H, borderRadius: 26, overflow: "hidden", border: "6px solid #fff", boxShadow: SHADOW, opacity: v, transform: `scale(${k}) translate(${rumble(0.4) + rumble(SEE + 0.7)}px, ${rumble(0.45)}px)` }}>
          <Img src={staticFile("shadowbridge/b1.png")} style={{ position: "absolute", height: H, width: H * 2.727, left: -pan * (H * 2.727 - W), top: 0 }} />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 120, background: "linear-gradient(0deg, rgba(0,0,0,.6), transparent)" }} />
        </div>;
      })()}
      <Chip t={t} at={LOC} b={SCAN} y={440} bg={C.ink} size={42} from="left">📍 VICE BEACH</Chip>
      <Chip t={t} at={7.5} b={SCAN} y={1150} bg={C.blue} size={44} from="pop">🌉 UNDER THE FLAMINGO ISLAND BRIDGE</Chip>
      <Chip t={t} at={SEE + 0.7} b={SCAN} y={1250} bg={C.orange} size={42} from="pop">🗿 STONE GIANT IN THE SAND</Chip>

      {/* phone scan */}
      {(() => {
        const v = vis(t, SCAN, MAG, 0.2);
        if (v <= 0) return null;
        const up = p(t, SCAN, SCAN + 0.45, BOUNCE);
        const ring = p(t, SCAN + 0.4, SCAN + 1.3);
        const done = t >= SCAN + 1.3;
        return <div style={{ position: "absolute", left: 250, top: 470, width: 580, height: 900, borderRadius: 60, background: "#0c0c12", border: "10px solid #2a2a35", boxShadow: SHADOW, opacity: v, transform: `translateY(${(1 - up) * 1200}px)` }}>
          <div style={{ position: "absolute", left: 20, right: 20, top: 60, bottom: 90, borderRadius: 30, overflow: "hidden" }}>
            <Img src={staticFile("shadowbridge/b2.png")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1 + 0.08 * ring})` }} />
            <svg width="540" height="750" style={{ position: "absolute", left: 0, top: 0 }}>
              <circle cx="270" cy="375" r="150" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="12" />
              <circle cx="270" cy="375" r="150" fill="none" stroke={done ? "#5cff8d" : C.pink} strokeWidth="12" strokeDasharray={`${ring * 942} 942`} transform="rotate(-90 270 375)" strokeLinecap="round" />
            </svg>
            <div style={{ position: "absolute", left: 0, right: 0, top: 350, textAlign: "center", ...T(44) }}>{done ? "✅" : `${Math.round(ring * 100)}%`}</div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 16, textAlign: "center", ...T(28, { textShadow: "none" }) }}>📷 SCANNING...</div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 20, textAlign: "center", ...T(34, { color: done ? "#5cff8d" : "#fff", textShadow: "none" }) }}>{done ? "GIANT SCANNED" : "HOLD STEADY"}</div>
        </div>;
      })()}
      <Title t={t} at={SCAN} b={MAG} y={330} size={62} text="STEP 1: SCAN IT" hl={["1:"]} />

      {/* magazine */}
      <Title t={t} at={MAG} b={TAT} y={330} size={62} text="STEP 2: THE MAGAZINE" hl={["2:"]} />
      {(() => {
        const v = vis(t, MAG, TAT, 0.2);
        if (v <= 0) return null;
        const flip = p(t, MAG, MAG + 0.6, BOUNCE);
        const sc = t >= SCANMAG ? p(t, SCANMAG, SCANMAG + 0.9) : 0;
        return <div style={{ position: "absolute", left: 290, top: 520, width: 500, height: 660, opacity: v, transform: `perspective(1200px) rotateY(${(1 - flip) * 180}deg) rotate(-4deg)` }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 18, background: "linear-gradient(160deg, #ff3e9a, #7a2bff)", border: "6px solid #fff", boxShadow: SHADOW, overflow: "hidden", padding: 30 }}>
            <div style={{ ...T(58) }}>VICE</div>
            <div style={{ ...T(30, { color: C.yellow }) }}>INK ISSUE</div>
            <div style={{ fontSize: 240, textAlign: "center", marginTop: 40 }}>📰</div>
            <div style={{ ...T(30), textAlign: "center" }}>ON THE GROUND</div>
            {sc > 0 && sc < 1 && <div style={{ position: "absolute", left: 0, right: 0, top: `${sc * 100}%`, height: 10, background: "#5cff8d", boxShadow: "0 0 30px 10px #5cff8d" }} />}
          </div>
          {t >= SCANMAG + 0.9 && <div style={{ position: "absolute", right: -40, top: -30, padding: "10px 20px", borderRadius: 16, background: "#12b85a", transform: `rotate(8deg) scale(${pop(t, SCANMAG + 0.9)})`, ...T(34, { textShadow: "none" }) }}>✅ SCANNED</div>}
        </div>;
      })()}

      {/* tattoo unlocked */}
      {(() => {
        const v = vis(t, TAT, SAVE, 0.2);
        if (v <= 0) return null;
        const k = p(t, TAT, TAT + 0.5, BOUNCE);
        return <>
          {Array.from({ length: 9 }).map((_, i) => {
            const a = (i / 9) * Math.PI * 2, d = 330 * p(t, TAT, TAT + 0.5);
            return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * d - 30, top: 800 + Math.sin(a) * d - 30, width: 60 - (i % 3) * 14, height: 60 - (i % 3) * 14, borderRadius: 40, background: "#111", border: `4px solid ${C.pink}`, opacity: v * (t < REP ? 1 : 0) }} />;
          })}
          {t < REP && <div style={{ position: "absolute", left: 110, top: 620, width: 860, height: 360, borderRadius: 30, background: "#0e0a14", border: `7px dashed ${C.pink}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: v, transform: `scale(${k}) rotate(-3deg)`, boxShadow: `0 0 50px ${C.pink}` }}>
            <div style={{ fontSize: 120 }}>🖋️</div>
            <div style={{ ...T(60), textAlign: "center", whiteSpace: "nowrap" }}>TATTOO <span style={{ color: C.pink }}>UNLOCKED</span></div>
          </div>}
        </>;
      })()}

      <Stamp t={t} at={REP} b={SAVE} y={700} text="PLAYER-REPORTED" color={C.orange} size={74} rot={-6} />
      <Chip t={t} at={REP + 0.9} b={SAVE} y={880} size={44} from="pop">🔍 CHECK IT YOURSELF</Chip>
      <Chip t={t} at={SAVE} b={stop} y={600} bg={C.pink} size={52} from="pop">📌 SAVE THIS</Chip>
      <Title t={t} at={ASK} b={stop} y={720} size={54} text="WOULD YOU WALK PAST" hl={["WALK"]} />
      <Title t={t} at={ASK + 0.15} b={stop} y={810} size={62} text="THIS AT NIGHT? 🌙" hl={["NIGHT?"]} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowbridge/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
