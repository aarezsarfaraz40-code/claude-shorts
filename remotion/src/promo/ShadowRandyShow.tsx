/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 15 of Randy's 16 cars in one showroom (Status Auto Imports, Bayside).
 * Pictures = the owner's post: showroom, sign and map cropped on their own (no header / labels / handles).
 * New bits: 16-car checklist grid that lights up 15, round sign badge, 3-step flow with a mini animation per step
 * (phone scan line, key copy, truck slide), progress bar to 15/16.
 * Mike VO (1.0x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RSHOW_WORDS } from "./shadowRandyShowWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, ImgCard, SHADOW, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const RSHOW_DURATION = 33.8;
const S = (x: number) => x / 1.0;
const SRC = [160, 70, 230, 14, 288, 196, 96, 250, 132, 310, 40];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.1, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(RSHOW_WORDS);
const HEAD = S(5.6), MAP = S(7.96), WALK = S(10.24), HOW = S(13.44), DO = S(21.84), REP = S(25.48), SAVE = S(27.84), ASK = S(29.76), END = S(31.04);
const STEPS: [number, string, string, string][] = [
  [S(14.68), "1", "SCAN WITH WINK", "📱"],
  [S(17.24), "2", "CLONE THE KEY", "🔑"],
  [S(19.4), "3", "DELIVER TO RANDY", "🚚"],
];

/** 16 car slots, 15 light up */
const Grid: React.FC<{ t: number; a: number; b: number; y: number; lit: number }> = ({ t, a, b, y, lit }) => {
  const v = vis(t, a, b, 0.2);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 150, right: 150, top: y, display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 12, opacity: v }}>
      {Array.from({ length: 16 }).map((_, i) => {
        const on = i < 15 && t > lit + i * 0.07;
        return <div key={i} style={{ height: 80, borderRadius: 14, background: on ? "rgba(47,191,91,.9)" : "rgba(10,8,16,.85)", border: `3px solid ${on ? "#fff" : i === 15 ? C.red : "#555"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, transform: `scale(${pop(t, a + i * 0.03)})`, boxShadow: on ? `0 0 14px ${C.green}` : "none" }}>{i === 15 ? "❔" : "🚗"}</div>;
      })}
    </div>
  );
};

/** one step of the flow with a tiny animation */
const Step: React.FC<{ t: number; s: [number, string, string, string]; i: number; b: number; y: number }> = ({ t, s, i, b, y }) => {
  const [at, n, txt, icon] = s;
  const v = vis(t, at, b, 0.2);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.35, BOUNCE);
  const active = i === STEPS.filter((x) => t >= x[0]).length - 1;
  const ph = (t - at) % 1.2;
  let gag: React.ReactNode = null;
  if (i === 0) gag = <div style={{ position: "absolute", left: 30, right: 30, top: 18 + (ph / 1.2) * 90, height: 5, background: C.blue, boxShadow: `0 0 14px ${C.blue}` }} />;
  if (i === 1) gag = <div style={{ position: "absolute", left: 62 + Math.min(1, ph) * 30, top: 30, fontSize: 56, opacity: 0.6 }}>🔑</div>;
  if (i === 2) gag = <div style={{ position: "absolute", left: 10 + (ph / 1.2) * 80, top: 28, fontSize: 56 }}>🚚</div>;
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: y, height: 150, display: "flex", alignItems: "center", gap: 26, padding: "0 26px", borderRadius: 26, background: "rgba(10,8,16,.92)", border: `5px solid ${active ? C.yellow : "#555"}`, boxShadow: active ? `0 0 26px ${C.yellow}` : SHADOW, opacity: v, transform: `translateX(${(1 - k) * (i % 2 ? 1100 : -1100)}px)` }}>
      <div style={{ width: 90, height: 90, borderRadius: "50%", background: C.yellow, display: "flex", alignItems: "center", justifyContent: "center", flex: "none", ...T(56, { color: "#111", textShadow: "none" }) }}>{n}</div>
      <div style={{ position: "relative", width: 150, height: 120, borderRadius: 18, background: "#1b1b24", overflow: "hidden", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {i === 0 ? <div style={{ fontSize: 64 }}>{icon}</div> : i === 1 ? <div style={{ position: "absolute", left: 30, top: 30, fontSize: 56 }}>🔑</div> : null}
        {gag}
      </div>
      <div style={{ ...T(50) }}>{txt}</div>
      {t > at + 0.8 && <div style={{ marginLeft: "auto", fontSize: 60, transform: `scale(${pop(t, at + 0.8)})` }}>✅</div>}
    </div>
  );
};

export const ShadowRandyShow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.05] as [number, string, number]),
    [0.1, "swish_long", 0.08], ...Array.from({ length: 15 }).map((_, i) => [S(3.12) + i * 0.07, "tick", 0.05] as [number, string, number]), [S(4.72), "impact", 0.05],
    [HEAD, "pop", 0.07], [MAP, "swish_short", 0.07], [MAP + 0.6, "ding", 0.06], [WALK, "whoosh", 0.07],
    ...STEPS.map(([a]) => [a, "pop", 0.07] as [number, string, number]), ...STEPS.map(([a]) => [a + 0.8, "ding", 0.06] as [number, string, number]),
    [DO, "riser", 0.05], [DO + 1.5, "bell", 0.07], [REP, "impact", 0.06], [SAVE, "pop", 0.08], [ASK, "pop", 0.07],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const ring = ((t - MAP) * 1.3) % 1;
  const bar = p(t, DO, DO + 1.5);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : RSHOW_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.05} b={HEAD} y={300} size={62} text="15 OF RANDY'S 16 CARS" hl={["16"]} />
      <Title t={t} at={S(4.28)} b={HEAD} y={395} size={64} text="IN ONE SHOWROOM" hl={["ONE"]} />
      <ImgCard t={t} a={0.3} b={HEAD} src="shadowrandyshow/show.png" top={520} w={920} ratio={1.964} accent={C.red} mode="flip" />
      <Grid t={t} a={S(2.92)} b={HEAD} y={1030} lit={S(3.12)} />

      {/* place */}
      {(() => {
        const v = vis(t, HEAD, MAP, 0.2);
        if (v <= 0) return null;
        const k = p(t, HEAD, HEAD + 0.5, BOUNCE);
        return <div style={{ position: "absolute", left: 290, top: 380, width: 500, height: 500, borderRadius: "50%", overflow: "hidden", border: "10px solid #fff", boxShadow: `0 0 40px ${C.blue}, ${SHADOW}`, opacity: v, transform: `scale(${k}) rotate(${(1 - k) * -90}deg)` }}><Img src={staticFile("shadowrandyshow/sign.png")} style={{ width: "100%", height: "100%", transform: "scale(1.12)" }} /></div>;
      })()}
      <Chip t={t} at={S(6.04)} b={MAP} y={940} bg={C.blue} size={46} from="pop">📍 STATUS AUTO IMPORTS · BAYSIDE</Chip>

      {/* map */}
      <ImgCard t={t} a={MAP} b={WALK} src="shadowrandyshow/map.png" top={420} w={980} ratio={3.638} accent={C.blue} mode="unfold" />
      {t > MAP + 0.5 && t < WALK && <div style={{ position: "absolute", left: 50 + 980 * 0.436 - (30 + 70 * ring), top: 420 + (980 / 3.638) * 0.63 - (30 + 70 * ring), width: 60 + 140 * ring, height: 60 + 140 * ring, borderRadius: "50%", border: `6px solid ${C.yellow}`, opacity: 1 - ring }} />}
      <Chip t={t} at={S(9.16)} b={WALK} y={780} size={46} from="left">🧭 EAST OF LA PERLE</Chip>

      {/* inside */}
      <ImgCard t={t} a={WALK} b={HOW} src="shadowrandyshow/show.png" top={400} w={940} ratio={1.964} accent={C.yellow} mode="zoom" />
      <Chip t={t} at={S(11.52)} b={HOW} y={930} bg={C.yellow} size={46} from="pop"><span style={{ color: "#111" }}>📋 THE WHOLE FLOOR = RANDY'S LIST</span></Chip>

      {/* steps */}
      <Title t={t} at={HOW} b={DO} y={360} size={70} text="HOW IT WORKS 👇" hl={["WORKS"]} />
      {STEPS.map((s, i) => <Step key={i} t={t} s={s} i={i} b={DO} y={480 + i * 190} />)}

      {/* progress */}
      {(() => {
        const v = vis(t, DO, REP, 0.2);
        if (v <= 0) return null;
        return (
          <div style={{ position: "absolute", left: 90, right: 90, top: 520, opacity: v, transform: `scale(${pop(t, DO)})` }}>
            <div style={{ ...T(56), textAlign: "center", marginBottom: 20 }}>📋 RANDY'S LIST</div>
            <div style={{ height: 80, borderRadius: 40, background: "rgba(10,8,16,.9)", border: "5px solid #fff", overflow: "hidden", boxShadow: SHADOW }}>
              <div style={{ width: `${(15 / 16) * 100 * bar}%`, height: "100%", background: `linear-gradient(90deg, ${C.green}, #8ce99a)` }} />
            </div>
            <div style={{ ...T(110, { color: "#8ce99a" }), textAlign: "center", marginTop: 16 }}>{Math.round(15 * bar)}/16</div>
            <div style={{ ...T(44), textAlign: "center" }}>IN ONE PLACE ✅</div>
          </div>
        );
      })()}

      {/* outro */}
      <Stamp t={t} at={REP} b={SAVE} y={720} text="PLAYER-REPORTED" color={C.orange} size={76} rot={-6} />
      <Chip t={t} at={S(26.8)} b={SAVE} y={900} size={44} from="pop">🔍 CHECK IT YOURSELF</Chip>
      <Chip t={t} at={SAVE} b={stop} y={600} bg={C.pink} size={52} from="pop">📍 SAVE THIS LOCATION</Chip>
      <Title t={t} at={ASK} b={stop} y={740} size={64} text="HOW MANY HAVE YOU DELIVERED? 👇" hl={["DELIVERED?"]} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowrandyshow/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
