/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): 5 secret GTA 6 quests with no map marker.
 * Soft-blurred mixed gameplay/trailer background; each quest photo and each reward picture is cropped on its own
 * from the reference (no infographic/header/watermark/handles).
 * New bits: crossed-out map pin hook, quest-journal panel with steps ticking off, shaking gift box that bursts
 * open to reveal the reward, numbered quest-thumb outro.
 * Mike VO (sped 1.2x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { QUEST_WORDS } from "./shadowQuestWords";
import { BG_SOFT, BOUNCE, C, CardMode, Captions, Chip, CutFlash, Dots, F, Gameplay, ImgCard, ListItem, SHADOW, STROKE, Subscribe, T, TR, Thumbs, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const QUEST_DURATION = 45.8;
export const QUEST_SRC: ["f" | "t", number][] = [["t", 14], ["f", 68], ["t", 36], ["f", 92], ["t", 62], ["f", 287], ["t", 82], ["f", 436.5], ["t", 106], ["f", 580.5], ["t", 134], ["f", 711.5], ["t", 150]];
const SHOTS = QUEST_SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.55, s));
const PAGES = makePages(QUEST_WORDS);
const s = (x: number) => x / 1.2;

type Q = { name: string; size: number; loc: string; steps: [number, string][]; reward: string; at: number; ratio: number; accent: string; mode: CardMode };
const QS: Q[] = [
  { name: "1. THE FURRY ESCAPE", size: 60, loc: "CROSSTOWN · MIRAMAR DRIVE", steps: [[7.28, "🦊 GIVE THE FOX A RIDE"], [8.32, "🌙 BETWEEN 9 PM – 4 AM"], [10.4, "⭐ LOSE 3 STARS"], [11.92, "📦 LOOT THEIR HIDEOUT"]], reward: "UNIQUE FURRY SMG", at: 13.04, ratio: 2.47, accent: C.pink, mode: "flip" },
  { name: "2. BULLETPROOF UNDIES", size: 58, loc: "BALSERO · GRIFFIN SHOOTING RANGE", steps: [[19.2, "🎯 SHOW OFF YOUR AIM"], [20.24, "🤝 MEET JACKSON"], [21.28, "🔫 DO THE SHOOTING DEMO"]], reward: "UP TO $10,000", at: 22.32, ratio: 2.25, accent: C.green, mode: "swing" },
  { name: "3. HUNTER IN A DEER SUIT", size: 54, loc: "THE SWAMPS · RANDOM EVENT", steps: [[28.16, "🔊 FOLLOW THE GUNSHOT"], [29.32, "🚑 RUSH 2 HUNTERS TO HOSPITAL"]], reward: "HUNTER'S LAIRD 350", at: 30.88, ratio: 3.63, accent: C.orange, mode: "drop" },
  { name: "4. VR GAMER'S HOUSE", size: 60, loc: "KEY LENTO · NW OF MANATEE'S REST", steps: [[35.44, "🧭 HOUSE NW OF MANATEE'S REST"], [37.36, "🏠 ONLY WHEN THE GAMER IS HOME"]], reward: "WATCH + CASH + ANIME CAR", at: 39.2, ratio: 2.87, accent: C.purple2, mode: "zoom" },
  { name: "5. DUMPSTER LAWYER", size: 62, loc: "BAYSIDE · UNCLE JACK'S LIQUOR", steps: [[44.4, "🗑️ FIND HIM AT A DUMPSTER"], [46.24, "🤲 GIVE HIM WHAT HE ASKS FOR"]], reward: "FULL-AUTO PISTOL", at: 47.52, ratio: 1.68, accent: C.blue, mode: "unfold" },
];

/** crossed-out map pin */
const NoPin: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = pop(t, at);
  const x = p(t, at + 0.45, at + 0.75);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v }}>
      <div style={{ position: "relative", width: 200, height: 200, transform: `scale(${k}) translateY(${Math.sin(t * 4) * 6}px)` }}>
        <div style={{ position: "absolute", left: 40, top: 10, width: 120, height: 120, borderRadius: "50% 50% 50% 0", transform: "rotate(-45deg)", background: x > 0.5 ? "#888" : C.pink, border: "8px solid #fff", boxShadow: SHADOW }}><div style={{ position: "absolute", left: 32, top: 32, width: 40, height: 40, borderRadius: "50%", background: "#fff" }} /></div>
        <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 22, marginTop: -11, borderRadius: 11, background: C.red, boxShadow: SHADOW, transform: `rotate(-40deg) scaleX(${x})` }} />
      </div>
    </div>
  );
};

/** quest journal: location + steps ticking off */
const Journal: React.FC<{ t: number; a: number; b: number; y: number; q: Q }> = ({ t, a, b, y, q }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: y, padding: "18px 26px 14px", borderRadius: 28, background: "rgba(12,9,22,.9)", border: `5px solid ${q.accent}`, boxShadow: `0 0 34px ${q.accent}, ${SHADOW}`, opacity: v, transform: `translateY(${(1 - pop(t, a)) * 300}px)` }}>
      <div style={{ ...T(32, { color: C.yellow }), paddingBottom: 12, borderBottom: "2px solid rgba(255,255,255,.15)" }}>📍 {q.loc}</div>
      {q.steps.map(([at0, txt], i) => {
        const at = s(at0);
        const on = t >= at;
        const done = t >= at + 0.9;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, padding: "10px 0", opacity: on ? 1 : 0.3, transform: `translateX(${on ? (1 - pop(t, at)) * -80 : 0}px)` }}>
            <div style={{ width: 46, height: 46, borderRadius: 12, border: `4px solid ${done ? C.green : "#fff"}`, background: done ? C.green : "transparent", display: "flex", alignItems: "center", justifyContent: "center", ...T(32), flexShrink: 0 }}>{done ? "✓" : ""}</div>
            <div style={T(36, { textDecoration: done ? "line-through" : undefined, textDecorationColor: C.green })}>{txt}</div>
          </div>
        );
      })}
    </div>
  );
};

/** gift box shakes then bursts to reveal the reward */
const Reward: React.FC<{ t: number; a: number; b: number; y: number; src: string; ratio: number; label: string; accent: string }> = ({ t, a, b, y, src, ratio, label, accent }) => {
  const v = vis(t, a - 0.6, b);
  if (v <= 0) return null;
  const open = t >= a;
  const shake = open ? 0 : Math.sin(t * 50) * 8;
  const k = open ? pop(t, a) : 0;
  const ih = 150, iw = Math.min(380, ih * ratio);
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: y, height: 190, display: "flex", alignItems: "center", gap: 22, opacity: v }}>
      <div style={{ position: "relative", width: iw + 24, height: ih + 24, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {!open && <div style={{ fontSize: 140, transform: `rotate(${shake}deg) scale(${pop(t, a - 0.6)})` }}>🎁</div>}
        {open && <>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const ang = (i / 8) * Math.PI * 2, d = p(t, a, a + 0.5) * 160;
            return <div key={i} style={{ position: "absolute", left: "50%", top: "50%", width: 18, height: 18, borderRadius: 4, background: i % 2 ? C.yellow : accent, transform: `translate(${Math.cos(ang) * d - 9}px, ${Math.sin(ang) * d - 9}px) rotate(${d * 3}deg)`, opacity: 1 - p(t, a + 0.3, a + 0.7) }} />;
          })}
          <div style={{ width: iw, height: ih, borderRadius: 20, background: "#fff", boxShadow: `0 0 0 5px ${accent}, 0 0 36px ${accent}, ${SHADOW}`, overflow: "hidden", transform: `scale(${k}) rotate(${(1 - k) * -20}deg)` }}>
            <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "contain", padding: 8, boxSizing: "border-box" }} />
          </div>
        </>}
      </div>
      <div style={{ flex: 1, opacity: open ? 1 : 0, transform: `translateX(${(1 - k) * 300}px)` }}>
        <div style={T(30, { color: C.yellow, textShadow: STROKE })}>🎁 REWARD</div>
        <div style={T(44, { textShadow: STROKE, marginTop: 6 })}>{label}</div>
      </div>
    </div>
  );
};

export const ShadowQuest: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 43.1, subAt = 43.2, tapT = 44.4;
  const SEC = [4.24, 15.28, 24.64, 33.2, 42.32, 49.36].map(s);
  const ITEMS: ListItem[] = QS.map((q, i) => ({ a: SEC[i], b: SEC[i + 1], src: `shadowquest/q${i + 1}.png`, accent: q.accent }));
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.4, "pop", 0.08], [s(2.64), "pop", 0.08], [s(2.64) + 0.5, "glitch", 0.08],
    ...SEC.slice(0, 5).map((x) => [x, "ding", 0.07] as [number, string, number]),
    ...QS.flatMap((q) => [...q.steps.map(([a]) => [s(a) + 0.9, "tick", 0.1] as [number, string, number]), [s(q.at), "boom", 0.08] as [number, string, number], [s(q.at) + 0.05, "bell", 0.06] as [number, string, number]]),
    [SEC[5], "pop", 0.08],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : QUEST_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={SEC[0]} y={350} size={76} text="5 SECRET QUESTS" hl={["SECRET"]} />
      <ImgCard t={t} a={0.3} b={SEC[0]} src="shadowquest/hero.png" top={470} w={900} ratio={2.07} accent={C.pink} mode="flip" />
      <NoPin t={t} at={s(2.64)} b={SEC[0]} y={960} />
      <Chip t={t} at={s(2.64) + 0.3} b={SEC[0]} y={1190} bg={C.red} size={52} from="pop">NO MAP MARKER ❌</Chip>

      <Dots t={t} items={ITEMS} y={255} />
      {QS.map((q, i) => {
        const a = SEC[i], b = SEC[i + 1];
        return (
          <React.Fragment key={i}>
            <Title t={t} at={a} b={b} y={410} size={q.size} text={q.name} hl={[q.name.split(" ").slice(-1)[0]]} />
            <ImgCard t={t} a={a} b={b} src={`shadowquest/q${i + 1}.png`} top={470} w={860} ratio={2.52} accent={q.accent} mode={q.mode} />
            <Journal t={t} a={a + 0.3} b={b} y={840} q={q} />
            <Reward t={t} a={s(q.at)} b={b} y={1250} src={`shadowquest/r${i + 1}.png`} ratio={q.ratio} label={q.reward} accent={q.accent} />
          </React.Fragment>
        );
      })}

      {/* outro */}
      <Title t={t} at={SEC[5]} b={stop} y={560} size={58} text="WHICH DID YOU MISS? 👇" hl={["MISS?"]} />
      <Thumbs t={t} items={ITEMS} a={SEC[5]} b={stop} top={720} numbered />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowquest/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
