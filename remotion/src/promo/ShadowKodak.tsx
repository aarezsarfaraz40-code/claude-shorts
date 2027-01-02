/**
 * Shadow GTA Plays — Reel #36 (1080x1920, 30 fps): how to unlock the secret Kodak Black playlist (5 WAiNK poster scans).
 * Pictures = the owner's post: each location photo cropped on its own (no header, no artist photo, no number badges,
 * no map labels, no page handles).
 * New bits: phone-scanner viewfinder sweeping over each photo, "POSTER n/5 SCANNED" stamp, 5-slot vinyl tracker,
 * final playlist card with a dancing equaliser.
 * Mike VO (1.15x). Background music is mixed in after the render (see CLAUDE.md).
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { KODAK_WORDS } from "./shadowKodakWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, SHADOW, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const KODAK_DURATION = 45.9;
const S = (x: number) => x / 1.15;
const SRC = [40, 300, 150, 230, 90, 330, 10, 190, 270, 120, 60, 210, 310, 170];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.2, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(KODAK_WORDS);
const DONE = S(41.44), NAME = S(43.12), SAVE = S(46.56), ASK = S(47.36), END = S(49.68);

type P = { a: number; scan: number; name: string; where: string; tip: string; img: string; ratio: number; col: string };
const PS: P[] = [
  { a: S(8.64), scan: S(11.6), name: "AUNT ZOLA'S SOUL FOOD", where: "📍 LA PERLE", tip: "CORKBOARD · LEFT OF THE REGISTER", img: "p1", ratio: 1.695, col: C.pink },
  { a: S(14.24), scan: S(17.68), name: "TWA PONYA TATTOO", where: "📍 LA PERLE", tip: "TABLE ON YOUR RIGHT AS YOU ENTER", img: "p2", ratio: 1.594, col: C.orange },
  { a: S(20.88), scan: S(23.44), name: "DRIP DROPS", where: "📍 LA PERLE", tip: "COUNTER · BESIDE THE CLERK", img: "p3", ratio: 1.619, col: C.blue },
  { a: S(25.76), scan: S(29.76), name: "JACK OF HEARTS", where: "📍 CROSSTOWN · CHAPTER 3", tip: "UPSTAIRS → RIGHT → STUDIO · BY THE FAN", img: "p4", ratio: 1.433, col: C.green },
  { a: S(34.72), scan: S(37.68), name: "THE VAULT RADIO", where: "📍 DOWNTOWN", tip: "RED MASK POSTER · BACK WALL", img: "p5", ratio: 1.632, col: C.red },
];
const endOf = (i: number) => (i + 1 < PS.length ? PS[i + 1].a : DONE);
const W = 860, TOP = 600;

const Vinyls: React.FC<{ t: number }> = ({ t }) => {
  const v = vis(t, PS[0].a - 0.2, SAVE, 0.2);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 240, display: "flex", justifyContent: "center", gap: 22, opacity: v }}>
      {PS.map((ps, i) => {
        const got = t >= ps.scan + 0.9, on = t >= ps.a && t < endOf(i);
        return (
          <div key={i} style={{ width: 92, height: 92, borderRadius: 46, background: got ? `radial-gradient(circle, ${ps.col} 0 18%, #111 19% 100%)` : "rgba(10,8,16,.8)", border: `4px solid ${on ? "#fff" : got ? ps.col : "#555"}`, transform: `rotate(${got ? t * 220 : 0}deg) scale(${on ? 1.12 : got ? pop(t, ps.scan + 0.9) : 1})`, display: "flex", alignItems: "center", justifyContent: "center", ...T(34, { textShadow: "none" }) }}>
            {got ? "" : i + 1}
          </div>
        );
      })}
    </div>
  );
};

export const ShadowKodak: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.035] as [number, string, number]),
    [0.1, "swish_long", 0.08], [S(1.84), "impact", 0.05],
    ...PS.map((ps) => [ps.a, "swish_short", 0.07] as [number, string, number]),
    ...PS.map((ps) => [ps.scan, "glitch", 0.04] as [number, string, number]), ...PS.map((ps) => [ps.scan + 0.9, "ding", 0.07] as [number, string, number]),
    [DONE, "riser", 0.05], [NAME, "boom", 0.06], [SAVE, "pop", 0.08], [ASK, "pop", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : KODAK_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook: spinning record */}
      {(() => {
        const v = vis(t, 0.05, PS[0].a, 0.2);
        if (v <= 0) return null;
        const k = p(t, 0.1, 0.7, BOUNCE);
        return <div style={{ position: "absolute", left: 290, top: 560, width: 500, height: 500, borderRadius: 250, opacity: v, transform: `scale(${k}) rotate(${t * 160}deg)`, background: "repeating-radial-gradient(circle, #151515 0 6px, #232323 6px 9px)", boxShadow: `0 0 60px ${C.pink}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 170, height: 170, borderRadius: 85, background: C.pink, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80 }}>🎵</div>
        </div>;
      })()}
      <Title t={t} at={0.05} b={PS[0].a} y={300} size={68} text="SECRET PLAYLIST" hl={["SECRET"]} />
      <Title t={t} at={S(1.84)} b={PS[0].a} y={395} size={56} text="KODAK BLACK 🎤" hl={["KODAK"]} />
      <Chip t={t} at={S(4.32)} b={PS[0].a} y={1130} bg={C.purple2} size={44} from="pop">📱 SCAN 5 HIDDEN POSTERS</Chip>

      <Vinyls t={t} />

      {PS.map((ps, i) => {
        const b = endOf(i);
        const v = vis(t, ps.a, b, 0.18);
        if (v <= 0) return null;
        const k = p(t, ps.a, ps.a + 0.45, BOUNCE);
        const h = W / ps.ratio;
        const sweep = p(t, ps.scan, ps.scan + 0.9);
        const scanning = t >= ps.scan && t < ps.scan + 0.9;
        const done = t >= ps.scan + 0.9;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: 40, right: 40, top: 380, textAlign: "center", opacity: v, ...T(ps.name.length > 18 ? 54 : 62) }}>
              <span style={{ color: ps.col }}>#{i + 1}</span> {ps.name}
            </div>
            <Chip t={t} at={ps.a + 0.3} b={b} y={480} bg={C.ink} size={38} from={i % 2 ? "right" : "left"}>{ps.where}</Chip>
            <div style={{ position: "absolute", left: (1080 - W) / 2, top: TOP, width: W, height: h, opacity: v, transform: `translateX(${(1 - k) * (i % 2 ? 900 : -900)}px) rotate(${(1 - k) * (i % 2 ? 8 : -8)}deg)` }}>
              <div style={{ position: "absolute", inset: 0, borderRadius: 24, overflow: "hidden", border: `6px solid ${done ? ps.col : "#fff"}`, boxShadow: SHADOW }}>
                <Img src={staticFile(`shadowkodak/${ps.img}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                {scanning && <div style={{ position: "absolute", left: 0, right: 0, top: `${sweep * 100}%`, height: 10, background: ps.col, boxShadow: `0 0 30px 10px ${ps.col}` }} />}
                {scanning && <div style={{ position: "absolute", inset: 0, background: `${ps.col}22` }} />}
              </div>
              {/* viewfinder corners */}
              {t >= ps.scan - 0.3 && [[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y], j) => (
                <div key={j} style={{ position: "absolute", left: x ? undefined : -22, right: x ? -22 : undefined, top: y ? undefined : -22, bottom: y ? -22 : undefined, width: 70, height: 70, borderColor: done ? "#5cff8d" : "#fff", borderStyle: "solid", borderWidth: `${y ? 0 : 8}px ${x ? 8 : 0}px ${y ? 8 : 0}px ${x ? 0 : 8}px`, transform: `scale(${pop(t, ps.scan - 0.3)})` }} />
              ))}
              {done && <div style={{ position: "absolute", right: -10, top: -40, padding: "10px 20px", borderRadius: 16, background: "#12b85a", transform: `rotate(6deg) scale(${pop(t, ps.scan + 0.9)})`, ...T(36, { textShadow: "none" }) }}>✅ POSTER {i + 1}/5 SCANNED</div>}
            </div>
            <Chip t={t} at={ps.scan} b={b} y={TOP + h + 70} bg={ps.col === C.yellow ? C.ink : ps.col} size={40} from="pop">📱 {ps.tip}</Chip>
          </React.Fragment>
        );
      })}

      {/* playlist unlocked */}
      {(() => {
        const v = vis(t, DONE, SAVE, 0.2);
        if (v <= 0) return null;
        const k = p(t, DONE, DONE + 0.5, BOUNCE);
        return <div style={{ position: "absolute", left: 90, right: 90, top: 560, padding: "40px 30px", borderRadius: 34, background: "linear-gradient(160deg, #2a0f2e, #120a1c)", border: `6px solid ${C.pink}`, boxShadow: `0 0 50px ${C.pink}`, opacity: v, transform: `scale(${k})`, textAlign: "center" }}>
          <div style={{ ...T(36, { color: "#5cff8d" }) }}>🔓 PLAYLIST UNLOCKED</div>
          {t >= NAME && <div style={{ ...T(62), marginTop: 18, transform: `scale(${pop(t, NAME)})` }}>"THE SNIPER OF <span style={{ color: C.pink }}>LA PERLE</span>"</div>}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 12, height: 150, marginTop: 24 }}>
            {Array.from({ length: 13 }).map((_, j) => <div key={j} style={{ width: 30, borderRadius: 8, background: j % 2 ? C.pink : C.purple2, height: 30 + 110 * Math.abs(Math.sin(t * 7 + j * 0.9)) }} />)}
          </div>
          <div style={{ ...T(40), marginTop: 22 }}>📻 ON THE VAULT RADIO</div>
        </div>;
      })()}

      <Chip t={t} at={SAVE} b={stop} y={600} bg={C.pink} size={52} from="pop">📌 SAVE THIS GUIDE</Chip>
      <Title t={t} at={ASK} b={stop} y={720} size={66} text="WHICH SONG" hl={["SONG"]} />
      <Title t={t} at={ASK + 0.15} b={stop} y={810} size={66} text="ARE YOU PLAYING FIRST?" hl={["FIRST?"]} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowkodak/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
