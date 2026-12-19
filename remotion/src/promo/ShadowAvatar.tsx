/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): the GTA 6 cast as iFruit avatars (16 characters).
 * Pictures = the owner's infographic, every avatar circle cropped on its own (no header / page logo).
 * New bits: orbit ring of all 16 avatars for the hook, "contact bubble" pops with a ring burst + name pill
 * on each spoken name, 16-slot mini-avatar contacts tracker, bubbles fly up into the tracker, 4x4 wave grid outro.
 * Mike VO (1.0x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AVATAR_WORDS } from "./shadowAvatarWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, IN, SHADOW, Subscribe, T, TR, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const AVATAR_DURATION = 36.2;
const SRC: ["f" | "t", number][] = [["t", 20], ["f", 120.5], ["t", 44], ["f", 200.5], ["t", 70], ["f", 290.5], ["t", 95], ["f", 370.5], ["t", 128], ["f", 455.5], ["f", 535.5]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.4, s));
const PAGES = makePages(AVATAR_WORDS);

const NAMES = ["JASON DUVAL", "LUCIA CAMINOS", "VICKI", "BRIAN HEDER", "CAL HAMPTON", "DONNIE CARTER", "MIA CAMINOS", "ANDY", "NATE BOZER", "BAE-LUXE", "ROXY", "KENTON REES", "STEFANIE GATES", "WYMAN", "DWNPLY", "LORI HEDER"];
const AT = [5.6, 6.64, 8.32, 9.12, 11.28, 13.36, 15.52, 16.64, 17.36, 19.52, 20.24, 22.48, 23.44, 24.56, 26.32, 28.24];
const COLS = [C.blue, C.pink, C.purple2, C.orange, C.yellow, C.red, C.purple, C.yellow, C.blue, C.pink, C.red, C.green, C.green, C.orange, C.purple2, C.yellow];
type Group = { title: string; hl: string; a: number; b: number; ids: number[]; tag?: string; tagAt?: number };
const GROUPS: Group[] = [
  { title: "THE MAIN DUO", hl: "DUO", a: 4.0, b: 8.0, ids: [0, 1] },
  { title: "CIGARS & A BLACK EYE", hl: "EYE", a: 8.0, b: 15.45, ids: [2, 3, 4, 5], tag: "🚬 STILL SMOKING", tagAt: 12.24 },
  { title: "BLUE SHADES CLUB", hl: "SHADES", a: 15.45, b: 19.45, ids: [6, 7, 8], tag: "😎 NATE'S BLUE SHADES", tagAt: 18.4 },
  { title: "THE REAL DIMEZ", hl: "DIMEZ", a: 19.45, b: 22.4, ids: [9, 10], tag: "🎤 RAP DUO", tagAt: 21.04 },
  { title: "MORE FAMILIAR FACES", hl: "FACES", a: 22.4, b: 26.2, ids: [11, 12, 13] },
  { title: "AND TO FINISH", hl: "FINISH", a: 26.2, b: 29.15, ids: [14, 15] },
];
const OUTRO = 29.15;
const av = (i: number) => staticFile(`shadowavatar/a${i + 1}.png`);

/** positions (centre x, centre y, size) for 2 / 3 / 4 bubbles */
const layout = (n: number) => {
  if (n === 2) return [{ x: 300, y: 860, s: 400 }, { x: 780, y: 860, s: 400 }];
  if (n === 3) return [{ x: 200, y: 880, s: 310 }, { x: 540, y: 820, s: 310 }, { x: 880, y: 880, s: 310 }];
  return [{ x: 330, y: 690, s: 320 }, { x: 750, y: 690, s: 320 }, { x: 330, y: 1120, s: 320 }, { x: 750, y: 1120, s: 320 }];
};

/** contact bubble: springs in, ring burst, name pill; flies up into the tracker on exit */
const Bubble: React.FC<{ t: number; at: number; b: number; i: number; x: number; y: number; s: number; slot: number }> = ({ t, at, b, i, x, y, s, slot }) => {
  if (t < at - 0.05 || t > b + 0.05) return null;
  const k = p(t, at, at + 0.55, BOUNCE);
  const fly = p(t, b - 0.35 + slot * 0.04, b, IN);
  const burst = p(t, at, at + 0.7);
  const col = COLS[i];
  const tx = mix(0, trackerX(i) - x, fly), ty = mix(0, 262 - y, fly), sc = mix(0.2 + 0.8 * k, 0.12, fly);
  const bob = Math.sin((t - at) * 2.4 + i) * 8;
  return (
    <div style={{ position: "absolute", left: x - s / 2, top: y - s / 2 + bob, width: s, height: s, transform: `translate(${tx}px, ${ty}px) scale(${sc}) rotate(${(1 - k) * -30}deg)`, opacity: 1 - fly * 0.3 }}>
      {burst < 1 && <div style={{ position: "absolute", left: -s * 0.3 * burst, top: -s * 0.3 * burst, width: s * (1 + 0.6 * burst), height: s * (1 + 0.6 * burst), borderRadius: "50%", border: `${10 * (1 - burst)}px solid ${col}`, opacity: 1 - burst }} />}
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", boxShadow: `0 0 0 8px #fff, 0 0 0 14px ${col}, 0 0 ${40 + 16 * Math.sin((t - at) * 4)}px ${col}, ${SHADOW}` }} />
      <Img src={av(i)} style={{ position: "absolute", inset: 0, width: s, height: s, borderRadius: "50%" }} />
      <div style={{ position: "absolute", left: -120, right: -120, top: s + 26, display: "flex", justifyContent: "center", opacity: 1 - fly }}>
        <div style={{ padding: "8px 22px 12px", borderRadius: 16, background: col, boxShadow: SHADOW, transform: `scale(${pop(t, at + 0.15)})`, whiteSpace: "nowrap", ...T(s > 350 ? 46 : 38, { color: col === C.yellow ? "#111" : "#fff" }) }}>{NAMES[i]}</div>
      </div>
    </div>
  );
};
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const trackerX = (i: number) => 540 - (16 * 46 + 15 * 6) / 2 + i * 52 + 23 - 50;

/** 16 mini avatars that fill up as each one is shown */
const Tracker: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, GROUPS[0].a, OUTRO);
  if (v <= 0) return null;
  const n = AT.filter((a, i) => {
    const g = GROUPS.find((gg) => gg.ids.includes(i))!;
    return t >= g.b - 0.05 || (t >= a && false);
  }).length;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 240, display: "flex", justifyContent: "center", alignItems: "center", gap: 6, opacity: v }}>
      {NAMES.map((_, i) => {
        const g = GROUPS.find((gg) => gg.ids.includes(i))!;
        const on = t >= g.b - 0.05;
        const k = on ? p(t, g.b - 0.05, g.b + 0.3, BOUNCE) : 1;
        return (
          <div key={i} style={{ width: 46, height: 46, borderRadius: "50%", overflow: "hidden", background: "rgba(0,0,0,.55)", border: `3px solid ${on ? COLS[i] : "rgba(255,255,255,.35)"}`, transform: `scale(${on ? 0.7 + 0.3 * k + 0.25 * Math.max(0, 1 - (t - g.b) * 3) : 1})` }}>
            {on && <Img src={av(i)} style={{ width: "100%", height: "100%" }} />}
          </div>
        );
      })}
      <div style={{ marginLeft: 8, padding: "6px 14px 10px", borderRadius: 14, background: C.yellow, boxShadow: SHADOW, ...T(32, { color: "#111" }) }}>{n}/16</div>
    </div>
  );
};

/** hook: all 16 orbit around a centre label, then get sucked in */
const Orbit: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const suck = p(t, b - 0.45, b, IN);
  const R = 340 * (1 - suck * 0.9);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, opacity: v }}>
      {NAMES.map((_, i) => {
        const k = p(t, a + 0.1 + i * 0.07, a + 0.5 + i * 0.07, BOUNCE);
        const ang = (i / 16) * Math.PI * 2 + (t - a) * 0.9;
        const x = 540 + Math.cos(ang) * R, y = 880 + Math.sin(ang) * R;
        const s = 150;
        return <div key={i} style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: "50%", overflow: "hidden", boxShadow: `0 0 0 5px #fff, 0 0 0 9px ${COLS[i]}, ${SHADOW}`, transform: `scale(${k})` }}><Img src={av(i)} style={{ width: s, height: s }} /></div>;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, display: "flex", justifyContent: "center" }}>
        <div style={{ transform: `translateY(-50%) scale(${pop(t, a + 0.9) * (1 - suck)})`, padding: "18px 34px 22px", borderRadius: 30, background: "rgba(10,8,16,.92)", border: `5px solid ${C.yellow}`, boxShadow: SHADOW, textAlign: "center" }}>
          <div style={T(96, { color: C.yellow, lineHeight: 1 })}>16</div>
          <div style={T(38)}>AVATARS</div>
        </div>
      </div>
    </div>
  );
};

/** outro: 4x4 wave grid */
const Grid: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const s = 200, g = 26;
  return (
    <div style={{ position: "absolute", left: 540 - (4 * s + 3 * g) / 2, top: 620, width: 4 * s + 3 * g, display: "flex", flexWrap: "wrap", gap: g, opacity: v }}>
      {NAMES.map((_, i) => {
        const r = Math.floor(i / 4), c = i % 4;
        const k = p(t, a + (r + c) * 0.06, a + 0.4 + (r + c) * 0.06, BOUNCE);
        const wave = Math.sin(t * 4 - (r + c) * 0.7) * 10;
        return <div key={i} style={{ width: s, height: s, borderRadius: "50%", overflow: "hidden", boxShadow: `0 0 0 5px #fff, 0 0 0 9px ${COLS[i]}, ${SHADOW}`, transform: `translateY(${wave}px) scale(${k})` }}><Img src={av(i)} style={{ width: s, height: s }} /></div>;
      })}
    </div>
  );
};

export const ShadowAvatar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 33.3, subAt = 33.4, tapT = 34.7;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [1.0, "pop", 0.08], [3.55, "whoosh", 0.08],
    ...GROUPS.map((g) => [g.a, "ding", 0.06] as [number, string, number]),
    ...AT.map((a) => [a, "pop", 0.08] as [number, string, number]),
    ...GROUPS.map((g) => [g.b - 0.3, "swish_short", 0.05] as [number, string, number]),
    ...GROUPS.filter((g) => g.tagAt).map((g) => [g.tagAt!, "tick", 0.1] as [number, string, number]),
    [OUTRO, "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : AVATAR_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={GROUPS[0].a} y={330} size={70} text="GTA 6 CAST AS iFRUIT AVATARS" hl={["iFRUIT"]} />
      <Orbit t={t} a={0.2} b={GROUPS[0].a} />

      <Tracker t={t} />
      {GROUPS.map((g, gi) => {
        const L = layout(g.ids.length);
        return (
          <React.Fragment key={gi}>
            <Title t={t} at={g.a} b={g.b} y={410} size={g.title.length > 16 ? 56 : 64} text={g.title} hl={[g.hl]} />
            {g.ids.map((id, j) => <Bubble key={id} t={t} at={AT[id]} b={g.b} i={id} x={L[j].x} y={L[j].y} s={L[j].s} slot={j} />)}
            {g.tag && <Chip t={t} at={g.tagAt!} b={g.b} y={g.ids.length === 4 ? 1450 : 1290} bg={COLS[g.ids[g.ids.length - 1]] === C.yellow ? C.orange : COLS[g.ids[g.ids.length - 1]]} size={42} from={gi % 2 ? "right" : "left"}>{g.tag}</Chip>}
          </React.Fragment>
        );
      })}

      {/* outro */}
      <Title t={t} at={OUTRO} b={stop} y={480} size={64} text="WHICH AVATAR NAILED IT?" hl={["NAILED"]} />
      <Grid t={t} a={OUTRO} b={stop} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowavatar/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
