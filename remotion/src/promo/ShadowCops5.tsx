/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): you're escaping the cops wrong — 5 fixes.
 * Pictures = the owner's post: each fix picture cropped on its own (no header / poster art / page handles / text).
 * New bits: 5-star wanted meter that lights / drains with each fix, L2/LT hold ring, TAPES vs CLOUD compare,
 * face-scan line over the picture, crosshair on the heli.
 * Mike VO (1.15x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COPS5_WORDS } from "./shadowCops5Words";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, Chip, CutFlash, F, Gameplay, ImgCard, SHADOW, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const COPS5_DURATION = 43.3;
const S = (x: number) => x / 1.15;
const SRC = [120, 300, 14, 210, 74, 160, 280, 34, 244, 96, 190, 316, 136];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.2, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(COPS5_WORDS);
const SAVE = S(43.72), ASK = S(45.08), END = S(46.56);

type Fix = { a: number; b: number; title: string; icon: string; img: string; ratio: number; mode: CardMode; col: string };
const FIX: Fix[] = [
  { a: S(4.88), b: S(13.92), title: "TALK YOUR WAY OUT", icon: "🛡️", img: "f1", ratio: 1.885, mode: "flip", col: C.blue },
  { a: S(13.92), b: S(23.12), title: "CLOUD = CAN'T WIPE IT", icon: "☁️", img: "f2", ratio: 1.91, mode: "swing", col: C.red },
  { a: S(23.12), b: S(31.68), title: "THEY HAVE YOUR FACE", icon: "👤", img: "f3", ratio: 2.267, mode: "glitch", col: C.pink },
  { a: S(31.68), b: S(38.2), title: "NO CAR DELIVERY", icon: "🚗", img: "f4", ratio: 2.561, mode: "drop", col: C.orange },
  { a: S(38.2), b: SAVE, title: "HELI? SHOOT BACK", icon: "🚁", img: "f5", ratio: 2.275, mode: "unfold", col: C.green },
];

/** 5-star wanted meter; lit can be fractional */
const Stars: React.FC<{ t: number; lit: number; y: number; flash?: boolean }> = ({ t, lit, y, flash }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", gap: 14 }}>
    {[0, 1, 2, 3, 4].map((i) => {
      const on = Math.max(0, Math.min(1, lit - i));
      const col = flash ? (Math.floor(t * 6 + i) % 2 ? "#ff3b3b" : "#3b8bff") : "#fff";
      return <div key={i} style={{ fontSize: 84, lineHeight: 1, color: on > 0.5 ? col : "rgba(255,255,255,.22)", textShadow: on > 0.5 ? `0 0 18px ${col}, 0 4px 0 #000` : "0 4px 0 #000", transform: `scale(${0.8 + 0.2 * on})` }}>★</div>;
    })}
  </div>
);

export const ShadowCops5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.04] as [number, string, number]),
    [0.1, "swish_long", 0.08], [S(1.28), "impact", 0.06], [S(3.52), "pop", 0.07],
    ...FIX.map((x) => [x.a, "swish_short", 0.07] as [number, string, number]), ...FIX.map((x) => [x.a + 0.3, "pop", 0.06] as [number, string, number]),
    [S(9.04), "riser", 0.04], [S(13.12), "ding", 0.07], [S(15.76), "glitch", 0.05], [S(17.76), "tick", 0.07], [S(20.16), "impact", 0.05],
    [S(24.6), "glitch", 0.05], [S(25.96), "pop", 0.06], [S(26.84), "pop", 0.06], [S(27.28), "pop", 0.06], [S(28.36), "ding", 0.06],
    [S(33.04), "impact", 0.05], [S(35.28), "tick", 0.06], [S(36.8), "bell", 0.06], [S(40.6), "boom", 0.04], [S(42.4), "ding", 0.06],
    [SAVE, "pop", 0.08], [ASK, "pop", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const cur = FIX.findIndex((x) => t >= x.a && t < x.b);
  // stars per section
  let lit = 0, flash = false;
  if (t < FIX[0].a) { lit = 5 * p(t, 0.3, 1.2); flash = true; }
  else if (cur === 0) lit = t < S(13.12) ? 1 : 1 - p(t, S(13.12), S(13.6));
  else if (cur === 1) { lit = 2; flash = t > S(15.76); }
  else if (cur === 2) lit = 3;
  else if (cur === 3) lit = t < S(35.28) ? 3 : 3 * (1 - p(t, S(35.28), S(36.6)));
  else if (cur === 4) { lit = 4; flash = true; }
  const showStars = t < SAVE;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : COPS5_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {showStars && <Stars t={t} lit={lit} y={t < FIX[0].a ? 640 : 240} flash={flash} />}

      {/* hook */}
      <Title t={t} at={0.05} b={FIX[0].a} y={330} size={66} text="YOU'RE ESCAPING" hl={["ESCAPING"]} />
      <Title t={t} at={S(0.8)} b={FIX[0].a} y={420} size={66} text="THE COPS WRONG" hl={["WRONG"]} />
      {t > S(1.28) && t < FIX[0].a && <div style={{ position: "absolute", left: 0, right: 0, top: 790, textAlign: "center", fontSize: 150, transform: `scale(${pop(t, S(1.28))}) rotate(-8deg)` }}>❌</div>}
      <Chip t={t} at={S(3.52)} b={FIX[0].a} y={1010} bg={C.green} size={54} from="pop">✅ 5 FIXES</Chip>

      {/* fix headers + pictures */}
      {FIX.map((x, i) => {
        const v = vis(t, x.a, x.b, 0.18);
        if (v <= 0) return null;
        const k = p(t, x.a, x.a + 0.4, BOUNCE);
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: 60, right: 60, top: 350, display: "flex", alignItems: "center", gap: 20, opacity: v }}>
              <div style={{ width: 110, height: 110, borderRadius: 28, background: x.col, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 62, flex: "none", boxShadow: `0 0 26px ${x.col}`, transform: `scale(${k}) rotate(${(1 - k) * 180}deg)` }}>{x.icon}</div>
              <div style={{ transform: `translateX(${(1 - k) * 600}px)` }}>
                <div style={{ ...T(36, { color: x.col }) }}>FIX #{i + 1}</div>
                <div style={{ ...T(56) }}>{x.title}</div>
              </div>
            </div>
            <ImgCard t={t} a={x.a + 0.1} b={x.b} src={`shadowcops5/${x.img}.png`} top={500} w={900} ratio={x.ratio} accent={x.col} mode={x.mode} />
          </React.Fragment>
        );
      })}

      {/* fix 1: hold ring */}
      {(() => {
        const a = S(9.04), b = FIX[0].b;
        const v = vis(t, a, b, 0.2);
        if (v <= 0) return null;
        const fill = p(t, a + 0.2, a + 2.2);
        return (
          <div style={{ position: "absolute", left: 0, right: 0, top: 1000, display: "flex", justifyContent: "center", gap: 50, opacity: v }}>
            {["L2", "LT"].map((b2, j) => (
              <div key={j} style={{ width: 170, height: 170, borderRadius: "50%", background: `conic-gradient(${C.blue} ${fill * 360}deg, rgba(10,8,16,.85) 0)`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, a + j * 0.25)})`, boxShadow: SHADOW }}>
                <div style={{ width: 130, height: 130, borderRadius: "50%", background: "#14121c", display: "flex", alignItems: "center", justifyContent: "center", ...T(54) }}>{b2}</div>
              </div>
            ))}
          </div>
        );
      })()}
      <Chip t={t} at={S(5.52)} b={S(9.04)} y={1040} size={44} from="left">🔫 GUN AWAY · 1 STAR ONLY</Chip>
      <Chip t={t} at={S(11.6)} b={FIX[0].b} y={1220} bg={C.blue} size={44} from="pop">🗣️ HOLD IT ON THE COP</Chip>

      {/* fix 2: tapes vs cloud */}
      {(() => {
        const a = S(17.76), b = FIX[1].b;
        const v = vis(t, a, b, 0.2);
        if (v <= 0) return null;
        const col = (ok: boolean, txt: string, sub: string, at: number, from: number) => {
          const k = p(t, at, at + 0.4, BOUNCE);
          return (
            <div style={{ flex: 1, padding: "22px 10px", borderRadius: 26, background: "rgba(10,8,16,.9)", border: `5px solid ${ok ? C.green : C.red}`, textAlign: "center", opacity: t > at ? 1 : 0, transform: `translateX(${(1 - k) * from}px)` }}>
              <div style={{ fontSize: 70 }}>{ok ? "📼" : "☁️"}</div>
              <div style={{ ...T(42) }}>{txt}</div>
              <div style={{ ...T(36, { color: ok ? "#8ce99a" : "#ff8a8a" }) }}>{sub}</div>
            </div>
          );
        };
        return (
          <div style={{ position: "absolute", left: 70, right: 70, top: 1000, display: "flex", gap: 24, opacity: v }}>
            {col(true, "NORMAL TAPES", "✅ DELETE IN BACK ROOM", a, -700)}
            {col(false, "CLOUD CCTV", "❌ CAN'T DELETE", S(20.16), 700)}
          </div>
        );
      })()}
      <Chip t={t} at={S(15.76)} b={S(17.76)} y={1050} bg={C.red} size={46} from="pop">🔴☁️ CLOUD ICON = CLOUD CCTV</Chip>
      <Chip t={t} at={S(21.52)} b={FIX[1].b} y={1330} bg={C.yellow} size={44} from="left"><span style={{ color: "#111" }}>🏃 JUST GET OUT FAST</span></Chip>

      {/* fix 3: scan line + clears */}
      {t > S(24.0) && t < S(26.0) && <div style={{ position: "absolute", left: 90, width: 900, top: 500 + ((t - S(24)) % 0.8) / 0.8 * (900 / 2.267), height: 8, background: C.pink, boxShadow: `0 0 20px ${C.pink}` }} />}
      {[["💇 HAIRCUT", 25.96], ["🎭 MASK", 26.84], ["⛑️ HELMET", 27.28]].map(([txt, at], j) => (
        <Chip key={j} t={t} at={S(at as number)} b={FIX[2].b} y={960 + j * 90} bg={C.pink} size={42} from={j % 2 ? "right" : "left"}>{txt as string}</Chip>
      ))}
      <Chip t={t} at={S(28.36)} b={FIX[2].b} y={1240} bg={C.green} size={44} from="pop">✅ MASK ON BEFORE THE CRIME</Chip>

      {/* fix 4 */}
      {t > S(33.04) && t < S(35.28) && <div style={{ position: "absolute", left: 0, right: 0, top: 960, textAlign: "center", transform: `scale(${pop(t, S(33.04))})`, ...T(56, { color: "#ff8a8a" }) }}>🛵❌ NOT MID-CHASE</div>}
      <Chip t={t} at={S(35.28)} b={FIX[3].b} y={1010} bg={C.orange} size={46} from="left">⭐ LOSE EVERY STAR FIRST</Chip>
      <Chip t={t} at={S(36.8)} b={FIX[3].b} y={1130} bg={C.green} size={46} from="right">📞 THEN CALL IT IN</Chip>

      {/* fix 5: crosshair */}
      {t > S(40.6) && t < FIX[4].b && (() => {
        const k = p(t, S(40.6), S(41.0), BOUNCE);
        return <div style={{ position: "absolute", left: 90 + 900 * 0.5 - 80, top: 500 + 18 - 40, width: 160, height: 160, borderRadius: "50%", border: `6px solid ${C.red}`, transform: `scale(${2 - k}) rotate(${t * 90}deg)`, opacity: k, boxShadow: `0 0 20px ${C.red}` }}>
          <div style={{ position: "absolute", left: 74, top: -20, width: 6, height: 200, background: C.red }} />
          <div style={{ position: "absolute", top: 74, left: -20, height: 6, width: 200, background: C.red }} />
        </div>;
      })()}
      <Chip t={t} at={S(39.6)} b={FIX[4].b} y={1000} size={44} from="left">🚁 4 STARS & UP</Chip>
      <Chip t={t} at={S(40.6)} b={FIX[4].b} y={1100} bg={C.red} size={44} from="right">🔫 SPRAY IT WHILE YOU DRIVE</Chip>
      <Chip t={t} at={S(42.4)} b={FIX[4].b} y={1200} bg={C.green} size={44} from="pop">↩️ IT CAN BACK OFF</Chip>

      {/* outro */}
      <Chip t={t} at={SAVE} b={stop} y={600} bg={C.pink} size={52} from="pop">📌 SAVE THIS</Chip>
      <Title t={t} at={ASK} b={stop} y={720} size={66} text="WHICH ONE" hl={["ONE"]} />
      <Title t={t} at={ASK + 0.15} b={stop} y={810} size={66} text="DIDN'T YOU KNOW?" hl={["KNOW?"]} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowcops5/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
