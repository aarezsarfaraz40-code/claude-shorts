/**
 * BazaarRetail — "Everything in one place" 20 s premium 3D ad (9:16, 60 fps, no VO).
 * White studio -> green bag opens -> tech products emerge -> they flip into
 * home / fashion / beauty / more -> product universe orbiting the bag -> logo.
 * Products: genuine BazaarRetail catalogue photos + items cropped from the
 * site's own homepage banners. No prices, no discounts, no other brands.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CameraMotionBlur } from "@remotion/motion-blur";

export const CATS3D_DURATION = 20;
export const CATS3D_FPS = 60;

const C = { green: "#174B37", deep: "#0B2A1E", mid: "#1F5E45", gold: "#C9A86A", gold2: "#E6CF9A", goldInk: "#A27E3C", cream: "#F5F1E6", white: "#FFFFFF" };
const INTER = "'InterV', 'Inter', system-ui, sans-serif";
const fontCSS = `@font-face { font-family: 'InterV'; src: url('${staticFile("fonts/Inter-Variable.ttf")}') format('truetype'); font-weight: 100 900; font-display: block; }`;
const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const OUT = Easing.bezier(0.22, 1, 0.36, 1);
const IN = Easing.bezier(0.55, 0, 0.9, 0.3);
const BACK = Easing.bezier(0.34, 1.5, 0.64, 1);
const p = (t: number, a: number, b: number, e = IO) => interpolate(t, [a, b], [0, 1], { ...CL, easing: e });
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const src = (n: string) => staticFile(n.startsWith("cat/") || /^p\d\d/.test(n) ? `bazaar/${n}` : `bazaarad2/${n}`);

// ---- product sets (per slot, per wave): 0 tech, 1 home, 2 fashion, 3 beauty + more
const WAVES: string[][] = [
  ["headphones.jpg", "watch_buds.jpg", "p20.jpg", "cat/gadgets_b.jpg", "cat/home_a.jpg", "headphones_green.jpg"],
  ["lamp.jpg", "bottle.jpg", "cat/home_b.jpg", "cat/car_a.jpg", "cat/kids_a.jpg", "cat/home_a.jpg"],
  ["p04.jpg", "cat/fashion_b.jpg", "handbag.jpg", "watch_green.jpg", "p11.jpg", "cat/fashion_a.jpg"],
  ["p09.jpg", "perfume.jpg", "cat/beauty_b.jpg", "p00.jpg", "cat/kids_b.jpg", "cat/car_b.jpg"],
];
const WAVE_AT = [7.15, 8.25, 9.35]; // flip start for waves 1..3 (slots 3-5 of wave 3 flip later)
const MORE_AT = 9.95;
const UNIVERSE = [
  "headphones.jpg", "p09.jpg", "cat/home_a.jpg", "handbag.jpg", "p20.jpg", "perfume.jpg", "p00.jpg", "watch_green.jpg", "bottle.jpg",
  "watch_buds.jpg", "p04.jpg", "cat/gadgets_b.jpg", "cat/beauty_b.jpg", "cat/car_b.jpg", "cat/fashion_b.jpg", "cat/kids_b.jpg", "p11.jpg", "headphones_green.jpg",
];

// ------------------------------------------------------------------ backgrounds
const Studio: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse 90% 65% at 50% 42%, #FFFFFF 0%, #F6F5F1 45%, #E4E2DB 100%)" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1330, bottom: 0, background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(23,75,55,.05) 100%)" }} />
    <div style={{ position: "absolute", left: -200, right: -200, top: 1325, height: 2, background: "linear-gradient(90deg, transparent, rgba(0,0,0,.05), transparent)" }} />
    <div style={{ position: "absolute", left: mix(-700, 1300, ((t * 0.06) % 1)), top: -300, width: 520, height: 2600, transform: "rotate(16deg)", background: "linear-gradient(90deg, transparent, rgba(255,255,255,.7), transparent)" }} />
  </AbsoluteFill>
);

const Dust: React.FC<{ t: number }> = ({ t }) => (
  <>
    {[...Array(40)].map((_, i) => {
      const r1 = (Math.sin(i * 91.7) + 1) / 2, r2 = (Math.sin(i * 53.3 + 1) + 1) / 2, r3 = (Math.sin(i * 17.1 + 2) + 1) / 2;
      const y = ((r2 * 2100 - t * (18 + r3 * 30)) % 2100 + 2100) % 2100 - 90;
      const sz = 3 + r3 * 7;
      const tw = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * (1 + r1 * 2) + i));
      return <div key={i} style={{ position: "absolute", left: r1 * 1080 + Math.sin(t * 0.4 + i) * 20, top: y, width: sz, height: sz, borderRadius: "50%", background: C.gold2, opacity: tw * (r3 > 0.7 ? 0.9 : 0.45), filter: `blur(${r3 > 0.7 ? 0 : 2}px)`, boxShadow: `0 0 ${sz * 3}px ${C.gold}` }} />;
    })}
  </>
);
const GreenEnv: React.FC<{ t: number; op: number }> = ({ t, op }) => op <= 0 ? null : (
  <AbsoluteFill style={{ opacity: op, background: `radial-gradient(ellipse 85% 60% at 50% 42%, ${C.mid} 0%, ${C.green} 42%, ${C.deep} 100%)` }}>
    <div style={{ position: "absolute", left: 140, top: 300, width: 800, height: 900, borderRadius: "50%", background: "radial-gradient(circle, rgba(230,207,154,.16), transparent 65%)" }} />
    <Dust t={t} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 70% at 50% 50%, transparent 55%, rgba(0,0,0,.45) 100%)" }} />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ typography
const Line: React.FC<{ t: number; at: number; out: number; text: React.ReactNode; y: number; size?: number; color?: string; ls?: number; weight?: number; shadow?: string }> = ({ t, at, out, text, y, size = 92, color = C.green, ls = -1.5, weight = 800, shadow }) => {
  const a = p(t, at, at + 0.65, OUT);
  const o = p(t, out, out + 0.35, IN);
  if (a <= 0 || o >= 1) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, height: size * 1.2, overflow: "hidden", textAlign: "center", zIndex: 200 }}>
      <div style={{ fontFamily: INTER, fontWeight: weight, fontSize: size, letterSpacing: ls, lineHeight: 1.14, color, whiteSpace: "nowrap", transform: `translateY(${(1 - a) * 105 - o * 40}%)`, opacity: (0.2 + 0.8 * a) * (1 - o), filter: `blur(${(1 - a) * 8 + o * 10}px)`, textShadow: shadow }}>{text}</div>
    </div>
  );
};
const G: React.FC<{ children: React.ReactNode; light?: boolean }> = ({ children, light }) => (
  <span style={{ background: light ? `linear-gradient(180deg, ${C.gold2}, ${C.gold})` : `linear-gradient(180deg, ${C.gold}, ${C.goldInk})`, WebkitBackgroundClip: "text", color: "transparent" }}>{children}</span>
);
// word-by-word line (scene 3)
const Words: React.FC<{ t: number; words: { w: string; at: number; gold?: boolean }[]; out: number; y: number; size: number }> = ({ t, words, out, y, size }) => {
  const o = p(t, out, out + 0.35, IN);
  if (t < words[0].at || o >= 1) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", gap: size * 0.28, zIndex: 200, opacity: 1 - o, filter: `blur(${o * 10}px)` }}>
      {words.map((w, i) => {
        const a = p(t, w.at, w.at + 0.5, OUT);
        return (
          <div key={i} style={{ overflow: "hidden", height: size * 1.2 }}>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: size, letterSpacing: -1.2, lineHeight: 1.14, color: C.green, transform: `translateY(${(1 - a) * 105}%)`, opacity: a, filter: `blur(${(1 - a) * 6}px)` }}>{w.gold ? <G>{w.w}</G> : w.w}</div>
          </div>
        );
      })}
    </div>
  );
};

// ------------------------------------------------------------------ product card (flip-capable, with thickness)
const Face: React.FC<{ s: string; back?: boolean; size: number }> = ({ s, back, size }) => (
  <div style={{ position: "absolute", inset: 0, borderRadius: size * 0.17, overflow: "hidden", background: C.white, backfaceVisibility: "hidden", transform: back ? "rotateY(180deg)" : undefined, boxShadow: "0 26px 50px rgba(18,40,30,.22), inset 0 0 0 1px rgba(0,0,0,.05)" }}>
    <Img src={src(s)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(255,255,255,.28) 0%, transparent 38%)" }} />
  </div>
);
const Card3D: React.FC<{ front: string; back: string; size: number; rot: number; style?: React.CSSProperties }> = ({ front, back, size, rot, style }) => (
  <div style={{ position: "absolute", width: size, height: size, transformStyle: "preserve-3d", ...style }}>
    <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `rotateY(${rot}deg)` }}>
      <div style={{ position: "absolute", left: size / 2 - 7, top: size * 0.06, width: 14, height: size * 0.88, background: `linear-gradient(180deg, ${C.gold2}, ${C.gold})`, transform: "rotateY(90deg)" }} />
      <Face s={front} size={size} />
      <Face s={back} back size={size} />
    </div>
  </div>
);

// ------------------------------------------------------------------ 3D shopping bag with opening flaps
const BW = 380, BH = 430, BD = 150;
const Bag: React.FC<{ x: number; y: number; s: number; ry: number; open: number; z?: number; op?: number; blur?: number }> = ({ x, y, s, ry, open, z = 50, op = 1, blur = 0 }) => {
  const wall = (bg: string, tf: string, w: number, children?: React.ReactNode) => (
    <div style={{ position: "absolute", left: (BW - w) / 2, top: 0, width: w, height: BH, background: bg, transform: tf, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 14, background: `linear-gradient(90deg, #8E7343, ${C.gold2}, #8E7343)` }} />
      {children}
    </div>
  );
  const handle = (tz: number, rx: number) => (
    <svg width={BW} height={190} viewBox={`0 0 ${BW} 190`} style={{ position: "absolute", left: 0, top: -176, transformOrigin: "50% 100%", transform: `translateZ(${tz}px) rotateX(${rx}deg)`, overflow: "visible" }}>
      <path d={`M${BW * 0.3} 184 C ${BW * 0.3} 6, ${BW * 0.7} 6, ${BW * 0.7} 184`} fill="none" stroke={C.gold} strokeWidth="13" strokeLinecap="round" />
      <path d={`M${BW * 0.3} 184 C ${BW * 0.3} 6, ${BW * 0.7} 6, ${BW * 0.7} 184`} fill="none" stroke="rgba(255,255,255,.4)" strokeWidth="3" strokeLinecap="round" transform="translate(-2,-2)" />
    </svg>
  );
  return (
    <div style={{ position: "absolute", left: x - BW / 2, top: y - BH / 2, width: BW, height: BH, zIndex: z, opacity: op, transformStyle: "preserve-3d", transform: `scale(${s}) rotateX(-22deg) rotateY(${ry}deg)`, filter: blur ? `blur(${blur}px)` : undefined }}>
      {/* interior floor */}
      <div style={{ position: "absolute", left: 0, top: 40 - BD / 2, width: BW, height: BD, transform: "rotateX(90deg)", background: `radial-gradient(ellipse at 50% 50%, rgba(255,236,190,${0.95 * open}), rgba(201,168,106,${0.5 * open}) 40%, #082418 80%)` }} />
      {handle(-BD / 2 + 6, -open * 34)}
      {wall("linear-gradient(180deg, #10402D, #0A2A1E)", `rotateY(180deg) translateZ(${BD / 2}px)`, BW)}
      {wall("linear-gradient(90deg, #1A5841, #0E3526)", `rotateY(90deg) translateZ(${BW / 2}px)`, BD)}
      {wall("linear-gradient(90deg, #0E3526, #1A5841)", `rotateY(-90deg) translateZ(${BW / 2}px)`, BD)}
      {wall(`linear-gradient(165deg, #2E7D5D 0%, #1E5F46 40%, ${C.green} 75%, #113D2C 100%)`, `translateZ(${BD / 2}px)`, BW, (
        <>
          <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 0 3px rgba(230,207,154,.6), inset 0 -40px 80px rgba(0,0,0,.25)" }} />
          <Img src={staticFile("bazaar/br_logo.png")} style={{ position: "absolute", left: (BW - 200) / 2, top: 150, width: 200 }} />
        </>
      ))}
      {handle(BD / 2 - 6, open * 34)}
    </div>
  );
};

// ------------------------------------------------------------------ phone (smartphone showing the real site)
const PSW = 250, PSH = Math.round((PSW * 2532) / 1170);
const Phone: React.FC<{ x: number; y: number; s: number; ry: number; rx: number; op: number }> = ({ x, y, s, ry, rx, op }) => (
  <div style={{ position: "absolute", left: x - PSW / 2 - 12, top: y - PSH / 2 - 12, width: PSW + 24, height: PSH + 24, zIndex: 60, opacity: op, transformStyle: "preserve-3d", transform: `scale(${s}) rotateX(${rx}deg) rotateY(${ry}deg)` }}>
    {[5, 4, 3, 2, 1].map((d) => <div key={d} style={{ position: "absolute", inset: 0, borderRadius: 46, background: d > 2 ? "#5c4f37" : "#2a2c2b", transform: `translateZ(${-d * 2.5}px)` }} />)}
    <div style={{ position: "absolute", inset: 0, borderRadius: 46, background: "linear-gradient(140deg, #C9B48A 0%, #6E5E40 18%, #1d1f1e 30%, #0d0e0e 70%, #8A7754 100%)", boxShadow: "0 40px 80px rgba(0,0,0,.35)" }} />
    <div style={{ position: "absolute", left: 12, top: 12, width: PSW, height: PSH, borderRadius: 36, overflow: "hidden", background: "#000" }}>
      <Img src={staticFile("bazaarad/home.jpg")} style={{ width: PSW, height: PSH }} />
      <div style={{ position: "absolute", left: PSW / 2 - 30, top: 8, width: 60, height: 18, borderRadius: 10, background: "#000" }} />
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(${115 + ry}deg, rgba(255,255,255,.22) 0%, transparent 35%)` }} />
    </div>
  </div>
);

// ------------------------------------------------------------------ choreography
const bagState = (t: number) => {
  const app = p(t, 0.1, 1.1, OUT);
  let s = mix(0.6, 1.0, app) * mix(1, 1.05, p(t, 1.0, 3.0, Easing.linear));
  let y = mix(1300, 1150, app);
  let ry = mix(-60, -18, app) + mix(0, 30, p(t, 1.0, 3.0));
  const open = p(t, 1.55, 2.3, BACK);
  // scene 2-3: bag drops to the bottom
  const down = p(t, 3.0, 3.9);
  s = mix(s, 0.72, down); y = mix(y, 1480, down); ry = mix(ry, 8 * Math.sin(t * 0.8), down);
  // scene 4: rises to centre
  const up = p(t, 10.85, 11.8);
  s = mix(s, 1.0, up); y = mix(y, 1060, up); ry = mix(ry, 18 * Math.sin(t * 0.6), up);
  // scene 5: camera dives into the logo
  const push = p(t, 15.55, 16.25, IN);
  return { s: s * (1 + push * 6), y: mix(y, y + 60, push), ry: ry * (1 - push), open, push, op: 1 - p(t, 16.0, 16.25) };
};

const slotPos = (i: number, t: number) => {
  const turn = (p(t, WAVE_AT[0], WAVE_AT[0] + 0.8) + p(t, WAVE_AT[1], WAVE_AT[1] + 0.8) + p(t, WAVE_AT[2], WAVE_AT[2] + 0.8)) * 20 + t * 3;
  const a = ((i * 60 + 30 + turn) * Math.PI) / 180;
  return { x: 540 + Math.cos(a) * 375, y: 800 + Math.sin(a) * 375 + Math.sin(t * 1.6 + i) * 10 };
};

// orbit / universe position for universe item u
const uniPos = (u: number, t: number) => {
  const ring = u < 9 ? 0 : 1, j = u % 9;
  const cy = 1050;
  const a = (Math.PI * 2 * j) / 9 + t * (ring ? -0.55 : 0.7) + ring * 0.35;
  const R = ring ? 430 : 410;
  const z = Math.sin(a) * R;
  const ox = 540 + Math.cos(a) * R, oy = cy + (ring ? 340 : -330) + z * (ring ? -0.28 : 0.28);
  const ps = 1900 / (1900 - z * 0.8);
  // universe: two calm concentric ellipses facing camera
  const b = (Math.PI * 2 * j) / 9 + t * 0.12 * (ring ? -1 : 1) + ring * 0.35 - Math.PI / 2;
  const ux = 540 + Math.cos(b) * (ring ? 430 : 290), uy = cy + Math.sin(b) * (ring ? 600 : 420);
  const k = p(t, 13.55 + (u % 9) * 0.03 + ring * 0.1, 14.55 + (u % 9) * 0.03 + ring * 0.1, IO);
  return { x: mix(ox, ux, k), y: mix(oy, uy, k), z: z * (1 - k), s: mix(ps, ring ? 1.0 : 0.92, k), k };
};

const Products: React.FC<{ t: number }> = ({ t }) => {
  const out: React.ReactNode[] = [];
  const bag = bagState(t);
  const mouthY = (bs: typeof bag) => bs.y - (BH / 2) * bs.s;
  // ---- scene 2-3: six slots
  if (t >= 3.0 && t < 11.9) {
    for (let i = 0; i < 6; i++) {
      const sp = slotPos(i, t);
      const e = p(t, 3.15 + i * 0.1, 3.95 + i * 0.1, OUT);
      if (e <= 0) continue;
      let x = mix(540, sp.x, e), y = mix(mouthY(bag), sp.y, e) - Math.sin(e * Math.PI) * 260;
      let s = mix(0.15, 1, e);
      let spin = (1 - e) * -300;
      // flips
      const f = p(t, WAVE_AT[0] + i * 0.06, WAVE_AT[0] + 0.7 + i * 0.06) + p(t, WAVE_AT[1] + i * 0.06, WAVE_AT[1] + 0.7 + i * 0.06) + p(t, (i < 3 ? WAVE_AT[2] : MORE_AT) + (i % 3) * 0.06, (i < 3 ? WAVE_AT[2] : MORE_AT) + 0.7 + (i % 3) * 0.06);
      const pop = Math.sin((f % 1) * Math.PI);
      s *= 1 + pop * 0.12;
      // scene 4 hand-off: move into the universe slot u = i * 3 (spread)
      const u = [0, 4, 8, 10, 13, 16][i];
      const h = p(t, 10.95 + i * 0.05, 11.75 + i * 0.05, IO);
      let zI = 70;
      if (h > 0) {
        const q = uniPos(u, t);
        x = mix(x, q.x, h); y = mix(y, q.y, h); s = mix(s, q.s * 0.75, h); zI = q.z < 0 ? 40 : 70;
      }
      const front = WAVES[Math.min(2, 2 * Math.round(f / 2))][i];
      const back = WAVES[Math.min(3, 2 * Math.floor(f / 2) + 1)][i];
      const size = 230;
      out.push(
        <Card3D key={`s${i}`} front={h > 0.99 ? UNIVERSE[u] : front} back={back} size={size} rot={f * 180 + spin + Math.sin(t * 1.2 + i) * 10}
          style={{ left: x - size / 2, top: y - size / 2, zIndex: zI, transform: `scale(${s}) rotateX(${Math.sin(t + i) * 6}deg)` }} />,
      );
    }
  }
  // ---- scene 4: universe (items not covered by the six slot cards)
  if (t >= 11.0 && t < 16.4) {
    const fromSlots = [0, 4, 8, 10, 13, 16];
    UNIVERSE.forEach((im, u) => {
      if (fromSlots.includes(u) && t < 11.9) return;
      const q = uniPos(u, t);
      const spawn = fromSlots.includes(u) ? 1 : p(t, 11.1 + u * 0.05, 11.8 + u * 0.05, OUT);
      if (spawn <= 0) return;
      const bs = bagState(t);
      const go = p(t, 15.45 + (u % 5) * 0.03, 16.05, IN);
      let x = mix(540, q.x, spawn), y = mix(mouthY(bs), q.y, spawn) - Math.sin(spawn * Math.PI) * 180 * (1 - spawn);
      x += (x - 540) * go * 1.8; y += (y - 1050) * go * 1.8;
      const size = 150;
      const s = q.s * mix(0.2, 1, spawn) * (1 + go * 0.6);
      const flipIn = q.k > 0 ? 0 : 0;
      out.push(
        <Card3D key={`u${u}`} front={im} back={im} size={size} rot={flipIn + Math.sin(t * 1.3 + u) * 14 * (1 - q.k * 0.6) + (1 - spawn) * 180}
          style={{ left: x - size / 2, top: y - size / 2, zIndex: q.z < 0 ? 40 : 70, opacity: 1 - go, transform: `scale(${s})`, filter: q.z < -150 ? `blur(${(-q.z - 150) / 90}px)` : undefined }} />,
      );
    });
  }
  return <>{out}</>;
};

const Glow: React.FC<{ t: number }> = ({ t }) => {
  const b = bagState(t);
  const g = b.open * (1 - p(t, 3.6, 4.4)) + b.open * 0.25;
  if (t > 15.6) return null;
  const my = b.y - (BH / 2) * b.s;
  const burst = p(t, 1.7, 2.1) * (1 - p(t, 2.1, 3.2));
  return (
    <>
      <div style={{ position: "absolute", left: 540 - 260 * b.s, top: my - 620 * b.s, width: 520 * b.s, height: 680 * b.s, zIndex: 45, background: `radial-gradient(ellipse 50% 60% at 50% 100%, rgba(255,231,170,${0.85 * g}), rgba(230,207,154,${0.25 * g}) 45%, transparent 72%)`, filter: "blur(6px)" }} />
      {[...Array(7)].map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 540 - 40 * b.s, top: my - 900 * b.s, width: 80 * b.s, height: 900 * b.s, zIndex: 46, transformOrigin: "50% 100%", transform: `rotate(${(i - 3) * 13 + Math.sin(t * 1.5 + i) * 3}deg) scaleY(${0.4 + 0.6 * g})`, background: `linear-gradient(0deg, rgba(255,236,190,${0.55 * g}), transparent)`, filter: "blur(10px)" }} />
      ))}
      <div style={{ position: "absolute", left: 540 - 600, top: my - 600, width: 1200, height: 1200, zIndex: 44, borderRadius: "50%", background: `radial-gradient(circle, rgba(255,240,205,${0.7 * burst}), transparent 60%)` }} />
    </>
  );
};

const Shadow: React.FC<{ t: number }> = ({ t }) => {
  const b = bagState(t);
  if (b.op <= 0) return null;
  return <div style={{ position: "absolute", left: 540 - 250 * b.s, top: b.y + (BH / 2) * b.s - 30 * b.s, width: 500 * b.s, height: 90 * b.s, zIndex: 5, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(10,40,28,.35), transparent 70%)", opacity: b.op * (1 - b.push) }} />;
};

const PhoneLayer: React.FC<{ t: number }> = ({ t }) => {
  if (t < 3.0 || t > 7.6) return null;
  const b = bagState(t);
  const e = p(t, 3.0, 3.85, OUT);
  const back = p(t, 6.85, 7.5, IN);
  const my = b.y - (BH / 2) * b.s;
  const x = 540, y = mix(mix(my, 820, e) - Math.sin(e * Math.PI) * 120, my + 40, back);
  return <Phone x={x} y={y + Math.sin(t * 1.7) * 10} s={mix(0.2, 1, e) * mix(1, 0.15, back)} ry={mix(-200, 0, e) + Math.sin(t * 1.1) * 14} rx={mix(20, 4, e)} op={1 - p(t, 7.3, 7.5)} />;
};

// ------------------------------------------------------------------ end card
const End: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15.95) return null;
  const a = p(t, 16.1, 16.95, OUT);
  const s = mix(2.2, 1, a) * mix(1, 1.04, p(t, 17, 20, Easing.linear));
  const sweep = p(t, 17.4, 18.4, IO);
  const pill = p(t, 17.15, 17.7, BACK);
  const info = p(t, 17.7, 18.3, OUT);
  const LW = 420, LH = (LW * 546) / 795;
  const logo = staticFile("bazaar/br_logo.png");
  return (
    <>
      <div style={{ position: "absolute", left: 540 - 420, top: 780 - 420, width: 840, height: 840, borderRadius: "50%", background: "radial-gradient(circle, rgba(230,207,154,.22), transparent 62%)", opacity: a, zIndex: 150 }} />
      <div style={{ position: "absolute", left: 540 - LW / 2, top: 780 - LH / 2, width: LW, height: LH, zIndex: 151, opacity: a, transform: `scale(${s})`, filter: `blur(${(1 - a) * 14}px) drop-shadow(0 20px 40px rgba(0,0,0,.4))` }}>
        <Img src={logo} style={{ width: LW, height: LH }} />
        <div style={{ position: "absolute", inset: 0, WebkitMaskImage: `url(${logo})`, WebkitMaskSize: "100% 100%", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -100, bottom: -100, width: 140, left: mix(-200, LW + 60, sweep), transform: "rotate(20deg)", background: "linear-gradient(90deg, transparent, rgba(255,255,255,.65), transparent)" }} />
        </div>
      </div>
      <Line t={t} at={16.7} out={99} y={1080} size={72} ls={2} color={C.white} text={<>EXPLORE <G light>BAZAARRETAIL</G></>} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1215, display: "flex", justifyContent: "center", zIndex: 160, opacity: pill, transform: `scale(${mix(0.6, 1, pill)})` }}>
        <div style={{ padding: "20px 52px", borderRadius: 999, background: `linear-gradient(180deg, ${C.gold2}, ${C.gold})`, fontFamily: INTER, fontWeight: 750, fontSize: 56, color: C.green, letterSpacing: -0.5, boxShadow: "0 18px 40px rgba(0,0,0,.35)" }}>bazaarretail.com</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1380, zIndex: 160, textAlign: "center", fontFamily: INTER, fontWeight: 500, fontSize: 34, color: C.cream, opacity: info * 0.85, transform: `translateY(${(1 - info) * 20}px)`, letterSpacing: 0.5 }}>Cash on Delivery · 3–7 day delivery</div>
    </>
  );
};

// ------------------------------------------------------------------ audio
const SFX: { at: number; s: string; v: number }[] = [
  { at: 0.1, s: "swish_long", v: 0.3 }, { at: 1.5, s: "sfx_riser", v: 0.18 }, { at: 1.7, s: "bloom", v: 0.35 },
  { at: 3.0, s: "swish_long", v: 0.35 }, { at: 3.2, s: "sfx_pop", v: 0.18 }, { at: 3.4, s: "sfx_pop", v: 0.16 }, { at: 3.6, s: "sfx_pop", v: 0.16 },
  { at: 7.15, s: "swish_short", v: 0.3 }, { at: 8.25, s: "swish_short", v: 0.3 }, { at: 9.35, s: "swish_short", v: 0.3 }, { at: 9.95, s: "swish_short", v: 0.25 },
  { at: 10.9, s: "swish_long", v: 0.35 }, { at: 13.55, s: "bloom", v: 0.3 }, { at: 15.5, s: "sfx_whoosh", v: 0.35 },
  { at: 16.1, s: "bloom", v: 0.3 }, { at: 17.15, s: "click", v: 0.3 },
];

const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const b = bagState(t);
  const green = p(t, 15.95, 16.25);
  const drift = `scale(${1 + 0.015 * Math.sin(t * 0.5)}) rotate(${0.35 * Math.sin(t * 0.33)}deg)`;
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      <Studio t={t} />
      <AbsoluteFill style={{ perspective: 2200, transform: drift }}>
        <Shadow t={t} />
        <Glow t={t} />
        {b.op > 0 && <Bag x={540} y={b.y} s={b.s} ry={b.ry} open={b.open} op={b.op} blur={b.push * 12} />}
        <PhoneLayer t={t} />
        <Products t={t} />
      </AbsoluteFill>
      <GreenEnv t={t} op={green} />
      {/* scene 1 */}
      <Line t={t} at={0.6} out={2.75} y={250} text="WHAT ARE YOU" />
      <Line t={t} at={0.8} out={2.8} y={358} text={<>LOOKING <G>FOR?</G></>} />
      {/* scene 2 */}
      <Line t={t} at={3.55} out={6.85} y={230} size={84} text={<>TECH <G>&amp;</G> ELECTRONICS</>} />
      {/* scene 3 */}
      <Words t={t} out={10.6} y={240} size={64} words={[{ w: "HOME.", at: WAVE_AT[0] + 0.1 }, { w: "FASHION.", at: WAVE_AT[1] + 0.1 }, { w: "BEAUTY.", at: WAVE_AT[2] + 0.1 }, { w: "MORE.", at: MORE_AT + 0.1, gold: true }]} />
      {/* scene 4 */}
      <Line t={t} at={11.3} out={15.3} y={150} size={80} text="MORE TO EXPLORE." />
      <Line t={t} at={11.75} out={15.36} y={250} size={80} text={<>MORE TO <G>CHOOSE.</G></>} />
      <End t={t} />
    </AbsoluteFill>
  );
};

export const BazaarCats3D: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill>
      <CameraMotionBlur samples={4} shutterAngle={180}>
        <Scene />
      </CameraMotionBlur>
      <Audio src={staticFile("bazaarad2/music.wav")} volume={(f) => 0.8 * interpolate(f, [0, 6, durationInFrames - 30, durationInFrames], [0, 1, 1, 0], CL)} />
      {SFX.map((c, i) => (
        <Sequence key={i} from={Math.round(c.at * fps)}><Audio src={staticFile(`bazaar/${c.s}.wav`)} volume={c.v} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
