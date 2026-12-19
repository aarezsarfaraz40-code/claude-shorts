/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 8 secret car spawns in GTA 6 and where to find them.
 * Pictures = the owner's infographic, every car photo + its map crop cut out on its own (numbers + handles removed).
 * New bits: licence-plate badge on each car card, GPS route line that draws to the pin,
 * "garage" tracker that fills with tiny car thumbnails, car fan hook.
 * Mike VO (sped 1.12x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SPAWN_WORDS } from "./shadowSpawnWords";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, Chip, CutFlash, F, Gameplay, IN, ImgCard, ListItem, SHADOW, Subscribe, T, TR, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const SPAWN_DURATION = 38.5;
const SRC: ["f" | "t", number][] = [["t", 12], ["f", 262.5], ["t", 36], ["f", 341.5], ["t", 60], ["f", 425.5], ["t", 84], ["f", 505.5], ["t", 112], ["f", 585.5], ["t", 150]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.5, s));
const PAGES = makePages(SPAWN_WORDS);

type Car = { name: string; n: number; accent: string; mode: CardMode; area: string; locAt: number; tag: string; tagAt: number };
const CARS: Car[] = [
  { name: "GHOSTBUSTERS CAR", n: 1, accent: C.green, mode: "flip", area: "CAPRI", locAt: 6.36, tag: "👻 WILD GREEN UNDERGLOW", tagAt: 5.6 },
  { name: "RACING HELLFIRE", n: 2, accent: C.orange, mode: "swing", area: "AMBROSIA", locAt: 9.68, tag: "🏁 FULL RACE LIVERY", tagAt: 8.6 },
  { name: "PIXEL ELEGY", n: 3, accent: C.blue, mode: "glitch", area: "CAPRI", locAt: 13.0, tag: "👾 PIXEL-ART WRAP", tagAt: 12.4 },
  { name: "RED HOT HUSTLER", n: 4, accent: C.red, mode: "drop", area: "CAPRI", locAt: 16.32, tag: "🔥 FLAME PAINT HOT ROD", tagAt: 15.4 },
  { name: "DOMINATOR ANARCHY", n: 5, accent: C.purple2, mode: "zoom", area: "BAYSIDE", locAt: 19.79, tag: "💜 PURPLE HEADLIGHTS", tagAt: 18.9 },
  { name: "POLICE TEMPESTA", n: 6, accent: C.blue, mode: "unfold", area: "VICE BEACH\nOLDBY ISLAND", locAt: 23.14, tag: "🚨 COP SUPERCAR", tagAt: 22.3 },
  { name: "POLICE COQUETTE", n: 7, accent: C.pink, mode: "polaroid", area: "CAPRI", locAt: 27.14, tag: "🚓 WHITE POLICE COQUETTE", tagAt: 26.2 },
  { name: "VAPID FIREBUG", n: 8, accent: C.yellow, mode: "flip", area: "LA CASCARA MOTEL\nPORT GELLHORN", locAt: 30.57, tag: "💥 BLOWER ON THE HOOD", tagAt: 29.6 },
];
const SEC = [4.0, 7.29, 10.64, 13.86, 17.43, 20.79, 25.0, 28.0, 32.93];
const CR = 3.26, MR = 2.0;

/** garage tracker: 8 slots that fill with tiny car thumbnails */
const Garage: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, SEC[0], SEC[8]);
  if (v <= 0) return null;
  const n = SEC.filter((s, i) => i < 8 && t >= s).length;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 240, display: "flex", justifyContent: "center", alignItems: "center", gap: 10, opacity: v }}>
      {CARS.map((c, i) => {
        const on = i < n, cur = i === n - 1;
        const k = cur ? p(t, SEC[i], SEC[i] + 0.5, BOUNCE) : 1;
        return (
          <div key={i} style={{ width: cur ? 120 : 86, height: cur ? 64 : 48, borderRadius: 12, overflow: "hidden", background: "rgba(0,0,0,.55)", border: `3px solid ${on ? (cur ? C.yellow : "#fff") : "rgba(255,255,255,.35)"}`, boxShadow: SHADOW, display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${(1 - k) * -80}px) scale(${0.6 + 0.4 * k})` }}>
            {on ? <Img src={staticFile(`shadowspawn/c${c.n}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <span style={T(24, { color: "rgba(255,255,255,.5)" })}>{i + 1}</span>}
          </div>
        );
      })}
      <div style={{ marginLeft: 10, padding: "6px 16px 10px", borderRadius: 14, background: C.yellow, boxShadow: SHADOW, ...T(34, { color: "#111" }) }}>{n}/8</div>
    </div>
  );
};

/** licence-plate badge slapped on the car card corner */
const Plate: React.FC<{ t: number; a: number; n: number; accent: string }> = ({ t, a, n, accent }) => {
  const k = p(t, a + 0.45, a + 0.75, BOUNCE);
  return (
    <div style={{ position: "absolute", right: -18, bottom: -34, transform: `rotate(${6 - 4 * k}deg) scale(${1.8 - 0.8 * k})`, opacity: Math.min(1, k * 2), padding: "6px 18px 8px", borderRadius: 12, background: "#F4F1E8", border: `5px solid ${accent}`, boxShadow: SHADOW, ...T(40, { color: "#111", letterSpacing: 4 }) }}>
      SECRET·0{n}
    </div>
  );
};

/** map card + GPS route that draws itself from the car dot to the map */
const Route: React.FC<{ t: number; a: number; b: number; n: number; accent: string; top: number; area: string; locAt: number }> = ({ t, a, b, n, accent, top, area, locAt }) => {
  const v = vis(t, a + 0.3, b);
  if (v <= 0) return null;
  const k = p(t, a + 0.3, a + 0.8, BOUNCE);
  const out = p(t, b - 0.25, b, IN);
  const mw = 420, mh = mw / MR;
  const draw = p(t, locAt - 0.6, locAt + 0.2);
  const chars = Math.max(0, Math.floor((t - locAt) * 28));
  let left = chars;
  const lines = area.split("\n");
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, height: mh + 40, opacity: v, transform: `translateX(${-out * 700}px)` }}>
      {/* map */}
      <div style={{ position: "absolute", left: 600, top: 0, width: mw, height: mh, borderRadius: 26, overflow: "hidden", boxShadow: `0 0 0 6px #fff, 0 0 30px ${accent}, ${SHADOW}`, transform: `scale(${0.4 + 0.6 * k}) rotate(${(1 - k) * 12}deg)` }}>
        <Img src={staticFile(`shadowspawn/m${n}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1 + 0.15 * p(t, locAt, b)})` }} />
        {t > locAt && [0, 1].map((r) => {
          const ph = ((t - locAt - r * 0.6) % 1.2) / 1.2;
          if (t < locAt + r * 0.6) return null;
          return <div key={r} style={{ position: "absolute", left: "60%", top: "50%", width: 30 + ph * 220, height: 30 + ph * 220, marginLeft: -(15 + ph * 110), marginTop: -(15 + ph * 110), borderRadius: "50%", border: `4px solid ${accent}`, opacity: 1 - ph }} />;
        })}
      </div>
      {/* route line from the left panel to the map */}
      <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1080} height={mh + 40}>
        <path d={`M 90 ${mh - 20} C 260 ${mh + 40}, 420 ${-30}, 600 ${mh / 2}`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeDasharray="1 22" pathLength={1000} style={{ strokeDasharray: `${draw * 1000} 1000` }} opacity={0.9} />
        <path d={`M 90 ${mh - 20} C 260 ${mh + 40}, 420 ${-30}, 600 ${mh / 2}`} fill="none" stroke={accent} strokeWidth={6} strokeLinecap="round" pathLength={1000} strokeDasharray={`${draw * 1000} 1000`} />
        <circle cx={90} cy={mh - 20} r={16} fill={accent} stroke="#fff" strokeWidth={5} opacity={k} />
      </svg>
      {/* nav text */}
      <div style={{ position: "absolute", left: 70, top: 6, width: 520 }}>
        <div style={{ display: "inline-block", padding: "4px 18px 8px", borderRadius: 14, background: accent, transform: `scale(${pop(t, a + 0.4)})`, ...T(32, { color: accent === C.yellow ? "#111" : "#fff" }) }}>🧭 GPS · SPAWN #{n}</div>
        {lines.map((ln, i) => {
          const s = ln.slice(0, Math.max(0, left));
          left -= ln.length;
          return <div key={i} style={{ marginTop: 10, ...T(i === 0 ? (ln.length > 12 ? 34 : 54) : 32, { color: i === 0 ? "#fff" : "#ddd", textShadow: "0 4px 0 #000, 0 0 3px #000, 0 6px 22px rgba(0,0,0,.85)" }) }}>{s}{i === lines.length - 1 && left <= 0 && t > locAt && Math.floor(t * 3) % 2 ? "▌" : ""}</div>;
        })}
      </div>
    </div>
  );
};

/** hook: three car photos fanning out */
const Fan: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const cards = [{ n: 2, r: -9, x: -150, y: 40 }, { n: 8, r: 8, x: 150, y: 40 }, { n: 6, r: 0, x: 0, y: -40 }];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 560, height: 520, opacity: v }}>
      {cards.map((c, i) => {
        const k = p(t, a + 0.15 + i * 0.25, a + 0.75 + i * 0.25, BOUNCE);
        const w = 700, h = w / CR;
        return (
          <div key={i} style={{ position: "absolute", left: 540 - w / 2 + c.x * k, top: 120 + c.y * k + (1 - k) * 900, width: w, height: h, borderRadius: 24, overflow: "hidden", boxShadow: `0 0 0 6px #fff, ${SHADOW}`, transform: `rotate(${c.r * k + Math.sin(t * 1.8 + i) * 1.5}deg)` }}>
            <Img src={staticFile(`shadowspawn/c${c.n}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        );
      })}
    </div>
  );
};

export const ShadowSpawn: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 35.2, subAt = 35.3, tapT = 36.6;
  const LIST: ListItem[] = CARS.map((c, i) => ({ a: SEC[i], b: SEC[i + 1], src: `shadowspawn/c${c.n}.png`, accent: c.accent }));
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.4, "pop", 0.07], [0.65, "pop", 0.07], [0.9, "pop", 0.07], [2.3, "pop", 0.08],
    ...SEC.slice(0, 8).map((x) => [x, "ding", 0.07] as [number, string, number]),
    ...SEC.slice(0, 8).map((x) => [x + 0.5, "tick", 0.1] as [number, string, number]),
    ...CARS.map((c) => [c.locAt - 0.6, "riser", 0.04] as [number, string, number]),
    ...CARS.map((c) => [c.tagAt, "pop", 0.07] as [number, string, number]),
    [SEC[8], "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : SPAWN_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={SEC[0]} y={380} size={76} text="8 SECRET CARS IN GTA 6" hl={["SECRET"]} />
      <Fan t={t} a={0.2} b={SEC[0]} />
      <Chip t={t} at={2.3} b={SEC[0]} y={1180} bg={C.red} size={48} from="pop">RARE SPAWNS + EXACT SPOTS 📍</Chip>

      <Garage t={t} />
      {CARS.map((c, i) => {
        const a = SEC[i], b = SEC[i + 1];
        const cw = 940, ch = cw / CR;
        return (
          <React.Fragment key={i}>
            <Title t={t} at={a} b={b} y={400} size={c.name.length > 15 ? 58 : 66} text={`${c.n}. ${c.name}`} hl={[c.name.split(" ").slice(-1)[0]]} />
            <ImgCard t={t} a={a} b={b} src={`shadowspawn/c${c.n}.png`} top={490} w={cw} ratio={CR} accent={c.accent} mode={c.mode} badge={<Plate t={t} a={a} n={c.n} accent={c.accent} />} />
            <Route t={t} a={a} b={b} n={c.n} accent={c.accent} top={490 + ch + 90} area={c.area} locAt={c.locAt} />
            <Chip t={t} at={c.tagAt} b={b} y={1300} bg={c.accent === C.yellow ? C.orange : c.accent} size={42} from={i % 2 ? "right" : "left"}>{c.tag}</Chip>
          </React.Fragment>
        );
      })}

      {/* outro */}
      <Title t={t} at={SEC[8]} b={stop} y={540} size={62} text="WHICH ONE ARE YOU GRABBING FIRST?" hl={["FIRST?"]} />
      <Thumbs t={t} items={LIST} a={SEC[8]} b={stop} top={720} numbered />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowspawn/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
