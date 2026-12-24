/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): top 5 fastest cars in GTA 6 + where to find them (player-reported).
 * Pictures = the owner's "fastest cars" post: each car picture and the map cropped on their own (no header / handles).
 * New bits: countdown 5 → 1 with a rank slam, speedometer gauge whose needle sweeps to the speed score,
 * zoomed mini-map window that flies to each car's spot with a dropping pin.
 * Mike VO (1.15x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FAST5_WORDS } from "./shadowFast5Words";
import { BG_SOFT, BOUNCE, C, Captions, CardMode, Chip, CutFlash, F, Gameplay, ImgCard, SHADOW, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const FAST5_DURATION = 42.6;
const S = (x: number) => x / 1.15;
const SRC = [24, 156, 204, 66, 292, 176, 234, 90, 310, 138, 280, 200, 60];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.1, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(FAST5_WORDS);

type Car = { rank: number; a: number; b: number; name: string; img: string; ratio: number; col: string; mode: CardMode; speed: number; spAt: number; locAt: number; loc: string; pin: [number, number] };
const CARS: Car[] = [
  { rank: 5, a: S(4.96), b: S(12.75), name: "TRUFFADE THRAX (STANDARD)", img: "c5", ratio: 4.224, col: "#e5e7eb", mode: "flip", speed: 8.7, spAt: S(8.08), locAt: S(9.96), loc: "BOONE SPEEDWAY · SW HAMLET", pin: [0.684, 0.734] },
  { rank: 4, a: S(12.8), b: S(19.7), name: "PROGEN SEASPRAY EMERUS", img: "c4", ratio: 2.781, col: C.orange, mode: "swing", speed: 8.9, spAt: S(15.76), locAt: S(17.0), loc: "GARAGE · NW SHORE OF CAPRI", pin: [0.18, 0.527] },
  { rank: 3, a: S(19.76), b: S(27.2), name: "BLACK WIDOW EMERUS", img: "c3", ratio: 2.596, col: C.red, mode: "drop", speed: 8.9, spAt: S(22.4), locAt: S(24.0), loc: "SHIPPING CONTAINER · VC DOCKYARD", pin: [0.93, 0.565] },
  { rank: 2, a: S(27.28), b: S(33.55), name: "HONEYCOMB EMERUS", img: "c2", ratio: 2.596, col: C.yellow, mode: "zoom", speed: 8.9, spAt: S(29.68), locAt: S(30.8), loc: "DOLOS EXOTIC CAR RENTAL · CROSSTOWN", pin: [0.93, 0.488] },
  { rank: 1, a: S(33.6), b: S(41.8), name: "ANDREW NODE'S TRUFFADE THRAX", img: "c1", ratio: 2.51, col: C.blue, mode: "unfold", speed: 9.2, spAt: S(36.88), locAt: S(38.84), loc: "MANSION GARAGE · SOUTH STARFISH ISLAND", pin: [0.93, 0.63] },
];
const REP = S(41.84), ASK = S(44.32), END = S(45.84);

/** big rank number slam */
const Rank: React.FC<{ t: number; c: Car }> = ({ t, c }) => {
  const v = vis(t, c.a, c.b, 0.15);
  if (v <= 0) return null;
  const k = p(t, c.a, c.a + 0.35, BOUNCE);
  const gold = c.rank === 1;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 270, display: "flex", justifyContent: "center", opacity: v }}>
      <div style={{ padding: "4px 38px 12px", borderRadius: 30, background: gold ? "linear-gradient(180deg,#ffe066,#f59f00)" : "rgba(10,8,16,.92)", border: `6px solid ${gold ? "#fff" : c.col}`, boxShadow: `0 0 ${gold ? 60 : 24}px ${gold ? "#ffd43b" : c.col}, ${SHADOW}`, transform: `scale(${3 - 2 * k}) rotate(${(1 - k) * 20}deg)`, opacity: Math.min(1, k * 2), ...T(78, { color: gold ? "#111" : "#fff" }) }}>{gold ? "👑 #1" : `#${c.rank}`}</div>
    </div>
  );
};

/** speedometer: needle sweeps to the score */
const Gauge: React.FC<{ t: number; c: Car; x: number; y: number }> = ({ t, c, x, y }) => {
  const v = vis(t, c.spAt - 0.3, c.b, 0.2);
  if (v <= 0) return null;
  const k = p(t, c.spAt, c.spAt + 0.8);
  const val = c.speed * k;
  const ang = -90 + (val / 10) * 180;
  const R = 150, cx = 180, cy = 175;
  const arc = (from: number, to: number) => {
    const a0 = ((from / 10) * 180 - 180) * (Math.PI / 180), a1 = ((to / 10) * 180 - 180) * (Math.PI / 180);
    return `M ${cx + R * Math.cos(a0)} ${cy + R * Math.sin(a0)} A ${R} ${R} 0 0 1 ${cx + R * Math.cos(a1)} ${cy + R * Math.sin(a1)}`;
  };
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 360, height: 300, opacity: v, transform: `scale(${pop(t, c.spAt - 0.3)})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 30, background: "rgba(10,8,16,.9)", boxShadow: `0 0 0 5px ${c.col}, ${SHADOW}` }} />
      <svg width={360} height={300} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={arc(0, 10)} stroke="rgba(255,255,255,.18)" strokeWidth={22} fill="none" strokeLinecap="round" />
        <path d={arc(0, Math.max(0.01, val))} stroke={c.col} strokeWidth={22} fill="none" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 10px ${c.col})` }} />
        <line x1={cx} y1={cy} x2={cx + 120 * Math.cos(((ang - 90) * Math.PI) / 180)} y2={cy + 120 * Math.sin(((ang - 90) * Math.PI) / 180)} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={16} fill="#fff" />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 168, textAlign: "center", ...T(64, { color: c.col }) }}>{val.toFixed(1)}<span style={{ fontSize: 34, color: "#fff" }}>/10</span></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 244, textAlign: "center", ...T(28, { color: "#fff", letterSpacing: 3 }) }}>⚡ SPEED</div>
    </div>
  );
};

/** zoomed map window that centres on the car's pin */
const MapWin: React.FC<{ t: number; c: Car; x: number; y: number }> = ({ t, c, x, y }) => {
  const v = vis(t, c.locAt - 0.2, c.b, 0.2);
  if (v <= 0) return null;
  const W = 360, H = 300, MW = 1100, MH = MW / 0.443;
  const k = p(t, c.locAt - 0.2, c.locAt + 0.6);
  const zoom = 0.45 + 0.55 * k;
  const mw = MW * zoom, mh = MH * zoom;
  const left = Math.min(0, Math.max(W - mw, W / 2 - c.pin[0] * mw)), top = Math.min(0, Math.max(H - mh, H / 2 - c.pin[1] * mh));
  const px = left + c.pin[0] * mw, py = top + c.pin[1] * mh;
  const drop = p(t, c.locAt + 0.4, c.locAt + 0.75, BOUNCE);
  const ring = ((t - c.locAt) * 1.3) % 1;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: W, height: H, opacity: v, transform: `scale(${pop(t, c.locAt - 0.2)}) rotate(2deg)` }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 30, overflow: "hidden", border: "6px solid #fff", boxShadow: `0 0 24px ${c.col}, ${SHADOW}`, position: "relative", background: "#1b6ea8" }}>
        <Img src={staticFile("shadowfast5/map.png")} style={{ position: "absolute", left, top, width: mw, height: mh }} />
        {drop > 0.3 && <div style={{ position: "absolute", left: px - (12 + 60 * ring), top: py - (12 + 60 * ring), width: 24 + 120 * ring, height: 24 + 120 * ring, borderRadius: "50%", border: `5px solid ${C.pink}`, opacity: 1 - ring }} />}
        <div style={{ position: "absolute", left: px - 30, top: py - 74 - (1 - drop) * 200, fontSize: 64, opacity: drop > 0 ? 1 : 0 }}>📍</div>
      </div>
      <div style={{ position: "absolute", left: -14, top: -24, padding: "4px 16px 8px", borderRadius: 12, background: C.pink, ...T(28) }}>📍 MAP</div>
    </div>
  );
};

export const ShadowFast5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.05] as [number, string, number]),
    [0.1, "swish_long", 0.08], ...[0, 1, 2, 3, 4].map((i) => [0.5 + i * 0.12, "pop", 0.05] as [number, string, number]),
    ...CARS.map((c) => [c.a, "impact", 0.06] as [number, string, number]),
    ...CARS.map((c) => [c.spAt, "riser", 0.04] as [number, string, number]), ...CARS.map((c) => [c.spAt + 0.8, "tick", 0.11] as [number, string, number]),
    ...CARS.map((c) => [c.locAt + 0.5, "ding", 0.06] as [number, string, number]),
    [CARS[4].a + 0.05, "boom", 0.06], [REP, "impact", 0.06], [ASK, "pop", 0.08], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const lane = (c: Car, i: number) => {
    const w = 900, h = w / c.ratio, top = 420, below = top + h;
    return (
      <React.Fragment key={i}>
        <Rank t={t} c={c} />
        <ImgCard t={t} a={c.a + 0.1} b={c.b} src={`shadowfast5/${c.img}.png`} top={top} w={w} ratio={c.ratio} accent={c.col} mode={c.mode} />
        <Title t={t} at={c.a + 0.3} b={c.b} y={below + 80} size={c.name.length > 22 ? 56 : 66} text={c.name} hl={[c.name.split(" ").slice(-1)[0]]} />
        <Gauge t={t} c={c} x={150} y={below + 190} />
        <MapWin t={t} c={c} x={570} y={below + 190} />
        <Chip t={t} at={c.locAt + 0.3} b={c.b} y={below + 560} size={36} from="pop" bg="rgba(10,8,16,.92)">📍 {c.loc}</Chip>
      </React.Fragment>
    );
  };
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : FAST5_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook: 5 cars stack */}
      <Title t={t} at={0.05} b={CARS[0].a} y={330} size={80} text="TOP 5 FASTEST CARS 🏎️" hl={["FASTEST"]} />
      {CARS.map((c, i) => {
        const v = vis(t, 0.4 + i * 0.12, CARS[0].a, 0.2);
        if (v <= 0) return null;
        const k = p(t, 0.4 + i * 0.12, 0.8 + i * 0.12, BOUNCE);
        return (
          <div key={i} style={{ position: "absolute", left: 90, right: 90, top: 450 + i * 118, height: 104, display: "flex", alignItems: "center", gap: 18, opacity: v, transform: `translateX(${(1 - k) * (i % 2 ? 1100 : -1100)}px)` }}>
            <div style={{ width: 70, height: 70, borderRadius: "50%", background: C.yellow, border: "4px solid #111", display: "flex", alignItems: "center", justifyContent: "center", ...T(38, { color: "#111" }), flex: "none" }}>{c.rank}</div>
            <div style={{ width: 250, height: 100, borderRadius: 16, overflow: "hidden", border: `4px solid ${c.col}`, flex: "none", boxShadow: SHADOW }}><Img src={staticFile(`shadowfast5/${c.img}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <div style={{ ...T(30, { textShadow: "0 3px 0 #000" }) }}>{c.name}</div>
          </div>
        );
      })}
      <Chip t={t} at={S(3.12)} b={CARS[0].a} y={1110} bg={C.pink} size={46} from="pop">📍 + EXACT LOCATIONS</Chip>

      {CARS.map(lane)}

      {/* outro */}
      <Stamp t={t} at={REP} b={ASK} y={760} text="PLAYER-REPORTED" color={C.orange} size={76} rot={-7} />
      <Chip t={t} at={REP + 0.4} b={ASK} y={920} size={44} from="pop">🧪 TEST THEM IN YOUR GAME</Chip>
      <Title t={t} at={ASK} b={stop} y={360} size={74} text="WHICH ONE FIRST? 👇" hl={["FIRST?"]} />
      {CARS.map((c, i) => {
        const v = vis(t, ASK + 0.1 + i * 0.06, stop, 0.2);
        if (v <= 0) return null;
        return <div key={i} style={{ position: "absolute", left: i % 2 ? 560 : 100, top: 480 + Math.floor(i / 2) * 200 + (i === 4 ? 0 : 0), width: 420, height: 170, borderRadius: 20, overflow: "hidden", border: `5px solid ${c.col}`, boxShadow: SHADOW, opacity: v, transform: `scale(${pop(t, ASK + 0.1 + i * 0.06)}) rotate(${i % 2 ? 3 : -3}deg)`, ...(i === 4 ? { left: 330 } : {}) }}>
          <Img src={staticFile(`shadowfast5/${c.img}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", left: 8, top: 8, width: 54, height: 54, borderRadius: "50%", background: C.yellow, display: "flex", alignItems: "center", justifyContent: "center", ...T(32, { color: "#111" }) }}>{c.rank}</div>
        </div>;
      })}

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowfast5/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
