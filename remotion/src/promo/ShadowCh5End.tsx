/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): ENDING SPOILERS — don't take Méndez's deal (Chapter 5).
 * Classic Shadow edit: full-screen GTA 6 gameplay; each section's OWN picture is cropped separately from the
 * owner's reference (never the whole infographic). New bits: spoiler hazard tape, our own in-game prompt
 * (SHOOT first, TAKE DEAL appears after a wait bar, gets crossed out), best-ending checklist that ticks.
 * Honest framing: "most guides say". Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CH5E_WORDS } from "./shadowCh5eWords";
import { BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, IN, ImgCard, SHADOW, STROKE, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const CH5E_DURATION = 38.6;
const SRC = [618.5, 627.0, 637.5, 672.0, 678.5, 708.5, 847.5, 876.5, 892.5, 929.5, 946.5, 1017.0, 1098.0, 1196.5, 1250.5, 1307.5];
const SHOTS = SRC.map((s, i) => F(i * 2.41, s));
const PAGES = makePages(CH5E_WORDS);

/** diagonal hazard tapes with SPOILER WARNING, screen shakes */
const SpoilerTape: React.FC<{ t: number; at: number; b: number }> = ({ t, at, b }) => {
  const v = vis(t, at, b, 0.15);
  if (v <= 0) return null;
  const tape = (rot: number, y: number, d: number, i: number) => {
    const k = p(t, at + i * 0.15, at + 0.45 + i * 0.15, BOUNCE);
    const run = ((t - at) * 260 * d) % 400;
    return (
      <div key={i} style={{ position: "absolute", left: -300, right: -300, top: y, transform: `rotate(${rot}deg) scaleX(${k})`, overflow: "hidden", boxShadow: SHADOW }}>
        <div style={{ whiteSpace: "nowrap", padding: "14px 0 20px", background: `repeating-linear-gradient(45deg, ${C.yellow} 0 40px, #111 40px 80px)`, transform: `translateX(${run - 200}px)` }}>
          {Array.from({ length: 6 }, (_, j) => <span key={j} style={{ display: "inline-block", margin: "0 30px", padding: "4px 24px 10px", background: "#111", borderRadius: 10, ...T(64, { color: C.yellow, letterSpacing: 3 }) }}>⚠ SPOILER WARNING</span>)}
        </div>
      </div>
    );
  };
  return (
    <AbsoluteFill style={{ opacity: v, transform: `translateX(${Math.sin(t * 50) * 6 * (1 - p(t, at, at + 0.6))}px)` }}>
      <AbsoluteFill style={{ background: `rgba(229,36,59,${0.18 + 0.1 * Math.sin(t * 12)})` }} />
      {tape(-12, 600, 1, 0)}
      {tape(9, 980, -1, 1)}
    </AbsoluteFill>
  );
};

/** our own prompt: SHOOT first, a wait bar, then TAKE DEAL appears under it; deal gets crossed, SHOOT pressed */
const Prompt: React.FC<{ t: number; at: number; waitA: number; waitB: number; deal: number; cross: number; press: number; b: number; y: number }> = ({ t, at, waitA, waitB, deal, cross, press, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const btn = (key: string, label: string, col: string, show: number, i: number) => {
    const k = p(t, show, show + 0.4, BOUNCE);
    const pressed = i === 0 && t > press;
    const crossed = i === 1 && t > cross;
    return (
      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 18, padding: "14px 34px 18px", borderRadius: 20, background: "rgba(10,8,16,.9)", border: `5px solid ${pressed ? C.green : "#fff"}`, boxShadow: pressed ? `0 0 40px ${C.green}, ${SHADOW}` : SHADOW, transform: `scale(${k * (pressed ? 1.08 + 0.04 * Math.sin(t * 10) : 1)})`, opacity: t >= show - 0.05 ? (crossed ? 0.6 : 1) : 0 }}>
        <div style={{ width: 74, height: 74, borderRadius: 37, background: col, border: "4px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", ...T(40) }}>{key}</div>
        <div style={T(60, { letterSpacing: 2 })}>{label}</div>
        {crossed && <div style={{ position: "absolute", left: -20, right: -20, top: "46%", height: 14, borderRadius: 7, background: C.red, transform: `rotate(-6deg) scaleX(${p(t, cross, cross + 0.3)})`, transformOrigin: "0 50%" }} />}
        {pressed && <div style={{ position: "absolute", right: -70, top: -40, fontSize: 80, transform: `scale(${pop(t, press)})` }}>💥</div>}
      </div>
    );
  };
  const w = p(t, waitA, waitB);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, opacity: v }}>
      {btn("E", "SHOOT", C.green, at, 0)}
      {t > waitA - 0.1 && t < deal + 0.3 && (
        <div style={{ display: "flex", alignItems: "center", gap: 16, opacity: 1 - p(t, deal, deal + 0.3, IN) }}>
          <div style={{ width: 420, height: 34, borderRadius: 17, background: "rgba(10,8,16,.85)", border: "4px solid #fff", overflow: "hidden" }}>
            <div style={{ width: `${w * 100}%`, height: "100%", background: C.yellow }} />
          </div>
          <div style={T(40, { textShadow: STROKE })}>⏳ ~1 MIN</div>
        </div>
      )}
      {btn("F", "TAKE DEAL", C.red, deal, 1)}
    </div>
  );
};

/** checklist that ticks one item at a time */
const Checklist: React.FC<{ t: number; b: number; top: number; items: { at: number; text: string; col: string }[] }> = ({ t, b, top, items }) => {
  const v = vis(t, items[0].at - 0.3, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: v }}>
      {items.map((it, i) => {
        const on = t >= it.at;
        const k = p(t, it.at - 0.3 - (items.length - i) * 0.05, it.at, BOUNCE);
        return (
          <div key={i} style={{ width: 860, display: "flex", alignItems: "center", gap: 20, padding: "12px 22px 16px", borderRadius: 20, background: on ? "rgba(10,8,16,.92)" : "rgba(10,8,16,.6)", border: `4px solid ${on ? it.col : "rgba(255,255,255,.4)"}`, boxShadow: on ? `0 0 22px ${it.col}, ${SHADOW}` : undefined, transform: `translateX(${(1 - k) * (i % 2 ? 900 : -900)}px)` }}>
            <div style={{ width: 60, height: 60, borderRadius: 14, background: on ? C.green : "transparent", border: "4px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", transform: on ? `scale(${pop(t, it.at)})` : undefined, ...T(40) }}>{on ? "✓" : ""}</div>
            <div style={T(44, { color: on ? "#fff" : "rgba(255,255,255,.6)" })}>{it.text}</div>
          </div>
        );
      })}
    </div>
  );
};

export const ShadowCh5End: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 35.9, tapT = 37.1;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.05, "glitch", 0.1], [0.2, "impact", 0.1], [0.4, "boom", 0.07],
    [1.96, "whoosh", 0.1], [3.12, "pop", 0.08], [5.68, "impact", 0.1],
    [7.4, "ding", 0.08], [9.6, "glitch", 0.08], [11.36, "pop", 0.08],
    [13.07, "riser", 0.05], [16.4, "pop", 0.09], [17.9, "tick", 0.08], [18.3, "tick", 0.08], [18.7, "tick", 0.08], [19.28, "glitch", 0.09],
    [21.84, "pop", 0.08], [23.12, "boom", 0.1],
    [24.08, "whoosh", 0.1], [26.32, "ding", 0.08], [27.88, "ding", 0.08], [29.12, "ding", 0.08], [32.0, "bell", 0.09],
    [33.42, "pop", 0.08], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : CH5E_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((s) => s.at)} />

      {/* 0-1.95 spoiler warning */}
      <SpoilerTape t={t} at={0.05} b={1.95} />

      {/* 1.96-7.3 Méndez offers a deal: don't */}
      <Title t={t} at={1.96} b={7.3} y={330} size={80} text="CHAPTER 5 ENDING" hl={["ENDING"]} />
      <ImgCard t={t} a={2.0} b={7.3} src="shadowch5e/hero.png" top={430} w={880} ratio={618 / 323} mode="zoom" accent={C.pink} />
      <Chip t={t} at={3.12} b={7.3} y={960} bg="rgba(10,8,16,.92)" size={50} from="left">🤝 MÉNDEZ OFFERS A DEAL</Chip>
      <Stamp t={t} at={5.5} b={7.3} y={1120} text="DON'T TAKE IT ❌" color={C.red} size={84} />

      {/* 7.4-12.9 the trap */}
      <Title t={t} at={7.4} b={12.95} y={330} size={76} text="THE DEAL = A TRAP" hl={["TRAP"]} />
      <ImgCard t={t} a={7.42} b={12.95} src="shadowch5e/heli.png" top={440} w={960} ratio={515 / 128} mode="unfold" accent={C.red} />
      <Chip t={t} at={7.6} b={12.95} y={760} bg={C.purple} size={42} from="pop">📖 MOST GUIDES SAY</Chip>
      <Chip t={t} at={9.6} b={12.95} y={880} bg={C.red} size={50} from="left">🔪 MÉNDEZ BETRAYS YOU</Chip>
      <Chip t={t} at={11.36} b={12.95} y={1000} bg="rgba(10,8,16,.92)" size={50} from="right">🔒 BEST ENDING LOCKED</Chip>

      {/* 13.07-24 the trick */}
      <Title t={t} at={13.07} b={24.0} y={330} size={80} text="THE TRICK 👀" hl={["TRICK"]} />
      <ImgCard t={t} a={13.1} b={21.8} src="shadowch5e/aim.png" top={430} w={960} ratio={477 / 134} mode="swing" accent={C.blue} />
      <ImgCard t={t} a={21.84} b={24.0} src="shadowch5e/noreturn.png" top={430} w={960} ratio={500 / 102} mode="glitch" accent={C.green} />
      <Chip t={t} at={14.16} b={16.3} y={780} bg="rgba(10,8,16,.92)" size={46} from="pop">🚚 AFTER THE ARMORED TRUCK FIGHT</Chip>
      <Prompt t={t} at={16.4} waitA={17.84} waitB={19.2} deal={19.28} cross={21.84} press={23.12} b={24.0} y={860} />

      {/* 24-33.3 best ending checklist */}
      <Title t={t} at={24.08} b={33.3} y={330} size={76} text="BEST ENDING ✅" hl={["BEST"]} />
      <ImgCard t={t} a={24.1} b={33.3} src="shadowch5e/duo.png" top={430} w={960} ratio={484 / 102} mode="drop" accent={C.green} />
      <Chip t={t} at={25.28} b={33.3} y={700} bg={C.purple} size={40} from="pop">📖 GUIDES LIST</Chip>
      <Checklist t={t} b={33.3} top={790} items={[
        { at: 26.32, text: "❤️ MAXED RELATIONSHIP", col: C.pink },
        { at: 27.88, text: "💼 PROFESSIONAL PROFILE", col: C.blue },
        { at: 29.12, text: "💰 $2,000,000 SAVED", col: C.green },
        { at: 32.0, text: "🌉 BRIDGE: SWIM FOR IT", col: C.yellow },
      ]} />

      {/* outro */}
      <Title t={t} at={33.42} b={35.85} y={860} size={68} text="WHICH ENDING DID YOU GET? 👇" hl={["ENDING"]} />
      <Stamp t={t} at={34.0} b={35.85} y={1060} text="COMMENT 👇" color={C.purple} size={66} rot={-4} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={35.85} />
      <Audio src={staticFile("shadowch5e/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
