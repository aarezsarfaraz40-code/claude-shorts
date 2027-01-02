/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): free superbike (the "Ducati" = Nagasaki Smokescreen Carbon RS).
 * Classic Shadow edit: full-screen GTA 6 gameplay, the owner's own reference pictures (cropped, lightly graded)
 * pop in as small cards. Step header, pin pulse on the map, cutter sparks + padlock, wanted stars, $0 tag.
 * Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DUC_WORDS } from "./shadowDucWords";
import { BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, IN, ImgCard, Poll, SHADOW, STROKE, Stamp, Subscribe, T, Title, W, fontCSS, makePages, p, pop, vis } from "./popKit";

export const DUC_DURATION = 35.0;
const SHOTS = [F(0, 44.0), F(2.5, 79.4), F(4.74, 160.0), F(7.38, 164.2), F(9.56, 179.1), F(11.78, 194.3), F(14.4, 244.5), F(15.64, 274.2), F(18.44, 304.4), F(20.06, 384.1), F(21.76, 424.5), F(23.52, 444.2), F(25.86, 454.4), F(28.28, 531.5), F(30.44, 89.1), F(31.76, 54.2)];
const PAGES = makePages(DUC_WORDS);
const HERO = 1728 / 627, MAP = 1437 / 858, BOX = 1440 / 858;

const Step: React.FC<{ t: number; a: number; b: number; n: number; text: string; color: string }> = ({ t, a, b, n, text, color }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", alignItems: "center", gap: 16, opacity: v, transform: "translateY(-50%)" }}>
      <div style={{ transform: `scale(${pop(t, a)}) rotate(${(1 - pop(t, a)) * -120}deg)`, padding: "10px 22px 14px", borderRadius: 18, background: C.yellow, border: "5px solid #fff", boxShadow: SHADOW, ...T(40, { color: "#111" }) }}>STEP {n}/3</div>
      <div style={{ transform: `translateX(${(1 - p(t, a + 0.1, a + 0.45, BOUNCE)) * 500}px)`, padding: "10px 24px 14px", borderRadius: 18, background: color, boxShadow: SHADOW, ...T(42, { letterSpacing: 2 }) }}>{text}</div>
    </div>
  );
};

/** the in-game name decodes letter by letter like a scrambled plate */
const NamePlate: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const lines = ["NAGASAKI", "SMOKESCREEN CARBON RS"];
  const glyphs = "ABCDEFGHKMNRSTXZ#$%&";
  let n = 0;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v }}>
      <div style={{ transform: `translateY(-50%) scale(${0.6 + 0.4 * pop(t, at)}) rotate(-2deg)`, padding: "16px 34px 22px", borderRadius: 24, background: "rgba(10,8,16,.94)", border: `5px solid ${C.yellow}`, boxShadow: `0 0 34px ${C.yellow}, ${SHADOW}`, textAlign: "center" }}>
        <div style={T(26, { color: C.yellow, letterSpacing: 6, marginBottom: 6 })}>IN-GAME NAME</div>
        {lines.map((ln, li) => (
          <div key={li} style={T(li ? 46 : 74, { letterSpacing: li ? 1 : 4 })}>
            {ln.split("").map((ch, i) => {
              const k = n++;
              const done = t > at + 0.15 + k * 0.035;
              const r = glyphs[Math.floor((t * 30 + k * 7) % glyphs.length)];
              return <span key={i} style={{ color: done ? "#fff" : C.purple2 }}>{ch === " " || done ? ch : r}</span>;
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

/** pulsing pin ring placed over the map picture's own pin */
const PinPulse: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  if (t < at) return null;
  const ph = ((t - at) * 1.4) % 1;
  return (
    <div style={{ position: "absolute", left: "73%", top: "46%", width: 0, height: 0 }}>
      {[0, 0.5].map((o, i) => { const q = (ph + o) % 1; return <div key={i} style={{ position: "absolute", left: -110 * q, top: -110 * q, width: 220 * q, height: 220 * q, borderRadius: "50%", border: `8px solid ${C.pink}`, opacity: (1 - q) * pop(t, at) }} />; })}
    </div>
  );
};

/** padlock + cutter sparks, lock pops open */
const Cutter: React.FC<{ t: number; at: number; open: number; b: number; y: number }> = ({ t, at, open, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const cutting = t < open;
  const sparks = Array.from({ length: 14 }, (_, i) => {
    const s = ((t * 2.3 + i * 0.137) % 1);
    const ang = (-160 + (i * 47) % 140) * (Math.PI / 180);
    return { x: Math.cos(ang) * 190 * s, y: Math.sin(ang) * 190 * s + 260 * s * s, o: 1 - s };
  });
  const k = p(t, open, open + 0.4, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v }}>
      <div style={{ position: "relative", transform: `translateY(-50%) scale(${pop(t, at)})`, width: 240, height: 240, borderRadius: 40, background: "rgba(10,8,16,.92)", border: `6px solid ${cutting ? C.orange : C.green}`, boxShadow: `0 0 40px ${cutting ? C.orange : C.green}, ${SHADOW}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontSize: 140, transform: `rotate(${cutting ? Math.sin(t * 60) * 4 : (1 - k) * 20}deg) scale(${cutting ? 1 : 0.8 + 0.2 * k})` }}>{cutting ? "🔒" : "🔓"}</div>
        {cutting && sparks.map((s, i) => <div key={i} style={{ position: "absolute", left: 120 + s.x, top: 110 + s.y, width: 10, height: 10, borderRadius: 5, background: i % 2 ? C.yellow : "#fff", boxShadow: `0 0 12px ${C.orange}`, opacity: s.o }} />)}
      </div>
    </div>
  );
};

/** wanted stars light up */
const Wanted: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const blink = Math.floor(t * 6) % 2 === 0;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", gap: 14, opacity: v, transform: "translateY(-50%)" }}>
      {[0, 1, 2, 3, 4].map((i) => {
        const on = i < 2 && t > at + 0.5 + i * 0.25;
        return <div key={i} style={{ fontSize: 96, transform: `scale(${pop(t, at + i * 0.08)})`, filter: on ? `drop-shadow(0 0 18px ${blink ? C.red : C.blue})` : "grayscale(1) brightness(.5)" }}>⭐</div>;
      })}
    </div>
  );
};

/** price tag: $$$ crossed out, then FREE $0 */
const FreeTag: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const cross = p(t, at + 0.25, at + 0.55);
  const zero = pop(t, at + 0.6);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 26, opacity: v, transform: "translateY(-50%)" }}>
      <div style={{ position: "relative", transform: `scale(${pop(t, at)}) rotate(-4deg)`, padding: "6px 26px 10px", borderRadius: 18, background: "rgba(0,0,0,.75)", border: "4px solid #fff", ...T(64, { color: "#bbb" }) }}>
        $$$
        <div style={{ position: "absolute", left: 10, top: "50%", height: 9, width: `${cross * 88}%`, background: C.red, borderRadius: 5, transform: "rotate(-8deg)" }} />
      </div>
      <div style={{ transform: `scale(${zero}) rotate(${(1 - zero) * 90 + 4}deg)`, padding: "8px 34px 12px", borderRadius: 22, background: C.green, border: "5px solid #fff", boxShadow: SHADOW, ...T(84) }}>$0 FREE</div>
    </div>
  );
};

export const ShadowDuc: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 31.76, tapT = 33.0;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.5, "pop", 0.08], [2.5, "ding", 0.09], [3.98, "pop", 0.08],
    [5.54, "pop", 0.08], [6.34, "glitch", 0.08], [7.02, "impact", 0.1], [9.06, "riser", 0.05], [10.7, "ding", 0.09],
    [11.78, "whoosh", 0.1], [11.8, "pop", 0.08], [13.0, "pop", 0.08], [14.4, "ding", 0.08],
    [15.64, "whoosh", 0.1], [15.66, "pop", 0.08], [16.0, "boom", 0.08], [17.24, "pop", 0.08], [18.6, "pop", 0.07], [20.06, "impact", 0.09],
    [21.76, "whoosh", 0.1], [21.78, "pop", 0.08], [22.74, "riser", 0.05], [23.52, "pop", 0.08], [24.34, "ding", 0.1], [24.96, "pop", 0.08],
    [26.1, "pop", 0.07], [26.6, "tick", 0.1], [26.85, "tick", 0.1], [27.7, "glitch", 0.07],
    [28.28, "whoosh", 0.1], [29.1, "pop", 0.08], [29.72, "impact", 0.1],
    [30.44, "pop", 0.08], [30.6, "pop", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : DUC_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((s) => s.at)} />

      {/* 0-11.7 hook: the bike, fans' name vs the in-game name */}
      <Title t={t} at={0.1} b={4.6} y={300} size={86} text="FREE SUPERBIKE" hl={["FREE"]} />
      <ImgCard t={t} a={0.25} b={11.65} src="shadowduc/hero.png" top={400} w={960} ratio={HERO} mode="flip" accent={C.pink}
        zoomTo={{ at: 9.0, x: 0.45, y: 0.55, s: 1.25 }}
        badge={<div style={{ position: "absolute", right: 10, top: -36, padding: "6px 22px 10px", borderRadius: 18, background: C.green, border: "5px solid #fff", boxShadow: SHADOW, transform: `scale(${pop(t, 2.5)}) rotate(6deg)`, ...T(48) }}>FREE</div>} />
      <Chip t={t} at={3.98} b={4.65} y={900} bg={C.green} size={50} from="pop">✅ NO TRACKER NEEDED</Chip>
      <Chip t={t} at={5.0} b={8.9} y={880} size={48}>🗣 FANS CALL IT "THE DUCATI"</Chip>
      <Stamp t={t} at={6.34} b={8.9} y={1040} text="FAKE BRANDS ONLY" color={C.red} size={78} />
      <NamePlate t={t} at={9.06} b={11.65} y={1000} />

      {/* step 1: Port Gellhorn construction yard (map from the reference) */}
      <Step t={t} a={11.78} b={15.55} n={1} text="LOCATION" color={C.pink} />
      <ImgCard t={t} a={11.8} b={15.55} src="shadowduc/map.png" top={400} w={820} ratio={MAP} mode="unfold" accent={C.pink} zoomTo={{ at: 13.1, x: 0.73, y: 0.46, s: 1.35 }}>
        <PinPulse t={t} at={12.4} />
      </ImgCard>
      <Title t={t} at={12.64} b={15.55} y={980} size={80} text="PORT GELLHORN" hl={["GELLHORN"]} />
      <Chip t={t} at={13.0} b={15.55} y={1110} bg={C.orange} size={46} from="right">🚧 CONSTRUCTION YARD, JUST OUTSIDE</Chip>

      {/* step 2: the container (picture from the reference) */}
      <Step t={t} a={15.64} b={21.65} n={2} text="FIND THE CONTAINER" color={C.orange} />
      <ImgCard t={t} a={15.66} b={21.65} src="shadowduc/box.png" top={400} w={820} ratio={BOX} mode="drop" accent={C.yellow} zoomTo={{ at: 20.0, x: 0.45, y: 0.62, s: 1.3 }} />
      <Chip t={t} at={17.24} b={21.65} y={960} bg="#C99A00" size={44}>🟨 IN GAME: YELLOW "SCOOP" BOX</Chip>
      <Chip t={t} at={18.5} b={21.65} y={1070} size={44} from="right">🧱 CONCRETE PIPES IN THE WAY?</Chip>
      <Chip t={t} at={20.06} b={21.65} y={1180} bg={C.orange} size={50} from="pop">🚜 PUSH THEM WITH THE BULLDOZER</Chip>

      {/* step 3: cut it open */}
      <Step t={t} a={21.76} b={28.2} n={3} text="CUT IT OPEN" color={C.purple} />
      <Cutter t={t} at={21.8} open={24.34} b={25.8} y={560} />
      <Chip t={t} at={23.52} b={25.8} y={820} bg={C.orange} size={52} from="pop">🔧 CUT-OFF TOOL</Chip>
      <Chip t={t} at={24.96} b={25.8} y={930} bg={C.purple} size={46} from="right">🔓 UNLOCKS IN CHAPTER 3</Chip>
      <Title t={t} at={25.86} b={28.2} y={470} size={78} text="WATCH OUT ⚠" hl={["⚠"]} />
      <Wanted t={t} at={26.1} b={28.2} y={640} />
      <Chip t={t} at={26.6} b={28.2} y={800} bg={C.red} size={48}>🚨 TRESPASSING = WANTED LEVEL</Chip>

      {/* ride it out: it's yours */}
      <ImgCard t={t} a={28.28} b={31.7} src="shadowduc/hero.png" top={420} w={900} ratio={HERO} mode="zoom" accent={C.green} />
      <FreeTag t={t} at={29.1} b={30.4} y={880} />
      <Stamp t={t} at={29.72} b={30.4} y={1090} text="IT'S YOURS ✓" color={C.green} size={88} />
      <Title t={t} at={30.44} b={31.7} y={880} size={66} text="WOULD YOU GRAB IT? 👇" hl={["YOU"]} />
      <Poll t={t} at={30.6} b={31.7} y={1040} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={31.7} />
      <Audio src={staticFile("shadowduc/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
