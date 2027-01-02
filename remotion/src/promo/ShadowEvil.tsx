/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): fans' "evil scale" of GTA main characters
 * (Professional → Hardened → Violent → Psycho → Irredeemable).
 * Classic Shadow edit: full-screen GTA 6 gameplay, the owner's own reference picture cropped into
 * character cards. New bits: 5-step evil meter built from the reference's own emoji tiles, head rows
 * that deal in like cards, Trevor drumroll + screen shake, hot-take flames.
 * Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { EVIL_WORDS } from "./shadowEvilWords";
import { BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, IN, ImgCard, Poll, SHADOW, STROKE, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const EVIL_DURATION = 34.9;
const SHOTS = [F(0, 686.0), F(3.3, 715.6), F(6.35, 824.0), F(8.0, 836.1), F(10.45, 873.2), F(12.45, 963.8), F(13.75, 975.9), F(15.8, 1034.0),
  F(18.2, 1058.2), F(20.9, 1093.9), F(23.55, 1134.0), F(25.7, 1193.1), F(28.0, 1243.2), F(29.45, 1277.8), F(32.1, 1304.1)];
const PAGES = makePages(EVIL_WORDS);

const TIERS = [
  { a: 6.35, b: 10.42, src: "shadowevil/l_pro.png", col: "#F4C542", name: "PROFESSIONAL" },
  { a: 10.45, b: 13.72, src: "shadowevil/l_hard.png", col: C.orange, name: "HARDENED" },
  { a: 13.75, b: 18.18, src: "shadowevil/l_viol.png", col: C.purple2, name: "VIOLENT" },
  { a: 18.2, b: 20.9, src: "shadowevil/l_psy.png", col: "#9AA3C7", name: "PSYCHO" },
  { a: 20.92, b: 25.7, src: "shadowevil/l_irr.png", col: C.red, name: "IRREDEEMABLE" },
];

/** the five emoji tiles from the reference as a meter; current tier grows + glows, arrow slides under */
const EvilMeter: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const cur = TIERS.findIndex((x) => t >= x.a && t < x.b);
  const w = 150, gap = 14;
  const arrowX = cur < 0 ? 0 : cur * (w + gap) + w / 2;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v }}>
      <div style={{ position: "relative", display: "flex", gap }}>
        {TIERS.map((x, i) => {
          const on = i === cur, done = cur > i;
          const k = p(t, a + i * 0.08, a + 0.4 + i * 0.08, BOUNCE);
          return (
            <div key={i} style={{ width: w, height: w * 1.23, borderRadius: 18, overflow: "hidden", transform: `translateY(${(1 - k) * -300}px) scale(${on ? 1.12 + 0.03 * Math.sin(t * 8) : 0.92})`, boxShadow: on ? `0 0 0 5px #fff, 0 0 34px ${x.col}` : `0 0 0 3px rgba(255,255,255,.5)`, filter: on || done ? undefined : "grayscale(.8) brightness(.55)" }}>
              <Img src={staticFile(x.src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          );
        })}
        {cur >= 0 && <div style={{ position: "absolute", left: arrowX - 22, top: w * 1.23 + 16, width: 0, height: 0, borderLeft: "22px solid transparent", borderRight: "22px solid transparent", borderBottom: `30px solid ${TIERS[cur].col}`, filter: "drop-shadow(0 4px 6px rgba(0,0,0,.6))" }} />}
      </div>
    </div>
  );
};

type Head = { at: number; src: string; r: number; name: string; sub?: string };
/** character cards dealt in one by one with a name chip under each */
const HeadRow: React.FC<{ t: number; b: number; top: number; h: number; heads: Head[]; col: string; shake?: number }> = ({ t, b, top, h, heads, col, shake = 0 }) => {
  const v = vis(t, heads[0].at, b);
  if (v <= 0) return null;
  const sx = shake && t > shake ? Math.sin(t * 70) * 10 * (1 - p(t, shake, shake + 0.6)) : 0;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", gap: 26, opacity: v, transform: `translateX(${sx}px)` }}>
      {heads.map((hd, i) => {
        if (t < hd.at - 0.05) return <div key={i} style={{ width: h * hd.r }} />;
        const k = p(t, hd.at, hd.at + 0.45, BOUNCE);
        const out = p(t, b - 0.25, b, IN);
        return (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, transform: `translateY(${(1 - k) * 700 + out * 300}px) rotate(${(1 - k) * (i % 2 ? 25 : -25) + (i % 2 ? 2 : -2) + Math.sin((t - hd.at) * 2) * 1.5}deg)` }}>
            <div style={{ width: h * hd.r, height: h, borderRadius: 22, overflow: "hidden", boxShadow: `0 0 0 6px #fff, 0 0 ${30 + 14 * Math.sin(t * 5)}px ${col}, ${SHADOW}` }}>
              <Img src={staticFile(hd.src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 15%", transform: `scale(${1.02 + 0.04 * p(t, hd.at, b)})` }} />
            </div>
            <div style={{ padding: "6px 20px 10px", borderRadius: 16, background: col, border: "4px solid #fff", boxShadow: SHADOW, textAlign: "center", transform: `scale(${pop(t, hd.at + 0.2)})`, ...T(hd.name.length > 8 ? 34 : 40, { color: col === "#F4C542" || col === "#9AA3C7" ? "#111" : "#fff" }) }}>
              {hd.name}{hd.sub && <div style={T(22, { color: "inherit", opacity: 0.85 })}>{hd.sub}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** red pulse vignette for the irredeemable reveal */
const RedPulse: React.FC<{ t: number; at: number; b: number }> = ({ t, at, b }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  return <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(229,36,59,${0.35 + 0.2 * Math.sin(t * 9)}) 100%)`, opacity: v }} />;
};

/** dots that build tension before the reveal */
const Drumroll: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b, 0.15);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", gap: 30, opacity: v, transform: "translateY(-50%)" }}>
      {[0, 1, 2].map((i) => <div key={i} style={{ width: 54, height: 54, borderRadius: 27, background: C.red, border: "5px solid #fff", transform: `translateY(${Math.sin(t * 12 - i * 0.9) * 26}px) scale(${pop(t, at + i * 0.15)})` }} />)}
      <div style={{ fontSize: 90, transform: `scale(${pop(t, at + 0.4)}) rotate(${Math.sin(t * 20) * 10}deg)` }}>🥁</div>
    </div>
  );
};

/** flames rising around a "HOT TAKE" stamp */
const Flames: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, height: 0, opacity: v }}>
      {Array.from({ length: 9 }, (_, i) => {
        const q = ((t - at) * 0.9 + i * 0.37) % 1;
        return <div key={i} style={{ position: "absolute", left: 140 + i * 95, top: -q * 160, fontSize: 70 + (i % 3) * 14, opacity: (1 - q) * pop(t, at + i * 0.04) }}>🔥</div>;
      })}
    </div>
  );
};

export const ShadowEvil: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 32.1, tapT = 33.3;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.3, "pop", 0.08], [3.3, "pop", 0.07], [4.24, "glitch", 0.08],
    [6.4, "ding", 0.08], [6.96, "pop", 0.09], [8.08, "pop", 0.09],
    [10.48, "ding", 0.08], [11.52, "pop", 0.09], [12.48, "pop", 0.09],
    [13.8, "ding", 0.08], [14.76, "pop", 0.09], [15.84, "pop", 0.09], [16.96, "pop", 0.09],
    [18.24, "glitch", 0.08], [19.28, "pop", 0.09],
    [20.96, "riser", 0.06], [21.6, "tick", 0.1], [22.0, "tick", 0.1], [22.4, "tick", 0.1], [22.8, "tick", 0.1], [23.2, "tick", 0.1], [23.6, "boom", 0.1], [24.56, "impact", 0.09],
    [25.76, "pop", 0.08], [26.96, "glitch", 0.08], [28.24, "boom", 0.07],
    [29.48, "pop", 0.08], [29.7, "pop", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : EVIL_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((s) => s.at)} />
      <RedPulse t={t} at={23.6} b={25.7} />

      {/* 0-6.3: the fan ranking */}
      <Title t={t} at={0.1} b={6.3} y={320} size={84} text="GTA EVIL SCALE 😈" hl={["EVIL"]} />
      <ImgCard t={t} a={0.2} b={6.3} src="shadowevil/full.png" top={410} w={640} ratio={1080 / 1428} mode="swing" accent={C.purple} zoomTo={{ at: 3.3, x: 0.5, y: 0.95, s: 1.25 }} />
      <Chip t={t} at={0.6} b={6.3} y={1330} bg={C.purple} size={46} from="pop">🗳 FAN RANKING</Chip>

      {/* 6.35-25.7: tier by tier */}
      <EvilMeter t={t} a={6.35} b={25.7} y={250} />
      <HeadRow t={t} b={10.42} top={560} h={430} col="#F4C542" heads={[
        { at: 6.96, src: "shadowevil/franklin.png", r: 210 / 282, name: "FRANKLIN", sub: "GTA V" },
        { at: 8.08, src: "shadowevil/jason.png", r: 0.8, name: "JASON", sub: "GTA 6" }]} />
      <HeadRow t={t} b={13.72} top={560} h={430} col={C.orange} heads={[
        { at: 11.52, src: "shadowevil/cj.png", r: 208 / 330, name: "CJ", sub: "SAN ANDREAS" },
        { at: 12.48, src: "shadowevil/johnny.png", r: 0.6, name: "JOHNNY", sub: "THE LOST & DAMNED" }]} />
      <HeadRow t={t} b={18.18} top={560} h={400} col={C.purple2} heads={[
        { at: 14.76, src: "shadowevil/tommy.png", r: 212 / 336, name: "TOMMY", sub: "VICE CITY" },
        { at: 15.84, src: "shadowevil/niko.png", r: 0.6, name: "NIKO", sub: "GTA IV" },
        { at: 16.96, src: "shadowevil/lucia.png", r: 0.6, name: "LUCIA", sub: "GTA 6" }]} />
      <HeadRow t={t} b={20.9} top={560} h={460} col="#9AA3C7" heads={[
        { at: 19.28, src: "shadowevil/michael.png", r: 218 / 390 * 1.25, name: "MICHAEL", sub: "GTA V" }]} />
      <Drumroll t={t} at={21.3} b={23.55} y={760} />
      <HeadRow t={t} b={25.7} top={560} h={500} col={C.red} shake={23.6} heads={[
        { at: 23.6, src: "shadowevil/trevor.png", r: 194 / 402 * 1.3, name: "TREVOR", sub: "GTA V" }]} />
      <Stamp t={t} at={24.56} b={25.7} y={1300} text="OBVIOUSLY 😂" color={C.red} size={76} />

      {/* 25.76-28.9: hot take */}
      <Title t={t} at={25.76} b={29.4} y={320} size={70} text="MICHAEL = PSYCHO?" hl={["PSYCHO?"]} />
      <ImgCard t={t} a={25.8} b={29.4} src="shadowevil/michael.png" top={440} w={400} ratio={218 / 390} mode="glitch" accent={C.orange} />
      <Flames t={t} at={28.24} b={29.4} y={1350} />
      <Stamp t={t} at={28.24} b={29.4} y={1330} text="HOT TAKE 🔥" color={C.orange} size={80} />

      {/* outro */}
      <Title t={t} at={29.48} b={31.95} y={860} size={72} text="DO YOU AGREE? 👇" hl={["AGREE?"]} />
      <Poll t={t} at={29.7} b={31.95} y={1030} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={31.95} />
      <Audio src={staticFile("shadowevil/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
