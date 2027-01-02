/**
 * BazaarRetail — 20 s premium 3D launch ad (9:16, 60 fps, no VO).
 * Uses the REAL bazaarretail.com screens (captured from the live site) and
 * genuine catalogue product photos. No prices, no invented UI / checkout.
 * Scenes: phone -> website -> product cards -> cart -> branded bag -> logo.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CameraMotionBlur } from "@remotion/motion-blur";

export const AD_DURATION = 20;
export const AD_FPS = 60;

const C = { green: "#174B37", deep: "#0B2A1E", mid: "#1F5E45", gold: "#C9A86A", gold2: "#E6CF9A", cream: "#F5F1E6", white: "#FFFFFF", ink: "#173D2E" };
const INTER = "'InterV', 'Inter', system-ui, sans-serif";
const fontCSS = `@font-face { font-family: 'InterV'; src: url('${staticFile("fonts/Inter-Variable.ttf")}') format('truetype'); font-weight: 100 900; font-display: block; }`;
const bz = (n: string) => staticFile(`bazaar/${n}`);
const ad = (n: string) => staticFile(`bazaarad/${n}`);
const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const OUT = Easing.bezier(0.22, 1, 0.36, 1);
const IN = Easing.bezier(0.55, 0, 0.9, 0.3);
const BACK = Easing.bezier(0.34, 1.45, 0.64, 1);
const p = (t: number, a: number, b: number, e = IO) => interpolate(t, [a, b], [0, 1], { ...CL, easing: e });
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

// ---- phone geometry
const SW = 560; // screen width (px)
const SH = Math.round((SW * 2532) / 1170); // 1212
const BZ = 22; // bezel
const K = SW / 1170; // site px (3x screenshot) -> screen px
const ZOOM = 2.05; // camera scale when the screen fills the frame
const ZY = 1202; // phone centre y at full zoom (screen top just above frame)

// ---- genuine catalogue products (no prices shown)
const CARDS = [
  { src: "p11.jpg", name: "Watch Gift Set" },
  { src: "p09.jpg", name: "Matte Lipstick Set" },
  { src: "p00.jpg", name: "Kids Steering Toy" },
  { src: "p20.jpg", name: "Air Mouse Remote" },
];
const SEL = 1;
const ORBIT = ["p04.jpg", "cat/gadgets_b.jpg", "p11.jpg", "cat/home_a.jpg", "p00.jpg", "cat/kids_a.jpg", "p20.jpg"];
const DROPS = [0, 2, 4]; // orbit items that drop into the cart
const CART = { x: 540, y: 1120 };

// card layout inside the shop screen (site px) and in frame space
const CW = 400, CH = 488; // card design size
const IN_S = 522 / CW; // in-screen card scale (site px)
const inScreen = (i: number) => ({ u: 48 + (i % 2) * 552 + 261, v: 980 + Math.floor(i / 2) * 677 + (CH * IN_S) / 2 });
const SCROLL = 300;
const FINAL = (i: number) => ({ x: [330, 750][i % 2], y: [870, 1370][Math.floor(i / 2)], s: 0.92 });
const DETACH = 4.4;

// ------------------------------------------------------------------ background
const Dust: React.FC<{ t: number }> = ({ t }) => (
  <>
    {[...Array(42)].map((_, i) => {
      const r1 = (Math.sin(i * 91.7) + 1) / 2, r2 = (Math.sin(i * 53.3 + 1) + 1) / 2, r3 = (Math.sin(i * 17.1 + 2) + 1) / 2;
      const x = r1 * 1080 + Math.sin(t * 0.4 + i) * 20;
      const y = ((r2 * 2100 - t * (18 + r3 * 30)) % 2100 + 2100) % 2100 - 90;
      const sz = 3 + r3 * 7;
      const tw = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * (1 + r1 * 2) + i));
      return <div key={i} style={{ position: "absolute", left: x, top: y, width: sz, height: sz, borderRadius: "50%", background: C.gold2, opacity: tw * (r3 > 0.7 ? 0.9 : 0.45), filter: `blur(${r3 > 0.7 ? 0 : 2}px)`, boxShadow: `0 0 ${sz * 3}px ${C.gold}` }} />;
    })}
  </>
);

const Env: React.FC<{ t: number }> = ({ t }) => {
  const sweep = ((t * 0.07) % 1) * 1.6 - 0.3;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 60% at 50% 42%, ${C.mid} 0%, ${C.green} 42%, ${C.deep} 100%)` }}>
      {/* soft light beams */}
      <div style={{ position: "absolute", left: -300, top: -400, width: 900, height: 2600, transform: `translateX(${sweep * 1100}px) rotate(18deg)`, background: "linear-gradient(90deg, transparent, rgba(255,240,200,.06), transparent)" }} />
      <div style={{ position: "absolute", left: 140, top: -200, width: 800, height: 900, borderRadius: "50%", background: "radial-gradient(circle, rgba(230,207,154,.13), transparent 65%)" }} />
      {/* floor glow */}
      <div style={{ position: "absolute", left: -100, right: -100, top: 1480, height: 700, background: "radial-gradient(ellipse 50% 40% at 50% 30%, rgba(201,168,106,.16), transparent 70%)" }} />
      <Dust t={t} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 70% at 50% 50%, transparent 55%, rgba(0,0,0,.45) 100%)" }} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ typography
const Line: React.FC<{ t: number; at: number; out: number; text: React.ReactNode; y: number; size?: number; color?: string; ls?: number; weight?: number }> = ({ t, at, out, text, y, size = 98, color = C.white, ls = -1.5, weight = 800 }) => {
  const a = p(t, at, at + 0.7, OUT);
  const o = p(t, out, out + 0.35, IN);
  if (a <= 0 || o >= 1) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, height: size * 1.18, overflow: "hidden", textAlign: "center" }}>
      <div style={{ fontFamily: INTER, fontWeight: weight, fontSize: size, letterSpacing: ls, lineHeight: 1.12, color, whiteSpace: "nowrap", transform: `translateY(${(1 - a) * 105 - o * 40}%)`, opacity: (0.2 + 0.8 * a) * (1 - o), filter: `blur(${(1 - a) * 8 + o * 10}px)`, textShadow: "0 10px 40px rgba(0,0,0,.35)" }}>{text}</div>
    </div>
  );
};
const Gold: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ background: `linear-gradient(180deg, ${C.gold2}, ${C.gold})`, WebkitBackgroundClip: "text", color: "transparent" }}>{children}</span>
);

// ------------------------------------------------------------------ product card (styled like the site's shop card)
const Heart: React.FC = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" /></svg>
);
const Card: React.FC<{ src: string; name: string; glow?: number }> = ({ src, name, glow = 0 }) => (
  <div style={{ width: CW, height: CH, background: C.white, borderRadius: 30, overflow: "hidden", boxShadow: `0 30px 70px rgba(0,0,0,.35), 0 0 0 ${glow * 6}px rgba(230,207,154,${glow})` }}>
    <div style={{ height: 400, background: "#EEEAE0", position: "relative" }}>
      <Img src={bz(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", right: 18, top: 18, width: 62, height: 62, borderRadius: "50%", background: C.white, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 14px rgba(0,0,0,.12)" }}><Heart /></div>
    </div>
    <div style={{ height: 88, display: "flex", alignItems: "center", padding: "0 26px", fontFamily: INTER, fontWeight: 650, fontSize: 30, color: C.ink, letterSpacing: -0.3, whiteSpace: "nowrap" }}>{name}</div>
  </div>
);

// ------------------------------------------------------------------ phone
const phoneState = (t: number) => {
  const enter = p(t, 0, 1.4, OUT);
  const settle = p(t, 1.5, 2.95);
  const dive = p(t, 3.0, 3.8);
  const pull = p(t, DETACH, DETACH + 0.95);
  const exit = p(t, 6.9, 7.6, IN);
  const float = Math.sin(t * 1.7) * 12 * (1 - dive);
  let s = mix(0.7, 0.86, enter) * mix(1, 1.06, p(t, 1.4, 3.0, Easing.linear));
  let y = mix(1700, 1060, enter) + float;
  let ry = mix(mix(-42, -14, enter), 0, settle);
  let rx = mix(mix(24, 7, enter), 0, settle);
  let rz = mix(-6, 0, enter);
  s = mix(s, ZOOM, dive); y = mix(y, ZY, dive); ry *= 1 - dive; rx *= 1 - dive;
  s = mix(s, 1.0, pull); y = mix(y, 2000, pull); rx = mix(rx, 64, pull);
  y += exit * 700;
  return { s, y, rx, ry, rz, op: (1 - exit) * (1 - p(t, DETACH + 0.35, DETACH + 1.1)) };
};

const ShopScreen: React.FC<{ t: number }> = ({ t }) => {
  const sc = mix(0, SCROLL, p(t, 3.55, DETACH, IO));
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1170, height: 2532 + SCROLL, background: C.cream, transformOrigin: "0 0", transform: `scale(${K}) translateY(${-sc}px)` }}>
      <Img src={ad("shop_head.jpg")} style={{ position: "absolute", left: 0, top: 0, width: 1170 }} />
      {t < DETACH && CARDS.map((c, i) => {
        const q = inScreen(i);
        return (
          <div key={i} style={{ position: "absolute", left: q.u - (CW * IN_S) / 2, top: q.v - (CH * IN_S) / 2, transformOrigin: "0 0", transform: `scale(${IN_S})` }}>
            <Card {...c} />
          </div>
        );
      })}
    </div>
  );
};

const Phone: React.FC<{ t: number }> = ({ t }) => {
  const st = phoneState(t);
  if (st.op <= 0) return null;
  const on = p(t, 0.35, 0.9);
  const zoomIn = mix(1.22, 1, p(t, 0.4, 2.2, OUT));
  const toShop = p(t, 3.25, 3.65);
  const dim = p(t, DETACH, DETACH + 0.9) * 0.55;
  const PW = SW + BZ * 2, PH = SH + BZ * 2;
  return (
    <div style={{ position: "absolute", left: 540 - PW / 2, top: st.y - PH / 2, width: PW, height: PH, opacity: st.op, transformStyle: "preserve-3d", transform: `scale(${st.s}) rotateX(${st.rx}deg) rotateY(${st.ry}deg) rotateZ(${st.rz}deg)` }}>
      {/* body thickness */}
      {[6, 5, 4, 3, 2, 1].map((d) => (
        <div key={d} style={{ position: "absolute", inset: 0, borderRadius: 92, background: d > 3 ? "#5c4f37" : "#2a2c2b", transform: `translateZ(${-d * 3}px)` }} />
      ))}
      <div style={{ position: "absolute", inset: 0, borderRadius: 92, background: "linear-gradient(140deg, #C9B48A 0%, #6E5E40 18%, #1d1f1e 30%, #0d0e0e 70%, #8A7754 100%)", boxShadow: "0 60px 120px rgba(0,0,0,.55)" }} />
      <div style={{ position: "absolute", left: 6, top: 6, right: 6, bottom: 6, borderRadius: 86, background: "#050606" }} />
      <div style={{ position: "absolute", left: BZ, top: BZ, width: SW, height: SH, borderRadius: 70, overflow: "hidden", background: "#000" }}>
        <div style={{ position: "absolute", inset: 0, opacity: on * (1 - toShop), transform: `scale(${zoomIn})`, transformOrigin: "50% 30%" }}>
          <Img src={ad("home.jpg")} style={{ width: SW, height: SH }} />
        </div>
        <div style={{ position: "absolute", inset: 0, opacity: toShop, transform: `translateY(${(1 - toShop) * 60}px)` }}>
          <ShopScreen t={t} />
        </div>
        {/* dynamic island */}
        <div style={{ position: "absolute", left: SW / 2 - 62, top: 14, width: 124, height: 36, borderRadius: 20, background: "#000", opacity: 1 - toShop }} />
        {/* glass reflection */}
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(${115 + st.ry}deg, rgba(255,255,255,${0.16 * (1 - p(t, 3.0, 3.5))}) 0%, transparent 35%, transparent 70%, rgba(255,255,255,.05) 100%)` }} />
        <div style={{ position: "absolute", inset: 0, background: "#000", opacity: (1 - on) * 0.92 + dim }} />
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ scene 2-3: cards out of the site
const Cards: React.FC<{ t: number }> = ({ t }) => {
  if (t < DETACH || t > 8.2) return null;
  return (
    <>
      {CARDS.map((c, i) => {
        const q = inScreen(i);
        const sx = 540 + (q.u * K - SW / 2) * ZOOM;
        const sy = ZY + ((q.v - SCROLL) * K - SH / 2) * ZOOM;
        const ss = IN_S * K * ZOOM;
        const f = FINAL(i);
        const k = p(t, DETACH + i * 0.07, DETACH + 1.0 + i * 0.07, IO);
        let x = mix(sx, f.x, k), y = mix(sy, f.y, k) - Math.sin(k * Math.PI) * 120, s = mix(ss, f.s, k);
        const live = p(t, DETACH + 1.0, DETACH + 1.6);
        let rx = Math.sin(k * Math.PI) * -38 + Math.sin(t * 1.2 + i) * 4 * live;
        let ry = Math.sin(k * Math.PI) * (i % 2 ? 22 : -22) + Math.sin(t * 1.4 + i * 2) * 7 * live;
        let z = Math.sin(k * Math.PI) * 260;
        y += Math.sin(t * 1.5 + i * 1.3) * 9 * live;
        let op = 1;
        let glow = 0;
        // scene 3: tap the selected card, others leave
        if (i === SEL) {
          const tap = p(t, 6.85, 7.05, OUT) * (1 - p(t, 7.05, 7.3));
          glow = p(t, 6.85, 7.1) * (1 - p(t, 7.6, 7.9));
          s *= 1 + tap * 0.06;
          const fly = p(t, 7.3, 8.05, IO);
          x = mix(x, CART.x, fly); y = mix(y, CART.y - 60, fly) - Math.sin(fly * Math.PI) * 260;
          s = mix(s, 0.14, fly); ry += fly * 200; op = 1 - p(t, 7.85, 8.05);
        } else {
          const go = p(t, 6.95 + i * 0.05, 7.6 + i * 0.05, IN);
          x += (x - 540) * go * 1.6; y += (y - 1100) * go * 0.8; s *= 1 - go * 0.5; op = 1 - go; z -= go * 400;
        }
        return (
          <div key={i} style={{ position: "absolute", left: x - CW / 2, top: y - CH / 2, width: CW, height: CH, opacity: op, transform: `translateZ(${z}px) scale(${s}) rotateX(${rx}deg) rotateY(${ry}deg)`, zIndex: i === SEL ? 3 : 2 }}>
            <Card {...c} glow={glow} />
          </div>
        );
      })}
      {/* tap ripple */}
      {t > 6.85 && t < 7.5 && (() => {
        const f = FINAL(SEL); const r = p(t, 6.85, 7.4, OUT);
        return <div style={{ position: "absolute", left: f.x - 30 - r * 110, top: f.y + 20 - 30 - r * 110, width: 60 + r * 220, height: 60 + r * 220, borderRadius: "50%", border: `5px solid rgba(255,255,255,${1 - r})`, background: `rgba(255,255,255,${0.35 * (1 - r)})`, zIndex: 5 }} />;
      })()}
    </>
  );
};

// ------------------------------------------------------------------ cart
const CartArt: React.FC = () => (
  <svg width="460" height="420" viewBox="0 0 460 420" style={{ overflow: "visible" }}>
    <defs>
      <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A7556" /><stop offset="1" stopColor="#0F3828" /></linearGradient>
      <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F2DFAF" /><stop offset=".5" stopColor="#C9A86A" /><stop offset="1" stopColor="#8E7343" /></linearGradient>
    </defs>
    {/* back face (depth) */}
    <path d="M118 92 L412 92 L374 262 L148 262 Z" transform="translate(16,-14)" fill="#0B2A1E" stroke="#8E7343" strokeWidth="8" strokeLinejoin="round" />
    {/* basket */}
    <path d="M100 100 L396 100 L358 270 L132 270 Z" fill="url(#cg)" stroke="url(#gd)" strokeWidth="12" strokeLinejoin="round" />
    {[140, 180, 220].map((y) => <line key={y} x1={100 + (y - 100) * 0.19 + 4} y1={y} x2={396 - (y - 100) * 0.22 - 4} y2={y} stroke="rgba(230,207,154,.45)" strokeWidth="4" />)}
    {[180, 248, 316].map((x) => <line key={x} x1={x} y1={106} x2={x - 6 + (x - 248) * -0.05} y2={264} stroke="rgba(230,207,154,.3)" strokeWidth="4" />)}
    {/* gloss */}
    <path d="M112 108 L384 108 L378 132 L118 132 Z" fill="rgba(255,255,255,.12)" />
    {/* handle + frame */}
    <path d="M26 46 L78 46 L132 270 L122 312 L370 312" fill="none" stroke="url(#gd)" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
    {[158, 344].map((x) => (
      <g key={x}><circle cx={x} cy={356} r={30} fill="#0B2A1E" stroke="url(#gd)" strokeWidth="10" /><circle cx={x} cy={356} r={9} fill="#E6CF9A" /></g>
    ))}
  </svg>
);

const orbitPos = (i: number, t: number) => {
  const a = (Math.PI * 2 * i) / ORBIT.length + t * 0.75;
  const sp = p(t, 8.1 + i * 0.07, 8.95 + i * 0.07, OUT) * (1 - p(t, 12.0 + i * 0.04, 12.6 + i * 0.04, IN));
  const z = Math.sin(a);
  return { x: CART.x + Math.cos(a) * 430 * sp, y: CART.y - 80 + z * 230 * sp + Math.sin(t * 2 + i) * 14, z, s: (0.72 + 0.32 * (z + 1) / 2) * sp, sp };
};

const Tile: React.FC<{ src: string; size: number }> = ({ src, size }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.2, overflow: "hidden", background: C.white, boxShadow: "0 24px 50px rgba(0,0,0,.4)", border: `4px solid rgba(230,207,154,.85)` }}>
    <Img src={bz(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
  </div>
);

const CartScene: React.FC<{ t: number }> = ({ t }) => {
  if (t < 7.2 || t > 13.1) return null;
  const app = p(t, 7.25, 7.85, BACK);
  const gulp = p(t, 8.0, 8.12) * (1 - p(t, 8.12, 8.45));
  const expand = mix(1.1, 1.4, p(t, 8.1, 8.9, OUT));
  const turn = p(t, 12.55, 12.95, IN) * 90;
  const dropBumps = DROPS.reduce((acc, _, j) => acc + p(t, 10.55 + j * 0.42, 10.62 + j * 0.42) * (1 - p(t, 10.62 + j * 0.42, 10.9 + j * 0.42)), 0);
  const cs = app * expand * (1 + gulp * 0.1 + dropBumps * 0.06);
  const items = ORBIT.map((src, i) => {
    const o = orbitPos(i, t);
    let { x, y, s } = o;
    let op = o.sp > 0.02 ? 1 : 0;
    const di = DROPS.indexOf(i);
    if (di >= 0) {
      const d = p(t, 10.15 + di * 0.42, 10.62 + di * 0.42, IN);
      x = mix(x, CART.x, d); y = mix(y, CART.y - 60, d) - Math.sin(d * Math.PI) * 220; s = mix(s, 0.35, d);
      if (t > 10.62 + di * 0.42) op = 0;
    }
    return { i, src, x, y, s, z: o.z, op };
  });
  const back = items.filter((q) => q.z < 0), front = items.filter((q) => q.z >= 0);
  const T = 220;
  const draw = (q: typeof items[number]) => q.op > 0 && (
    <div key={q.i} style={{ position: "absolute", left: q.x - T / 2, top: q.y - T / 2, transform: `scale(${q.s}) rotate(${Math.sin(t + q.i) * 8}deg)`, filter: q.z < 0 ? `blur(${-q.z * 3}px) brightness(${0.75 + 0.25 * (1 + q.z)})` : undefined }}>
      <Tile src={q.src} size={T} />
    </div>
  );
  return (
    <>
      {back.map(draw)}
      {/* cart shadow */}
      <div style={{ position: "absolute", left: CART.x - 260 * cs, top: CART.y + 230 * cs, width: 520 * cs, height: 70 * cs, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(0,0,0,.45), transparent 70%)", opacity: 1 - turn / 90 }} />
      <div style={{ position: "absolute", left: CART.x - 230, top: CART.y - 210, width: 460, height: 420, transform: `scale(${cs}) rotateY(${turn}deg) rotateZ(${Math.sin(t * 1.3) * 2}deg)` }}>
        <CartArt />
      </div>
      {front.map(draw)}
    </>
  );
};

// ------------------------------------------------------------------ branded bag (3D box)
const BW = 520, BH = 580, BD = 150;
const Bag: React.FC<{ t: number }> = ({ t }) => {
  if (t < 12.9 || t > 16.6) return null;
  const turnIn = p(t, 12.95, 13.6, BACK);
  const idle = mix(-16, 14, p(t, 13.5, 16.0, Easing.linear));
  const ry = mix(-90, 0, turnIn) + idle * turnIn;
  const push = p(t, 15.7, 16.3, IN);
  const s = mix(0.85, 1, turnIn) * (1 + push * 2.6);
  const op = 1 - p(t, 15.95, 16.25);
  const sweep = p(t, 13.7, 14.6, IO);
  const face = (bg: string, tz: number, rotY: number, w: number, children?: React.ReactNode) => (
    <div style={{ position: "absolute", left: (BW - w) / 2, top: 0, width: w, height: BH, background: bg, transform: `rotateY(${rotY}deg) translateZ(${tz}px)`, backfaceVisibility: "hidden", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 20, background: `linear-gradient(90deg, #8E7343, ${C.gold2}, #8E7343)` }} />
      {children}
    </div>
  );
  const handle = (tz: number) => (
    <svg width={BW} height={230} viewBox={`0 0 ${BW} 230`} style={{ position: "absolute", left: 0, top: -200, transform: `translateZ(${tz}px)`, overflow: "visible" }}>
      <path d={`M${BW * 0.3} 222 C ${BW * 0.3} 10, ${BW * 0.7} 10, ${BW * 0.7} 222`} fill="none" stroke={C.gold} strokeWidth="16" strokeLinecap="round" />
      <path d={`M${BW * 0.3} 222 C ${BW * 0.3} 10, ${BW * 0.7} 10, ${BW * 0.7} 222`} fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="4" strokeLinecap="round" transform="translate(-3,-3)" />
    </svg>
  );
  return (
    <>
      <div style={{ position: "absolute", left: 540 - 300 * s, top: 1110 + BH / 2 - 10, width: 600 * s, height: 80, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(0,0,0,.5), transparent 70%)", opacity: op * turnIn }} />
      <div style={{ position: "absolute", left: 540 - BW / 2, top: 1110 - BH / 2, width: BW, height: BH, opacity: op, transformStyle: "preserve-3d", transformOrigin: "50% 44%", transform: `scale(${s}) rotateX(-6deg) rotateY(${ry}deg)`, filter: `blur(${push * 10}px)` }}>
        {handle(-BD / 2 + 6)}
        {face("linear-gradient(180deg, #0F3A2A, #0A2A1E)", BD / 2, 180, BW)}
        {face("linear-gradient(90deg, #1A5841, #0E3526)", BW / 2, 90, BD)}
        {face("linear-gradient(180deg, #12432F, #0B2D20)", BW / 2, -90, BD)}
        {face(`linear-gradient(165deg, #2E7D5D 0%, #1E5F46 40%, ${C.green} 75%, #113D2C 100%)`, BD / 2, 0, BW, (
          <>
            <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 0 3px rgba(230,207,154,.7), inset 0 -40px 80px rgba(0,0,0,.25)" }} />
            <div style={{ position: "absolute", inset: 26, top: 46, border: "2px solid rgba(201,168,106,.55)", borderRadius: 6 }} />
            <Img src={bz("br_logo.png")} style={{ position: "absolute", left: (BW - 300) / 2, top: 150, width: 300 }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: 384, textAlign: "center", fontFamily: INTER, fontWeight: 700, fontSize: 32, letterSpacing: 12, color: C.gold2 }}>BAZAAR RETAIL</div>
            <div style={{ position: "absolute", left: (BW - 90) / 2, top: 440, width: 90, height: 2, background: C.gold }} />
            <div style={{ position: "absolute", top: -200, bottom: -200, width: 180, left: mix(-300, BW + 120, sweep), transform: "rotate(18deg)", background: "linear-gradient(90deg, transparent, rgba(255,245,215,.28), transparent)" }} />
          </>
        ))}
        {handle(BD / 2 - 6)}
      </div>
    </>
  );
};

const Flash: React.FC<{ t: number }> = ({ t }) => {
  const f = p(t, 12.8, 12.95) * (1 - p(t, 12.95, 13.45));
  const f2 = p(t, 16.1, 16.3) * (1 - p(t, 16.3, 16.9));
  const v = Math.max(f, f2 * 0.8);
  if (v <= 0) return null;
  return <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 56%, rgba(255,244,214,${v}), rgba(230,207,154,${v * 0.4}) 35%, transparent 70%)` }} />;
};

// ------------------------------------------------------------------ end card
const End: React.FC<{ t: number }> = ({ t }) => {
  if (t < 16.0) return null;
  const a = p(t, 16.08, 17.0, OUT);
  const s = mix(1.7, 1, a) * mix(1, 1.04, p(t, 17, 20, Easing.linear));
  const sweep = p(t, 17.4, 18.4, IO);
  const pill = p(t, 17.05, 17.6, BACK);
  const info = p(t, 17.6, 18.2, OUT);
  const LW = 400, LH = (LW * 546) / 795;
  return (
    <>
      <div style={{ position: "absolute", left: 540 - 420, top: 790 - 420, width: 840, height: 840, borderRadius: "50%", background: "radial-gradient(circle, rgba(230,207,154,.22), transparent 62%)", opacity: a }} />
      <div style={{ position: "absolute", left: 540 - LW / 2, top: 790 - LH / 2, width: LW, height: LH, opacity: a, transform: `scale(${s})`, filter: `blur(${(1 - a) * 14}px) drop-shadow(0 20px 40px rgba(0,0,0,.4))` }}>
        <Img src={bz("br_logo.png")} style={{ width: LW, height: LH }} />
        <div style={{ position: "absolute", inset: 0, WebkitMaskImage: `url(${bz("br_logo.png")})`, WebkitMaskSize: "100% 100%", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -100, bottom: -100, width: 140, left: mix(-200, LW + 60, sweep), transform: "rotate(20deg)", background: "linear-gradient(90deg, transparent, rgba(255,255,255,.65), transparent)" }} />
        </div>
      </div>
      <Line t={t} at={16.55} out={99} y={1075} size={74} ls={2} text="START SHOPPING TODAY" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1215, display: "flex", justifyContent: "center", opacity: pill, transform: `scale(${mix(0.6, 1, pill)})` }}>
        <div style={{ padding: "20px 52px", borderRadius: 999, background: `linear-gradient(180deg, ${C.gold2}, ${C.gold})`, fontFamily: INTER, fontWeight: 750, fontSize: 56, color: C.green, letterSpacing: -0.5, boxShadow: "0 18px 40px rgba(0,0,0,.35)" }}>bazaarretail.com</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1380, textAlign: "center", fontFamily: INTER, fontWeight: 500, fontSize: 34, color: C.cream, opacity: info * 0.85, transform: `translateY(${(1 - info) * 20}px)`, letterSpacing: 0.5 }}>Cash on Delivery · 3–7 day delivery</div>
    </>
  );
};

// ------------------------------------------------------------------ audio cues
const SFX: { at: number; s: string; v: number }[] = [
  { at: 0.05, s: "swish_long", v: 0.35 }, { at: 0.45, s: "bloom", v: 0.3 }, { at: 2.95, s: "swish_long", v: 0.4 },
  { at: 3.3, s: "click", v: 0.22 }, { at: 4.4, s: "swish_short", v: 0.35 }, { at: 4.55, s: "swish_short", v: 0.25 },
  { at: 6.85, s: "click", v: 0.4 }, { at: 7.3, s: "swish_short", v: 0.35 }, { at: 8.0, s: "sfx_pop", v: 0.3 },
  { at: 8.15, s: "swish_long", v: 0.25 }, { at: 10.6, s: "sfx_tick", v: 0.3 }, { at: 11.02, s: "sfx_tick", v: 0.3 },
  { at: 11.44, s: "sfx_tick", v: 0.3 }, { at: 12.05, s: "swish_long", v: 0.35 }, { at: 12.85, s: "sfx_whoosh", v: 0.3 },
  { at: 15.8, s: "swish_long", v: 0.35 }, { at: 16.45, s: "bloom", v: 0.3 }, { at: 17.05, s: "click", v: 0.3 },
];

const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  // camera never fully stops
  const drift = `scale(${1 + 0.015 * Math.sin(t * 0.5)}) rotate(${0.4 * Math.sin(t * 0.35)}deg)`;
  return (
    <AbsoluteFill style={{ background: C.deep }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      <Env t={t} />
      <AbsoluteFill style={{ perspective: 2400, perspectiveOrigin: "50% 50%", transform: drift }}>
        <AbsoluteFill style={{ transformStyle: "preserve-3d" }}>
          <Phone t={t} />
        </AbsoluteFill>
        <AbsoluteFill style={{ perspective: 2000 }}>
          <Cards t={t} />
          <CartScene t={t} />
          <Bag t={t} />
        </AbsoluteFill>
      </AbsoluteFill>
      <Flash t={t} />
      {/* scene 1 */}
      <Line t={t} at={0.55} out={2.65} y={220} text="SHOPPING," />
      <Line t={t} at={0.8} out={2.72} y={335} text={<>SIMPLIFIED<Gold>.</Gold></>} />
      {/* scene 2 */}
      <Line t={t} at={5.0} out={6.65} y={330} size={92} text="DISCOVER" />
      <Line t={t} at={5.18} out={6.72} y={440} size={92} text={<>WHAT YOU <Gold>LOVE.</Gold></>} />
      {/* scene 3 */}
      <Line t={t} at={8.05} out={11.7} y={250} size={92} text="EXPLORE." />
      <Line t={t} at={8.55} out={11.76} y={360} size={92} text="CHOOSE." />
      <Line t={t} at={9.05} out={11.82} y={470} size={92} text={<Gold>ADD TO CART.</Gold>} />
      {/* scene 4 */}
      <Line t={t} at={13.4} out={15.65} y={250} size={92} text="YOUR SHOPPING," />
      <Line t={t} at={13.62} out={15.72} y={362} size={92} text={<Gold>ONE PLACE.</Gold>} />
      <End t={t} />
    </AbsoluteFill>
  );
};

export const BazaarAd: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill>
      <CameraMotionBlur samples={4} shutterAngle={180}>
        <Scene />
      </CameraMotionBlur>
      <Audio src={ad("music.wav")} volume={(f) => 0.75 * interpolate(f, [0, 6, durationInFrames - 30, durationInFrames], [0, 1, 1, 0], CL)} />
      {SFX.map((c, i) => (
        <Sequence key={i} from={Math.round(c.at * fps)}><Audio src={bz(`${c.s}.wav`)} volume={c.v} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
