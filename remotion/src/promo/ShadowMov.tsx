/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 8 best fan-spotted movie references in GTA 6 (+8 more).
 * Classic Shadow edit: full-screen GTA 6 gameplay, the owner's own reference pictures (movie | GTA 6 pairs,
 * cropped + lightly graded) pop in as small cards. New: GTA 6 half stays hidden behind a "?" shutter, then
 * wipes open; film-strip hook; TV static on the horror picks; 2x4 "+8 MORE" wall. Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { MOV_WORDS } from "./shadowMovWords";
import { BOUNCE, C, CardMode, Captions, Chip, CutFlash, Dots, F, Gameplay, ImgCard, SHADOW, STROKE, Stamp, Subscribe, T, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const MOV_DURATION = 41.8;
const SRC = [557.4, 570.3, 579.0, 634.2, 646.4, 664.1, 729.2, 749.3, 764.2, 774.4, 784.1, 832.1, 844.3, 794.3, 804.0, 889.3, 937.4, 972.3, 1009.4, 1024.3, 1042.0, 1054.2];
const AT = [0, 2.38, 3.98, 5.56, 7.84, 10.06, 11.96, 13.78, 16.1, 17.7, 19.92, 21.38, 23.56, 24.6, 26.72, 27.78, 29.8, 31.42, 33.34, 34.32, 37.12, 39.66];
const SHOTS = AT.map((a, i) => F(a, SRC[i]));
const PAGES = makePages(MOV_WORDS);
const PAIR = 849 / 336;

type Item = { a: number; b: number; src: string; accent: string; name: string; rv: number; chip: string; chipAt: number; mode: CardMode; tv?: boolean };
const ITEMS: Item[] = [
  { a: 5.56, b: 9.98, src: "shadowmov/scarface.png", accent: C.orange, name: "SCARFACE", rv: 7.2, chip: "🌺 FLORAL SHIRT + SHADES", chipAt: 7.3, mode: "flip" },
  { a: 10.06, b: 13.7, src: "shadowmov/heat.png", accent: "#9CA3AF", name: "HEAT", rv: 11.3, chip: "🏒 HOCKEY-MASK BANK ROBBER", chipAt: 11.34, mode: "swing" },
  { a: 13.78, b: 17.62, src: "shadowmov/t2.png", accent: "#3B82F6", name: "TERMINATOR 2", rv: 15.3, chip: "📦 HALLWAY WALK WITH A BOX", chipAt: 15.48, mode: "drop" },
  { a: 17.7, b: 21.3, src: "shadowmov/bbad.png", accent: C.green, name: "BREAKING BAD", rv: 19.2, chip: "🚐 BALD MAN, GLASSES + AN RV", chipAt: 19.3, mode: "unfold" },
  { a: 21.38, b: 24.52, src: "shadowmov/miami.png", accent: "#22D3EE", name: "MIAMI VICE", rv: 22.9, chip: "🕶 PASTEL SUIT + SUNGLASSES", chipAt: 22.98, mode: "zoom" },
  { a: 24.6, b: 27.7, src: "shadowmov/ring.png", accent: "#60A5FA", name: "THE RING", rv: 25.9, chip: "👻 CREEPY CRAWL AT THE CAMERA", chipAt: 26.06, mode: "glitch", tv: true },
  { a: 27.78, b: 31.35, src: "shadowmov/saw.png", accent: C.red, name: "SAW", rv: 29.3, chip: "📺 MENACING TV MESSAGE", chipAt: 29.46, mode: "glitch", tv: true },
  { a: 31.42, b: 34.25, src: "shadowmov/diehard.png", accent: C.yellow, name: "DIE HARD", rv: 32.6, chip: "🔥 VENT CRAWL WITH A LIGHTER", chipAt: 32.66, mode: "swing" },
];
const MORE = ["pulp", "petsem", "fallen", "hulk", "2f2f", "pines", "xmen", "light"];

/** dark "?" shutter over the GTA 6 half, wipes open to the right at rv */
const Shutter: React.FC<{ t: number; a: number; rv: number; accent: string }> = ({ t, a, rv, accent }) => {
  const k = p(t, rv, rv + 0.45);
  if (k >= 1) return null;
  const pulse = 1 + 0.06 * Math.sin((t - a) * 9);
  return (
    <div style={{ position: "absolute", inset: 0, clipPath: "polygon(55% 0, 100% 0, 100% 100%, 47% 100%)", transform: `translateX(${k * 105}%)` }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #140d22, #07050c)" }} />
      <div style={{ position: "absolute", left: "52%", right: 0, top: 0, bottom: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={T(130, { color: accent, transform: `scale(${pulse})`, textShadow: `0 0 30px ${accent}` })}>?</div>
        <div style={T(30, { letterSpacing: 4, marginTop: -6 })}>IN GTA 6</div>
      </div>
      <div style={{ position: "absolute", left: "47%", top: 0, bottom: 0, width: 10, background: accent, transform: "skewX(-8.7deg)", transformOrigin: "0 100%", boxShadow: `0 0 20px ${accent}` }} />
    </div>
  );
};

/** quick TV-static burst for the horror picks */
const Static: React.FC<{ t: number; a: number }> = ({ t, a }) => {
  const o = 1 - p(t, a, a + 0.55);
  if (o <= 0) return null;
  const seed = Math.floor(t * 30);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: o * 0.8, mixBlendMode: "screen" }}>
      {Array.from({ length: 18 }, (_, i) => {
        const y = ((seed * 37 + i * 53) % 100);
        return <div key={i} style={{ position: "absolute", left: 0, right: 0, top: `${y}%`, height: 3 + ((seed + i) % 5) * 3, background: i % 3 ? "rgba(255,255,255,.55)" : "rgba(120,180,255,.6)" }} />;
      })}
    </div>
  );
};

/** hook: film strip of picture pairs scrolling across */
const FilmStrip: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const all = [...ITEMS.map((it) => it.src), ...MORE.map((m) => `shadowmov/${m}.png`)];
  const fw = 430, fh = 170, gap = 18;
  const x = 60 - (t - a) * 520;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, height: fh + 64, opacity: v, transform: `rotate(-4deg) scale(${0.7 + 0.3 * pop(t, a)})` }}>
      <div style={{ position: "absolute", left: -60, right: -60, top: 0, bottom: 0, background: "#0b0b0d", boxShadow: SHADOW }} />
      {[0, 1].map((r) => <div key={r} style={{ position: "absolute", left: -60, right: -60, top: r ? fh + 44 : 8, height: 14, backgroundImage: "repeating-linear-gradient(90deg, #f5f5f5 0 22px, transparent 22px 44px)", backgroundPosition: `${x % 44}px 0`, opacity: 0.85 }} />)}
      {all.map((s, i) => (
        <div key={i} style={{ position: "absolute", top: 32, left: x + i * (fw + gap), width: fw, height: fh, borderRadius: 8, overflow: "hidden" }}>
          <Img src={staticFile(s)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      ))}
    </div>
  );
};

/** +8 MORE wall: 2 columns x 4 rows of the other pairs, with names */
const MoreWall: React.FC<{ t: number; a: number; b: number; top: number }> = ({ t, a, b, top }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "grid", gridTemplateColumns: "430px 430px", justifyContent: "center", gap: 20, opacity: v }}>
      {MORE.map((m, i) => {
        const k = p(t, a + 0.06 * i, a + 0.36 + 0.06 * i, BOUNCE);
        const lit = Math.floor((t - a) * 5) % 8 === i;
        return (
          <div key={i} style={{ position: "relative", width: 430, height: 170, borderRadius: 16, overflow: "hidden", boxShadow: `0 0 0 4px ${lit ? C.yellow : "#fff"}, ${SHADOW}`, transform: `translateX(${(1 - k) * (i % 2 ? 700 : -700)}px) rotate(${(1 - k) * (i % 2 ? 20 : -20)}deg) scale(${lit ? 1.04 : 1})` }}>
            <Img src={staticFile(`shadowmov/${m}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            {(m === "pulp" || m === "petsem") && t > (m === "pulp" ? 35.42 : 36.12) && <div style={{ position: "absolute", inset: 0, boxShadow: `inset 0 0 0 7px ${C.yellow}` }} />}
          </div>
        );
      })}
    </div>
  );
};

export const ShadowMov: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 39.66, tapT = 40.7;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [1.4, "riser", 0.05], [2.54, "pop", 0.08], [4.5, "boom", 0.08],
    ...ITEMS.flatMap((it) => [[it.a, "whoosh", 0.1], [it.a + 0.3, "pop", 0.08], [it.rv, it.tv ? "glitch" : "ding", 0.09], [it.chipAt, "pop", 0.07]] as [number, string, number][]),
    [24.6, "glitch", 0.08], [27.78, "glitch", 0.08],
    ...MORE.map((_, i) => [34.32 + i * 0.06, "pop", 0.04] as [number, string, number]),
    [37.12, "impact", 0.1], [38.5, "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : MOV_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((s) => s.at)} />

      {/* 0-5.5 hook */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 340, textAlign: "center", opacity: vis(t, 0.1, 5.45), transform: `translateY(-50%) scale(${pop(t, 0.1)})` }}>
        <div style={T(64, { textShadow: STROKE })}>🎬 EVERY MOVIE</div>
        <div style={T(80, { color: C.yellow, textShadow: "0 8px 0 #7A2A00, 0 14px 30px rgba(0,0,0,.6)" })}>REFERENCE</div>
        <div style={T(64, { textShadow: STROKE })}>IN GTA 6</div>
      </div>
      <FilmStrip t={t} a={1.4} b={5.45} y={560} />
      <Chip t={t} at={2.54} b={5.45} y={900} bg={C.pink} size={50}>👀 FANS SPOTTED 16</Chip>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1060, textAlign: "center", opacity: vis(t, 4.4, 5.45), transform: `translateY(-50%) scale(${pop(t, 4.45)}) rotate(-4deg)`, ...T(120, { color: C.yellow, textShadow: STROKE }) }}>TOP 8</div>

      <Dots t={t} items={ITEMS} />
      {t > 5.5 && t < 34.3 && <div style={{ position: "absolute", left: 0, right: 0, top: 365, display: "flex", justifyContent: "center", opacity: vis(t, 5.56, 34.25) }}>
        <div style={{ padding: "4px 16px 7px", borderRadius: 12, background: "rgba(0,0,0,.6)", ...T(24, { letterSpacing: 3, color: "#ddd" }) }}>FAN-SPOTTED · NOT CONFIRMED</div>
      </div>}
      {ITEMS.map((it, i) => (
        <React.Fragment key={i}>
          <ImgCard t={t} a={it.a} b={it.b} src={it.src} top={440} w={960} ratio={PAIR} mode={it.mode} accent={it.accent}
            badge={<div style={{ position: "absolute", left: 10, top: -40, width: 104, height: 104, borderRadius: "50%", background: C.yellow, border: "6px solid #fff", boxShadow: SHADOW, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, it.a + 0.25)}) rotate(${(1 - pop(t, it.a + 0.25)) * -180}deg)`, ...T(60, { color: "#111" }) }}>{i + 1}</div>}>
            <Shutter t={t} a={it.a} rv={it.rv} accent={it.accent} />
            {it.tv && <><Static t={t} a={it.a} /><Static t={t} a={it.rv} /></>}
          </ImgCard>
          <Title t={t} at={it.a + 0.5} b={it.b} y={920} size={it.name.length > 10 ? 80 : 96} text={it.name} hl={[it.name.split(" ").pop() as string]} />
          <Chip t={t} at={it.chipAt} b={it.b} y={1060} bg={it.accent === "#9CA3AF" ? "rgba(10,8,16,.92)" : undefined} size={it.chip.length > 26 ? 42 : 46} from={i % 2 ? "right" : "left"}>{it.chip}</Chip>
        </React.Fragment>
      ))}

      {/* +8 more */}
      <Title t={t} at={34.32} b={37.05} y={330} size={84} text="+8 MORE 🎞" hl={["+8"]} />
      <MoreWall t={t} a={34.4} b={37.05} top={430} />

      {/* honest framing + outro */}
      <Stamp t={t} at={37.12} b={39.6} y={540} text="NOT CONFIRMED" color={C.red} size={90} />
      <Chip t={t} at={37.44} b={39.6} y={660} bg={C.red} size={44} from="pop">BY ROCKSTAR · FAN-SPOTTED</Chip>
      <Title t={t} at={38.5} b={39.6} y={760} size={68} text="WHICH DID YOU SPOT? 👇" hl={["YOU"]} />
      <Thumbs t={t} items={ITEMS} a={38.55} b={39.6} top={900} numbered />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={39.6} />
      <Audio src={staticFile("shadowmov/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
