/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): Rita the fortune teller (Grayson) — find her, wake her, $50 reading, hidden secrets.
 * Pictures = the owner's post: sign, map, neon sign, table and crystal ball cropped on their own (no header / captions / handles).
 * New bits: day→night sky toggle, neon flicker on the PSYCHIC sign, floating Zzz + WAKE UP tap, $ counter to 50,
 * tarot cards flipping to reveal secret spots, purple crystal glow.
 * Mike VO (1.0x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RITA_WORDS } from "./shadowRitaWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, ImgCard, SHADOW, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const RITA_DURATION = 34.8;
const S = (x: number) => x / 1.0;
const SRC = [180, 40, 296, 100, 228, 140, 312, 70, 200, 24, 260];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.2, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(RITA_WORDS);
const HEAD = S(6.0), NIGHT = S(10.72), INSIDE = S(14.48), WAKE = S(17.12), COST = S(19.4), SECRET = S(22.08), OPT = S(26.8), SAVE = S(29.2), ASK = S(30.8), END = S(32.0);
const CARDS: [number, string, string][] = [[S(24.08), "👻", "GHOST SHIP"], [S(24.96), "🐾", "PET CEMETERY"], [S(26.08), "❓", "& MORE"]];

export const ShadowRita: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.04] as [number, string, number]),
    [0.1, "riser", 0.05], [S(5.2), "ding", 0.07], [HEAD, "swish_short", 0.07], [HEAD + 0.6, "pop", 0.06], [NIGHT, "whoosh", 0.07], [S(12.08), "glitch", 0.04],
    [INSIDE, "swish_short", 0.07], [WAKE, "tick", 0.1], [WAKE + 0.15, "bell", 0.06], [COST, "pop", 0.07], ...[0, 1, 2, 3, 4].map((i) => [S(19.92) + i * 0.12, "tick", 0.05] as [number, string, number]),
    [SECRET, "riser", 0.05], ...CARDS.map(([a]) => [a, "swish_short", 0.07] as [number, string, number]), [OPT, "ding", 0.06],
    [SAVE, "pop", 0.08], [ASK, "pop", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const glow = 0.5 + 0.5 * Math.sin(t * 3);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : RITA_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      {/* purple mood tint */}
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, rgba(140,60,255,${0.1 + 0.08 * glow}), transparent 65%)` }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.05} b={HEAD} y={300} size={80} text="FORTUNE TELLER" hl={["FORTUNE"]} />
      <Title t={t} at={S(2.32)} b={HEAD} y={400} size={56} text="KNOWS HIDDEN SECRETS" hl={["SECRETS"]} />
      <ImgCard t={t} a={0.3} b={HEAD} src="shadowrita/ball.png" top={520} w={900} ratio={1.868} accent={C.purple2} mode="zoom" />
      {t > S(5.2) && t < HEAD && <div style={{ position: "absolute", left: 0, right: 0, top: 1030, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "16px 50px", borderRadius: 60, background: C.purple, border: "5px solid #fff", boxShadow: `0 0 ${20 + 20 * glow}px ${C.purple2}`, transform: `scale(${pop(t, S(5.2))})`, ...T(64) }}>🔮 RITA</div>
      </div>}

      {/* location */}
      <ImgCard t={t} a={HEAD} b={NIGHT} src="shadowrita/map.png" top={420} w={940} ratio={2.5} accent={C.green} mode="unfold" />
      {t > HEAD + 0.5 && t < NIGHT && (() => {
        const r = ((t - HEAD) * 1.3) % 1;
        return <div style={{ position: "absolute", left: 70 + 940 * 0.355 - (30 + 70 * r), top: 420 + 376 * 0.5 - (30 + 70 * r), width: 60 + 140 * r, height: 60 + 140 * r, borderRadius: "50%", border: `6px solid ${C.yellow}`, opacity: 1 - r }} />;
      })()}
      <Chip t={t} at={S(6.4)} b={NIGHT} y={860} bg={C.green} size={46} from="left">📍 GRAYSON · SW LUMMOX COUNTY</Chip>
      <Chip t={t} at={S(9.04)} b={NIGHT} y={970} size={46} from="right">🌊 HOUSE ON THE COAST ROAD</Chip>

      {/* night + neon */}
      {(() => {
        const v = vis(t, NIGHT, INSIDE, 0.2);
        if (v <= 0) return null;
        const k = p(t, NIGHT, NIGHT + 0.8);
        return (
          <div style={{ position: "absolute", left: 0, right: 0, top: 300, height: 110, opacity: v }}>
            <div style={{ position: "absolute", left: 540 - 55 + (1 - k) * 0, top: 0, fontSize: 96, transform: `translateY(${k * 60}px)`, opacity: 1 - k }}>☀️</div>
            <div style={{ position: "absolute", left: 540 - 55, top: 0, fontSize: 96, transform: `translateY(${(1 - k) * -60}px)`, opacity: k }}>🌙</div>
          </div>
        );
      })()}
      {(() => {
        const v = vis(t, NIGHT + 0.3, INSIDE, 0.2);
        if (v <= 0) return null;
        const fl = t > S(12.08) && t < S(12.08) + 0.6 ? (Math.floor(t * 20) % 2 ? 0.35 : 1) : 1;
        return <div style={{ opacity: v * fl }}><ImgCard t={t} a={NIGHT + 0.3} b={INSIDE} src="shadowrita/neon.png" top={440} w={940} ratio={2.885} accent={C.pink} mode="flip" /></div>;
      })()}
      <Chip t={t} at={S(12.08)} b={INSIDE} y={820} bg={C.pink} size={46} from="pop">🖐️ NEON HAND SIGN · "PSYCHIC"</Chip>
      <Chip t={t} at={NIGHT} b={INSIDE} y={930} size={44} from="left">🌙 GO AT NIGHT</Chip>

      {/* inside: asleep */}
      <ImgCard t={t} a={INSIDE} b={COST} src="shadowrita/table.png" top={420} w={940} ratio={2.914} accent={C.purple2} mode="swing" />
      {t > S(15.68) && t < WAKE && ["Z", "z", "Z"].map((z, j) => {
        const ph = ((t - S(15.68)) * 0.8 + j / 3) % 1;
        return <div key={j} style={{ position: "absolute", left: 640 + ph * 120 + j * 20, top: 560 - ph * 200, opacity: 1 - ph, ...T(70 - j * 10, { color: "#c9b6ff" }) }}>{z}</div>;
      })}
      <Chip t={t} at={S(15.68)} b={COST} y={820} size={46} from="left">😴 ASLEEP AT THE TABLE</Chip>
      {t > WAKE && t < COST && (() => {
        const k = pop(t, WAKE);
        const tap = t > WAKE + 0.4 && t < WAKE + 0.7;
        return <div style={{ position: "absolute", left: 0, right: 0, top: 940, display: "flex", justifyContent: "center" }}>
          <div style={{ padding: "22px 60px", borderRadius: 26, background: C.yellow, transform: `scale(${k * (tap ? 0.9 : 1)})`, boxShadow: SHADOW, ...T(58, { color: "#111", textShadow: "none" }) }}>👋 WAKE HER UP</div>
        </div>;
      })()}
      <Chip t={t} at={S(18.0)} b={COST} y={1090} bg={C.purple2} size={44} from="right">🪑 SIT DOWN FOR A READING</Chip>

      {/* cost */}
      <ImgCard t={t} a={COST} b={SECRET} src="shadowrita/sign.png" top={420} w={900} ratio={2.5} accent={C.yellow} mode="drop" />
      {(() => {
        const v = vis(t, S(19.92), SECRET, 0.2);
        if (v <= 0) return null;
        const n = Math.round(50 * p(t, S(19.92), S(20.9)));
        return <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", opacity: v, transform: `scale(${pop(t, S(19.92))})`, ...T(150, { color: "#5cff8d" }) }}>${n}</div>;
      })()}
      <Chip t={t} at={S(20.96)} b={SECRET} y={1030} bg={C.green} size={48} from="pop">💵 CASH ONLY</Chip>

      {/* secrets: tarot flips */}
      <Title t={t} at={SECRET} b={SAVE} y={330} size={54} text="SHE KNOWS SECRET SPOTS" hl={["SECRET"]} />
      {(() => {
        const v = vis(t, SECRET, SAVE, 0.2);
        if (v <= 0) return null;
        return (
          <div style={{ position: "absolute", left: 60, right: 60, top: 470, display: "flex", gap: 24, justifyContent: "center", opacity: v }}>
            {CARDS.map(([a, ic, name], j) => {
              const flip = p(t, a, a + 0.5);
              const front = flip > 0.5;
              return (
                <div key={j} style={{ width: 290, height: 430, borderRadius: 26, transform: `rotateY(${(front ? 1 - flip : flip) * 180 * (front ? -1 : 1)}deg) scale(${pop(t, SECRET + j * 0.12)})`, background: front ? "linear-gradient(180deg,#2a1450,#120a24)" : `repeating-linear-gradient(45deg, ${C.purple} 0 18px, ${C.purple2} 18px 36px)`, border: `6px solid ${front ? C.yellow : "#fff"}`, boxShadow: front ? `0 0 ${20 + 20 * glow}px ${C.purple2}` : SHADOW, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}>
                  {front ? <><div style={{ fontSize: 120 }}>{ic}</div><div style={{ ...T(40), textAlign: "center" }}>{name}</div></> : <div style={{ fontSize: 110 }}>🔮</div>}
                </div>
              );
            })}
          </div>
        );
      })()}
      <Chip t={t} at={OPT} b={SAVE} y={990} bg={C.purple2} size={46} from="pop">✨ OPTIONAL — BUT WORTH IT</Chip>

      {/* outro */}
      <Chip t={t} at={SAVE} b={stop} y={600} bg={C.pink} size={52} from="pop">📌 SAVE THIS</Chip>
      <Title t={t} at={ASK} b={stop} y={720} size={66} text="WHAT DID RITA" hl={["RITA"]} />
      <Title t={t} at={ASK + 0.15} b={stop} y={810} size={66} text="TELL YOU? 🔮" hl={["YOU?"]} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowrita/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
