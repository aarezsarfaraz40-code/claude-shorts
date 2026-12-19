/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): Leonida is huge… but your first hours are in the Keys.
 * Classic Shadow edit: full-screen GTA 6 gameplay (water / coast moments), the owner's own reference map
 * cropped into cards. New bits: size meter (GTA V vs GTA 6), 8-hour clock, lock → unlock, walk route timer.
 * Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { KEYS_WORDS } from "./shadowKeysWords";
import { BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, ImgCard, Poll, SHADOW, STROKE, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const KEYS_DURATION = 31.6;
const SHOTS = [F(0, 1067.8), F(2.6, 1114.3), F(4.5, 1130.3), F(6.5, 1189.3), F(8.0, 1204.3), F(11.1, 1239.3), F(12.7, 1258.3), F(14.9, 1281.8), F(16.9, 1300.3),
  F(18.7, 1354.3), F(20.5, 1392.3), F(22.9, 1444.3), F(25.5, 1499.3), F(27.4, 1542.3), F(28.9, 1561.8)];
const PAGES = makePages(KEYS_WORDS);
const MID = 1080 / 320, SOUTH = 840 / 400;

/** two bars grow: GTA V = 1x, GTA 6 = 2x */
const SizeMeter: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const rows: [string, number, string, number][] = [["GTA V", 1, "#6B7280", at + 0.2], ["GTA 6", 2, C.pink, at + 1.2]];
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top: y, opacity: v, transform: `scale(${0.8 + 0.2 * pop(t, at)})`, padding: "26px 30px 30px", borderRadius: 28, background: "rgba(10,8,16,.9)", border: "5px solid #fff", boxShadow: SHADOW }}>
      {rows.map(([name, x, col, st], i) => {
        const k = p(t, st, st + 0.9, BOUNCE);
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, marginTop: i ? 20 : 0 }}>
            <div style={T(40, { width: 170 })}>{name}</div>
            <div style={{ flex: 1, height: 64, borderRadius: 18, background: "rgba(255,255,255,.12)", overflow: "hidden" }}>
              <div style={{ width: `${k * x * 50}%`, height: "100%", borderRadius: 18, background: col, boxShadow: i ? `0 0 26px ${C.pink}` : undefined, display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 14, boxSizing: "border-box", ...T(38) }}>{k > 0.6 ? `${x}X` : ""}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** pulsing ring placed over a point of the map card */
const Ring: React.FC<{ t: number; at: number; x: string; y: string; color?: string }> = ({ t, at, x, y, color = C.yellow }) => {
  if (t < at) return null;
  const ph = ((t - at) * 1.3) % 1;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0 }}>
      {[0, 0.5].map((o, i) => { const q = (ph + o) % 1; return <div key={i} style={{ position: "absolute", left: -120 * q, top: -120 * q, width: 240 * q, height: 240 * q, borderRadius: "50%", border: `8px solid ${color}`, opacity: (1 - q) * pop(t, at) }} />; })}
      <div style={{ position: "absolute", left: -16, top: -16, width: 32, height: 32, borderRadius: 16, background: color, border: "4px solid #fff", transform: `scale(${pop(t, at)})` }} />
    </div>
  );
};

/** clock face, hand spins while the hour counter runs 0 → 8 */
const HourClock: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at + 0.3, at + 1.9);
  const hrs = Math.round(k * 8);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 28, opacity: v, transform: "translateY(-50%)" }}>
      <div style={{ position: "relative", width: 190, height: 190, borderRadius: "50%", background: "#fff", border: `10px solid ${C.orange}`, boxShadow: `0 0 34px ${C.orange}, ${SHADOW}`, transform: `scale(${pop(t, at)})` }}>
        {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ position: "absolute", left: 87, top: 8, width: 6, height: 18, background: "#111", transformOrigin: "3px 77px", transform: `rotate(${i * 30}deg)` }} />)}
        <div style={{ position: "absolute", left: 86, top: 30, width: 8, height: 62, borderRadius: 4, background: C.red, transformOrigin: "4px 55px", transform: `rotate(${k * 8 * 360}deg)` }} />
        <div style={{ position: "absolute", left: 87, top: 48, width: 6, height: 44, borderRadius: 3, background: "#111", transformOrigin: "3px 37px", transform: `rotate(${k * 240}deg)` }} />
        <div style={{ position: "absolute", left: 80, top: 80, width: 20, height: 20, borderRadius: 10, background: "#111" }} />
      </div>
      <div style={{ padding: "10px 30px 16px", borderRadius: 26, background: C.orange, border: "5px solid #fff", boxShadow: SHADOW, transform: `scale(${pop(t, at + 0.15)}) rotate(-3deg)`, ...T(96) }}>~{hrs}H</div>
    </div>
  );
};

/** big padlock over the map that snaps open */
const Lock: React.FC<{ t: number; at: number; open: number; b: number }> = ({ t, at, open, b }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const o = t >= open;
  const k = p(t, open, open + 0.45, BOUNCE);
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: `rgba(0,0,0,${0.5 * (1 - k)})`, opacity: v }}>
      <div style={{ fontSize: 150, transform: `scale(${pop(t, at) * (o ? 1 + 0.25 * Math.sin(k * Math.PI) : 1)}) rotate(${o ? (1 - k) * 25 : Math.sin(t * 30) * 3}deg)`, filter: `drop-shadow(0 0 24px ${o ? C.green : C.red})` }}>{o ? "🔓" : "🔒"}</div>
    </div>
  );
};

/** vertical route: walker climbs from S to N while the timer runs to 3h 21m */
const WalkRoute: React.FC<{ t: number; at: number; b: number; top: number }> = ({ t, at, b, top }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at + 0.4, at + 3.6);
  const mins = Math.round(k * 201);
  const hgt = 560;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", alignItems: "center", gap: 46, opacity: v }}>
      <div style={{ position: "relative", width: 150, height: hgt, transform: `scale(${pop(t, at)})` }}>
        <div style={{ position: "absolute", left: 63, top: 50, width: 24, height: hgt - 100, borderRadius: 12, background: "rgba(10,8,16,.75)", border: "4px dashed #fff" }} />
        <div style={{ position: "absolute", left: 63, bottom: 50, width: 24, height: (hgt - 100) * k, borderRadius: 12, background: C.green, boxShadow: `0 0 20px ${C.green}` }} />
        <div style={{ position: "absolute", left: 30, top: -14, width: 90, height: 90, borderRadius: 45, background: C.blue, border: "5px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", ...T(50) }}>N</div>
        <div style={{ position: "absolute", left: 30, bottom: -14, width: 90, height: 90, borderRadius: 45, background: C.orange, border: "5px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", ...T(50) }}>S</div>
        <div style={{ position: "absolute", left: 22, bottom: 30 + (hgt - 160) * k, fontSize: 96, transform: `rotate(${Math.sin(t * 14) * 8}deg)` }}>🚶</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, transform: `scale(${pop(t, at + 0.2)})` }}>
        <div style={T(36, { textShadow: STROKE, letterSpacing: 3 })}>ON FOOT ⏱</div>
        <div style={{ padding: "12px 30px 18px", borderRadius: 26, background: "rgba(10,8,16,.92)", border: `5px solid ${C.green}`, boxShadow: `0 0 30px ${C.green}, ${SHADOW}`, ...T(92, { fontVariantNumeric: "tabular-nums" }) }}>{Math.floor(mins / 60)}H {String(mins % 60).padStart(2, "0")}M</div>
      </div>
    </div>
  );
};

/** "BUT..." with a shake and laughing emoji */
const But: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const sh = Math.sin((t - at) * 50) * 14 * (1 - p(t, at, at + 0.5));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, opacity: v, transform: `translate(${sh}px, -50%)` }}>
      <div style={{ transform: `scale(${pop(t, at)})`, ...T(140, { textShadow: STROKE, color: C.yellow }) }}>BUT...</div>
      <div style={{ fontSize: 130, transform: `scale(${pop(t, at + 0.35)}) rotate(${Math.sin(t * 9) * 12}deg)` }}>😂</div>
    </div>
  );
};

export const ShadowKeys: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 28.9, tapT = 30.1;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [1.2, "boom", 0.08], [2.7, "pop", 0.08], [3.0, "riser", 0.05], [4.0, "ding", 0.09],
    [6.56, "glitch", 0.08], [6.9, "pop", 0.08], [8.05, "whoosh", 0.1], [9.9, "pop", 0.07],
    [11.2, "riser", 0.05], [11.8, "ding", 0.09], [12.7, "pop", 0.08], [13.9, "pop", 0.08],
    [14.96, "pop", 0.08], [15.3, "tick", 0.1], [15.7, "tick", 0.1], [16.1, "tick", 0.1], [16.5, "tick", 0.1], [16.9, "bell", 0.08], [17.4, "pop", 0.07],
    [18.78, "whoosh", 0.1], [19.2, "impact", 0.08], [19.92, "ding", 0.1],
    [20.56, "pop", 0.08], [21.0, "tick", 0.08], [21.8, "tick", 0.08], [22.6, "tick", 0.08], [23.4, "tick", 0.08], [24.2, "ding", 0.09],
    [25.52, "pop", 0.08], [26.8, "pop", 0.08], [27.0, "pop", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : KEYS_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((s) => s.at)} />

      {/* 0-6.5: Leonida is huge, 2x GTA V */}
      <Title t={t} at={0.1} b={6.45} y={330} size={92} text="LEONIDA IS HUGE 😱" hl={["HUGE"]} />
      <ImgCard t={t} a={0.2} b={6.45} src="shadowkeys/mid.png" top={450} w={980} ratio={MID} mode="zoom" accent={C.blue} zoomTo={{ at: 1.2, x: 0.5, y: 0.5, s: 1.12 }} />
      <SizeMeter t={t} at={2.68} b={6.45} y={830} />
      <Chip t={t} at={4.5} b={6.45} y={1150} bg={C.purple} size={44} from="pop">🎙 ROCKSTAR: ABOUT 2X GTA V</Chip>

      {/* 6.5-8: the funny part */}
      <But t={t} at={6.56} b={8.0} y={760} />

      {/* 8-14.9: the Keys, Key Lento */}
      <Title t={t} at={8.08} b={11.1} y={330} size={70} text="YOUR FIRST HOURS? 👇" hl={["FIRST"]} />
      <ImgCard t={t} a={8.1} b={18.6} src="shadowkeys/south.png" top={430} w={940} ratio={SOUTH} mode="drop" accent={C.yellow} zoomTo={{ at: 11.2, x: 0.637, y: 0.45, s: 1.7 }}>
        <Ring t={t} at={11.6} x="63.7%" y="42.5%" />
      </ImgCard>
      <Chip t={t} at={9.9} b={11.1} y={1010} bg={C.orange} size={50} from="pop">⬇ WAY DOWN HERE</Chip>
      <Title t={t} at={11.18} b={14.85} y={330} size={78} text="THE LEONIDA KEYS" hl={["KEYS"]} />
      <Chip t={t} at={12.72} b={14.85} y={1010} bg={C.yellow} size={54} from="left"><span style={{ color: "#111" }}>📍 KEY LENTO</span></Chip>
      <Chip t={t} at={13.92} b={14.85} y={1130} bg={C.pink} size={48} from="right">🏠 JASON'S HOME</Chip>

      {/* 14.9-18.6: ~8 hours before you can leave */}
      <HourClock t={t} at={14.96} b={18.6} y={1090} />
      <Chip t={t} at={15.4} b={18.6} y={1270} size={46} from="left">🗣 FANS SAY ~8H IN THE KEYS</Chip>

      {/* 18.7-20.5: it opens up */}
      <Title t={t} at={18.78} b={20.48} y={330} size={74} text="THEN IT OPENS UP" hl={["OPENS"]} />
      <ImgCard t={t} a={18.8} b={20.48} src="shadowkeys/mid.png" top={460} w={980} ratio={MID} mode="unfold" accent={C.green}>
        <Lock t={t} at={18.8} open={19.92} b={20.48} />
      </ImgCard>

      {/* 20.5-25.45: walked south to north */}
      <Title t={t} at={20.56} b={25.45} y={330} size={66} text="WALKED THE WHOLE MAP" hl={["WHOLE"]} />
      <WalkRoute t={t} at={20.6} b={25.45} top={430} />
      <Chip t={t} at={24.08} b={25.45} y={1120} bg={C.green} size={50} from="pop">⏱ OVER 3 HOURS!</Chip>

      {/* outro */}
      <Title t={t} at={25.52} b={28.85} y={860} size={68} text="STUCK IN THE KEYS TOO? 👇" hl={["KEYS"]} />
      <Poll t={t} at={26.8} b={28.85} y={1030} />
      <Stamp t={t} at={27.6} b={28.85} y={1190} text="COMMENT 👇" color={C.purple} size={64} rot={-4} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={28.85} />
      <Audio src={staticFile("shadowkeys/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
