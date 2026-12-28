/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): secret high-value abandoned house in Key Lento, garage code (player-reported).
 * Pictures = the owner's post: house, map and keypad cropped on their own (no header / labels / handles).
 * New bits: padlock that shakes and pops open on "unlocks", map ring pulse on the spot, keypad readout typing the
 * code on Mike's digits + ACCESS GRANTED, garage door that rolls up to reveal glowing loot.
 * Mike VO (1.0x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ABHOUSE_WORDS } from "./shadowAbHouseWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, ImgCard, SHADOW, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const ABHOUSE_DURATION = 30.1;
const S = (x: number) => x / 1.0;
const SRC = [92, 186, 22, 280, 128, 214, 58, 300, 168, 76];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.1, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(ABHOUSE_WORDS);
const UNLOCK = S(6.08), MAP = S(8.08), FIND = S(9.44), HYD = S(11.76), KEY = S(13.2), OPEN = S(18.8), REP = S(22.16), SAVE = S(25.08), TELL = S(26.24), END = S(27.36);
const CODE = "092319", DIG = [16.0, 16.533, 17.0, 17.2, 17.8, 18.12].map(S);

/** padlock that shakes then opens */
const Lock: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b, 0.2);
  if (v <= 0) return null;
  const open = t > at + 0.7;
  const shake = !open ? Math.sin((t - at) * 60) * 8 : 0;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, opacity: v }}>
      <div style={{ fontSize: 120, transform: `scale(${open ? pop(t, at + 0.7) : pop(t, at)}) rotate(${shake}deg)` }}>{open ? "🔓" : "🔒"}</div>
      <div style={{ padding: "10px 26px 14px", borderRadius: 18, background: open ? C.green : "rgba(10,8,16,.92)", boxShadow: SHADOW, transform: `scale(${pop(t, at + 0.2)})`, ...T(46) }}>UNLOCKS IN CHAPTER 3</div>
    </div>
  );
};

/** keypad readout */
const Readout: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const v = vis(t, a, b, 0.2);
  if (v <= 0) return null;
  const ok = t > DIG[5] + 0.3;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", gap: 16, opacity: v, transform: `scale(${pop(t, a)})` }}>
      <div style={{ display: "flex", gap: 10, padding: "16px 20px", borderRadius: 22, background: "#0b130e", border: `6px solid ${ok ? C.green : "#555"}`, boxShadow: `0 0 ${ok ? 40 : 8}px ${ok ? C.green : "#000"}, ${SHADOW}` }}>
        {CODE.split("").map((d, j) => {
          const on = t >= DIG[j];
          return <div key={j} style={{ width: 104, height: 132, borderRadius: 14, background: on ? "#10291a" : "#151515", border: `4px solid ${on ? "#5cff8d" : "#333"}`, display: "flex", alignItems: "center", justifyContent: "center", ...T(96, { color: "#5cff8d", textShadow: on ? "0 0 16px #5cff8d" : "none" }) }}><span style={{ transform: `scale(${on ? pop(t, DIG[j]) : 0})` }}>{d}</span></div>;
        })}
      </div>
      <div style={{ height: 70 }}>{ok && <div style={{ padding: "6px 28px 10px", borderRadius: 40, background: C.green, boxShadow: `0 0 0 4px #fff, ${SHADOW}`, transform: `scale(${pop(t, DIG[5] + 0.3)})`, ...T(42) }}>✅ ACCESS GRANTED</div>}</div>
    </div>
  );
};

/** garage door rolls up over glowing loot */
const Garage: React.FC<{ t: number; a: number; b: number; top: number }> = ({ t, a, b, top }) => {
  const v = vis(t, a, b, 0.2);
  if (v <= 0) return null;
  const w = 820, h = 520;
  const k = p(t, a + 0.2, a + 1.3);
  const glow = 0.6 + 0.4 * Math.sin(t * 6);
  return (
    <div style={{ position: "absolute", left: (1080 - w) / 2, top, width: w, height: h, opacity: v, transform: `scale(${pop(t, a)})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 24, overflow: "hidden", border: "10px solid #3a3f45", boxShadow: SHADOW, background: `radial-gradient(circle at 50% 70%, rgba(255,212,59,${glow}), #1a1405 70%)` }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 40, display: "flex", justifyContent: "center", gap: 20, fontSize: 110, transform: `translateY(${(1 - k) * 60}px)` }}><span>💰</span><span>💎</span><span>💵</span></div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h * (1 - k), background: "repeating-linear-gradient(180deg,#a7adb4 0 44px,#727980 44px 52px)", boxShadow: "0 12px 24px rgba(0,0,0,.6)" }} />
      </div>
      <div style={{ position: "absolute", left: -12, top: -28, padding: "4px 16px 8px", borderRadius: 12, background: C.yellow, ...T(30, { color: "#111", textShadow: "none" }) }}>🚪 GARAGE OPENS</div>
    </div>
  );
};

export const ShadowAbHouse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.05] as [number, string, number]),
    [0.1, "swish_long", 0.08], [0.6, "boom", 0.05], [UNLOCK, "glitch", 0.04], [UNLOCK + 0.7, "ding", 0.08],
    [MAP, "pop", 0.07], [MAP + 0.6, "ding", 0.05], [FIND, "swish_short", 0.07], [HYD, "pop", 0.06], [KEY, "whoosh", 0.07],
    ...DIG.map((d) => [d, "tick", 0.11] as [number, string, number]), [DIG[5] + 0.3, "bell", 0.07],
    [OPEN, "riser", 0.05], [OPEN + 1.3, "impact", 0.06], [REP, "impact", 0.06], [SAVE, "pop", 0.08], [TELL, "pop", 0.07],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const ring = ((t - MAP) * 1.3) % 1;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : ABHOUSE_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.05} b={MAP} y={300} size={58} text="SECRET HIGH-VALUE" hl={["HIGH-VALUE"]} />
      <Title t={t} at={S(1.72)} b={MAP} y={390} size={70} text="ABANDONED HOUSE" hl={["ABANDONED"]} />
      <ImgCard t={t} a={0.4} b={MAP} src="shadowabhouse/h1.png" top={540} w={940} ratio={2.33} accent={C.yellow} mode="flip" />
      <Chip t={t} at={S(3.92)} b={UNLOCK} y={1000} bg={C.pink} size={44} from="pop">🚶 MOST PLAYERS WALK RIGHT PAST IT</Chip>
      <Lock t={t} at={UNLOCK} b={MAP} y={980} />

      {/* map */}
      <ImgCard t={t} a={MAP} b={FIND} src="shadowabhouse/map.png" top={380} w={800} ratio={1.322} accent={C.blue} mode="drop" />
      {t > MAP + 0.5 && t < FIND && <div style={{ position: "absolute", left: 140 + 800 * 0.71 - (30 + 80 * ring), top: 380 + 605 * 0.28 - (30 + 80 * ring), width: 60 + 160 * ring, height: 60 + 160 * ring, borderRadius: "50%", border: `6px solid ${C.yellow}`, opacity: 1 - ring }} />}
      <Chip t={t} at={S(8.4)} b={FIND} y={1060} bg={C.blue} size={52} from="left">📍 KEY LENTO</Chip>

      {/* the house */}
      <ImgCard t={t} a={FIND} b={KEY} src="shadowabhouse/h1.png" top={380} w={940} ratio={2.33} accent={C.green} mode="zoom" />
      <Chip t={t} at={S(9.92)} b={KEY} y={860} size={44} from="left">🏠 STILT HOUSE BY THE WATER</Chip>
      <Chip t={t} at={HYD} b={KEY} y={970} bg={C.green} size={44} from="right">🧯 NEXT TO THE GREEN FIRE HYDRANT</Chip>

      {/* keypad */}
      <ImgCard t={t} a={KEY} b={OPEN} src="shadowabhouse/keypad.png" top={380} w={820} ratio={1.819} accent={C.green} mode="swing" />
      <Chip t={t} at={S(13.76)} b={S(15.9)} y={880} size={44} from="pop">🔢 GARAGE KEYPAD</Chip>
      <Readout t={t} a={S(15.36)} b={OPEN} y={860} />

      {/* garage + outro */}
      <Garage t={t} a={OPEN} b={REP} top={420} />
      <Chip t={t} at={S(20.16)} b={REP} y={1010} bg={C.yellow} size={46} from="pop"><span style={{ color: "#111" }}>💰 LOOT IS WORTH IT</span></Chip>
      <Stamp t={t} at={REP} b={SAVE} y={680} text="PLAYER-REPORTED" color={C.orange} size={76} rot={-6} />
      <Chip t={t} at={S(23.76)} b={SAVE} y={860} size={44} from="pop">🧪 TEST IT YOURSELF</Chip>
      <Chip t={t} at={SAVE} b={stop} y={560} bg={C.pink} size={52} from="pop">📍 SAVE THIS LOCATION</Chip>
      <div style={{ position: "absolute", left: 0, right: 0, top: 680, textAlign: "center", opacity: vis(t, SAVE + 0.2, stop, 0.2), transform: `scale(${pop(t, SAVE + 0.2)})`, ...T(72, { color: "#5cff8d" }) }}>CODE: {CODE}</div>
      <Title t={t} at={TELL} b={stop} y={860} size={54} text="TELL ME WHAT YOU FOUND 👇" hl={["FOUND"]} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowabhouse/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
