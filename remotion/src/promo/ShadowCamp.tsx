/**
 * Shadow GTA Plays — Reel #37 (1080x1920, 30 fps): hidden campfire that buffs all 3 stats + free garage (player-reported).
 * Pictures = the owner's post: campfire chairs, map and garage cropped on their own (no header, no overlay labels,
 * no buff HUD text, no page handles).
 * New bits: flickering fire glow + rising embers, 3 stat bars that fill to BUFFED, pulsing map pin with a compass,
 * swinging FREE price tag on the garage.
 * Mike VO (1.0x). Background music is mixed in after the render (see CLAUDE.md).
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CAMP_WORDS } from "./shadowCampWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, ImgCard, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const CAMP_DURATION = 28.0;
const S = (x: number) => x;
const SRC = [260, 70, 200, 330, 140, 20, 290, 110, 180];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.2, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(CAMP_WORDS);
const LOC = S(4.88), CH = S(8.72), SIT = S(12.24), GAR = S(16.4), REP = S(19.28), SAVE = S(22.16), ASK = S(23.52), END = S(25.28);
const STATS: [string, string, number][] = [["❤️ HEALTH", C.red, S(13.2)], ["⚡ STAMINA", C.yellow, S(13.76)], ["🎯 FOCUS", C.purple2, S(14.64)]];

const Embers: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b, 0.3);
  if (v <= 0) return null;
  return <>{Array.from({ length: 18 }).map((_, i) => {
    const sp = 0.25 + (i % 5) * 0.07, ph = (t * sp + i * 0.137) % 1;
    return <div key={i} style={{ position: "absolute", left: 120 + ((i * 197) % 840) + Math.sin(t * 2 + i) * 30, top: 1480 - ph * 1100, width: 10, height: 10, borderRadius: 5, background: i % 3 ? "#ffb347" : "#ff5e3a", boxShadow: "0 0 14px #ff8c2a", opacity: v * (1 - ph) }} />;
  })}</>;
};

export const ShadowCamp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const glow = 0.5 + 0.5 * Math.sin(t * 9) * Math.sin(t * 5.3);
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.035] as [number, string, number]),
    [0.1, "swish_long", 0.08], [S(2.24), "impact", 0.05], [LOC, "swish_short", 0.07], [CH, "swish_short", 0.07],
    ...STATS.map(([, , at]) => [at, "ding", 0.07] as [number, string, number]), [GAR, "swish_short", 0.07], [GAR + 0.5, "pop", 0.07],
    [REP, "impact", 0.06], [SAVE, "pop", 0.08], [ASK, "pop", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : CAMP_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      {t < SAVE && <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 85%, rgba(255,120,30,${0.18 + 0.12 * glow}), transparent 60%)` }} />}
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />
      <Embers t={t} a={0} b={SAVE} />

      {/* hook */}
      <Title t={t} at={0.05} b={LOC} y={300} size={70} text="HIDDEN CAMPFIRE" hl={["CAMPFIRE"]} />
      <Title t={t} at={S(2.24)} b={LOC} y={395} size={50} text="ALL 3 STATS BUFFED" hl={["BUFFED"]} />
      {(() => {
        const v = vis(t, 0.2, LOC, 0.2);
        if (v <= 0) return null;
        return <div style={{ position: "absolute", left: 0, right: 0, top: 620, textAlign: "center", fontSize: 330, opacity: v, transform: `scale(${pop(t, 0.2) * (1 + 0.05 * glow)})`, filter: `drop-shadow(0 0 ${30 + 30 * glow}px #ff8c2a)` }}>🔥</div>;
      })()}
      <Chip t={t} at={S(3.0)} b={LOC} y={1080} bg={C.orange} size={46} from="pop">❤️ ⚡ 🎯 + FREE GARAGE</Chip>

      {/* location */}
      <Chip t={t} at={LOC} b={CH} y={440} bg={C.ink} size={42} from="left">📍 NORTH OF MOREAU · THE COAST</Chip>
      <ImgCard t={t} a={LOC + 0.1} b={CH} src="shadowcamp/map.png" top={560} w={800} ratio={1.163} accent={C.green} mode="unfold" />
      {(() => {
        const v = vis(t, LOC + 0.5, CH, 0.2);
        if (v <= 0) return null;
        return <div style={{ position: "absolute", left: 800, top: 500, width: 150, height: 150, borderRadius: 75, background: "rgba(10,8,16,.9)", border: "5px solid #fff", opacity: v, transform: `scale(${pop(t, LOC + 0.5)})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ ...T(40, { color: C.red }), transform: `rotate(${Math.sin(t * 3) * 25}deg)` }}>▲<div style={{ ...T(28), marginTop: -6 }}>N</div></div>
        </div>;
      })()}
      <Chip t={t} at={S(7.2)} b={CH} y={1560 - 140} bg={C.blue} size={40} from="pop">🏝️ FACING SAINT ATTAWAY ISLANDS</Chip>

      {/* chairs + stats */}
      <Chip t={t} at={CH} b={GAR} y={440} bg={C.ink} size={42} from="right">🪑 FIRE PIT + WOODEN CHAIRS</Chip>
      <ImgCard t={t} a={CH + 0.1} b={GAR} src="shadowcamp/chairs.png" top={540} w={700} ratio={1.248} accent={C.orange} mode="drop" />
      {STATS.map(([label, col, at], i) => {
        const v = vis(t, SIT, GAR, 0.2);
        if (v <= 0) return null;
        const fill = p(t, at - 0.3, at + 0.5);
        return <div key={i} style={{ position: "absolute", left: 110, right: 110, top: 1130 + i * 95, height: 76, opacity: v * (t > SIT ? 1 : 0), transform: `translateX(${(1 - p(t, SIT + i * 0.12, SIT + i * 0.12 + 0.4, BOUNCE)) * -900}px)` }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 38, background: "rgba(10,8,16,.88)", border: `4px solid ${col}` }} />
          <div style={{ position: "absolute", left: 6, top: 6, bottom: 6, width: `calc(${fill * 100}% - 12px)`, borderRadius: 32, background: col, opacity: 0.85 }} />
          <div style={{ position: "absolute", left: 30, top: 0, bottom: 0, display: "flex", alignItems: "center", ...T(38) }}>{label}</div>
          {t >= at + 0.5 && <div style={{ position: "absolute", right: 26, top: 0, bottom: 0, display: "flex", alignItems: "center", transform: `scale(${pop(t, at + 0.5)})`, ...T(36) }}>BUFFED ✅</div>}
        </div>;
      })}

      {/* garage */}
      <Chip t={t} at={GAR} b={REP} y={440} bg={C.ink} size={42} from="left">🏚️ RIGHT NEXT TO IT</Chip>
      <ImgCard t={t} a={GAR + 0.1} b={REP} src="shadowcamp/garage.png" top={560} w={880} ratio={1.664} accent={C.green} mode="zoom" />
      {(() => {
        const v = vis(t, GAR + 0.5, REP, 0.2);
        if (v <= 0) return null;
        return <div style={{ position: "absolute", left: 640, top: 500, transformOrigin: "50% 0%", transform: `rotate(${Math.sin((t - GAR) * 4) * 14 * Math.exp(-(t - GAR) * 0.4)}deg) scale(${pop(t, GAR + 0.5)})`, opacity: v }}>
          <div style={{ width: 4, height: 50, background: "#ddd", margin: "0 auto" }} />
          <div style={{ padding: "16px 34px", borderRadius: 18, background: "#2bd46a", border: "5px solid #fff", ...T(64, { textShadow: "none" }) }}>FREE</div>
        </div>;
      })()}
      <Chip t={t} at={S(17.6)} b={REP} y={1150} bg={C.green} size={46} from="pop">🚗 USE THE GARAGE FOR FREE</Chip>

      {/* outro */}
      <Stamp t={t} at={REP} b={SAVE} y={700} text="PLAYER-REPORTED" color={C.orange} size={74} rot={-6} />
      <Chip t={t} at={REP + 0.8} b={SAVE} y={880} size={44} from="pop">🔍 CHECK IT YOURSELF</Chip>
      <Chip t={t} at={SAVE} b={stop} y={600} bg={C.pink} size={52} from="pop">📌 SAVE THIS LOCATION</Chip>
      <Title t={t} at={ASK} b={stop} y={720} size={66} text="WOULD YOU" hl={["YOU"]} />
      <Title t={t} at={ASK + 0.15} b={stop} y={810} size={66} text="LIVE OUT HERE? 🌲" hl={["HERE?"]} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowcamp/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
