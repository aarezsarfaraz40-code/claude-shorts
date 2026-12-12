/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 8 best fan-spotted movie references in GTA 6 (+8 more).
 * Classic Shadow edit: full-screen GTA 6 gameplay, only the MOVIE side of the owner's reference pictures
 * (cropped + lightly graded) pops in as small cards with a "✓ ALSO IN GTA 6" sticker — no GTA 6 look-alike
 * images and no claims about how the nod looks in game. Film-strip hook, TV static on horror picks,
 * "+8 MORE" wall. Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { MOV_WORDS } from "./shadowMovWords";
import { BOUNCE, C, CardMode, Captions, Chip, CutFlash, Dots, F, Gameplay, ImgCard, SHADOW, STROKE, Stamp, Subscribe, T, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const MOV_DURATION = 41.6;
const SRC = [557.4, 570.3, 579.0, 634.2, 646.4, 664.1, 729.2, 749.3, 764.2, 774.4, 784.1, 832.1, 844.3, 794.3, 804.0, 889.3, 937.4, 972.3, 1009.4, 1024.3, 1042.0, 1054.2];
const AT = [0, 2.5, 4.06, 5.78, 7.42, 9.14, 10.76, 12.12, 13.7, 15.12, 17.12, 18.9, 20.96, 22.86, 24.34, 25.56, 27.1, 28.26, 30.9, 33.68, 36.62, 39.34];
const SHOTS = AT.map((a, i) => F(a, SRC[i]));
const PAGES = makePages(MOV_WORDS);
const MOVIE = 504 / 420;

type Item = { a: number; b: number; src: string; accent: string; name: string; tag: string; mode: CardMode; tv?: boolean };
const ITEMS: Item[] = [
  { a: 5.78, b: 9.06, src: "shadowmov/scarface_m.png", accent: C.orange, name: "SCARFACE", tag: "🎬 1983 · CRIME CLASSIC", mode: "flip" },
  { a: 9.14, b: 12.05, src: "shadowmov/heat_m.png", accent: "#9CA3AF", name: "HEAT", tag: "🎬 1995 · BANK HEIST", mode: "swing" },
  { a: 12.12, b: 15.05, src: "shadowmov/t2_m.png", accent: "#3B82F6", name: "TERMINATOR 2", tag: "🎬 1991 · ARNOLD", mode: "drop" },
  { a: 15.12, b: 18.82, src: "shadowmov/bbad_m.png", accent: C.green, name: "BREAKING BAD", tag: "📺 2008 · TV SHOW", mode: "polaroid" },
  { a: 18.9, b: 22.78, src: "shadowmov/miami_m.png", accent: "#22D3EE", name: "MIAMI VICE", tag: "📺 1984 · TV SHOW", mode: "zoom" },
  { a: 22.86, b: 25.48, src: "shadowmov/ring_m.png", accent: "#60A5FA", name: "THE RING", tag: "🎬 2002 · HORROR", mode: "glitch", tv: true },
  { a: 25.56, b: 28.18, src: "shadowmov/saw_m.png", accent: C.red, name: "SAW", tag: "🎬 2004 · HORROR", mode: "glitch", tv: true },
  { a: 28.26, b: 30.82, src: "shadowmov/diehard_m.png", accent: C.yellow, name: "DIE HARD", tag: "🎬 1988 · ACTION", mode: "unfold" },
];
const MORE = ["pulp", "petsem", "fallen", "hulk", "2f2f", "pines", "xmen", "light"];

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
  const all = [...ITEMS.map((it) => it.src), ...MORE.map((m) => `shadowmov/${m}_m.png`)];
  const fw = 210, fh = 175, gap = 18;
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
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "grid", gridTemplateColumns: "210px 210px 210px 210px", justifyContent: "center", gap: 20, opacity: v }}>
      {MORE.map((m, i) => {
        const k = p(t, a + 0.06 * i, a + 0.36 + 0.06 * i, BOUNCE);
        const lit = Math.floor((t - a) * 5) % 8 === i;
        return (
          <div key={i} style={{ position: "relative", width: 210, height: 230, borderRadius: 16, overflow: "hidden", boxShadow: `0 0 0 4px ${lit ? C.yellow : "#fff"}, ${SHADOW}`, transform: `translateX(${(1 - k) * (i % 2 ? 700 : -700)}px) rotate(${(1 - k) * (i % 2 ? 20 : -20)}deg) scale(${lit ? 1.04 : 1})` }}>
            <Img src={staticFile(`shadowmov/${m}_m.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            {(m === "pulp" || m === "petsem") && t > (m === "pulp" ? 34.76 : 35.52) && <div style={{ position: "absolute", inset: 0, boxShadow: `inset 0 0 0 7px ${C.yellow}` }} />}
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
  const subAt = 39.34, tapT = 40.4;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [1.4, "riser", 0.05], [2.64, "pop", 0.08], [4.45, "boom", 0.08],
    ...ITEMS.flatMap((it) => [[it.a, "whoosh", 0.1], [it.a + 0.3, "pop", 0.08], [it.a + 1.1, "ding", 0.08], [it.a + 0.8, "pop", 0.06]] as [number, string, number][]),
    [22.86, "glitch", 0.08], [25.56, "glitch", 0.08],
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => [31.0 + i * 0.05, "pop", 0.04] as [number, string, number]), [32.16, "ding", 0.09],
    ...MORE.map((_, i) => [33.75 + i * 0.06, "pop", 0.04] as [number, string, number]),
    [36.62, "impact", 0.1], [38.1, "pop", 0.08],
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
      {t > 5.7 && t < 30.85 && <div style={{ position: "absolute", left: 0, right: 0, top: 365, display: "flex", justifyContent: "center", opacity: vis(t, 5.78, 30.82) }}>
        <div style={{ padding: "4px 16px 7px", borderRadius: 12, background: "rgba(0,0,0,.6)", ...T(24, { letterSpacing: 3, color: "#ddd" }) }}>FAN-SPOTTED · NOT CONFIRMED</div>
      </div>}
      {ITEMS.map((it, i) => {
        const g = pop(t, it.a + 1.1);
        return (
          <React.Fragment key={i}>
            <ImgCard t={t} a={it.a} b={it.b} src={it.src} top={450} w={it.mode === "polaroid" ? 560 : 600} ratio={MOVIE} mode={it.mode} accent={it.accent}
              badge={<>
                <div style={{ position: "absolute", left: -30, top: -40, width: 104, height: 104, borderRadius: "50%", background: C.yellow, border: "6px solid #fff", boxShadow: SHADOW, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, it.a + 0.25)}) rotate(${(1 - pop(t, it.a + 0.25)) * -180}deg)`, ...T(60, { color: "#111" }) }}>{i + 1}</div>
                <div style={{ position: "absolute", right: -40, top: -34, padding: "10px 20px 14px", borderRadius: 18, background: C.green, border: "5px solid #fff", boxShadow: SHADOW, transform: `scale(${g}) rotate(${(1 - g) * 60 + 6}deg)`, ...T(38) }}>✓ ALSO IN GTA 6</div>
              </>}>
              {it.tv && <Static t={t} a={it.a} />}
            </ImgCard>
            <Title t={t} at={it.a + 0.4} b={it.b} y={1075} size={it.name.length > 10 ? 84 : 100} text={it.name} hl={[it.name.split(" ").pop() as string]} />
            <Chip t={t} at={it.a + 0.8} b={it.b} y={1200} size={44} from={i % 2 ? "right" : "left"}>{it.tag}</Chip>
          </React.Fragment>
        );
      })}

      {/* all 8 have a nod in GTA 6 */}
      <Title t={t} at={30.9} b={33.6} y={360} size={62} text="ALL 8 = HIDDEN IN GTA 6" hl={["GTA", "6"]} />
      <Thumbs t={t} items={ITEMS} a={30.95} b={33.6} top={500} numbered />
      <Chip t={t} at={32.16} b={33.6} y={960} bg={C.green} size={50} from="pop">✅ A NOD TO EACH ONE</Chip>

      {/* +8 more */}
      <Title t={t} at={33.68} b={36.55} y={330} size={84} text="+8 MORE 🎞" hl={["+8"]} />
      <MoreWall t={t} a={33.75} b={36.55} top={430} />

      {/* honest framing + outro */}
      <Stamp t={t} at={36.62} b={39.3} y={540} text="NOT CONFIRMED" color={C.red} size={90} />
      <Chip t={t} at={36.94} b={39.3} y={660} bg={C.red} size={44} from="pop">BY ROCKSTAR · FAN-SPOTTED</Chip>
      <Title t={t} at={38.06} b={39.3} y={780} size={68} text="WHICH DID YOU SPOT? 👇" hl={["YOU"]} />
      <Thumbs t={t} items={ITEMS} a={38.1} b={39.3} top={900} numbered />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={39.3} />
      <Audio src={staticFile("shadowmov/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
