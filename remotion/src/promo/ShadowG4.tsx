/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): Rockstar teasing GTA IV's 20th anniversary?
 * (Platypus IV ship in Millport, code 290428 = April 29 2028). Framed as a fan theory.
 * Classic Shadow edit: full-screen gameplay (GTA IV + GTA 6), small AI image cards pop over it, Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { G4_WORDS } from "./shadowG4Words";
import { BOUNCE, C, CL, Captions, Chip, CutFlash, F, G4, Gameplay, IN, ImgCard, SHADOW, STROKE, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const G4_DURATION = 35.6;
const SHOTS = [G4(0, 24), G4(4.63, 50), G4(8.73, 84), G4(10.55, 120), G4(13.35, 194), G4(16.07, 252), G4(18.69, 292), G4(21.5, 330), F(23.44, 256), G4(26.62, 410), G4(28.87, 440), F(30.95, 880), G4(32.95, 500)];
const PAGES = makePages(G4_WORDS);

const DIGITS: [string, number][] = [["2", 13.745], ["9", 14.036], ["0", 14.691], ["4", 15.03], ["2", 15.273], ["8", 15.418]];
const Digits: React.FC<{ t: number }> = ({ t }) => {
  if (t < 13.6 || t > 18.6) return null;
  const up = p(t, 16.07, 16.6);
  const y = interpolate(up, [0, 1], [1150, 560]);
  const sc = 1 + 0.25 * up;
  const o = vis(t, 13.6, 18.6);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", gap: 14, opacity: o, transform: `translateY(-50%) scale(${sc})` }}>
      {DIGITS.map(([d, at], i) => {
        const k = p(t, at, at + 0.3, BOUNCE);
        const lit = t > 16.07 && Math.floor((t - 16.07) * 8) % 6 === i;
        return (
          <div key={i} style={{ width: 118, height: 156, borderRadius: 18, background: lit ? C.yellow : "rgba(12,10,20,.92)", border: `5px solid ${t >= at ? C.yellow : "#555"}`, boxShadow: SHADOW, display: "flex", alignItems: "center", justifyContent: "center", perspective: 600 }}>
            <div style={{ transform: `rotateX(${(1 - k) * 90}deg)`, opacity: t >= at ? 1 : 0, ...T(110, { color: lit ? "#111" : C.yellow }) }}>{d}</div>
          </div>
        );
      })}
    </div>
  );
};
const Calendar: React.FC<{ t: number; at: number; b: number; x: number; label: string; year: string; color: string; from: number }> = ({ t, at, b, x, label, year, color, from }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.55, BOUNCE);
  return (
    <div style={{ position: "absolute", left: x - 190, top: 470, width: 380, opacity: v, perspective: 900 }}>
      <div style={{ transform: `rotateY(${(1 - k) * from}deg) scale(${0.6 + 0.4 * k}) rotate(${Math.sin((t - at) * 1.6) * 2}deg)`, borderRadius: 26, overflow: "hidden", background: "#fff", boxShadow: `0 0 0 6px #fff, 0 0 40px ${color}, ${SHADOW}` }}>
        <div style={{ background: color, padding: "14px 0 16px", textAlign: "center", ...T(34, { letterSpacing: 2 }) }}>{label}</div>
        <div style={{ textAlign: "center", padding: "10px 0 18px" }}>
          <div style={T(46, { color: "#444", letterSpacing: 6 })}>APRIL</div>
          <div style={T(150, { color: "#111", lineHeight: 0.95 })}>29</div>
          <div style={T(64, { color })}>{year}</div>
        </div>
      </div>
    </div>
  );
};
const YearsCounter: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, 21.5, 23.4);
  if (v <= 0) return null;
  const n = Math.round(20 * p(t, 21.6, 22.6));
  const k = pop(t, 21.5);
  const punch = t > 22.6 && t < 22.9 ? 1 + 0.12 * Math.sin((t - 22.6) / 0.3 * Math.PI) : 1;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1060, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: v, transform: `translateY(-50%) scale(${(0.5 + 0.5 * k) * punch})` }}>
      <div style={T(190, { color: C.yellow, textShadow: "0 10px 0 #7A2A00, 0 18px 34px rgba(0,0,0,.6)" })}>+{n}</div>
      <div style={T(84, { textShadow: STROKE, lineHeight: 0.95 })}>YEARS<br /><span style={{ fontSize: 44, color: C.yellow }}>EXACTLY</span></div>
    </div>
  );
};
const Poll: React.FC<{ t: number; at: number; b: number }> = ({ t, at, b }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1080, display: "flex", justifyContent: "center", gap: 30, opacity: v }}>
      {[["👍 YES", C.green], ["👎 NO", C.red]].map(([s, c], i) => <div key={i} style={{ padding: "16px 40px 20px", borderRadius: 26, background: c, boxShadow: `0 0 0 5px #fff, ${SHADOW}`, transform: `translateY(-50%) scale(${pop(t, at + 0.15 + i * 0.15)}) rotate(${(i ? 4 : -4) * Math.sin((t - at) * 3)}deg)`, ...T(60) }}>{s}</div>)}
    </div>
  );
};

export const ShadowG4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 32.95, tapT = 34.3;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.15, "pop", 0.08], [1.0, "whoosh", 0.08], [2.1, "impact", 0.11], [3.3, "pop", 0.08],
    [4.63, "whoosh", 0.1], [5.86, "pop", 0.08], [6.55, "impact", 0.1], [8.73, "pop", 0.08],
    [10.6, "riser", 0.06], [11.64, "pop", 0.08], ...DIGITS.map(([, a]) => [a, "tick", 0.13] as [number, string, number]),
    [16.65, "ding", 0.09], [18.69, "whoosh", 0.09], [19.42, "pop", 0.08], [21.5, "riser", 0.06], [22.6, "impact", 0.13], [22.69, "ding", 0.08],
    [23.44, "whoosh", 0.1], [24.2, "pop", 0.08], [25.85, "pop", 0.07],
    [26.62, "whoosh", 0.09], [26.75, "impact", 0.11], [27.89, "pop", 0.08], [29.38, "pop", 0.08],
    [31.2, "glitch", 0.1], [31.25, "impact", 0.12], [32.2, "pop", 0.08], [32.35, "pop", 0.07],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : G4_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((s) => s.at)} />

      {/* 0-4.6 hook */}
      <Title t={t} at={0.15} b={4.55} y={330} size={60} text="ROCKSTAR IS TEASING SOMETHING BIG?" hl={["BIG?"]} />
      <ImgCard t={t} a={1.0} b={4.6} src="shadowg4/city.png" top={470} w={860} mode="zoom" accent={C.orange}>
        <div style={{ position: "absolute", left: 24, top: 20, padding: "6px 18px 10px", borderRadius: 12, background: "rgba(0,0,0,.6)", ...T(34, { letterSpacing: 3 }) }}>LIBERTY CITY</div>
      </ImgCard>
      {t > 2.1 && t < 4.6 && (
        <div style={{ position: "absolute", left: 760, top: 910, opacity: vis(t, 2.1, 4.6), transform: `translate(-50%,-50%) scale(${pop(t, 2.1)}) rotate(${-10 + 4 * Math.sin(t * 3)}deg)`, width: 230, height: 230, borderRadius: "50%", background: C.yellow, border: "8px solid #fff", boxShadow: SHADOW, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={T(110, { color: "#111", lineHeight: 0.9 })}>20</div>
          <div style={T(30, { color: "#111", letterSpacing: 3 })}>YEARS</div>
        </div>
      )}
      <Chip t={t} at={3.3} b={4.55} y={1130} bg={C.purple} size={50}>GTA IV · 20TH ANNIVERSARY 🎂</Chip>

      {/* 4.63-16.07 the ship */}
      <ImgCard t={t} a={4.63} b={16.07} src="shadowg4/ship.png" top={400} mode="drop" accent={C.blue} zoomTo={{ at: 10.6, x: 0.72, y: 0.36, s: 2.0 }} />
      <Chip t={t} at={5.86} b={10.5} y={985} from="right">📍 MILLPORT · GTA 6</Chip>
      <Title t={t} at={6.55} b={10.5} y={1100} size={84} text="PLATYPUS IV" hl={["IV"]} />
      <Chip t={t} at={8.73} b={10.5} y={1225} bg={C.blue}>⚓ THE SHIP THAT BROUGHT NIKO</Chip>
      <Chip t={t} at={11.64} b={16.0} y={985} bg={C.purple}>🗽 "LIBERTY CITY" ON THE HULL</Chip>
      {t > 12.65 && t < 13.75 && <Chip t={t} at={12.65} b={13.6} y={1150} bg={C.red}>❓ + A STRANGE NUMBER</Chip>}
      <Digits t={t} />

      {/* 16.07-21.5 decode */}
      <Title t={t} at={16.65} b={18.6} y={800} size={92} text="= APRIL 29, 2028" hl={["2028"]} />
      <Chip t={t} at={17.0} b={18.6} y={950} bg="rgba(10,8,16,.9)" size={42}>29 · 04 · 28 → DAY · MONTH · YEAR</Chip>
      <Calendar t={t} at={19.42} b={23.4} x={305} label="GTA IV LAUNCH" year="2008" color={C.blue} from={80} />
      <Calendar t={t} at={18.75} b={23.4} x={775} label="SHIP CODE" year="2028" color={C.pink} from={-80} />
      {t > 20.0 && t < 21.5 && <div style={{ position: "absolute", left: 0, right: 0, top: 1000, textAlign: "center", opacity: vis(t, 20.0, 21.5), transform: `translateX(${Math.sin(t * 8) * 10}px)`, ...T(120, { color: C.yellow, textShadow: STROKE }) }}>→</div>}
      <YearsCounter t={t} />
      <Chip t={t} at={22.69} b={23.4} y={1235} bg={C.purple} size={44}>🎂 GTA IV'S 20TH ANNIVERSARY</Chip>

      {/* 23.44-26.6 Street Trash III */}
      <ImgCard t={t} a={23.44} b={26.6} src="shadowg4/arcade.png" top={400} mode="swing" accent={C.pink} />
      <Chip t={t} at={23.53} b={26.55} y={985} bg={C.purple} from="right">🗽 LIBERTY CITY IN GTA 6 TOO</Chip>
      <Title t={t} at={24.2} b={26.55} y={1105} size={78} text="STREET TRASH III" hl={["III"]} />
      <Chip t={t} at={25.85} b={26.55} y={1225}>🕹️ ARCADE MINIGAME</Chip>

      {/* 26.62-32.9 fan theory */}
      <ImgCard t={t} a={26.62} b={32.9} src="shadowg4/city.png" top={430} mode="unfold" accent={C.yellow} zoomTo={{ at: 26.7, x: 0.55, y: 0.4, s: 1.25 }} />
      <Stamp t={t} at={26.75} b={30.9} y={400} text="FAN THEORY" color={C.yellow} size={66} rot={-5} />
      <Chip t={t} at={27.89} b={30.9} y={1015} bg={C.blue} size={52}>🔁 GTA IV REMAKE?</Chip>
      <Chip t={t} at={29.38} b={30.9} y={1130} bg={C.pink} size={52} from="right">🗽 LIBERTY CITY DLC?</Chip>
      <Stamp t={t} at={31.2} b={32.9} y={690} text="NOT CONFIRMED" color={C.red} size={84} />
      <Title t={t} at={32.07} b={32.9} y={960} size={58} text="WOULD YOU PLAY IT?" />
      <Poll t={t} at={32.15} b={32.9} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={32.9} />
      <Audio src={staticFile("shadowg4/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
