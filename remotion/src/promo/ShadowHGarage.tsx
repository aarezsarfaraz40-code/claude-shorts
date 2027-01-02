/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): secret garage near Hamlet — find it, check the table, open the safe (player-reported).
 * Pictures = the owner's post: garage front, map, table and safe cropped on their own (no headline / captions / handles).
 * New bits: 3-step tracker pinned at the top that ticks off, pulsing highlight box on the half-open roller door,
 * loot items flying off the table, safe dial spin + cash rain.
 * Mike VO (1.0x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { HGARAGE_WORDS } from "./shadowHGarageWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, ImgCard, SHADOW, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const HGARAGE_DURATION = 28.5;
const S = (x: number) => x / 1.0;
const SRC = [206, 28, 274, 120, 180, 66, 296, 150, 234];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.2, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(HGARAGE_WORDS);
const FIND = S(4.72), DOOR = S(8.24), TABLE = S(10.28), CONE = S(16.04), OPEN = S(19.88), REP = S(21.56), SAVE = S(24.04), TELL = S(24.8), END = S(25.76);
const TABS: [string, number, number][] = [["FIND IT", FIND, TABLE], ["THE TABLE", TABLE, CONE], ["THE SAFE", CONE, REP]];

/** step tracker at the top */
const Tracker: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, FIND, REP, 0.2);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 250, display: "flex", gap: 14, opacity: v }}>
      {TABS.map(([name, a, b], i) => {
        const done = t >= b, on = t >= a && !done;
        return (
          <div key={i} style={{ flex: 1, height: 84, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, background: done ? C.green : on ? C.pink : "rgba(10,8,16,.85)", border: `4px solid ${on ? "#fff" : "transparent"}`, boxShadow: on ? `0 0 22px ${C.pink}` : SHADOW, transform: `scale(${on ? 1.05 : 1})`, ...T(30) }}>
            <span>{done ? "✓" : i + 1}</span><span>{name}</span>
          </div>
        );
      })}
    </div>
  );
};

/** items flying off the table */
const Loot: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const v = vis(t, a, b, 0.2);
  if (v <= 0) return null;
  const items = ["💊", "💍", "💵", "⌚", "💎", "💊"];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, height: 200, opacity: v }}>
      {items.map((it, i) => {
        const at = a + i * 0.18;
        const k = p(t, at, at + 0.5, BOUNCE);
        const x = 140 + i * 140;
        return <div key={i} style={{ position: "absolute", left: x, top: 60 - k * 40 + Math.sin(t * 4 + i) * 8, fontSize: 90, opacity: t > at ? 1 : 0, transform: `scale(${k}) rotate(${(1 - k) * 90}deg)` }}>{it}</div>;
      })}
    </div>
  );
};

/** safe dial spin and cash rain */
const SafeOpen: React.FC<{ t: number; a: number; b: number; y: number }> = ({ t, a, b, y }) => {
  const v = vis(t, a, b, 0.2);
  if (v <= 0) return null;
  const spin = p(t, a, a + 0.9);
  const open = t > a + 0.9;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, height: 380, opacity: v }}>
      <div style={{ position: "absolute", left: 390, top: 20, width: 300, height: 300, borderRadius: 30, background: "linear-gradient(180deg,#5b6770,#39434a)", border: "8px solid #222", boxShadow: SHADOW, transform: `scale(${pop(t, a)})` }}>
        <div style={{ position: "absolute", left: 70, top: 70, width: 160, height: 160, borderRadius: "50%", background: "#c9cfd4", border: "8px solid #222", transform: `rotate(${spin * 720}deg)` }}>
          <div style={{ position: "absolute", left: 70, top: 6, width: 8, height: 34, background: "#222" }} />
        </div>
        {open && <div style={{ position: "absolute", left: -20, right: -20, bottom: -36, textAlign: "center", transform: `scale(${pop(t, a + 0.9)})`, ...T(44, { color: "#5cff8d" }) }}>🔓 OPEN</div>}
      </div>
      {open && Array.from({ length: 10 }).map((_, i) => {
        const ph = ((t - a - 0.9) * 0.7 + i / 10) % 1;
        return <div key={i} style={{ position: "absolute", left: 80 + i * 92, top: -60 + ph * 420, fontSize: 64, opacity: 1 - ph * 0.6, transform: `rotate(${i * 37 + ph * 180}deg)` }}>💵</div>;
      })}
    </div>
  );
};

export const ShadowHGarage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.05] as [number, string, number]),
    [0.1, "swish_long", 0.08], [S(4.0), "ding", 0.06], [FIND, "pop", 0.07], [FIND + 0.6, "ding", 0.05], [DOOR, "swish_short", 0.07],
    [TABLE, "whoosh", 0.07], ...[0, 1, 2, 3, 4, 5].map((i) => [S(13.08) + i * 0.18, "pop", 0.05] as [number, string, number]),
    [CONE, "whoosh", 0.07], [S(17.2), "pop", 0.07], [S(18.04), "impact", 0.05], [OPEN, "riser", 0.04], [OPEN + 0.9, "bell", 0.07],
    ...TABS.map(([, , b]) => [b, "tick", 0.1] as [number, string, number]),
    [REP, "impact", 0.06], [SAVE, "pop", 0.08], [TELL, "pop", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const pulse = 0.5 + 0.5 * Math.sin(t * 7);
  const cw = 940, ch = cw / 1.706;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : HGARAGE_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.05} b={FIND} y={310} size={84} text="SECRET GARAGE" hl={["SECRET"]} />
      <Title t={t} at={S(1.28)} b={FIND} y={410} size={70} text="NEAR HAMLET 🔐" hl={["HAMLET"]} />
      <ImgCard t={t} a={0.3} b={FIND} src="shadowhgarage/hero.png" top={540} w={cw} ratio={1.706} accent={C.pink} mode="drop" />
      <Chip t={t} at={S(3.52)} b={FIND} y={1130} bg={C.yellow} size={50} from="pop"><span style={{ color: "#111" }}>💰 FULL OF LOOT</span></Chip>

      <Tracker t={t} />

      {/* 1 find it */}
      <ImgCard t={t} a={FIND} b={DOOR} src="shadowhgarage/map.png" top={400} w={800} ratio={1.304} accent={C.green} mode="swing" />
      {t > FIND + 0.5 && t < DOOR && <div style={{ position: "absolute", left: 140 + 800 * 0.39 - (30 + 70 * ((t * 1.3) % 1)), top: 400 + 613 * 0.2 - (30 + 70 * ((t * 1.3) % 1)), width: 60 + 140 * ((t * 1.3) % 1), height: 60 + 140 * ((t * 1.3) % 1), borderRadius: "50%", border: `6px solid ${C.yellow}`, opacity: 1 - ((t * 1.3) % 1) }} />}
      <Chip t={t} at={S(6.72)} b={DOOR} y={1060} bg={C.green} size={46} from="left">🧭 JUST NORTHWEST OF THE PRISON</Chip>

      <ImgCard t={t} a={DOOR} b={TABLE} src="shadowhgarage/hero.png" top={400} w={cw} ratio={1.706} accent={C.yellow} mode="zoom" />
      {t > DOOR + 0.4 && t < TABLE && <div style={{ position: "absolute", left: 70 + cw * 0.28, top: 400 + ch * 0.27, width: cw * 0.27, height: ch * 0.34, borderRadius: 10, border: `7px solid ${C.yellow}`, boxShadow: `0 0 ${20 + 30 * pulse}px ${C.yellow}` }} />}
      <Chip t={t} at={S(8.72)} b={TABLE} y={1010} size={46} from="right">🚪 HALF-OPEN ROLLER DOOR</Chip>

      {/* 2 table */}
      <ImgCard t={t} a={TABLE} b={CONE} src="shadowhgarage/table.png" top={400} w={760} ratio={1.304} accent={C.pink} mode="flip" />
      <Chip t={t} at={S(13.08)} b={CONE} y={1010} bg={C.pink} size={46} from="pop">💊 PILLS & VALUABLES</Chip>
      <Loot t={t} a={S(13.08)} b={CONE} y={1080} />
      <Chip t={t} at={S(14.48)} b={CONE} y={1300} bg={C.yellow} size={42} from="left"><span style={{ color: "#111" }}>✋ GRAB EVERYTHING</span></Chip>

      {/* 3 safe */}
      <ImgCard t={t} a={CONE} b={OPEN} src="shadowhgarage/safe.png" top={400} w={760} ratio={1.304} accent={C.orange} mode="unfold" />
      <Chip t={t} at={S(16.92)} b={OPEN} y={1010} bg={C.orange} size={46} from="pop">🚧 FIND THE TRAFFIC CONE</Chip>
      <Chip t={t} at={S(18.04)} b={OPEN} y={1120} size={44} from="left">🔐 THE SAFE IS RIGHT UNDER IT</Chip>
      <Title t={t} at={OPEN} b={REP} y={390} size={74} text="TAKE THE CASH 💵" hl={["CASH"]} />
      <SafeOpen t={t} a={OPEN} b={REP} y={520} />

      {/* outro */}
      <Stamp t={t} at={REP} b={SAVE} y={700} text="PLAYER-REPORTED" color={C.orange} size={76} rot={-6} />
      <Chip t={t} at={S(22.84)} b={SAVE} y={880} size={44} from="pop">🧪 TEST IT YOURSELF</Chip>
      <Chip t={t} at={SAVE} b={stop} y={600} bg={C.pink} size={52} from="pop">📍 SAVE THIS ONE</Chip>
      <Title t={t} at={TELL} b={stop} y={740} size={68} text="WHAT DID YOU GET?" hl={["GET?"]} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowhgarage/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
