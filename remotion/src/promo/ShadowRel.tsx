/**
 * Shadow GTA Plays — Reel #39 (1080x1920, 30 fps): the quiet relationship-system change (5 player-found changes,
 * not officially confirmed).
 * Picture = the owner's post: Jason & Lucia art cropped on its own (no HUD strip, no logo tile, no page handles).
 * New bits: "hidden changelog" notepad with lines ticking in, a heart meter that drains, moon/clock/timer/home icons
 * per change, 6h→3h strike-through, 15:00 countdown, pause + reset buttons.
 * Mike VO (1.1x). Background music is mixed in after the render (see CLAUDE.md).
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { REL_WORDS } from "./shadowRelWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, SHADOW, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const REL_DURATION = 41.4;
const S = (x: number) => x / 1.1;
const SRC = [200, 50, 320, 140, 260, 10, 180, 300, 100, 230, 70, 340, 160];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.2, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(REL_WORDS);
const FOUND = S(5.76), REP = S(36.48), SAVE = S(39.52), ASK = S(40.4), END = S(42.56);
const RULES = [
  { a: S(7.44), icon: "📉", head: "FEWER POINTS", sub: "FROM MANY ACTIVITIES", col: C.orange },
  { a: S(11.76), icon: "🌙", head: "SKIP TIME = −5", sub: "SLEEP OR MISSIONS", col: C.blue },
  { a: S(17.36), icon: "⏰", head: "DECAY AFTER 3H", sub: "IN-GAME HOURS", col: C.yellow },
  { a: S(22.72), icon: "💔", head: "CHECK IN ≈ 15 MIN", sub: "AFTER A SPLIT · REAL TIME", col: C.red },
  { a: S(31.2), icon: "🏠", head: "HOME PAUSES IT", sub: "CHECK IN RESETS IT", col: C.green },
];
const endOf = (i: number) => (i + 1 < RULES.length ? RULES[i + 1].a : REP);

const Heart: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, 0.3, REP, 0.2);
  if (v <= 0) return null;
  // meter level: starts full, drops at each rule, climbs a bit at rule 5
  const lvl = 1 - 0.12 * p(t, RULES[0].a, RULES[0].a + 0.8) - 0.18 * p(t, RULES[1].a + 1, RULES[1].a + 2) - 0.15 * p(t, RULES[2].a + 1, RULES[2].a + 3) - 0.2 * p(t, RULES[3].a + 2, RULES[3].a + 4) + 0.15 * p(t, RULES[4].a + 1, RULES[4].a + 2);
  const small = t >= RULES[0].a;
  return (
    <div style={{ position: "absolute", left: small ? 60 : 340, top: small ? 230 : 1130, width: small ? 960 : 400, opacity: v, display: "flex", alignItems: "center", gap: 18 }}>
      <div style={{ fontSize: small ? 60 : 80, transform: `scale(${1 + 0.08 * Math.sin(t * 8)})` }}>❤️</div>
      <div style={{ flex: 1, height: small ? 34 : 44, borderRadius: 22, background: "rgba(10,8,16,.85)", border: "4px solid #fff", overflow: "hidden" }}>
        <div style={{ width: `${lvl * 100}%`, height: "100%", background: `linear-gradient(90deg, ${C.red}, ${C.pink})` }} />
      </div>
      <div style={{ ...T(small ? 34 : 40) }}>{Math.round(lvl * 100)}</div>
    </div>
  );
};

export const ShadowRel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.035] as [number, string, number]),
    [0.1, "swish_long", 0.08], [S(4.4), "glitch", 0.04], [FOUND, "swish_short", 0.07],
    ...RULES.map((r) => [r.a, "swish_short", 0.07] as [number, string, number]), ...RULES.map((r) => [r.a + 0.35, "tick", 0.09] as [number, string, number]),
    [S(21.52), "impact", 0.05], [REP, "impact", 0.06], [SAVE, "pop", 0.08], [ASK, "pop", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : REL_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.05} b={RULES[0].a} y={300} size={62} text="RELATIONSHIP SYSTEM" hl={["RELATIONSHIP"]} />
      <Title t={t} at={S(1.2)} b={RULES[0].a} y={390} size={62} text="QUIETLY CHANGED 🤫" hl={["QUIETLY"]} />
      {(() => {
        const v = vis(t, 0.2, RULES[0].a, 0.2);
        if (v <= 0) return null;
        const k = p(t, 0.2, 0.7, BOUNCE);
        return <div style={{ position: "absolute", left: 330, top: 500, width: 420, height: 440, borderRadius: 24, overflow: "hidden", border: `6px solid ${C.pink}`, boxShadow: SHADOW, opacity: v, transform: `scale(${k}) rotate(${(1 - k) * 10 - 2}deg)` }}>
          <Img src={staticFile("shadowrel/jl.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>;
      })()}
      {(() => {
        const v = vis(t, S(4.4), RULES[0].a, 0.15);
        if (v <= 0) return null;
        return <div style={{ position: "absolute", left: 0, right: 0, top: 1000, display: "flex", justifyContent: "center", opacity: v }}>
          <div style={{ padding: "14px 30px", borderRadius: 16, background: "rgba(10,8,16,.9)", border: "4px solid #fff", transform: `scale(${pop(t, S(4.4))})`, ...T(42, { textShadow: "none" }) }}>📄 PATCH NOTES: <span style={{ color: C.red, textDecoration: "line-through" }}>NONE</span></div>
        </div>;
      })()}
      <Heart t={t} />

      {/* rules */}
      {RULES.map((r, i) => {
        const b = endOf(i);
        const v = vis(t, r.a, b, 0.18);
        if (v <= 0) return null;
        const k = p(t, r.a, r.a + 0.45, BOUNCE);
        return <React.Fragment key={i}>
          <div style={{ position: "absolute", left: 80, right: 80, top: 360, display: "flex", alignItems: "center", gap: 20, opacity: v }}>
            <div style={{ width: 86, height: 86, borderRadius: 20, background: r.col, display: "flex", alignItems: "center", justifyContent: "center", ...T(54, { textShadow: "none", color: "#111" }) }}>{i + 1}</div>
            <div style={{ ...T(52) }}>CHANGE {i + 1} OF 5</div>
          </div>
          <div style={{ position: "absolute", left: 90, right: 90, top: 500, padding: "40px 30px", borderRadius: 30, background: "rgba(14,10,22,.92)", border: `6px solid ${r.col}`, boxShadow: SHADOW, textAlign: "center", opacity: v, transform: `translateX(${(1 - k) * (i % 2 ? 1000 : -1000)}px)` }}>
            <div style={{ fontSize: 150, transform: `scale(${pop(t, r.a + 0.2)})` }}>{r.icon}</div>
            <div style={{ ...T(62), marginTop: 10 }}>{r.head}</div>
            <div style={{ ...T(36, { color: r.col }), marginTop: 10 }}>{r.sub}</div>
            {i === 1 && t >= S(16) && <div style={{ ...T(70, { color: C.red }), marginTop: 16, transform: `scale(${pop(t, S(16))})` }}>−5 ❤️</div>}
            {i === 2 && <div style={{ marginTop: 18, display: "flex", justifyContent: "center", gap: 40, alignItems: "center" }}>
              <div style={{ ...T(80, { color: "#888" }), position: "relative" }}>6H{t >= S(21.52) && <div style={{ position: "absolute", left: -10, right: -10, top: "48%", height: 10, background: C.red, transform: `scaleX(${p(t, S(21.52), S(21.52) + 0.3)}) rotate(-8deg)` }} />}</div>
              <div style={{ ...T(60) }}>→</div>
              <div style={{ ...T(96, { color: C.yellow }), transform: `scale(${t >= S(20.16) ? pop(t, S(20.16)) : 0})` }}>3H</div>
            </div>}
            {i === 3 && t >= S(26.8) && (() => {
              const secs = Math.max(0, 900 - Math.floor((t - S(26.8)) * 95));
              return <div style={{ ...T(96, { color: C.red }), marginTop: 14, fontVariantNumeric: "tabular-nums" }}>⏳ {String(Math.floor(secs / 60)).padStart(2, "0")}:{String(secs % 60).padStart(2, "0")}</div>;
            })()}
            {i === 4 && <div style={{ marginTop: 18, display: "flex", justifyContent: "center", gap: 30 }}>
              {t >= S(33.04) && <div style={{ padding: "14px 26px", borderRadius: 18, background: C.blue, transform: `scale(${pop(t, S(33.04))})`, ...T(44, { textShadow: "none" }) }}>⏸ PAUSED</div>}
              {t >= S(35.28) && <div style={{ padding: "14px 26px", borderRadius: 18, background: C.green, transform: `scale(${pop(t, S(35.28))}) rotate(${-360 * (1 - p(t, S(35.28), S(35.28) + 0.5))}deg)`, ...T(44, { textShadow: "none" }) }}>🔄 RESET</div>}
            </div>}
          </div>
        </React.Fragment>;
      })}

      <Stamp t={t} at={REP} b={SAVE} y={680} text="PLAYER-REPORTED" color={C.orange} size={74} rot={-6} />
      <Chip t={t} at={REP + 1.0} b={SAVE} y={860} bg={C.ink} size={44} from="pop">⚠️ NOT OFFICIALLY CONFIRMED</Chip>
      <Chip t={t} at={SAVE} b={stop} y={600} bg={C.pink} size={52} from="pop">📌 SAVE THIS</Chip>
      <Title t={t} at={ASK} b={stop} y={720} size={66} text="IS THIS CHANGE" hl={["CHANGE"]} />
      <Title t={t} at={ASK + 0.15} b={stop} y={810} size={66} text="TOO HARSH? 💔" hl={["HARSH?"]} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowrel/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
