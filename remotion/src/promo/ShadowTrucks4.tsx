/**
 * Shadow GTA Plays — Reel #42 (1080x1920, 30 fps): 4 best trucks in GTA 6 and where they're hiding.
 * Pictures = the owner's post: each truck cut out on its own (no header, no map, arrows, pins or handles).
 * New bits: trucks drive in with speed lines + dust + headlight flash, radar sweep with a pin drop for each spot,
 * make/model plate, 4-slot garage tracker.
 * Mike VO (1.0x). Background music is mixed in after the render (see CLAUDE.md).
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TRUCKS4_WORDS } from "./shadowTrucks4Words";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, SHADOW, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const TRUCKS4_DURATION = 33.0;
const SRC = [230, 80, 310, 40, 190, 270, 130, 20, 250, 160];
const SHOTS = SRC.map((s, i) => ({ ...F(i * 3.2, s), file: "shadowgp/gp1.mp4" }));
const PAGES = makePages(TRUCKS4_WORDS);
const SAVE = 27.4, ASK = 28.16, END = 30.32;

type It = { a: number; loc: number; make: string; name: string; spot: string; area: string; img: string; ratio: number; col: string };
const IT: It[] = [
  { a: 5.12, loc: 7.76, make: "VAPID SMUGGLER", name: "CARACARA", spot: "BROOKS BOATWORKS", area: "PORT GELLHORN", img: "caracara", ratio: 1.684, col: C.orange },
  { a: 10.4, loc: 12.88, make: "BRAVADO ALPHA", name: "BISON", spot: "HIGHWAY PATROL", area: "MOREAU", img: "bison", ratio: 2.282, col: C.yellow },
  { a: 15.6, loc: 18.4, make: "VAPID CULTIVATOR", name: "SANDKING", spot: "NORTHWEST WAREHOUSE DOOR", area: "TOLA BAY", img: "sandking", ratio: 1.932, col: C.purple2 },
  { a: 21.6, loc: 24.44, make: "CANIS GUNRUNNER", name: "KAMACHO", spot: "LEONIDA CARRIER WAREHOUSE", area: "BALSERO", img: "kamacho", ratio: 1.601, col: C.green },
];
const endOf = (i: number) => (i + 1 < IT.length ? IT[i + 1].a : SAVE);

const Radar: React.FC<{ t: number; at: number; col: string }> = ({ t, at, col }) => {
  const sweep = (t - at) * 240;
  const pin = p(t, at + 0.4, at + 0.8, BOUNCE);
  return <div style={{ position: "relative", width: 230, height: 230, borderRadius: 115, background: "radial-gradient(circle, rgba(20,60,40,.95), rgba(5,20,12,.95))", border: `5px solid ${col}`, overflow: "hidden", transform: `scale(${pop(t, at)})` }}>
    {[0.33, 0.66].map((r) => <div key={r} style={{ position: "absolute", left: `${50 - r * 50}%`, top: `${50 - r * 50}%`, width: `${r * 100}%`, height: `${r * 100}%`, borderRadius: "50%", border: "2px solid rgba(120,255,170,.35)" }} />)}
    <div style={{ position: "absolute", left: "50%", top: 0, width: "50%", height: "50%", transformOrigin: "0% 100%", transform: `rotate(${sweep}deg)`, background: "conic-gradient(from 0deg at 0% 100%, rgba(120,255,170,.5), transparent 25%)" }} />
    <div style={{ position: "absolute", left: 95, top: 50 + (1 - pin) * -80, fontSize: 56, opacity: t > at + 0.4 ? 1 : 0 }}>📍</div>
    {t > at + 0.8 && <div style={{ position: "absolute", left: 115 - 40 * p(t, at + 0.8, at + 1.6), top: 115 - 40 * p(t, at + 0.8, at + 1.6), width: 80 * p(t, at + 0.8, at + 1.6), height: 80 * p(t, at + 0.8, at + 1.6), borderRadius: "50%", border: `4px solid ${col}`, opacity: 1 - p(t, at + 0.8, at + 1.6) }} />}
  </div>;
};

export const ShadowTrucks4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = END + 0.05, subAt = stop + 0.05, tapT = stop + 1.25;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.035] as [number, string, number]),
    [0.1, "swish_long", 0.08], [0.3, "boom", 0.05],
    ...IT.map((it) => [it.a, "whoosh", 0.09] as [number, string, number]), ...IT.map((it) => [it.a + 0.45, "impact", 0.05] as [number, string, number]),
    ...IT.map((it) => [it.loc + 0.5, "ding", 0.07] as [number, string, number]),
    [SAVE, "pop", 0.08], [ASK, "pop", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : TRUCKS4_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook: 4 trucks stacked grid popping in */}
      <Title t={t} at={0.05} b={IT[0].a} y={300} size={70} text="4 BEST TRUCKS" hl={["TRUCKS"]} />
      <Title t={t} at={2.96} b={IT[0].a} y={395} size={56} text="+ SECRET LOCATIONS 📍" hl={["SECRET"]} />
      {IT.map((it, i) => {
        const v = vis(t, 0.3 + i * 0.25, IT[0].a, 0.2);
        if (v <= 0) return null;
        const k = p(t, 0.3 + i * 0.25, 0.75 + i * 0.25, BOUNCE);
        return <div key={i} style={{ position: "absolute", left: i % 2 ? 550 : 70, top: 530 + Math.floor(i / 2) * 290, width: 460, height: 260, borderRadius: 20, overflow: "hidden", border: `5px solid ${it.col}`, boxShadow: SHADOW, opacity: v, transform: `scale(${k}) rotate(${(1 - k) * (i % 2 ? 10 : -10)}deg)` }}>
          <Img src={staticFile(`shadowtrucks4/${it.img}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "4px 0", textAlign: "center", background: "rgba(0,0,0,.7)", ...T(32, { color: it.col }) }}>???</div>
        </div>;
      })}

      {/* tracker */}
      {(() => {
        const v = vis(t, IT[0].a - 0.2, SAVE, 0.2);
        if (v <= 0) return null;
        return <div style={{ position: "absolute", left: 0, right: 0, top: 235, display: "flex", justifyContent: "center", gap: 18, opacity: v }}>
          {IT.map((it, i) => {
            const on = t >= it.a && t < endOf(i), got = t >= it.loc + 0.5;
            return <div key={i} style={{ padding: "8px 18px", borderRadius: 14, background: got ? it.col : "rgba(10,8,16,.85)", border: `4px solid ${on ? "#fff" : got ? it.col : "#666"}`, ...T(28, { textShadow: "none", color: got ? "#111" : "#fff" }), transform: `scale(${on ? 1.1 : 1})` }}>🛻 {i + 1}</div>;
          })}
        </div>;
      })()}

      {IT.map((it, i) => {
        const b = endOf(i);
        const v = vis(t, it.a, b, 0.18);
        if (v <= 0) return null;
        const drive = p(t, it.a, it.a + 0.5);
        const bump = t > it.a + 0.5 && t < it.a + 0.9 ? Math.sin((t - it.a - 0.5) * 40) * 6 * (1 - (t - it.a - 0.5) / 0.4) : 0;
        const W = 900, h = Math.min(W / it.ratio, 520);
        const flash = t > it.a + 0.5 && t < it.a + 0.8;
        return <React.Fragment key={i}>
          <div style={{ position: "absolute", left: 40, right: 40, top: 330, textAlign: "center", opacity: v }}>
            <div style={{ ...T(36, { color: it.col }) }}>{it.make}</div>
            <div style={{ ...T(84), marginTop: -4 }}>{it.name}</div>
          </div>
          {/* speed lines */}
          {drive < 1 && Array.from({ length: 8 }).map((_, j) => <div key={j} style={{ position: "absolute", left: 1080 - drive * 1400 + j * 40, top: 560 + j * 55, width: 300, height: 6, borderRadius: 3, background: "rgba(255,255,255,.6)" }} />)}
          <div style={{ position: "absolute", left: (1080 - W) / 2, top: 540, width: W, height: h, borderRadius: 24, overflow: "hidden", border: `6px solid ${it.col}`, boxShadow: SHADOW, opacity: v, transform: `translate(${(1 - drive) * (i % 2 ? -1300 : 1300) + bump}px, ${bump * 0.5}px)` }}>
            <Img src={staticFile(`shadowtrucks4/${it.img}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            {flash && <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 70% 55%, rgba(255,255,220,.75), transparent 45%)" }} />}
          </div>
          {/* dust */}
          {t > it.a + 0.4 && t < it.a + 1.4 && Array.from({ length: 6 }).map((_, j) => {
            const d = p(t, it.a + 0.4, it.a + 1.4);
            return <div key={j} style={{ position: "absolute", left: 100 + j * 150 + (i % 2 ? -1 : 1) * d * 60, top: 540 + h - 40 - d * 60, width: 90 + d * 80, height: 90 + d * 80, borderRadius: "50%", background: "rgba(200,180,150,.35)", opacity: 1 - d }} />;
          })}
          {/* location row: radar + text */}
          {t >= it.loc && <div style={{ position: "absolute", left: 60, right: 60, top: 540 + h + 40, display: "flex", alignItems: "center", gap: 26, opacity: v }}>
            <Radar t={t} at={it.loc} col={it.col} />
            <div style={{ flex: 1, transform: `translateX(${(1 - p(t, it.loc + 0.2, it.loc + 0.6, BOUNCE)) * 700}px)` }}>
              <div style={{ padding: "14px 22px", borderRadius: 18, background: "rgba(10,8,16,.9)", border: `4px solid ${it.col}`, ...T(it.spot.length > 18 ? 34 : 42, { textShadow: "none" }) }}>{it.spot}</div>
              <div style={{ ...T(46, { color: it.col }), marginTop: 12 }}>📍 {it.area}</div>
            </div>
          </div>}
        </React.Fragment>;
      })}

      <Chip t={t} at={SAVE} b={stop} y={600} bg={C.pink} size={52} from="pop">📌 SAVE THIS</Chip>
      <Title t={t} at={ASK} b={stop} y={720} size={54} text="WHICH TRUCK ARE YOU" hl={["TRUCK"]} />
      <Title t={t} at={ASK + 0.15} b={stop} y={810} size={62} text="TAKING FIRST? 🛻" hl={["FIRST?"]} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowtrucks4/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
