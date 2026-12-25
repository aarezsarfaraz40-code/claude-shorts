/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): the "self-aware NPC" house in GTA 6 (player-reported).
 * Pictures = the owner's post: room, map and house cropped on their own (no header / handles).
 * New bits: glitchy RGB-split hook, yard-sign typewriter quote, handwritten sticky notes slapped on screen,
 * "simulation" scanline glitch, YES/NO poll.
 * Mike VO (1.05x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SELFAWARE_WORDS } from "./shadowSelfAwareWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, ImgCard, Poll, SHADOW, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const SELFAWARE_DURATION = 30.5;
const S = (x: number) => x / 1.05;
const SRC = [70, 150, 216, 30, 284, 182, 240, 96, 300, 136];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.2, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(SELFAWARE_WORDS);
const MAP = S(4.72), HOUSE = S(7.2), SIGN = S(9.36), IN = S(14.0), KNOWS = S(21.2), REP = S(23.52), SAVE = S(26.0), ASK = S(27.36), END = S(29.04);
const NOTES: [number, string, string, number][] = [
  [S(17.2), "IT'S A SIMULATION", "#ffe066", -6],
  [S(18.48), "THE DOORS AREN'T REAL", "#ff9ecf", 5],
  [S(19.68), "I NEED TO WAKE UP", "#9ef0c0", -3],
];

/** RGB-split glitch text */
const Glitch: React.FC<{ t: number; at: number; b: number; y: number; text: string; size: number }> = ({ t, at, b, y, text, size }) => {
  const v = vis(t, at, b, 0.15);
  if (v <= 0) return null;
  const j = Math.floor(t * 12) % 7 === 0 ? 1 : 0;
  const off = (t - at < 0.4 ? 14 : 4) + j * 10;
  const base: React.CSSProperties = { position: "absolute", left: 0, right: 0, textAlign: "center", ...T(size) };
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: y, height: size * 1.3, opacity: v, transform: `scale(${pop(t, at)})` }}>
      <div style={{ ...base, color: "#ff2a6d", transform: `translate(${-off}px, ${j * 4}px)`, mixBlendMode: "screen", textShadow: "none" }}>{text}</div>
      <div style={{ ...base, color: "#05d9e8", transform: `translate(${off}px, ${-j * 4}px)`, mixBlendMode: "screen", textShadow: "none" }}>{text}</div>
      <div style={{ ...base, color: "#fff" }}>{text}</div>
    </div>
  );
};

/** yard sign with typewriter text */
const Sign: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b, 0.2);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.45, BOUNCE);
  const L1 = "You're not the", L2 = "DREAM JOB", L3 = "You're not the", L4 = "DREAM HOUSE";
  const full = [L1, L2, L3, L4];
  const starts = [S(10.88), S(11.36), S(12.28), S(12.72)];
  const ends = [S(11.3), S(12.2), S(12.66), S(13.6)];
  return (
    <div style={{ position: "absolute", left: 190, top: y, width: 700, opacity: v, transform: `translateY(${(1 - k) * 500}px) rotate(${(1 - k) * -8 - 1.5}deg)`, transformOrigin: "50% 100%" }}>
      <div style={{ background: "#fbf7ee", border: "10px solid #3b2f2a", borderRadius: 10, padding: "30px 30px 34px", boxShadow: SHADOW, textAlign: "center", fontFamily: "Georgia, 'Times New Roman', serif", color: "#2b2b2b" }}>
        {full.map((s, i) => {
          const n = Math.round(s.length * p(t, starts[i], ends[i]));
          const big = i % 2 === 1;
          return <div key={i} style={{ fontSize: big ? 74 : 44, fontStyle: big ? "normal" : "italic", fontWeight: big ? 700 : 400, letterSpacing: big ? 3 : 0, minHeight: big ? 88 : 54 }}>{s.slice(0, n)}</div>;
        })}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "0 120px" }}>
        <div style={{ width: 26, height: 120, background: "#3b2f2a" }} /><div style={{ width: 26, height: 120, background: "#3b2f2a" }} />
      </div>
    </div>
  );
};

/** handwritten sticky note slapped on */
const Note: React.FC<{ t: number; at: number; b: number; x: number; y: number; text: string; bg: string; rot: number }> = ({ t, at, b, x, y, text, bg, rot }) => {
  const v = vis(t, at, b, 0.15);
  if (v <= 0) return null;
  const k = p(t, at, at + 0.25, BOUNCE);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 380, padding: "34px 26px 30px", background: bg, boxShadow: "0 18px 30px rgba(0,0,0,.55)", opacity: v, transform: `scale(${2.2 - 1.2 * k}) rotate(${rot}deg)`, fontFamily: "'Comic Sans MS', 'Marker Felt', cursive", fontWeight: 700, fontSize: 52, lineHeight: 1.05, color: "#c0141e", textAlign: "center" }}>
      <div style={{ position: "absolute", left: 150, top: -16, width: 80, height: 30, background: "rgba(255,255,255,.55)", transform: "rotate(-4deg)" }} />
      {text}
    </div>
  );
};

export const ShadowSelfAware: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const glitchOn = (t > 0 && t < 0.5) || (t > KNOWS && t < KNOWS + 0.4) || (t > NOTES[0][0] - 0.05 && t < NOTES[0][0] + 0.25);
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.05] as [number, string, number]),
    [0.05, "glitch", 0.08], [0.6, "boom", 0.05], [MAP, "pop", 0.07], [MAP + 0.5, "ding", 0.06], [HOUSE, "whoosh", 0.07],
    [SIGN, "swish_short", 0.08], ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => [S(10.9) + i * 0.27, "tick", 0.06] as [number, string, number]),
    [IN, "swish_long", 0.07], ...NOTES.map(([a]) => [a, "impact", 0.07] as [number, string, number]), [NOTES[0][0], "glitch", 0.06],
    [KNOWS, "glitch", 0.08], [REP, "impact", 0.06], [SAVE, "pop", 0.08], [ASK, "pop", 0.08], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : SELFAWARE_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Glitch t={t} at={0.05} b={MAP} y={380} text="SELF-AWARE NPC" size={92} />
      <Title t={t} at={0.5} b={MAP} y={520} size={66} text="IN GTA 6 🤖" hl={["GTA", "6"]} />
      <ImgCard t={t} a={S(3.08)} b={MAP} src="shadowselfaware/n1.png" top={650} w={920} ratio={2.378} accent={C.purple2} mode="glitch" />
      <Chip t={t} at={S(3.52)} b={MAP} y={1080} bg={C.pink} size={46} from="pop">🏠 YOU CAN VISIT HIS HOUSE</Chip>

      {/* map */}
      <ImgCard t={t} a={MAP} b={HOUSE} src="shadowselfaware/n2.png" top={380} w={700} ratio={1.195} accent={C.blue} mode="drop" />
      <Chip t={t} at={S(5.12)} b={HOUSE} y={1000} bg={C.blue} size={50} from="left">📍 GRACE AVE · BELVILLE</Chip>

      {/* house */}
      <ImgCard t={t} a={HOUSE} b={SIGN} src="shadowselfaware/n3.png" top={380} w={760} ratio={1.249} accent={C.yellow} mode="swing" />
      <Chip t={t} at={S(7.2)} b={SIGN} y={1030} bg={C.yellow} size={46} from="right"><span style={{ color: "#111" }}>💛 YELLOW HOUSE</span></Chip>
      <Chip t={t} at={S(8.08)} b={SIGN} y={1130} size={46} from="left">🏡 WHITE PICKET FENCE</Chip>

      {/* sign */}
      <Title t={t} at={SIGN} b={IN} y={360} size={62} text="THE SIGN OUT FRONT 👀" hl={["SIGN"]} />
      <Sign t={t} at={SIGN + 0.1} b={IN} y={500} />

      {/* inside */}
      <ImgCard t={t} a={IN} b={KNOWS} src="shadowselfaware/n1.png" top={360} w={940} ratio={2.378} accent={C.red} mode="unfold" />
      <Chip t={t} at={S(15.12)} b={NOTES[0][0]} y={800} size={46} from="pop">📝 WALLS COVERED IN NOTES</Chip>
      <Note t={t} at={NOTES[0][0]} b={KNOWS} x={90} y={780} text={NOTES[0][1]} bg={NOTES[0][2]} rot={NOTES[0][3]} />
      <Note t={t} at={NOTES[1][0]} b={KNOWS} x={600} y={900} text={NOTES[1][1]} bg={NOTES[1][2]} rot={NOTES[1][3]} />
      <Note t={t} at={NOTES[2][0]} b={KNOWS} x={300} y={1130} text={NOTES[2][1]} bg={NOTES[2][2]} rot={NOTES[2][3]} />

      {/* knows + outro */}
      <Glitch t={t} at={KNOWS} b={REP} y={600} text="HE KNOWS" size={110} />
      <Title t={t} at={S(22.08)} b={REP} y={760} size={70} text="HE'S IN A GAME 🎮" hl={["GAME"]} />
      <Stamp t={t} at={REP} b={SAVE} y={700} text="PLAYER-REPORTED" color={C.orange} size={76} rot={-6} />
      <Chip t={t} at={REP + 0.6} b={SAVE} y={880} size={44} from="pop">🔍 CHECK IT YOURSELF</Chip>
      <Chip t={t} at={SAVE} b={stop} y={420} bg={C.pink} size={50} from="pop">📍 SAVE THIS LOCATION</Chip>
      <Title t={t} at={ASK} b={stop} y={580} size={80} text="IS HE RIGHT? 🤔" hl={["RIGHT?"]} />
      <Poll t={t} at={ASK + 0.3} b={stop} y={760} />

      {glitchOn && <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(255,255,255,.08) 0 3px, transparent 3px 7px)", mixBlendMode: "overlay", transform: `translateX(${(frame % 3 - 1) * 12}px)` }} />}

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowselfaware/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
