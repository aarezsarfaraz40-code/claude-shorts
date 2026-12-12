/**
 * BazaarRetail — Cash on Delivery story, 20 s premium 3D ad (9:16, 60 fps, no VO).
 * Phone with the real site -> pick product + Add to cart (real UI pieces) ->
 * product packs into a branded parcel -> delivery ride -> doorstep hand-off +
 * cash payment -> logo. No delivery times, no coverage claims, no tracking UI.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CameraMotionBlur } from "@remotion/motion-blur";

export const COD_DURATION = 20;
export const COD_FPS = 60;

const C = { green: "#174B37", deep: "#0B2A1E", mid: "#1F5E45", gold: "#C9A86A", gold2: "#E6CF9A", goldInk: "#A27E3C", cream: "#F5F1E6", white: "#FFFFFF", ink: "#173D2E" };
const INTER = "'InterV', 'Inter', system-ui, sans-serif";
const fontCSS = `@font-face { font-family: 'InterV'; src: url('${staticFile("fonts/Inter-Variable.ttf")}') format('truetype'); font-weight: 100 900; font-display: block; }`;
const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const OUT = Easing.bezier(0.22, 1, 0.36, 1);
const IN = Easing.bezier(0.55, 0, 0.9, 0.3);
const BACK = Easing.bezier(0.34, 1.5, 0.64, 1);
const p = (t: number, a: number, b: number, e = IO) => interpolate(t, [a, b], [0, 1], { ...CL, easing: e });
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const bz = (n: string) => staticFile(`bazaar/${n}`);
const a3 = (n: string) => staticFile(`bazaarad3/${n}`);
const a1 = (n: string) => staticFile(`bazaarad/${n}`);
const LOGO = bz("br_logo.png");

const PRODUCT = { src: "p11.jpg", name: "Watch Gift Set" };
const CARDS = [PRODUCT, { src: "p09.jpg", name: "Matte Lipstick Set" }, { src: "p00.jpg", name: "Kids Steering Toy" }, { src: "p20.jpg", name: "Air Mouse Remote" }];

// ------------------------------------------------------------------ environments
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
const Env: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 60% at 50% 42%, ${C.mid} 0%, ${C.green} 42%, ${C.deep} 100%)` }}>
    <div style={{ position: "absolute", left: -300, top: -400, width: 900, height: 2600, transform: `translateX(${(((t * 0.07) % 1) * 1.6 - 0.3) * 1100}px) rotate(18deg)`, background: "linear-gradient(90deg, transparent, rgba(255,240,200,.06), transparent)" }} />
    <div style={{ position: "absolute", left: 140, top: -200, width: 800, height: 900, borderRadius: "50%", background: "radial-gradient(circle, rgba(230,207,154,.13), transparent 65%)" }} />
    <Dust t={t} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 70% at 50% 50%, transparent 55%, rgba(0,0,0,.45) 100%)" }} />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ typography
const Line: React.FC<{ t: number; at: number; out: number; text: React.ReactNode; y: number; size?: number; color?: string; ls?: number }> = ({ t, at, out, text, y, size = 92, color = C.white, ls = -1.5 }) => {
  const a = p(t, at, at + 0.65, OUT);
  const o = p(t, out, out + 0.35, IN);
  if (a <= 0 || o >= 1) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, height: size * 1.2, overflow: "hidden", textAlign: "center", zIndex: 300 }}>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: size, letterSpacing: ls, lineHeight: 1.14, color, whiteSpace: "nowrap", transform: `translateY(${(1 - a) * 105 - o * 40}%)`, opacity: (0.2 + 0.8 * a) * (1 - o), filter: `blur(${(1 - a) * 8 + o * 10}px)`, textShadow: color === C.white ? "0 10px 40px rgba(0,0,0,.35)" : undefined }}>{text}</div>
    </div>
  );
};
const G: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <span style={{ background: dark ? `linear-gradient(180deg, ${C.gold}, ${C.goldInk})` : `linear-gradient(180deg, ${C.gold2}, ${C.gold})`, WebkitBackgroundClip: "text", color: "transparent" }}>{children}</span>
);

// ------------------------------------------------------------------ site UI (inside the phone, 1170 px wide = 3x iPhone)
const Heart: React.FC<{ s?: number }> = ({ s = 30 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" /></svg>
);
const SiteCard: React.FC<{ src: string; name: string }> = ({ src, name }) => (
  <div style={{ width: 522, height: 637, background: C.white, borderRadius: 40, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,.08)" }}>
    <div style={{ height: 522, background: "#EEEAE0", position: "relative" }}>
      <Img src={bz(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", right: 24, top: 24, width: 80, height: 80, borderRadius: "50%", background: C.white, display: "flex", alignItems: "center", justifyContent: "center" }}><Heart s={38} /></div>
    </div>
    <div style={{ height: 115, display: "flex", alignItems: "center", padding: "0 34px", fontFamily: INTER, fontWeight: 650, fontSize: 40, color: C.ink }}>{name}</div>
  </div>
);
const CartIcon: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>
);
const CART_ICON = { u: 1062, v: 96 }; // centre of the cart icon in header.jpg

const SiteScreen: React.FC<{ t: number }> = ({ t }) => {
  const toShop = p(t, 3.2, 3.55);
  const toProd = p(t, 4.15, 4.6);
  const tapCard = p(t, 3.85, 4.2, OUT);
  const tapBtn = p(t, 4.95, 5.3, OUT);
  const fly = p(t, 5.15, 5.75, IO);
  const bump = p(t, 5.7, 5.82) * (1 - p(t, 5.82, 6.1));
  const press = Math.sin(p(t, 4.95, 5.25) * Math.PI);
  const shopY = 330; // content below header
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1170, height: 2532, background: C.cream, overflow: "hidden" }}>
      {/* home page */}
      <Img src={a1("home.jpg")} style={{ position: "absolute", left: 0, top: -99, width: 1170, height: 2532, opacity: 1 - toShop }} />
      {/* shop grid */}
      <div style={{ position: "absolute", left: 0, top: -99, width: 1170, height: 2631, opacity: toShop, transform: `translateX(${-toProd * 400}px)` }}>
        <Img src={a1("shop_head.jpg")} style={{ position: "absolute", left: 0, top: 0, width: 1170, opacity: 1 }} />
        {CARDS.map((c, i) => (
          <div key={i} style={{ position: "absolute", left: 48 + (i % 2) * 552, top: 960 + Math.floor(i / 2) * 677 }}><SiteCard {...c} /></div>
        ))}
        {t > 3.85 && t < 4.3 && <div style={{ position: "absolute", left: 309 - 60 - tapCard * 120, top: 1230 - 60 - tapCard * 120, width: 120 + tapCard * 240, height: 120 + tapCard * 240, borderRadius: "50%", background: `rgba(23,75,55,${0.25 * (1 - tapCard)})`, border: `6px solid rgba(23,75,55,${0.6 * (1 - tapCard)})` }} />}
      </div>
      {/* product page */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1170, height: 2532, background: C.cream, transform: `translateX(${(1 - toProd) * 1170}px)` }}>
        <div style={{ position: "absolute", left: 48, top: shopY + 60, width: 1074, height: 1074, borderRadius: 48, overflow: "hidden", background: "#EEEAE0", boxShadow: "0 12px 40px rgba(0,0,0,.08)" }}>
          <Img src={bz(PRODUCT.src)} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 1 - p(t, 5.15, 5.3) * 0.0 }} />
        </div>
        <div style={{ position: "absolute", left: 48, top: shopY + 1180, fontFamily: INTER, fontWeight: 750, fontSize: 76, color: C.ink, letterSpacing: -1.5 }}>{PRODUCT.name}</div>
        <Img src={a3("qty.jpg")} style={{ position: "absolute", left: 0, top: shopY + 1320, width: 1170 }} />
        <div style={{ position: "absolute", left: 48, top: shopY + 1540, width: 1074, height: 144, borderRadius: 999, background: C.green, display: "flex", alignItems: "center", justifyContent: "center", gap: 22, transform: `scale(${1 - press * 0.04})`, boxShadow: "0 10px 30px rgba(23,75,55,.25)" }}>
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke={C.cream} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
          <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 46, color: C.cream }}>Add to cart</div>
        </div>
        <Img src={a3("save.jpg")} style={{ position: "absolute", left: 0, top: shopY + 1715, width: 1170 }} />
        {t > 4.95 && t < 5.45 && <div style={{ position: "absolute", left: 585 - 60 - tapBtn * 140, top: shopY + 1612 - 60 - tapBtn * 140, width: 120 + tapBtn * 280, height: 120 + tapBtn * 280, borderRadius: "50%", background: `rgba(255,255,255,${0.35 * (1 - tapBtn)})`, border: `6px solid rgba(230,207,154,${0.9 * (1 - tapBtn)})` }} />}
        {/* flying thumbnail to the cart */}
        {fly > 0 && fly < 1 && (
          <div style={{ position: "absolute", left: mix(585, CART_ICON.u, fly) - mix(300, 40, fly), top: mix(shopY + 600, CART_ICON.v, fly) - mix(300, 40, fly) - Math.sin(fly * Math.PI) * 300, width: mix(600, 80, fly), height: mix(600, 80, fly), borderRadius: mix(40, 40, fly), overflow: "hidden", boxShadow: "0 20px 50px rgba(0,0,0,.3)", opacity: 1 - p(t, 5.65, 5.75) }}>
            <Img src={bz(PRODUCT.src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        )}
      </div>
      {/* real header stays on top once inside the shop */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1170, height: 331, opacity: toShop }}>
        <Img src={a3("header.jpg")} style={{ width: 1170 }} />
        <div style={{ position: "absolute", left: CART_ICON.u - 60, top: CART_ICON.v - 60, width: 120, height: 120, borderRadius: "50%", boxShadow: `0 0 0 ${bump * 14}px rgba(201,168,106,${bump * 0.6})`, transform: `scale(${1 + bump * 0.25})`, background: bump > 0.01 ? "rgba(201,168,106,.18)" : "transparent" }} />
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ phone
const SW = 560, SH = Math.round((SW * 2532) / 1170), BZ = 22;
const phoneState = (t: number) => {
  const enter = p(t, 0, 1.4, OUT);
  const settle = p(t, 1.5, 2.9);
  const push = p(t, 3.0, 3.7);
  const exit = p(t, 6.8, 7.45, IN);
  let s = mix(0.7, 0.86, enter) * mix(1, 1.05, p(t, 1.4, 3.0, Easing.linear));
  let y = mix(1700, 1070, enter) + Math.sin(t * 1.7) * 12 * (1 - push);
  let ry = mix(mix(-42, -14, enter), 0, settle) + Math.sin(t * 0.9) * 3 * push;
  let rx = mix(mix(24, 7, enter), 0, settle);
  s = mix(s, 1.24, push); y = mix(y, 1140, push);
  s *= 1 - exit * 0.25; y += exit * 500; rx += exit * 40;
  return { s, y, rx, ry, rz: mix(-6, 0, enter), op: 1 - p(t, 7.1, 7.45) };
};
const Phone: React.FC<{ t: number }> = ({ t }) => {
  const st = phoneState(t);
  if (st.op <= 0) return null;
  const on = p(t, 0.35, 0.9);
  const PW = SW + BZ * 2, PH = SH + BZ * 2;
  return (
    <div style={{ position: "absolute", left: 540 - PW / 2, top: st.y - PH / 2, width: PW, height: PH, opacity: st.op, transformStyle: "preserve-3d", transform: `scale(${st.s}) rotateX(${st.rx}deg) rotateY(${st.ry}deg) rotateZ(${st.rz}deg)` }}>
      {[6, 5, 4, 3, 2, 1].map((d) => <div key={d} style={{ position: "absolute", inset: 0, borderRadius: 92, background: d > 3 ? "#5c4f37" : "#2a2c2b", transform: `translateZ(${-d * 3}px)` }} />)}
      <div style={{ position: "absolute", inset: 0, borderRadius: 92, background: "linear-gradient(140deg, #C9B48A 0%, #6E5E40 18%, #1d1f1e 30%, #0d0e0e 70%, #8A7754 100%)", boxShadow: "0 60px 120px rgba(0,0,0,.55)" }} />
      <div style={{ position: "absolute", left: 6, top: 6, right: 6, bottom: 6, borderRadius: 86, background: "#050606" }} />
      <div style={{ position: "absolute", left: BZ, top: BZ, width: SW, height: SH, borderRadius: 70, overflow: "hidden", background: "#000" }}>
        <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `scale(${SW / 1170})` }}><SiteScreen t={t} /></div>
        <div style={{ position: "absolute", left: SW / 2 - 62, top: 14, width: 124, height: 36, borderRadius: 20, background: "#000", opacity: 1 - p(t, 3.2, 3.5) }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(${115 + st.ry}deg, rgba(255,255,255,.14) 0%, transparent 35%)` }} />
        <div style={{ position: "absolute", inset: 0, background: "#000", opacity: (1 - on) * 0.92 }} />
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ branded parcel (3D box)
const PW_ = 320, PH_ = 230, PD = 320;
const Parcel: React.FC<{ x: number; y: number; s: number; ry: number; rx?: number; lid: number; ribbon: number; bow: number; inner?: number; z?: number; op?: number; blur?: number }> = ({ x, y, s, ry, rx = -20, lid, ribbon, bow, inner = -1, z = 50, op = 1, blur = 0 }) => {
  const faceBg = `linear-gradient(160deg, #2A7354 0%, ${C.green} 55%, #0F3A2A 100%)`;
  const ribbonV = (w: number) => <div style={{ position: "absolute", left: w / 2 - 22, top: 0, width: 44, height: "100%", background: `linear-gradient(90deg, #9C7D45, ${C.gold2}, #9C7D45)`, transformOrigin: "50% 0", transform: `scaleY(${ribbon})` }} />;
  const ribbonH = (w: number) => <div style={{ position: "absolute", left: 0, top: PH_ / 2 - 20, width: w, height: 40, background: `linear-gradient(180deg, #9C7D45, ${C.gold2}, #9C7D45)`, transformOrigin: "0 50%", transform: `scaleX(${ribbon})` }} />;
  const wall = (tf: string, w: number, bg: string, front?: boolean, vertical = true) => (
    <div style={{ position: "absolute", left: (PW_ - w) / 2, top: 0, width: w, height: PH_, background: bg, transform: tf, overflow: "hidden", boxShadow: "inset 0 0 0 2px rgba(230,207,154,.35)" }}>
      {vertical ? ribbonV(w) : ribbonH(w)}
      {front && <Img src={LOGO} style={{ position: "absolute", left: 30, top: 40, width: 120, opacity: p(ribbon, 0.6, 1) * 0 + 1 }} />}
    </div>
  );
  // top flaps (hinged on left/right edges), lid=1 open
  const flap = (side: -1 | 1) => (
    <div style={{ position: "absolute", left: side < 0 ? 0 : PW_ / 2, top: 0, width: PW_ / 2, height: PD, transformOrigin: side < 0 ? "0% 50%" : "100% 50%", transform: `rotateY(${side * -lid * 125}deg)`, background: "linear-gradient(180deg, #2E7A5A, #1A5640)", boxShadow: "inset 0 0 0 2px rgba(230,207,154,.35)" }}>
      <div style={{ position: "absolute", top: PD / 2 - 22, left: 0, right: 0, height: 44, background: `linear-gradient(180deg, #9C7D45, ${C.gold2}, #9C7D45)`, transformOrigin: side < 0 ? "0 50%" : "100% 50%", transform: `scaleX(${ribbon})` }} />
      <div style={{ position: "absolute", left: side < 0 ? PW_ / 2 - 22 : 0, top: 0, width: 22, height: PD, background: `linear-gradient(90deg, #9C7D45, ${C.gold2})`, opacity: ribbon }} />
    </div>
  );
  return (
    <div style={{ position: "absolute", left: x - PW_ / 2, top: y - PH_ / 2, width: PW_, height: PH_, zIndex: z, opacity: op, transformStyle: "preserve-3d", transform: `scale(${s}) rotateX(${rx}deg) rotateY(${ry}deg)`, filter: blur ? `blur(${blur}px)` : undefined }}>
      {/* interior floor */}
      <div style={{ position: "absolute", left: 0, top: PH_ - PD / 2, width: PW_, height: PD, transform: "rotateX(90deg)", background: "#0A2A1E" }} />
      {/* product sinking in */}
      {inner > -1 && inner < 1 && (
        <div style={{ position: "absolute", left: PW_ / 2 - 120, top: mix(-420, 40, inner), width: 240, height: 240, borderRadius: 28, overflow: "hidden", boxShadow: "0 20px 40px rgba(0,0,0,.35)", transform: `rotateY(${(1 - inner) * 40}deg)` }}>
          <Img src={bz(PRODUCT.src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      )}
      {wall(`rotateY(180deg) translateZ(${PD / 2}px)`, PW_, "linear-gradient(160deg, #134231, #0B2A1E)")}
      {wall(`rotateY(90deg) translateZ(${PW_ / 2}px)`, PD, "linear-gradient(90deg, #1C5C44, #0F3A2A)", false, false)}
      {wall(`rotateY(-90deg) translateZ(${PW_ / 2}px)`, PD, "linear-gradient(90deg, #0F3A2A, #1C5C44)", false, false)}
      {wall(`translateZ(${PD / 2}px)`, PW_, faceBg, true)}
      {/* top */}
      <div style={{ position: "absolute", left: 0, top: -PD / 2, width: PW_, height: PD, transform: "rotateX(90deg)", transformStyle: "preserve-3d" }}>
        {flap(-1)}
        {flap(1)}
        {bow > 0 && (
          <svg width="200" height="120" viewBox="0 0 200 120" style={{ position: "absolute", left: PW_ / 2 - 100, top: PD / 2 - 60, transform: `translateZ(2px) scale(${bow})` }}>
            <path d="M100 60 C 60 10, 10 20, 30 60 C 10 100, 60 110, 100 60 Z" fill={C.gold} stroke="#8E7343" strokeWidth="4" />
            <path d="M100 60 C 140 10, 190 20, 170 60 C 190 100, 140 110, 100 60 Z" fill={C.gold} stroke="#8E7343" strokeWidth="4" />
            <circle cx="100" cy="60" r="16" fill={C.gold2} stroke="#8E7343" strokeWidth="4" />
          </svg>
        )}
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ delivery world (3D ground with blocks)
const BLOCKS = [...Array(16)].map((_, i) => {
  const r = (k: number) => (Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1;
  const rr = (k: number) => Math.abs(r(k));
  const side = i % 2 ? 1 : -1;
  return { side, x: side * (330 + rr(1) * 320), w: 170 + rr(2) * 120, d: 170 + rr(3) * 120, h: 140 + rr(4) * 360, y0: Math.floor(i / 2) * 420 + rr(5) * 120 };
});
const Block: React.FC<{ x: number; y: number; w: number; d: number; h: number; op: number }> = ({ x, y, w, d, h, op }) => {
  const win = "repeating-linear-gradient(0deg, transparent 0 26px, rgba(230,207,154,.35) 26px 34px), repeating-linear-gradient(90deg, transparent 0 22px, rgba(0,0,0,.18) 22px 30px)";
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: d, transformStyle: "preserve-3d", opacity: op }}>
      <div style={{ position: "absolute", inset: 0, background: "#2C6E53", transform: `translateZ(${h}px)`, boxShadow: "inset 0 0 0 2px rgba(230,207,154,.4)" }} />
      <div style={{ position: "absolute", left: 0, top: d, width: w, height: h, transformOrigin: "50% 0", transform: "rotateX(90deg)", background: `${win}, linear-gradient(0deg, #174B37, #1D5A42)` }} />
      <div style={{ position: "absolute", left: w, top: 0, width: h, height: d, transformOrigin: "0 50%", transform: "rotateY(-90deg)", background: "#0F3A2A" }} />
      <div style={{ position: "absolute", left: -h, top: 0, width: h, height: d, transformOrigin: "100% 50%", transform: "rotateY(90deg)", background: "#123F2E" }} />
    </div>
  );
};
const World: React.FC<{ t: number }> = ({ t }) => {
  const op = p(t, 9.0, 9.5) * (1 - p(t, 11.7, 12.1));
  if (op <= 0) return null;
  const scroll = (t - 9.0) * 900;
  const GW = 2400, GH = 3400, L = 3360;
  return (
    <AbsoluteFill style={{ perspective: 1300, perspectiveOrigin: "50% 35%", opacity: op }}>
      <div style={{ position: "absolute", left: 540 - GW / 2, top: 560, width: GW, height: GH, transformOrigin: "50% 0", transform: "translateZ(-1500px) rotateX(70deg)", transformStyle: "preserve-3d", background: `linear-gradient(180deg, rgba(11,42,30,0) 0%, ${C.deep} 20%, #0E3022 100%)` }}>
        {/* road + glowing route */}
        <div style={{ position: "absolute", left: GW / 2 - 200, top: 0, width: 400, height: GH, background: "linear-gradient(180deg, rgba(8,30,21,0), #081E15 15%)" }} />
        <div style={{ position: "absolute", left: GW / 2 - 7, top: 0, width: 14, height: GH, background: `repeating-linear-gradient(180deg, ${C.gold2} 0 70px, transparent 70px 140px)`, backgroundPositionY: `${scroll % 140}px`, boxShadow: `0 0 30px ${C.gold}` }} />
        {BLOCKS.map((b, i) => {
          const y = ((b.y0 + scroll) % L) - 200;
          const fade = Math.min(1, y / 600) * Math.min(1, (GH - y) / 400);
          return <Block key={i} x={GW / 2 + b.x - (b.side < 0 ? b.w : 0)} y={y} w={b.w} d={b.d} h={b.h} op={Math.max(0, fade)} />;
        })}
      </div>
      {/* speed streaks */}
      {[...Array(10)].map((_, i) => {
        const yy = ((i * 211 + (t - 9) * 2600) % 2000) - 100;
        const xx = i % 2 ? 120 + (i * 37) % 160 : 960 - (i * 41) % 160;
        return <div key={i} style={{ position: "absolute", left: xx, top: yy, width: 4, height: 160, borderRadius: 2, background: "linear-gradient(180deg, transparent, rgba(255,245,215,.5), transparent)" }} />;
      })}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ doorstep scene
const Hand: React.FC<{ sleeve: string; cuff: string; flip?: boolean }> = ({ sleeve, cuff, flip }) => (
  <svg width="520" height="260" viewBox="0 0 520 260" style={{ transform: flip ? "scaleX(-1)" : undefined, overflow: "visible" }}>
    <defs>
      <linearGradient id={`sk${flip ? 1 : 0}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D9A07C" /><stop offset="1" stopColor="#B57B59" /></linearGradient>
    </defs>
    <rect x="-200" y="92" width="470" height="130" rx="56" fill={sleeve} />
    <rect x="236" y="96" width="44" height="122" rx="18" fill={cuff} />
    {/* palm + flat fingers (palm up) */}
    <path d="M272 112 C 300 100, 360 104, 400 120 L 468 132 C 492 136, 494 164, 470 166 L 400 170 C 380 196, 320 210, 286 204 C 262 200, 260 120, 272 112 Z" fill={`url(#sk${flip ? 1 : 0})`} />
    {/* thumb */}
    <path d="M330 118 C 344 86, 372 70, 396 78 C 410 84, 402 100, 386 106 C 372 112, 356 122, 344 128 Z" fill="#C88E6A" />
    <path d="M404 140 L 462 146" stroke="rgba(120,70,45,.35)" strokeWidth="3" strokeLinecap="round" />
    <path d="M400 154 L 458 158" stroke="rgba(120,70,45,.3)" strokeWidth="3" strokeLinecap="round" />
  </svg>
);
const Note: React.FC = () => (
  <div style={{ width: 230, height: 110, borderRadius: 10, background: "linear-gradient(135deg, #3E8A66, #1E5A42)", border: `3px solid ${C.gold2}`, boxShadow: "0 12px 26px rgba(0,0,0,.3)", position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: 8, border: "2px solid rgba(230,207,154,.6)", borderRadius: 6 }} />
    <div style={{ position: "absolute", left: 85, top: 25, width: 60, height: 60, borderRadius: "50%", border: `3px solid ${C.gold2}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: INTER, fontWeight: 800, fontSize: 24, color: C.gold2 }}>Rs</div>
  </div>
);
const Doorstep: React.FC<{ t: number }> = ({ t }) => {
  const op = p(t, 11.75, 12.2) * (1 - p(t, 16.0, 16.25));
  if (op <= 0) return null;
  const cam = mix(1.12, 1, p(t, 11.8, 13.0, OUT)) * mix(1, 1.05, p(t, 13, 15.7, Easing.linear));
  const open = p(t, 12.3, 13.0, IO);
  return (
    <AbsoluteFill style={{ opacity: op, transform: `scale(${cam})` }}>
      {/* wall */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #F3EDE1 0%, #E9E0CF 70%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1330, bottom: 0, background: "linear-gradient(180deg, #CDBE9F, #B9A783)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1318, height: 18, background: "#A8946C" }} />
      {/* sconces */}
      {[200, 880].map((x) => (
        <div key={x}>
          <div style={{ position: "absolute", left: x - 160, top: 520, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,226,160,.55), transparent 65%)" }} />
          <div style={{ position: "absolute", left: x - 22, top: 620, width: 44, height: 90, borderRadius: 14, background: `linear-gradient(180deg, ${C.gold2}, ${C.gold})`, boxShadow: "0 0 40px rgba(255,226,160,.8)" }} />
        </div>
      ))}
      {/* door frame + interior light */}
      <div style={{ position: "absolute", left: 300, top: 400, width: 480, height: 930, background: "#E4D9C3", boxShadow: "inset 0 0 0 22px #D4C6A8" }} />
      <div style={{ position: "absolute", left: 322, top: 422, width: 436, height: 908, background: "radial-gradient(ellipse at 50% 30%, #FFE9B8, #E8C27E 60%, #B88E4E)" }} />
      <div style={{ position: "absolute", left: 322, top: 422, width: 436, height: 908, perspective: 1600 }}>
        <div style={{ position: "absolute", inset: 0, transformOrigin: "0% 50%", transform: `rotateY(${open * 72}deg)`, background: `linear-gradient(90deg, #1E5D45, ${C.green} 60%, #11402E)`, boxShadow: "inset 0 0 0 3px rgba(230,207,154,.5)" }}>
          {[[40, 60, 356, 360], [40, 470, 356, 380]].map(([l, tp, w, h], i) => <div key={i} style={{ position: "absolute", left: l, top: tp, width: w, height: h, border: `4px solid rgba(201,168,106,.6)`, borderRadius: 6, boxShadow: "inset 0 0 30px rgba(0,0,0,.25)" }} />)}
          <div style={{ position: "absolute", left: 376, top: 470, width: 26, height: 26, borderRadius: "50%", background: `radial-gradient(circle at 35% 35%, ${C.gold2}, ${C.goldInk})` }} />
        </div>
      </div>
      {/* doormat */}
      <div style={{ position: "absolute", left: 330, top: 1342, width: 420, height: 70, borderRadius: 12, background: "repeating-linear-gradient(90deg, #6B5535 0 10px, #5A462B 10px 20px)", boxShadow: "0 8px 16px rgba(0,0,0,.25)" }} />
    </AbsoluteFill>
  );
};
const Handoff: React.FC<{ t: number }> = ({ t }) => {
  if (t < 12.0 || t > 16.3) return null;
  const inC = p(t, 12.1, 12.9, OUT);
  const inU = p(t, 12.95, 13.45, OUT);
  const give = p(t, 13.5, 14.05, IO);
  const cash = p(t, 14.1, 14.8, IO);
  const outAll = p(t, 15.5, 15.9, IN);
  const yH = 1230;
  // courier hand (left) / customer hand (right)
  const cx = mix(-560, -40, inC) - give * 40 - outAll * 400;
  const ux = mix(1300, 600, inU) - outAll * 0 + outAll * 500;
  const parcelX = mix(cx + 400, ux + 120, give);
  const parcelY = yH - 70 - Math.sin(give * Math.PI) * 60;
  const check = p(t, 14.85, 15.15, BACK) * (1 - outAll);
  const bob = Math.sin(t * 2) * 4;
  return (
    <>
      {/* courier */}
      <div style={{ position: "absolute", left: cx, top: yH - 140 + bob, zIndex: 120 }}><Hand sleeve="#2E3533" cuff="#1E2423" /></div>
      {/* customer */}
      <div style={{ position: "absolute", left: ux - 40, top: yH - 140 - bob, zIndex: 120, opacity: inU > 0 ? 1 : 0 }}><Hand sleeve="#F4F1EA" cuff="#E2DCCF" flip /></div>
      {/* parcel */}
      {t < 15.9 && <Parcel x={parcelX} y={parcelY} s={0.62} ry={mix(-24, 18, give) + Math.sin(t * 1.3) * 4} lid={0} ribbon={1} bow={1} z={130} />}
      {/* cash notes: customer -> courier */}
      {cash > 0 && [0, 1, 2].map((i) => {
        const k = p(t, 14.1 + i * 0.1, 14.75 + i * 0.1, IO);
        const x = mix(ux + 260, cx + 330, k), y = mix(yH + 260, yH - 10 - i * 14, k) - Math.sin(k * Math.PI) * 220;
        return <div key={i} style={{ position: "absolute", left: x - 115, top: y - 55, zIndex: 140, opacity: k > 0 ? 1 - outAll : 0, transform: `rotate(${mix(-30, -6 + i * 6, k)}deg) rotateY(${(1 - k) * 60}deg)` }}><Note /></div>;
      })}
      {/* paid check */}
      {check > 0 && (
        <div style={{ position: "absolute", left: 540 - 80, top: 900 - 80, width: 160, height: 160, borderRadius: "50%", zIndex: 150, background: `linear-gradient(180deg, ${C.gold2}, ${C.gold})`, boxShadow: "0 14px 34px rgba(0,0,0,.25)", transform: `scale(${check})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="90" height="90" viewBox="0 0 24 24" fill="none" stroke={C.green} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5 10 17 19 7" /></svg>
        </div>
      )}
    </>
  );
};

// ------------------------------------------------------------------ scene 3: product -> parcel -> ride
const ParcelStory: React.FC<{ t: number }> = ({ t }) => {
  if (t < 6.9 || t > 12.2) return null;
  // product pops out of the phone
  const pop = p(t, 6.85, 7.55, OUT);
  const app = p(t, 7.35, 7.85, BACK);
  const inner = p(t, 7.9, 8.45, IO);
  const lid = 1 - p(t, 8.45, 8.85, IO);
  const ribbon = p(t, 8.75, 9.15, OUT);
  const bow = p(t, 9.0, 9.35, BACK);
  const ride = p(t, 9.2, 9.9, IO);
  const leave = p(t, 11.55, 12.05, IN);
  const s = mix(1.15, 0.72, ride) * (1 - leave * 0.4);
  const y = mix(1120, 1240, ride) + Math.sin(t * 9) * 5 * ride - leave * 120;
  const ry = mix(-28, -18, p(t, 7.3, 9.2)) + Math.sin(t * 1.2) * 6 + ride * 10;
  return (
    <>
      {/* product image rising from the phone */}
      {pop > 0 && inner <= 0 && (
        <div style={{ position: "absolute", left: 540 - 220, top: mix(1150, 640, pop) - 220, width: 440, height: 440, borderRadius: 40, overflow: "hidden", zIndex: 60, boxShadow: "0 40px 80px rgba(0,0,0,.45)", transform: `perspective(1400px) rotateY(${(1 - pop) * 160 + Math.sin(t * 2) * 6}deg) scale(${mix(0.6, 1, pop) * mix(1, 0.8, p(t, 7.5, 7.9))})`, opacity: 1 - p(t, 7.85, 7.95) }}>
          <Img src={bz(PRODUCT.src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      )}
      {/* ground shadow */}
      {app > 0 && <div style={{ position: "absolute", left: 540 - 240 * s, top: y + 150 * s, width: 480 * s, height: 70 * s, borderRadius: "50%", zIndex: 40, background: "radial-gradient(ellipse, rgba(0,0,0,.5), transparent 70%)", opacity: app * (1 - leave) }} />}
      {app > 0 && <Parcel x={540} y={y} s={s * app} ry={ry} lid={lid} ribbon={ribbon} bow={bow} inner={inner > 0 ? inner : -1} z={60} op={1 - leave} />}
    </>
  );
};

// ------------------------------------------------------------------ end card
const End: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15.9) return null;
  const a = p(t, 16.15, 16.95, OUT);
  const s = mix(2.4, 1, a) * mix(1, 1.04, p(t, 17, 20, Easing.linear));
  const sweep = p(t, 17.4, 18.4, IO);
  const pill = p(t, 17.15, 17.7, BACK);
  const info = p(t, 17.75, 18.3, OUT);
  const LW = 400, LH = (LW * 546) / 795;
  return (
    <>
      <div style={{ position: "absolute", left: 540 - 420, top: 760 - 420, width: 840, height: 840, borderRadius: "50%", background: "radial-gradient(circle, rgba(230,207,154,.22), transparent 62%)", opacity: a, zIndex: 200 }} />
      <div style={{ position: "absolute", left: 540 - LW / 2, top: 760 - LH / 2, width: LW, height: LH, zIndex: 201, opacity: a, transform: `scale(${s})`, filter: `blur(${(1 - a) * 14}px) drop-shadow(0 20px 40px rgba(0,0,0,.4))` }}>
        <Img src={LOGO} style={{ width: LW, height: LH }} />
        <div style={{ position: "absolute", inset: 0, WebkitMaskImage: `url(${LOGO})`, WebkitMaskSize: "100% 100%", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -100, bottom: -100, width: 140, left: mix(-200, LW + 60, sweep), transform: "rotate(20deg)", background: "linear-gradient(90deg, transparent, rgba(255,255,255,.65), transparent)" }} />
        </div>
      </div>
      <Line t={t} at={16.6} out={99} y={1040} size={64} ls={1} text={<>CASH ON DELIVERY <G>AVAILABLE</G></>} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1175, display: "flex", justifyContent: "center", zIndex: 260, opacity: pill, transform: `scale(${mix(0.6, 1, pill)})` }}>
        <div style={{ padding: "20px 46px", borderRadius: 999, background: `linear-gradient(180deg, ${C.gold2}, ${C.gold})`, fontFamily: INTER, fontWeight: 750, fontSize: 48, color: C.green, letterSpacing: -0.3, boxShadow: "0 18px 40px rgba(0,0,0,.35)", whiteSpace: "nowrap" }}>SHOP NOW – bazaarretail.com</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1335, zIndex: 260, textAlign: "center", fontFamily: INTER, fontWeight: 500, fontSize: 34, color: C.cream, opacity: info * 0.85, transform: `translateY(${(1 - info) * 20}px)` }}>Inspect your parcel on delivery, then pay.</div>
    </>
  );
};
// parcel dive into the logo (bridges doorstep -> end card)
const Dive: React.FC<{ t: number }> = ({ t }) => {
  const k = p(t, 15.55, 16.2, IN);
  if (k <= 0 || t > 16.3) return null;
  return <Parcel x={mix(720, 540, k)} y={mix(1160, 900, k)} s={mix(0.62, 6, k)} ry={mix(18, 0, k)} rx={mix(-20, 0, k)} lid={0} ribbon={1} bow={1} z={180} op={1 - p(t, 16.05, 16.25)} blur={k * 10} />;
};

// ------------------------------------------------------------------ audio
const SFX: { at: number; s: string; v: number }[] = [
  { at: 0.05, s: "swish_long", v: 0.3 }, { at: 0.45, s: "bloom", v: 0.28 }, { at: 3.0, s: "swish_long", v: 0.3 },
  { at: 3.25, s: "click", v: 0.25 }, { at: 3.9, s: "click", v: 0.35 }, { at: 4.15, s: "swish_short", v: 0.25 },
  { at: 5.0, s: "click", v: 0.4 }, { at: 5.2, s: "swish_short", v: 0.3 }, { at: 5.75, s: "sfx_pop", v: 0.3 },
  { at: 6.85, s: "swish_long", v: 0.3 }, { at: 7.4, s: "sfx_pop", v: 0.22 }, { at: 8.4, s: "sfx_impact", v: 0.18 },
  { at: 8.8, s: "sfx_tick", v: 0.25 }, { at: 9.05, s: "sfx_ding", v: 0.15 }, { at: 9.2, s: "sfx_whoosh", v: 0.35 },
  { at: 11.6, s: "swish_long", v: 0.3 }, { at: 12.35, s: "swish_short", v: 0.22 }, { at: 12.85, s: "sfx_impact", v: 0.12 },
  { at: 13.6, s: "swish_short", v: 0.28 }, { at: 14.15, s: "swish_short", v: 0.22 }, { at: 14.3, s: "swish_short", v: 0.18 },
  { at: 14.85, s: "sfx_ding", v: 0.25 }, { at: 15.55, s: "sfx_whoosh", v: 0.35 }, { at: 16.1, s: "bloom", v: 0.3 }, { at: 17.15, s: "click", v: 0.3 },
];

const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const drift = `scale(${1 + 0.015 * Math.sin(t * 0.5)}) rotate(${0.35 * Math.sin(t * 0.33)}deg)`;
  const flash = Math.max(p(t, 11.6, 11.8) * (1 - p(t, 11.8, 12.3)), p(t, 16.0, 16.15) * (1 - p(t, 16.15, 16.7)) * 0.8);
  return (
    <AbsoluteFill style={{ background: C.deep }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      <Env t={t} />
      <World t={t} />
      <AbsoluteFill style={{ perspective: 2400, transform: drift }}>
        <AbsoluteFill style={{ transformStyle: "preserve-3d" }}><Phone t={t} /></AbsoluteFill>
        <AbsoluteFill style={{ perspective: 2000 }}><ParcelStory t={t} /></AbsoluteFill>
      </AbsoluteFill>
      <Doorstep t={t} />
      <AbsoluteFill style={{ perspective: 2000 }}><Handoff t={t} /></AbsoluteFill>
      {t > 15.9 && <AbsoluteFill style={{ opacity: p(t, 15.95, 16.15) }}><Env t={t} /></AbsoluteFill>}
      <AbsoluteFill style={{ perspective: 2000 }}><Dive t={t} /></AbsoluteFill>
      {flash > 0 && <AbsoluteFill style={{ zIndex: 250, background: `radial-gradient(circle at 50% 55%, rgba(255,244,214,${flash}), rgba(230,207,154,${flash * 0.4}) 40%, transparent 75%)` }} />}
      {/* scene 1 */}
      <Line t={t} at={0.55} out={2.75} y={200} text="FOUND SOMETHING" />
      <Line t={t} at={0.75} out={2.8} y={310} text={<>YOU <G>LOVE?</G></>} />
      {/* scene 2 */}
      <Line t={t} at={4.45} out={6.75} y={185} size={86} text={<>PLACE YOUR <G>ORDER.</G></>} />
      {/* scene 3 */}
      <Line t={t} at={8.1} out={11.55} y={230} text="DELIVERED TO" />
      <Line t={t} at={8.3} out={11.6} y={340} text={<>YOUR <G>DOORSTEP.</G></>} />
      {/* scene 4 */}
      <Line t={t} at={12.5} out={15.6} y={150} size={84} color={C.green} text="PAY WHEN YOUR" />
      <Line t={t} at={12.7} out={15.65} y={252} size={84} color={C.green} text={<>ORDER <G dark>ARRIVES.</G></>} />
      <End t={t} />
    </AbsoluteFill>
  );
};

export const BazaarCOD: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill>
      <CameraMotionBlur samples={4} shutterAngle={180}>
        <Scene />
      </CameraMotionBlur>
      <Audio src={a3("music.wav")} volume={(f) => 0.8 * interpolate(f, [0, 6, durationInFrames - 30, durationInFrames], [0, 1, 1, 0], CL)} />
      {SFX.map((c, i) => (
        <Sequence key={i} from={Math.round(c.at * fps)}><Audio src={bz(`${c.s}.wav`)} volume={c.v} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
