/**
 * Shadow GTA Plays — Reel #40 (1080x1920, 30 fps): 7 settings GTA 6 hides from you.
 * Pictures = the owner's post: the 7 small gameplay thumbnails cropped on their own (no header, no logo, no number
 * badges, no handles). Every setting row is rebuilt as our own animated pause-menu widget.
 * New bits: pause-menu panel with a sliding cursor, live control that changes value (toggle flip, slider 4→2,
 * stepper WALK→RUN, DEFAULT→ON, OFF→ON), a 7-dot progress rail, tap-assist ×4 button burst.
 * Mike VO (1.25x). Background music is mixed in after the render (see CLAUDE.md).
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SET7_WORDS } from "./shadowSet7Words";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, SHADOW, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const SET7_DURATION = 45.5;
const S = (x: number) => x / 1.25;
const SRC = [70, 250, 330, 20, 190, 120, 290, 50, 220, 160, 310, 100, 260, 30];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.2, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(SET7_WORDS);
const SAVE = S(50.26), ASK = S(51.16), END = S(53.4);

type K = "toggleOff" | "toggleOn" | "slider" | "step";
type It = { a: number; ch: number; name: string; kind: K; from: string; to: string; tip: string; col: string };
const IT: It[] = [
  { a: S(5.1), ch: S(11.46), name: "ADAPTIVE SPEED LIMITER", kind: "toggleOff", from: "ON", to: "OFF", tip: "PS5 · CAPS SPEED WHEN YOUR FINGER RESTS ON R2", col: C.yellow },
  { a: S(12.92), ch: S(17.12), name: "AIM ASSIST STRENGTH", kind: "slider", from: "4", to: "2", tip: "SLOWS YOUR AIM ON A TARGET", col: C.blue },
  { a: S(18.3), ch: S(23.14), name: "MOVEMENT SPEED", kind: "step", from: "WALK", to: "JOG / RUN", tip: "STICK PUSHED ALL THE WAY", col: C.pink },
  { a: S(25.0), ch: S(26.4), name: "WEAPON SWAY", kind: "toggleOff", from: "ON", to: "OFF", tip: "GUN STOPS DRIFTING WHILE YOU AIM", col: C.green },
  { a: S(30.14), ch: S(31.52), name: "VEHICLE RADIO", kind: "step", from: "DEFAULT", to: "ON", tip: "RADIO PLAYS EVERY TIME YOU GET IN", col: C.orange },
  { a: S(35.6), ch: S(37.1), name: "TAP ASSIST", kind: "toggleOn", from: "OFF", to: "ON", tip: "1 PRESS = 2, 3 OR 4 · NO MASHING", col: C.purple2 },
  { a: S(43.44), ch: S(48.26), name: "ACCESSIBLE COMBAT", kind: "toggleOn", from: "OFF", to: "ON*", tip: "EASY MODE · ONLY IF YOU'RE STRUGGLING", col: C.red },
];
const endOf = (i: number) => (i + 1 < IT.length ? IT[i + 1].a : SAVE);

const Control: React.FC<{ t: number; it: It }> = ({ t, it }) => {
  const k = p(t, it.ch, it.ch + 0.35);
  const done = t >= it.ch;
  if (it.kind === "slider") {
    const val = 4 - 2 * k;
    return <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <div style={{ width: 300, height: 18, borderRadius: 9, background: "#444", position: "relative" }}>
        <div style={{ width: `${(val / 5) * 100}%`, height: "100%", borderRadius: 9, background: it.col }} />
        <div style={{ position: "absolute", left: `calc(${(val / 5) * 100}% - 18px)`, top: -9, width: 36, height: 36, borderRadius: 18, background: "#fff" }} />
      </div>
      <div style={{ ...T(46), width: 50 }}>{Math.round(val)}</div>
    </div>;
  }
  if (it.kind === "step") {
    return <div style={{ display: "flex", alignItems: "center", gap: 16, ...T(40, { textShadow: "none" }) }}>
      <span style={{ color: "#888" }}>◀</span>
      <div style={{ minWidth: 250, textAlign: "center", transform: `translateY(${done ? 0 : 0}px) scale(${done ? pop(t, it.ch) : 1})`, color: done ? it.col : "#fff" }}>{done ? it.to : it.from}</div>
      <span style={{ color: "#fff" }}>▶</span>
    </div>;
  }
  const on = it.kind === "toggleOn" ? k : 1 - k;
  return <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
    <div style={{ ...T(40, { textShadow: "none" }), width: 100, textAlign: "right" }}>{on > 0.5 ? "ON" : "OFF"}</div>
    <div style={{ width: 130, height: 66, borderRadius: 33, background: on > 0.5 ? it.col : "#555", position: "relative", border: "4px solid #fff" }}>
      <div style={{ position: "absolute", top: 5, left: 6 + on * 62, width: 48, height: 48, borderRadius: 24, background: "#fff" }} />
    </div>
  </div>;
};

export const ShadowSet7: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.035] as [number, string, number]),
    [0.1, "swish_long", 0.08], [S(1.4), "glitch", 0.04],
    ...IT.map((it) => [it.a, "swish_short", 0.07] as [number, string, number]), ...IT.map((it) => [it.ch, "tick", 0.12] as [number, string, number]), ...IT.map((it) => [it.ch + 0.3, "ding", 0.06] as [number, string, number]),
    [S(38.52), "pop", 0.06], [S(39.68), "pop", 0.06], [S(40.16), "pop", 0.06], [S(40.84), "pop", 0.06],
    [SAVE, "pop", 0.08], [ASK, "pop", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : SET7_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook: pause menu with blurred-out rows */}
      <Title t={t} at={0.05} b={IT[0].a} y={300} size={66} text="7 HIDDEN SETTINGS" hl={["HIDDEN"]} />
      <Title t={t} at={S(2.4)} b={IT[0].a} y={395} size={56} text="CHANGE THEM NOW ⚙️" hl={["NOW"]} />
      {(() => {
        const v = vis(t, 0.2, IT[0].a, 0.2);
        if (v <= 0) return null;
        return <div style={{ position: "absolute", left: 110, right: 110, top: 540, padding: 24, borderRadius: 28, background: "rgba(14,10,22,.9)", border: "5px solid #fff", boxShadow: SHADOW, opacity: v, transform: `scale(${p(t, 0.2, 0.7, BOUNCE)})` }}>
          <div style={{ ...T(36, { color: C.yellow }), marginBottom: 14 }}>⏸ SETTINGS › GAMEPLAY</div>
          {IT.map((it, i) => {
            const show = t >= 0.5 + i * 0.22;
            return <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 16px", marginTop: 6, borderRadius: 12, background: i === Math.floor((t * 3) % 7) ? "rgba(255,255,255,.14)" : "transparent", opacity: show ? 1 : 0, transform: `translateX(${show ? (1 - p(t, 0.5 + i * 0.22, 0.8 + i * 0.22)) * -300 : -300}px)`, ...T(30, { textShadow: "none" }) }}>
              <span>{it.name}</span><span style={{ color: it.col }}>🔒 ???</span>
            </div>;
          })}
        </div>;
      })()}

      {/* progress rail */}
      {(() => {
        const v = vis(t, IT[0].a - 0.2, SAVE, 0.2);
        if (v <= 0) return null;
        return <div style={{ position: "absolute", left: 0, right: 0, top: 240, display: "flex", justifyContent: "center", gap: 16, opacity: v }}>
          {IT.map((it, i) => {
            const on = t >= it.a && t < endOf(i), got = t >= it.ch + 0.3;
            return <div key={i} style={{ width: on ? 90 : 62, height: 62, borderRadius: 31, background: got ? it.col : "rgba(10,8,16,.85)", border: `4px solid ${on ? "#fff" : got ? it.col : "#666"}`, display: "flex", alignItems: "center", justifyContent: "center", ...T(30, { textShadow: "none", color: got ? "#111" : "#fff" }) }}>{got ? "✓" : i + 1}</div>;
          })}
        </div>;
      })()}

      {IT.map((it, i) => {
        const b = endOf(i);
        const v = vis(t, it.a, b, 0.18);
        if (v <= 0) return null;
        const k = p(t, it.a, it.a + 0.45, BOUNCE);
        return <React.Fragment key={i}>
          <div style={{ position: "absolute", left: 40, right: 40, top: 350, textAlign: "center", opacity: v, ...T(it.name.length > 18 ? 52 : 60) }}>
            <span style={{ color: it.col }}>#{i + 1}</span> {it.name}
          </div>
          <div style={{ position: "absolute", left: 160, top: 450, width: 760, height: 760 / 1.54, borderRadius: 24, overflow: "hidden", border: `6px solid ${it.col}`, boxShadow: SHADOW, opacity: v, transform: `scale(${k}) rotate(${(1 - k) * (i % 2 ? 6 : -6)}deg)` }}>
            <Img src={staticFile(`shadowset7/s${i + 1}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          {/* menu row widget */}
          <div style={{ position: "absolute", left: 60, right: 60, top: 990, padding: "22px 30px", borderRadius: 24, background: "rgba(14,10,22,.93)", border: `5px solid ${t >= it.ch ? it.col : "#fff"}`, boxShadow: SHADOW, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: v, transform: `translateY(${(1 - p(t, it.a + 0.2, it.a + 0.6, BOUNCE)) * 500}px)` }}>
            <div style={{ ...T(it.name.length > 18 ? 30 : 36, { textShadow: "none" }), maxWidth: 380 }}>{it.name}</div>
            <Control t={t} it={it} />
          </div>
          <Chip t={t} at={it.a + 0.6} b={b} y={1160} bg={C.ink} size={34} from={i % 2 ? "right" : "left"}>{it.tip}</Chip>
          {t >= it.ch && <div style={{ position: "absolute", right: 60, top: 920, padding: "10px 22px", borderRadius: 16, background: it.col, transform: `rotate(5deg) scale(${pop(t, it.ch)})`, opacity: v, ...T(36, { textShadow: "none", color: "#111" }) }}>→ {it.to}</div>}
        </React.Fragment>;
      })}

      {/* tap assist burst */}
      {[S(38.52), S(39.68), S(40.16), S(40.84)].map((at, j) => t >= at && t < IT[6].a ? <div key={j} style={{ position: "absolute", left: 180 + j * 190, top: 1270, width: 150, height: 150, borderRadius: 75, background: C.purple2, border: "6px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, at)})`, ...T(54, { textShadow: "none" }) }}>{j === 0 ? "✕" : `×${j + 1}`}</div> : null)}

      <Chip t={t} at={SAVE} b={stop} y={600} bg={C.pink} size={52} from="pop">📌 SAVE THIS</Chip>
      <Title t={t} at={ASK} b={stop} y={720} size={62} text="WHICH ONE DID YOU" hl={["ONE"]} />
      <Title t={t} at={ASK + 0.15} b={stop} y={810} size={62} text="NOT KNOW ABOUT? 🤯" hl={["NOT"]} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowset7/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
