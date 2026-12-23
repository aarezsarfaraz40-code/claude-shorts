/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): secret Ratman costume location (player-reported).
 * Pictures = the owner's costume-guide post: suit picture, mini-map and mansion picture cropped on their own
 * (no header / logo / handles).
 * New bits: blurred "mystery suit" hook that un-blurs on the reveal, sonar pin on the map, GPS route line,
 * "save this location" pin recap.
 * Mike VO (1.05x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RAT_WORDS } from "./shadowRatmanWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, ImgCard, SHADOW, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const RAT_DURATION = 25.4;
const S = (x: number) => x / 1.05;
const SRC = [58, 14, 182, 222, 96, 290, 140, 236];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.2, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(RAT_WORDS);

const MAP_AT = S(4.48), MANSION_AT = S(6.6), WEST_AT = S(7.92), IN_AT = S(8.96), ROOM_AT = S(10.24), REVEAL = S(11.52), CAPE = S(13.72), TRY = S(15.48);
const REP = S(17.36), SAVE = S(20.48), ASK = S(21.76), END = S(23.68);

/** suit card that starts blurred with a "?" and un-blurs on the reveal */
const MysteryCard: React.FC<{ t: number; a: number; b: number; top: number; w: number; reveal: number; small?: boolean }> = ({ t, a, b, top, w, reveal }) => {
  if (t < a - 0.02 || t > b + 0.02) return null;
  const ratio = 1.919, h = w / ratio;
  const k = p(t, a, a + 0.55, BOUNCE);
  const out = p(t, b - 0.3, b);
  const r = p(t, reveal, reveal + 0.5);
  const flash = Math.max(0, 1 - Math.abs(t - reveal) / 0.2);
  const shake = t > reveal && t < reveal + 0.3 ? Math.sin(t * 90) * 10 * (1 - (t - reveal) / 0.3) : 0;
  return (
    <div style={{ position: "absolute", left: (1080 - w) / 2, top, width: w, height: h, opacity: 1 - out, transform: `translateX(${shake}px) scale(${(0.6 + 0.4 * k) * (1 + 0.04 * flash)}) rotate(${(1 - k) * -8 + Math.sin((t - a) * 1.3) * 1.5}deg)` }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 30, overflow: "hidden", border: "8px solid #fff", boxShadow: `0 0 ${30 + 60 * flash}px ${C.pink}, ${SHADOW}`, position: "relative" }}>
        <Img src={staticFile("shadowratman/r1.png")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: `blur(${(1 - r) * 34}px) brightness(${0.55 + 0.45 * r})` }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: 1 - r, ...T(220, { color: C.yellow, textShadow: "0 8px 0 #000" }) }}>?</div>
        <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: flash * 0.6 }} />
      </div>
    </div>
  );
};

/** map card with a sonar ring on the pin + "YOU ARE HERE → MANSION" dashed route */
const MapCard: React.FC<{ t: number; a: number; b: number; top: number; w: number }> = ({ t, a, b, top, w }) => {
  if (t < a - 0.02 || t > b + 0.02) return null;
  const ratio = 0.954, h = w / ratio;
  const k = p(t, a, a + 0.5, BOUNCE);
  const out = p(t, b - 0.3, b);
  const px = 0.41 * w, py = 0.47 * h;
  const route = p(t, a + 0.5, a + 1.6);
  return (
    <div style={{ position: "absolute", left: (1080 - w) / 2, top, width: w, height: h, opacity: 1 - out, transform: `rotateY(${(1 - k) * 90}deg) rotate(${-2 + Math.sin((t - a) * 1.4) * 1.2}deg)` }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 28, overflow: "hidden", border: "8px solid #fff", boxShadow: `0 0 34px ${C.blue}, ${SHADOW}`, position: "relative" }}>
        <Img src={staticFile("shadowratman/r2.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={`M ${w * 0.05} ${h * 0.95} Q ${w * 0.2} ${h * 0.6} ${px} ${py + 30}`} fill="none" stroke={C.yellow} strokeWidth={10} strokeDasharray="22 16" strokeLinecap="round" pathLength={1} style={{ strokeDasharray: `${route} 1` }} />
        </svg>
        {[0, 0.5].map((o, i) => { const s = (((t - a) * 1.2 + o) % 1); return <div key={i} style={{ position: "absolute", left: px - (20 + 120 * s), top: py - (20 + 120 * s), width: 40 + 240 * s, height: 40 + 240 * s, borderRadius: "50%", border: `7px solid ${C.pink}`, opacity: (1 - s) * k }} />; })}
      </div>
      <div style={{ position: "absolute", left: -16, top: -26, padding: "6px 18px 10px", borderRadius: 14, background: C.pink, ...T(32) }}>📍 MAP</div>
    </div>
  );
};

/** small pinned card for the recap board */
const PinCard: React.FC<{ t: number; at: number; b: number; src: string; x: number; y: number; w: number; ratio: number; rot: number }> = ({ t, at, b, src, x, y, w, ratio, rot }) => {
  const v = vis(t, at, b, 0.2);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.4, BOUNCE);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: w / ratio, opacity: v, transform: `translateY(${(1 - k) * -500}px) rotate(${rot}deg)` }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 18, overflow: "hidden", border: "6px solid #fff", boxShadow: SHADOW }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ position: "absolute", left: "50%", top: -30, marginLeft: -24, fontSize: 48, transform: `scale(${pop(t, at + 0.3)})` }}>📌</div>
    </div>
  );
};

export const ShadowRatman: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.05] as [number, string, number]),
    [0.1, "swish_long", 0.08], [0.4, "glitch", 0.05], [MAP_AT, "whoosh", 0.07], [MAP_AT + 0.6, "ding", 0.06], [MANSION_AT, "whoosh", 0.07], [WEST_AT, "pop", 0.07],
    [IN_AT, "whoosh", 0.07], [ROOM_AT, "pop", 0.06], [REVEAL - 0.5, "riser", 0.05], [REVEAL, "impact", 0.08], [CAPE, "ding", 0.06], [TRY, "ding", 0.06],
    [REP, "impact", 0.06], [SAVE, "swish_short", 0.08], [SAVE + 0.3, "pop", 0.06], [SAVE + 0.5, "pop", 0.06], [SAVE + 0.7, "pop", 0.06], [ASK, "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : RAT_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook: mystery suit */}
      <Title t={t} at={0.05} b={MAP_AT} y={360} size={78} text="SECRET RATMAN SUIT 🐀" hl={["RATMAN"]} />
      <MysteryCard t={t} a={0.2} b={MAP_AT} top={470} w={900} reveal={99} />
      <Chip t={t} at={S(3.12)} b={MAP_AT} y={1040} bg={C.pink} size={46} from="pop">📍 HERE'S WHERE TO FIND IT</Chip>

      {/* where */}
      <Title t={t} at={MAP_AT + 0.1} b={MANSION_AT} y={330} size={80} text="STARFISH ISLAND" hl={["STARFISH"]} />
      <MapCard t={t} a={MAP_AT} b={MANSION_AT} top={430} w={680} />
      <ImgCard t={t} a={MANSION_AT} b={IN_AT} src="shadowratman/r3.png" top={440} w={900} ratio={2.586} accent={C.blue} mode="swing" />
      <Title t={t} at={MANSION_AT + 0.2} b={IN_AT} y={880} size={72} text="WATERFRONT MANSION" hl={["MANSION"]} />
      <Chip t={t} at={WEST_AT} b={IN_AT} y={1010} bg={C.blue} size={48} from="pop">🧭 ON THE WEST EDGE</Chip>

      {/* inside + reveal */}
      <MysteryCard t={t} a={IN_AT} b={REP} top={430} w={920} reveal={REVEAL} />
      <Chip t={t} at={IN_AT + 0.1} b={REVEAL} y={980} size={44} from="left">🚪 GO INSIDE</Chip>
      <Chip t={t} at={ROOM_AT} b={REVEAL} y={1090} size={44} from="right">👗 DRESSING ROOM</Chip>
      <Title t={t} at={REVEAL} b={REP} y={980} size={88} text="RATMAN SUIT 🐀" hl={["RATMAN"]} />
      <Chip t={t} at={CAPE} b={REP} y={1110} bg={C.purple} size={44} from="pop">🦇 CAPE AND ALL</Chip>
      <Chip t={t} at={TRY} b={REP} y={1220} bg={C.green} size={44} from="left">✅ TRY IT ON = IT'S YOURS</Chip>

      {/* player-reported */}
      <ImgCard t={t} a={REP} b={SAVE} src="shadowratman/r1.png" top={440} w={860} ratio={1.919} accent={C.orange} mode="zoom" />
      <Stamp t={t} at={REP + 0.2} b={SAVE} y={700} text="PLAYER-REPORTED" color={C.orange} size={70} rot={-7} />
      <Chip t={t} at={S(18.8)} b={SAVE} y={1010} size={44} from="pop">🧪 CHECK IT IN YOUR OWN GAME</Chip>

      {/* save this location */}
      <Title t={t} at={SAVE} b={stop} y={340} size={74} text="SAVE THIS LOCATION 📌" hl={["SAVE"]} />
      <PinCard t={t} at={SAVE + 0.2} b={stop} src="shadowratman/r2.png" x={70} y={480} w={330} ratio={0.954} rot={-6} />
      <PinCard t={t} at={SAVE + 0.4} b={stop} src="shadowratman/r3.png" x={440} y={470} w={570} ratio={2.586} rot={4} />
      <PinCard t={t} at={SAVE + 0.6} b={stop} src="shadowratman/r1.png" x={450} y={720} w={540} ratio={1.919} rot={-3} />
      <Chip t={t} at={ASK} b={stop} y={1140} bg={C.purple} size={44} from="pop">💬 WHICH COSTUME NEXT?</Chip>

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowratman/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
