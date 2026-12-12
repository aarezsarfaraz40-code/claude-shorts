/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): Best getaway car in GTA 6 — Ocelot Bloodless Jugular (3 steps).
 * Classic Shadow edit: full-screen GTA 6 driving gameplay, small AI image cards pop over it,
 * animated map route, key-cloner phone, price counter, white→black respray wipe. Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { JUG_WORDS } from "./shadowJugWords";
import { BOUNCE, C, CL, Captions, Chip, CutFlash, F, Gameplay, IN, ImgCard, Poll, SHADOW, STROKE, Stamp, Subscribe, T, Title, W, fontCSS, makePages, p, pop, vis } from "./popKit";

export const JUG_DURATION = 28.3;
const SHOTS = [F(0, 9), F(3.32, 68), F(6.8, 102), F(9.0, 217), F(11.2, 232), F(13.5, 263), F(16.04, 292), F(18.16, 322), F(20.48, 337), F(21.88, 367), F(24.48, 412), F(25.68, 527)];
const PAGES = makePages(JUG_WORDS);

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

/** stylised map: road grid, route draws north, then left, pin drops on the house */
const MapCard: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  if (t < a - 0.02 || t > b + 0.02) return null;
  const w = 880, h = 560;
  const k = p(t, a, a + 0.6, BOUNCE);
  const out = p(t, b - 0.3, b, IN);
  const north = p(t, 7.04, 8.3);
  const left = p(t, 8.68, 9.6);
  const pin = pop(t, 9.8);
  const pts = [[440, 520], [440, 200], [180, 200]];
  const len1 = 320, len2 = 260;
  const drawn = len1 * north + len2 * left;
  return (
    <div style={{ position: "absolute", left: (W - w) / 2, top: 390, width: w, height: h, opacity: 1 - out, transform: `translateX(${-out * 900}px) rotate(${-out * 14}deg) perspective(1400px) rotateX(${(1 - k) * 70}deg) translateY(${Math.sin((t - a) * 2) * 5}px)` }}>
      <div style={{ width: w, height: h, borderRadius: 30, overflow: "hidden", position: "relative", background: "#1B2233", boxShadow: `0 0 0 6px #fff, 0 0 40px ${C.pink}, ${SHADOW}` }}>
        <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
          <rect width={w} height={h} fill="#202A3D" />
          <circle cx={720} cy={110} r={70} fill="#1E6FA8" opacity={0.8} />
          {Array.from({ length: 9 }).map((_, i) => <line key={"h" + i} x1={0} y1={40 + i * 64} x2={w} y2={40 + i * 64} stroke="#2F3B55" strokeWidth={i === 3 ? 26 : 12} />)}
          {Array.from({ length: 12 }).map((_, i) => <line key={"v" + i} x1={40 + i * 80} y1={0} x2={40 + i * 80} y2={h} stroke="#2F3B55" strokeWidth={i === 5 ? 26 : 12} />)}
          {Array.from({ length: 22 }).map((_, i) => <rect key={"b" + i} x={60 + (i % 11) * 80} y={60 + Math.floor(i / 11) * 300 + (i % 3) * 20} width={34} height={26} rx={5} fill="#3B4C6E" />)}
          <polyline points={pts.map((q) => q.join(",")).join(" ")} fill="none" stroke={C.yellow} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${drawn} 2000`} style={{ filter: "drop-shadow(0 0 10px #FFD400)" }} />
        </svg>
        <div style={{ position: "absolute", left: 440 - 110, top: 470, width: 220, padding: "6px 0 8px", borderRadius: 12, background: C.green, border: "3px solid #fff", textAlign: "center", ...T(26, { letterSpacing: 2 }) }}>BELLVILLE ⬆</div>
        {pin > 0 && (
          <div style={{ position: "absolute", left: 180 - 60, top: 200 - 130, width: 120, textAlign: "center", transform: `translateY(${(1 - pin) * -120}px) scale(${pin})` }}>
            <div style={{ fontSize: 96 }}>📍</div>
          </div>
        )}
        {pin > 0 && <div style={{ position: "absolute", left: 230, top: 150, padding: "8px 18px 10px", borderRadius: 14, background: C.pink, border: "4px solid #fff", transform: `scale(${pin})`, ...T(32) }}>🏠 GARAGE</div>}
        <div style={{ position: "absolute", right: 22, bottom: 18, padding: "6px 16px 8px", borderRadius: 12, background: "rgba(0,0,0,.6)", ...T(26, { letterSpacing: 3 }) }}>NORTH BELLVILLE</div>
      </div>
    </div>
  );
};
/** phone with key cloner progress */
const Cloner: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.5, BOUNCE);
  const prog = Math.round(100 * p(t, a + 0.3, 14.6));
  const done = prog >= 100;
  return (
    <div style={{ position: "absolute", left: 720, top: 470, width: 250, opacity: v, transform: `translateY(${(1 - k) * 700}px) rotate(${8 + Math.sin((t - a) * 2.5) * 3}deg)` }}>
      <div style={{ width: 250, height: 370, borderRadius: 40, background: "#0D0F14", border: "8px solid #2B2F3A", boxShadow: `0 0 40px ${done ? C.green : "#22D3EE"}, ${SHADOW}`, padding: 24, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}>
        <div style={{ fontSize: 80, transform: `rotate(${done ? 0 : Math.sin(t * 14) * 10}deg)` }}>{done ? "✅" : "🔑"}</div>
        <div style={T(30, { letterSpacing: 2, color: done ? C.green : "#22D3EE", textAlign: "center" })}>{done ? "KEY CLONED" : "CLONING KEY…"}</div>
        <div style={{ width: 180, height: 20, borderRadius: 11, background: "#222", overflow: "hidden" }}><div style={{ width: `${prog}%`, height: "100%", background: done ? C.green : "#22D3EE" }} /></div>
        <div style={T(44)}>{prog}%</div>
      </div>
    </div>
  );
};
const PriceTag: React.FC<{ t: number; at: number; b: number }> = ({ t, at, b }) => {
  if (t < at || t > b) return null;
  const n = Math.round(28550 * p(t, at, at + 1.2));
  return (
    <div style={{ position: "absolute", right: 80, top: 360, transform: `rotate(8deg) scale(${pop(t, at)})`, opacity: 1 - p(t, b - 0.25, b, IN), padding: "12px 26px 14px", borderRadius: 20, background: C.pink, boxShadow: `0 0 0 5px #fff, ${SHADOW}`, textAlign: "center" }}>
      <div style={T(64)}>${n.toLocaleString("en-US")}</div>
      <div style={T(24, { letterSpacing: 3, opacity: 0.9 })}>TO REGISTER</div>
    </div>
  );
};

export const ShadowJug: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 25.68, tapT = 27.0;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.15, "pop", 0.08], [0.9, "whoosh", 0.09], [2.04, "impact", 0.11], [3.72, "pop", 0.08], [5.6, "pop", 0.07],
    [6.8, "whoosh", 0.1], [7.04, "tick", 0.1], [8.68, "tick", 0.1], [9.8, "impact", 0.11],
    [11.2, "whoosh", 0.1], [11.4, "riser", 0.05], [12.96, "pop", 0.08], [14.6, "ding", 0.1], [14.88, "pop", 0.08],
    [16.04, "whoosh", 0.1], [16.7, "pop", 0.08], [18.16, "riser", 0.05], [19.36, "ding", 0.09], [20.48, "whoosh", 0.09], [21.04, "impact", 0.11],
    [22.76, "impact", 0.12], [24.5, "pop", 0.08], [24.62, "pop", 0.07],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  // white car in the spray card turns black: wipe from left at 20.48
  const wipe = p(t, 20.5, 21.6);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : JUG_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((s) => s.at)} />

      {/* 0-6.7 hook + name */}
      <Title t={t} at={0.15} b={3.3} y={320} size={64} text="BEST GETAWAY CAR IN GTA 6?" hl={["GETAWAY"]} />
      <ImgCard t={t} a={0.9} b={6.72} src="shadowjug/hero.png" top={430} mode="zoom" accent={C.pink} />
      <Stamp t={t} at={2.04} b={3.3} y={980} text="🏁 STEALTHY · FAST" color={C.yellow} size={60} rot={-4} />
      <Chip t={t} at={3.4} b={6.7} y={300} bg={C.purple} size={42} from="pop">OCELOT</Chip>
      <Title t={t} at={3.72} b={6.7} y={1000} size={74} text="BLOODLESS JUGULAR" hl={["JUGULAR"]} />
      <Chip t={t} at={5.6} b={6.7} y={1120} bg={C.pink}>HERE'S HOW TO GET IT 👇</Chip>

      {/* step 1 map */}
      <Step t={t} a={6.8} b={11.12} n={1} text="FIND THE GARAGE" color={C.pink} />
      <MapCard t={t} a={6.8} b={11.12} />
      <Chip t={t} at={7.04} b={11.1} y={1030}>⬆️ NORTH PAST THE BELLVILLE SIGN</Chip>
      <Chip t={t} at={8.68} b={11.1} y={1135} bg={C.blue} from="right">⬅️ TURN LEFT · FIRST HOUSE ON THE LEFT</Chip>

      {/* step 2 key cloner */}
      <Step t={t} a={11.2} b={15.95} n={2} text="USE THE KEY CLONER" color={C.blue} />
      <ImgCard t={t} a={11.2} b={15.95} src="shadowjug/white.png" top={400} mode="flip" accent="#22D3EE">
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: `${100 * (1 - p(t, 11.5, 12.4))}%`, background: "repeating-linear-gradient(180deg, #C9CDD6 0 34px, #AEB3BE 34px 40px)" }} />
      </ImgCard>
      <Chip t={t} at={11.64} b={15.9} y={985}>🏠 OPEN THE DETACHED GARAGE</Chip>
      <Chip t={t} at={13.12} b={15.9} y={1090} bg={C.blue} from="right">🔑 KEY CLONER · CHAPTER 3</Chip>
      <Cloner t={t} a={12.96} b={15.9} />
      <Title t={t} at={14.88} b={15.9} y={1205} size={64} text="WHITE JUGULAR" hl={["WHITE"]} />

      {/* step 3 respray */}
      <Step t={t} a={16.04} b={21.8} n={3} text="RESPRAY IT BLACK" color="#111" />
      <ImgCard t={t} a={16.04} b={21.86} src="shadowjug/spray.png" top={400} mode="swing" accent={C.yellow}>
        <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${100 - wipe * 100}% 0 0)` }}>
          <Img src={staticFile("shadowjug/hero.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        {wipe > 0 && wipe < 1 && <div style={{ position: "absolute", top: 0, bottom: 0, left: `${wipe * 100}%`, width: 14, marginLeft: -7, background: "#fff", boxShadow: "0 0 30px #fff" }} />}
      </ImgCard>
      <PriceTag t={t} at={18.16} b={21.8} />
      <Chip t={t} at={16.7} b={21.8} y={985}>📍 PAY 'N' SPRAY</Chip>
      <Chip t={t} at={17.64} b={21.8} y={1090} bg={C.pink} from="right">📝 REGISTER IT · $28,550</Chip>
      <Chip t={t} at={20.48} b={21.8} y={1195} bg="#111">🎨 EUROFORM › RESPRAY › BLACK ⚫</Chip>

      {/* payoff */}
      <ImgCard t={t} a={21.88} b={25.6} src="shadowjug/hero.png" top={430} mode="drop" accent={C.green} />
      <Stamp t={t} at={22.76} b={25.6} y={980} text="GETAWAY READY ✓" color={C.green} size={70} />
      <Title t={t} at={24.48} b={25.6} y={1110} size={58} text="WOULD YOU TAKE IT?" />
      <Poll t={t} at={24.55} b={25.6} y={1230} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={25.6} />
      <Audio src={staticFile("shadowjug/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
