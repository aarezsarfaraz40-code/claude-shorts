/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): GTA 6 safe codes, part 1 (codes 1–10, player-reported).
 * Pictures = the owner's "all safe codes on 1 map" post: the safe picture and the north part of the map cropped
 * on their own (no header / handle / code index graphic).
 * New bits: map stays on screen and a glowing ring jumps pin to pin (found pins turn into green ticks),
 * digital safe keypad that types each digit exactly when Mike says it, then flashes UNLOCKED,
 * "screenshot this" recap of all 10 codes.
 * Mike VO (1.2x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SAFE_WORDS } from "./shadowSafeWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, ImgCard, SHADOW, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const SAFE_DURATION = 46.9;
const S = (x: number) => x / 1.2;
const SRC = [46, 98, 168, 212, 270, 34, 144, 238, 300, 120, 190, 80, 286, 160];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.3, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(SAFE_WORDS);

type Code = { a: number; place: string; code: string; digits: number[]; pin: [number, number] };
const RAW: [number, string, string, number[], [number, number]][] = [
  [4.48, "EVERGREEN CABIN DOOR", "7304", [6.96, 7.52, 8.24, 8.72], [0.66, 0.087]],
  [9.52, "FIREWATCH SHED DOOR", "69185", [11.96, 12.52, 13.08, 13.48, 13.88], [0.429, 0.117]],
  [14.72, "MOUNT HAILES CLUB", "1818", [16.72, 17.12, 17.6, 17.92], [0.749, 0.192]],
  [18.64, "PRESIDENT'S BUNKER", "2975", [20.72, 21.2, 21.6, 22.12], [0.876, 0.193]],
  [23.04, "BIG DAY MOTEL · RM 115", "4242", [26.4, 26.8, 27.24, 27.56], [0.578, 0.24]],
  [28.36, "BROOKS BOATWORKS", "6823", [30.24, 30.8, 31.32, 31.68], [0.216, 0.244]],
  [32.32, "LA CASCARA MOTEL", "6969", [34.4, 34.8, 35.4, 35.72], [0.142, 0.273]],
  [36.44, "BIKER HIDEOUT", "1982", [38.24, 38.56, 39.08, 39.36], [0.636, 0.261]],
  [40.08, "ABANDONED LAUNDROMAT", "62412", [42.24, 42.72, 43.24, 43.56, 43.88], [0.64, 0.302]],
  [44.48, "FARM FIX LAB", "2121", [46.52, 46.8, 47.4, 47.72], [0.758, 0.265]],
];
const CODES: Code[] = RAW.map(([a, place, code, d, pin]) => ({ a: S(a), place, code, digits: d.map(S), pin: [pin[0], pin[1] / 0.4] }));
const REP = S(48.32), FOLLOW = S(51.16), END = S(53.2);
const MAP_TOP = 400, MAP_W = 920, MAP_H = MAP_W / 1.435;
const cur = (t: number) => { let i = -1; CODES.forEach((c, j) => { if (t >= c.a) i = j; }); return t >= REP ? -1 : i; };

/** the north map with a ring that jumps to the current pin; found pins get a green tick */
const SafeMap: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b, 0.25);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.5, BOUNCE);
  const i = cur(t);
  const c = i >= 0 ? CODES[i] : CODES[0];
  const prev = i > 0 ? CODES[i - 1] : c;
  const m = i >= 0 ? p(t, c.a, c.a + 0.45) : 1;
  const rx = (prev.pin[0] + (c.pin[0] - prev.pin[0]) * m) * MAP_W, ry = (prev.pin[1] + (c.pin[1] - prev.pin[1]) * m) * MAP_H;
  const pulse = ((t - c.a) * 1.4) % 1;
  return (
    <div style={{ position: "absolute", left: (1080 - MAP_W) / 2, top: MAP_TOP, width: MAP_W, height: MAP_H, opacity: v, transform: `rotateX(${(1 - k) * 70}deg) scale(${0.8 + 0.2 * k})` }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 30, overflow: "hidden", border: "7px solid #fff", boxShadow: `0 0 34px ${C.purple2}, ${SHADOW}`, position: "relative" }}>
        <Img src={staticFile("shadowsafe/maptop.png")} style={{ width: "100%", height: "100%" }} />
        {CODES.map((x, j) => j < i && t >= x.digits[x.digits.length - 1] + 0.3 ? <div key={j} style={{ position: "absolute", left: x.pin[0] * MAP_W - 22, top: x.pin[1] * MAP_H - 22, width: 44, height: 44, borderRadius: "50%", background: C.green, border: "4px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", ...T(24) }}>✓</div> : null)}
        {i >= 0 && <>
          <div style={{ position: "absolute", left: rx - (30 + 70 * pulse), top: ry - (30 + 70 * pulse), width: 60 + 140 * pulse, height: 60 + 140 * pulse, borderRadius: "50%", border: `6px solid ${C.yellow}`, opacity: 1 - pulse }} />
          <div style={{ position: "absolute", left: rx - 36, top: ry - 36, width: 72, height: 72, borderRadius: "50%", border: `7px solid ${C.yellow}`, boxShadow: `0 0 24px ${C.yellow}` }} />
          <div style={{ position: "absolute", left: rx - 34, top: ry - 108, padding: "2px 14px 6px", borderRadius: 14, background: C.yellow, transform: `scale(${pop(t, c.a + 0.3)})`, ...T(36, { color: "#111" }) }}>{String(i + 1).padStart(2, "0")}</div>
        </>}
      </div>
      <div style={{ position: "absolute", left: -14, top: -26, padding: "4px 16px 8px", borderRadius: 12, background: C.pink, ...T(30) }}>🗺️ NORTH LEONIDA</div>
    </div>
  );
};

/** digital safe keypad readout: digits type in on cue, then UNLOCKED */
const Keypad: React.FC<{ t: number; c: Code; b: number; y: number; i: number }> = ({ t, c, b, y, i }) => {
  const v = vis(t, c.a, b, 0.15);
  if (v <= 0) return null;
  const done = c.digits[c.digits.length - 1] + 0.25;
  const ok = t >= done;
  const okK = pop(t, done);
  const k = p(t, c.a, c.a + 0.35, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: v, transform: `translateY(${(1 - k) * 300}px)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, ...T(50, { textShadow: "0 4px 0 #000" }) }}>
        <span style={{ padding: "2px 16px 8px", borderRadius: 14, background: C.yellow, color: "#111" }}>{String(i + 1).padStart(2, "0")}</span>
        <span>{c.place}</span>
      </div>
      <div style={{ display: "flex", gap: 14, padding: "20px 26px", borderRadius: 28, background: "linear-gradient(180deg,#1a2a1f,#0b130e)", border: `6px solid ${ok ? C.green : "#555"}`, boxShadow: `0 0 ${ok ? 50 : 10}px ${ok ? C.green : "#000"}, ${SHADOW}` }}>
        {c.code.split("").map((d, j) => {
          const on = t >= c.digits[j];
          const kk = pop(t, c.digits[j]);
          return <div key={j} style={{ width: 110, height: 140, borderRadius: 16, background: on ? "#0f2a18" : "#111", border: `4px solid ${on ? "#5cff8d" : "#333"}`, display: "flex", alignItems: "center", justifyContent: "center", ...T(104, { color: "#5cff8d", fontVariantNumeric: "tabular-nums", textShadow: on ? "0 0 18px #5cff8d" : "none" }) }}><span style={{ transform: `scale(${on ? kk : 0})` }}>{d}</span></div>;
        })}
      </div>
      <div style={{ height: 70, display: "flex", alignItems: "center" }}>
        {ok && <div style={{ padding: "6px 30px 10px", borderRadius: 40, background: C.green, boxShadow: `0 0 0 4px #fff, ${SHADOW}`, transform: `scale(${okK}) rotate(-3deg)`, ...T(44) }}>🔓 UNLOCKED</div>}
      </div>
    </div>
  );
};

/** recap of the 10 codes */
const Recap: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b, 0.2);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 470, opacity: v, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
      {CODES.map((c, i) => {
        const k = p(t, a + 0.05 + i * 0.05, a + 0.35 + i * 0.05, BOUNCE);
        return (
          <div key={i} style={{ padding: "12px 16px 14px", borderRadius: 18, background: "rgba(10,8,16,.92)", borderLeft: `8px solid ${C.green}`, boxShadow: SHADOW, transform: `scale(${k})` }}>
            <div style={{ ...T(52, { color: "#5cff8d", fontVariantNumeric: "tabular-nums" }) }}><span style={{ fontSize: 30, color: C.yellow, marginRight: 10 }}>{String(i + 1).padStart(2, "0")}</span>{c.code}</div>
            <div style={{ ...T(22, { color: "#ddd", marginTop: 4, whiteSpace: "nowrap", overflow: "hidden" }) }}>{c.place}</div>
          </div>
        );
      })}
    </div>
  );
};

export const ShadowSafe: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.04] as [number, string, number]),
    [0.1, "swish_long", 0.08], [0.5, "boom", 0.05], [S(3.28), "pop", 0.07],
    ...CODES.map((c) => [c.a, "whoosh", 0.06] as [number, string, number]),
    ...CODES.flatMap((c) => c.digits.map((d) => [d, "tick", 0.1] as [number, string, number])),
    ...CODES.map((c) => [c.digits[c.digits.length - 1] + 0.25, "ding", 0.07] as [number, string, number]),
    [REP, "swish_short", 0.08], [REP + 0.3, "impact", 0.05], [FOLLOW, "pop", 0.08], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : SAFE_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.05} b={CODES[0].a} y={340} size={84} text="GTA 6 SAFE CODES 🔐" hl={["SAFE", "CODES"]} />
      <ImgCard t={t} a={0.3} b={CODES[0].a} src="shadowsafe/vault.png" top={470} w={760} ratio={1.582} accent={C.green} mode="zoom" />
      <Chip t={t} at={0.9} b={CODES[0].a} y={1010} bg={C.purple} size={46} from="pop">PART 1 · CODES 1–10</Chip>
      <Chip t={t} at={S(3.28)} b={CODES[0].a} y={1120} bg={C.pink} size={46} from="left">💾 SAVE THIS</Chip>

      {/* codes */}
      <SafeMap t={t} a={CODES[0].a - 0.1} b={REP} />
      {CODES.map((c, i) => <Keypad key={i} t={t} c={c} i={i} b={i + 1 < CODES.length ? CODES[i + 1].a : REP} y={MAP_TOP + MAP_H + 50} />)}

      {/* recap + follow */}
      <Title t={t} at={REP} b={stop} y={350} size={66} text="📸 SCREENSHOT THIS" hl={["SCREENSHOT"]} />
      <Recap t={t} a={REP + 0.1} b={stop} />
      <Stamp t={t} at={REP + 0.3} b={FOLLOW} y={1330} text="PLAYER-REPORTED" color={C.orange} size={58} rot={-5} />
      <Chip t={t} at={FOLLOW} b={stop} y={1330} bg={C.pink} size={44} from="pop">➡️ FOLLOW FOR PART 2</Chip>

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowsafe/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
