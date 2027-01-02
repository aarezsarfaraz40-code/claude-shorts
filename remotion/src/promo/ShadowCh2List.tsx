/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 16 things to do before you leave Chapter 2 (player-made checklist).
 * Pictures = the owner's checklist post: the small item pictures (cards, magazines, Delights, pool, car) cropped on their own
 * (no header / poster art / page handle). Items without a picture use a big icon tile.
 * New bits: 16-slot tracker at the top that checks off item by item, "Chapter 3" padlock slam in the hook,
 * item card with big number + location chip, checkbox tick per item, all-16 burst at the end.
 * Mike VO (1.25x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CH2L_WORDS } from "./shadowCh2ListWords";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, Chip, CutFlash, F, Gameplay, ImgCard, SHADOW, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const CH2L_DURATION = 48.9;
const S = (x: number) => x / 1.25;
const SRC = [150, 20, 236, 80, 300, 178, 60, 270, 128, 210, 30, 316, 160, 92, 244];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.2, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(CH2L_WORDS);
const LOCK = S(4.4), REP = S(52.78), SAVE = S(55.26), ASK = S(56.22), END = S(57.56);

type Item = { at: number; title: string; sub: string; img?: string; icon?: string; mode?: CardMode; col: string };
const ITEMS: Item[] = [
  { at: S(8.06), title: "MAKE A SEPARATE SAVE", sub: "💾 BEFORE THE FINAL MISSION", icon: "💾", col: C.blue },
  { at: S(11.62), title: "THE VICKI CARD", sub: "🚽 BATHROOM · BY THE TOILET", img: "t2", mode: "flip", col: C.pink },
  { at: S(14.98), title: "THE VICTOR CARD", sub: "🍳 HOTEL KITCHEN · ON THE FRIDGE", img: "t3", mode: "swing", col: C.orange },
  { at: S(18.52), title: "LOST POEM MAGAZINE", sub: "📖 LOBBY TABLE", img: "t4", mode: "drop", col: C.red },
  { at: S(22.66), title: "CAFETERIA MAGAZINE", sub: "📖 CAFETERIA TABLE", img: "t5", mode: "polaroid", col: C.yellow },
  { at: S(24.64), title: "DELIGHTS FOR HARLEY", sub: "📱 SCAN THE BOOTH", img: "t6", mode: "zoom", col: C.purple2 },
  { at: S(27.76), title: "PLAY POOL", sub: "🎱 AT DELIGHTS", img: "t7", mode: "unfold", col: C.green },
  { at: S(30.1), title: "LUCIA'S CAR", sub: "🚓 IMPOUNDED? → PORT GELLHORN", img: "t8", mode: "glitch", col: C.pink },
  { at: S(34.3), title: "PROTECT YOUR $15,000", sub: "🏦 DON'T LOSE IT", icon: "💰", col: C.green },
  { at: S(37.06), title: "REFILL ARMOR & HEALING", sub: "🩹 STOCK UP FOR THE EXIT", icon: "🛡️", col: C.blue },
  { at: S(39.78), title: "UPGRADE YOUR GEAR", sub: "🔫 WEAPONS · ARMOR · MODS", icon: "🔧", col: C.orange },
  { at: S(40.26), title: "BOOST YOUR CARS", sub: "🏎️ TUNE OR GRAB RARE ONES", icon: "🚗", col: C.red },
  { at: S(43.24), title: "MEET KEY CONTACTS", sub: "📇 FUTURE JOBS & PERKS", icon: "🤝", col: C.purple2 },
  { at: S(45.86), title: "FIND HIDDEN LOOT", sub: "🗝️ STASHES & CASH", icon: "💎", col: C.yellow },
  { at: S(48.16), title: "HIT THE RIGHT STORES", sub: "👕 CLOTHES & VEHICLE UPGRADES", icon: "🛍️", col: C.pink },
  { at: S(50.74), title: "CHECK IT ALL OFF", sub: "✅ ALL 16 DONE?", icon: "📋", col: C.green },
];
// "eleven and twelve" are said together, so 11 stays up a bit with 12 below it
const endOf = (i: number) => (i === 10 ? S(43.24) : i + 1 < ITEMS.length ? ITEMS[i + 1].at : REP);

/** 16 slots at the top that tick off */
const Tracker: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, ITEMS[0].at - 0.3, REP, 0.2);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 250, display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 10, opacity: v }}>
      {ITEMS.map((it, i) => {
        const done = t >= endOf(i), on = t >= it.at && !done;
        return (
          <div key={i} style={{ height: 62, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", background: done ? C.green : on ? it.col : "rgba(10,8,16,.85)", border: `3px solid ${on ? "#fff" : done ? "#bfffd0" : "#555"}`, boxShadow: on ? `0 0 18px ${it.col}` : "none", transform: `scale(${on ? 1.12 : done ? pop(t, endOf(i)) : 1})`, ...T(30, { textShadow: "none" }) }}>
            {done ? "✓" : String(i + 1).padStart(2, "0")}
          </div>
        );
      })}
    </div>
  );
};

/** one item: big number, picture or icon, title, location chip, checkbox tick */
const ItemCard: React.FC<{ t: number; it: Item; i: number; top: number; small?: boolean }> = ({ t, it, i, top, small }) => {
  const b = endOf(i);
  const v = vis(t, it.at, b, 0.18);
  if (v <= 0) return null;
  const k = p(t, it.at, it.at + 0.4, BOUNCE);
  const tick = t > it.at + 0.9;
  const tile = small ? 170 : 300;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, opacity: v }}>
      {it.img ? null : (
        <div style={{ position: "absolute", left: (1080 - tile) / 2, top: 0, width: tile, height: tile, borderRadius: 40, background: "rgba(10,8,16,.9)", border: `8px solid ${it.col}`, boxShadow: `0 0 40px ${it.col}, ${SHADOW}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: tile * 0.55, transform: `scale(${k}) rotate(${(1 - k) * (i % 2 ? 40 : -40)}deg)` }}>
          {it.icon}
          <div style={{ position: "absolute", inset: -20 - 60 * p(t, it.at, it.at + 0.6), borderRadius: 60, border: `6px solid ${it.col}`, opacity: 1 - p(t, it.at, it.at + 0.6) }} />
        </div>
      )}
      <div style={{ position: "absolute", left: 60, top: small ? -10 : -30, transform: `translateX(${(1 - k) * -400}px)`, ...T(small ? 90 : 130, { color: it.col }) }}>{String(i + 1).padStart(2, "0")}</div>
      <div style={{ position: "absolute", left: 40, right: 40, top: (it.img ? 470 : tile) + (small ? 14 : 30), display: "flex", alignItems: "center", justifyContent: "center", gap: 20, transform: `scale(${0.6 + 0.4 * k})` }}>
        <div style={{ width: small ? 56 : 70, height: small ? 56 : 70, borderRadius: 14, border: "5px solid #fff", background: tick ? C.green : "rgba(10,8,16,.7)", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", ...T(small ? 38 : 48, { textShadow: "none" }) }}>
          {tick ? <span style={{ transform: `scale(${pop(t, it.at + 0.9)})` }}>✓</span> : null}
        </div>
        <div style={{ ...T(small ? 46 : 60) }}>{it.title}</div>
      </div>
    </div>
  );
};

export const ShadowCh2List: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.04] as [number, string, number]),
    [0.1, "swish_long", 0.08], [S(2.6), "pop", 0.07], [LOCK, "impact", 0.07], [LOCK + 0.1, "boom", 0.04],
    ...ITEMS.map((it) => [it.at, it.img ? "swish_short" : "pop", 0.06] as [number, string, number]),
    ...ITEMS.map((it) => [it.at + 0.9, "tick", 0.07] as [number, string, number]),
    [S(50.74) + 0.9, "bell", 0.07], [REP, "impact", 0.06], [SAVE, "pop", 0.08], [ASK, "pop", 0.07],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  const slam = p(t, LOCK, LOCK + 0.35, BOUNCE);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : CH2L_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.05} b={ITEMS[0].at} y={290} size={70} text="DON'T LEAVE" hl={["DON'T"]} />
      <Title t={t} at={S(0.46)} b={ITEMS[0].at} y={375} size={70} text="CHAPTER 2" hl={["2"]} />
      <Title t={t} at={S(1.5)} b={ITEMS[0].at} y={460} size={52} text="UNTIL YOU DO THESE" hl={["THESE"]} />
      {(() => {
        const v = vis(t, S(2.6), ITEMS[0].at, 0.2);
        if (v <= 0) return null;
        const n = Math.round(16 * p(t, S(2.6), S(3.6)));
        return <div style={{ position: "absolute", left: 0, right: 0, top: 530, textAlign: "center", opacity: v, transform: `scale(${pop(t, S(2.6))})`, ...T(300, { color: C.yellow }) }}>{n}</div>;
      })()}
      {t > LOCK && t < ITEMS[0].at && (
        <div style={{ position: "absolute", left: 140, right: 140, top: 900, padding: "26px 0", borderRadius: 30, background: "rgba(10,8,16,.92)", border: `6px solid ${C.red}`, boxShadow: `0 0 34px ${C.red}`, textAlign: "center", transform: `translateY(${(1 - slam) * -500}px) rotate(${(1 - slam) * 8}deg)`, opacity: vis(t, LOCK, ITEMS[0].at, 0.2) }}>
          <div style={{ ...T(58) }}>🔒 CHAPTER 3</div>
          <div style={{ ...T(46, { color: "#ff8a8a" }) }}>SOME ARE GONE FOR GOOD</div>
        </div>
      )}

      <Tracker t={t} />

      {/* items */}
      {ITEMS.map((it, i) => (
        <React.Fragment key={i}>
          {it.img && <ImgCard t={t} a={it.at} b={endOf(i)} src={`shadowch2list/${it.img}.png`} top={420} w={560} ratio={1.286} accent={it.col} mode={it.mode} />}
          <ItemCard t={t} it={it} i={i} top={i === 11 ? 860 : 420} small={i === 10 || i === 11} />
          <Chip t={t} at={it.at + 0.35} b={endOf(i)} y={i === 10 || i === 11 ? (i === 10 ? 700 : 1140) : it.img ? 1060 : 880} bg={it.col} size={i === 10 || i === 11 ? 36 : 42} from={i % 2 ? "right" : "left"}>{it.sub}</Chip>
        </React.Fragment>
      ))}

      {/* outro */}
      {(() => {
        const v = vis(t, REP, stop, 0.2);
        if (v <= 0) return null;
        return <div style={{ position: "absolute", left: 0, right: 0, top: 250, textAlign: "center", opacity: v, transform: `scale(${pop(t, REP)})`, ...T(64, { color: "#8ce99a" }) }}>✅ 16/16</div>;
      })()}
      <Stamp t={t} at={REP} b={SAVE} y={620} text="PLAYER-MADE LIST" color={C.orange} size={72} rot={-6} />
      <Chip t={t} at={S(54.3)} b={SAVE} y={800} size={44} from="pop">🔍 DOUBLE CHECK IT</Chip>
      <Chip t={t} at={SAVE} b={stop} y={560} bg={C.pink} size={52} from="pop">📌 SAVE THIS CHECKLIST</Chip>
      <Title t={t} at={ASK} b={stop} y={700} size={66} text="WHICH ONE DID YOU MISS?" hl={["MISS?"]} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowch2list/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
