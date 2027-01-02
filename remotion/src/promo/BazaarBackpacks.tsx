/**
 * BazaarRetail — Travel Backpacks Sale, 24 s premium 3D ad (9:16, 60 fps, no VO).
 * Everything comes from the owner's real sale-page screenshot: the page itself (on a 3D laptop), the four
 * real product photos (cut out where the photo allows) and the real product cards (on the phone).
 * Real names / prices / -30% only. Original synth music (reels/tools/bazaarbp_music.py) + quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CameraMotionBlur } from "@remotion/motion-blur";

export const BP_DURATION = 24;
export const BP_FPS = 60;

const C = { green: "#174B37", deep: "#0B2A1E", gold: "#C9A86A", gold2: "#E6CF9A", cream: "#F5F1E6", cream2: "#EAE3D2", white: "#FFFFFF", ink: "#173D2E", red: "#B3122B", red2: "#E0263F", grey: "#8A8478", save: "#1E7A3E" };
const INTER = "'InterV', 'Inter', system-ui, sans-serif";
const fontCSS = `@font-face { font-family: 'InterV'; src: url('${staticFile("fonts/Inter-Variable.ttf")}') format('truetype'); font-weight: 100 900; font-display: block; }`;
const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const OUT = Easing.bezier(0.22, 1, 0.36, 1);
const IN = Easing.bezier(0.55, 0, 0.9, 0.3);
const BACK = Easing.bezier(0.34, 1.56, 0.64, 1);
const p = (t: number, a: number, b: number, e = IO) => interpolate(t, [a, b], [0, 1], { ...CL, easing: e });
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const bp = (n: string) => staticFile(`bazaarbp/${n}`);
const bz = (n: string) => staticFile(`bazaar/${n}`);
const LOGO = bz("br_logo.png");

type Prod = { name: [string, string]; img: string; cut: boolean; ratio: number; price: string; was: string; save: string };
const PRODS: Prod[] = [
  { name: ["Astronaut Print", "School Backpack"], img: "p1.png", cut: false, ratio: 939 / 1260, price: "Rs. 1,601", was: "Rs. 2,287", save: "You save Rs. 686" },
  { name: ["HP Branded School/College/", "Laptop Backpack"], img: "p2_cut.png", cut: true, ratio: 821 / 1317, price: "Rs. 1,185", was: "Rs. 1,693", save: "You save Rs. 508" },
  { name: ["Fashion Big Capacity", "Waterproof Backpack"], img: "p3_cut.png", cut: true, ratio: 511 / 734, price: "Rs. 1,790", was: "Rs. 2,557", save: "You save Rs. 767" },
  { name: ["Premium Waterproof", "Large Capacity Backpack"], img: "p4_cut.png", cut: true, ratio: 680 / 1014, price: "Rs. 1,828", was: "Rs. 2,611", save: "You save Rs. 783" },
];
const P0 = 8.0, PD = 2.25; // product scene start, per product

// ------------------------------------------------------------------ environment
const Env: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 90% 70% at 50% 38%, #FFFDF8 0%, ${C.cream} 55%, ${C.cream2} 100%)` }}>
    <div style={{ position: "absolute", left: -300, top: -400, width: 800, height: 2700, transform: `translateX(${(((t * 0.06) % 1) * 1.7 - 0.35) * 1100}px) rotate(18deg)`, background: "linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 1240, bottom: 0, background: "linear-gradient(180deg, rgba(200,188,160,0), rgba(200,188,160,.35))" }} />
    {[...Array(26)].map((_, i) => {
      const r1 = (Math.sin(i * 91.7) + 1) / 2, r2 = (Math.sin(i * 53.3 + 1) + 1) / 2, r3 = (Math.sin(i * 17.1 + 2) + 1) / 2;
      const y = ((r2 * 2100 - t * (14 + r3 * 24)) % 2100 + 2100) % 2100 - 90;
      const sz = 4 + r3 * 7;
      return <div key={i} style={{ position: "absolute", left: r1 * 1080, top: y, width: sz, height: sz, borderRadius: "50%", background: C.gold, opacity: 0.18 + 0.3 * (0.5 + 0.5 * Math.sin(t * (1 + r1) + i)), filter: `blur(${r3 > 0.6 ? 0 : 2}px)` }} />;
    })}
  </AbsoluteFill>
);

// ------------------------------------------------------------------ typography
const Line: React.FC<{ t: number; at: number; out: number; text: React.ReactNode; y: number; size?: number; color?: string; weight?: number; ls?: number }> = ({ t, at, out, text, y, size = 92, color = C.ink, weight = 850, ls = -1.5 }) => {
  const a = p(t, at, at + 0.6, OUT);
  const o = p(t, out, out + 0.3, IN);
  if (a <= 0 || o >= 1) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, height: size * 1.22, overflow: "hidden", textAlign: "center", zIndex: 300 }}>
      <div style={{ fontFamily: INTER, fontWeight: weight, fontSize: size, letterSpacing: ls, lineHeight: 1.15, color, whiteSpace: "nowrap", transform: `translateY(${(1 - a) * 105 - o * 40}%)`, opacity: (0.2 + 0.8 * a) * (1 - o), filter: `blur(${(1 - a) * 8 + o * 10}px)` }}>{text}</div>
    </div>
  );
};
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.red }}>{children}</span>;

// ------------------------------------------------------------------ scene 1: 3D sale tag
const TW = 560, TH = 300;
const TAG_CLIP = "polygon(22% 0, 100% 0, 100% 100%, 22% 100%, 0 50%)";
const SaleTag: React.FC<{ t: number }> = ({ t }) => {
  if (t > 4.3) return null;
  const drop = p(t, 0.15, 1.15, BACK);
  const spin = mix(-200, 0, p(t, 0.15, 1.3, OUT));
  const swing = Math.sin((t - 1.0) * 3.2) * 10 * Math.exp(-Math.max(0, t - 1.0) * 1.1);
  const fly = p(t, 3.35, 4.1, IN);
  const y = mix(-500, 560, drop) - fly * 120;
  const s = mix(1, 5.5, fly);
  return (
    <div style={{ position: "absolute", left: 540 - TW / 2, top: y, width: TW, height: TH, zIndex: 100, opacity: 1 - p(t, 3.85, 4.1), filter: `blur(${fly * 16}px)`, transformStyle: "preserve-3d", transformOrigin: "6% 50%", transform: `perspective(1800px) scale(${s}) rotateY(${spin + Math.sin(t * 1.1) * 8}deg) rotateZ(${-14 + swing}deg) rotateX(${Math.sin(t * 0.8) * 6}deg)` }}>
      {/* string */}
      <div style={{ position: "absolute", left: 60, top: -420, width: 4, height: 440, background: `linear-gradient(180deg, transparent, ${C.gold})`, transform: "rotate(10deg)", transformOrigin: "50% 100%" }} />
      {[10, 8, 6, 4, 2].map((d) => <div key={d} style={{ position: "absolute", inset: 0, clipPath: TAG_CLIP, background: "#6E0A18", transform: `translateZ(${-d * 2}px)` }} />)}
      <div style={{ position: "absolute", inset: 0, clipPath: TAG_CLIP, background: `linear-gradient(135deg, ${C.red2} 0%, ${C.red} 55%, #7D0B1C 100%)`, boxShadow: "0 40px 80px rgba(120,10,30,.35)" }}>
        <div style={{ position: "absolute", left: 50, top: TH / 2 - 26, width: 52, height: 52, borderRadius: "50%", background: C.cream, boxShadow: "inset 0 4px 8px rgba(0,0,0,.4)" }} />
        <div style={{ position: "absolute", left: 150, right: 30, top: 34, textAlign: "center", fontFamily: INTER, fontWeight: 900, fontSize: 118, color: C.white, letterSpacing: 2, lineHeight: 1 }}>SALE</div>
        <div style={{ position: "absolute", left: 150, right: 30, top: 170, textAlign: "center", fontFamily: INTER, fontWeight: 850, fontSize: 84, color: C.gold2, lineHeight: 1 }}>-30%</div>
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(${110 + spin * 0.3}deg, rgba(255,255,255,.35) 0%, transparent 30%, transparent 70%, rgba(255,255,255,.12) 100%)` }} />
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ scene 2: 3D laptop with the real page
const SCR_W = 920, SCR_H = Math.round((920 * 1445) / 2576);
const BADGES = [207, 636, 1065, 1494].map((x) => ({ fx: (x + 0) / 1999, fy: 481 / 1122 }));
const Laptop: React.FC<{ t: number }> = ({ t }) => {
  if (t < 3.6 || t > 8.45) return null;
  const enter = p(t, 3.7, 4.9, OUT);
  const open = p(t, 4.0, 5.1, OUT);
  const zoom = p(t, 5.3, 6.6, IO);
  const dive = p(t, 7.55, 8.35, IN);
  const s = mix(0.8, 1, enter) * mix(1, 2.05, zoom) * mix(1, 4.2, dive);
  const y = mix(1500, 930, enter) + mix(0, 230, zoom) + dive * 900;
  const x = mix(0, 520, dive);
  const ry = mix(-30, 0, enter) + Math.sin(t * 0.8) * 3 * (1 - zoom);
  const rx = mix(28, 8, enter) * (1 - zoom);
  const pulse = (k: number) => 0.5 + 0.5 * Math.sin((t - 6.4) * 7 - k * 0.6);
  const glow = p(t, 6.3, 6.6);
  return (
    <div style={{ position: "absolute", left: 540 - SCR_W / 2 + x, top: y - SCR_H, width: SCR_W, height: SCR_H, zIndex: 80, opacity: p(t, 3.6, 3.9) * (1 - p(t, 8.2, 8.45)), filter: `blur(${dive * 10}px)`, transformStyle: "preserve-3d", transformOrigin: "50% 100%", transform: `perspective(2200px) scale(${s}) rotateX(${rx}deg) rotateY(${ry}deg)` }}>
      {/* base */}
      <div style={{ position: "absolute", left: -70, top: SCR_H, width: SCR_W + 140, height: 560, transformOrigin: "50% 0", transform: "rotateX(84deg)", borderRadius: 30, background: "linear-gradient(180deg, #D9D7D2, #B9B6AF)", boxShadow: "0 40px 80px rgba(0,0,0,.25)" }}>
        <div style={{ position: "absolute", left: 120, right: 120, top: 40, height: 300, borderRadius: 14, background: "repeating-linear-gradient(90deg, #A9A69F 0 52px, transparent 52px 60px), repeating-linear-gradient(180deg, transparent 0 52px, #C8C5BE 52px 60px)", opacity: 0.6 }} />
        <div style={{ position: "absolute", left: SCR_W / 2 - 80, top: 380, width: 300, height: 140, borderRadius: 14, background: "#C2BFB8" }} />
      </div>
      {/* lid */}
      <div style={{ position: "absolute", inset: -22, borderRadius: 34, background: "linear-gradient(160deg, #3a3a3c, #111)", transformOrigin: "50% 100%", transform: `rotateX(${mix(-95, 0, open)}deg)`, boxShadow: "0 50px 100px rgba(0,0,0,.35)" }}>
        <div style={{ position: "absolute", left: 22, top: 22, width: SCR_W, height: SCR_H, borderRadius: 10, overflow: "hidden", background: "#000" }}>
          <Img src={bp("site.png")} style={{ width: SCR_W, height: SCR_H, opacity: p(t, 4.6, 5.1) }} />
          {/* pulsing -30% highlights */}
          {glow > 0 && BADGES.map((b, i) => (
            <div key={i} style={{ position: "absolute", left: b.fx * SCR_W - 26, top: b.fy * SCR_H - 14, width: 52, height: 28, borderRadius: 14, opacity: glow, boxShadow: `0 0 0 ${2 + pulse(i) * 5}px rgba(224,38,63,${0.7 - pulse(i) * 0.4}), 0 0 ${12 + pulse(i) * 14}px rgba(224,38,63,.8)`, transform: `scale(${1 + pulse(i) * 0.12})` }} />
          ))}
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(${120 + ry}deg, rgba(255,255,255,.18) 0%, transparent 40%)` }} />
        </div>
        <div style={{ position: "absolute", left: SCR_W / 2 + 22 - 6, top: 7, width: 12, height: 12, borderRadius: "50%", background: "#222" }} />
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ scene 3: product reveals
const Discount: React.FC<{ k: number; t: number; x: number; y: number; size?: number }> = ({ k, t, x, y, size = 1 }) => {
  if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, zIndex: 160, transformStyle: "preserve-3d", transform: `perspective(1200px) scale(${size * mix(0.3, 1, k)}) rotateY(${mix(-120, 0, k) + Math.sin(t * 1.6) * 10}deg) rotateZ(${8 + Math.sin(t * 2) * 3}deg)`, opacity: Math.min(1, k * 2) }}>
      <div style={{ clipPath: "polygon(18% 0, 100% 0, 100% 100%, 18% 100%, 0 50%)", padding: "16px 30px 18px 58px", background: `linear-gradient(135deg, ${C.red2}, ${C.red})`, boxShadow: "0 20px 40px rgba(150,10,30,.35)", fontFamily: INTER, fontWeight: 900, fontSize: 78, color: C.white, letterSpacing: 1 }}>
        <div style={{ position: "absolute", left: 22, top: "50%", width: 18, height: 18, marginTop: -9, borderRadius: "50%", background: C.cream }} />-30%
      </div>
    </div>
  );
};
const ProductShot: React.FC<{ t: number; i: number }> = ({ t, i }) => {
  const a = P0 + i * PD, b = a + PD;
  if (t < a - 0.35 || t > b + 0.35) return null;
  const pr = PRODS[i];
  const inK = p(t, a - 0.35, a + 0.55, OUT);
  const outK = i < 3 ? p(t, b - 0.3, b + 0.3, IN) : p(t, b - 0.1, b + 0.35, IN);
  const ry = mix(70, 0, inK) + Math.sin((t - a) * 1.9) * 14 * inK - outK * 70;
  const x = mix(700, 0, inK) - outK * 800;
  const float = Math.sin((t - a) * 2.4) * 16;
  const H = pr.cut ? 760 : 720, W = H * pr.ratio;
  const cy = 860;
  const tag = p(t, a + 0.35, a + 0.85, OUT) * (1 - outK);
  const info = p(t, a + 0.45, a + 0.95, OUT) * (1 - outK);
  const blur = Math.abs(inK - 1) * 14 + outK * 14;
  return (
    <>
      {/* podium + shadow */}
      <div style={{ position: "absolute", left: 540 - 330 + x * 0.6, top: cy + H / 2 + 10, width: 660, height: 120, borderRadius: "50%", zIndex: 40, opacity: inK * (1 - outK), background: "radial-gradient(ellipse at 50% 40%, #FFFFFF, #E4DCC8 60%, #CFC4AA 100%)", boxShadow: "0 30px 60px rgba(120,100,60,.25)" }} />
      <div style={{ position: "absolute", left: 540 - 220 + x * 0.6, top: cy + H / 2 + 20, width: 440, height: 60, borderRadius: "50%", zIndex: 41, opacity: inK * (1 - outK) * (0.55 - float / 80), background: "radial-gradient(ellipse, rgba(40,30,10,.55), transparent 70%)", transform: `scale(${1 - float / 120})` }} />
      {/* product */}
      <div style={{ position: "absolute", left: 540 - W / 2 + x, top: cy - H / 2 + float - 20, width: W, height: H, zIndex: 50, filter: `blur(${blur}px) drop-shadow(0 40px 40px rgba(60,40,10,.28))`, transformStyle: "preserve-3d", transform: `perspective(1600px) rotateY(${ry}deg) rotateZ(${Math.sin((t - a) * 1.3) * 1.5}deg)` }}>
        {pr.cut ? <Img src={bp(pr.img)} style={{ width: W, height: H }} /> : (
          <div style={{ width: W, height: H, borderRadius: 40, overflow: "hidden", boxShadow: `0 0 0 10px ${C.white}` }}><Img src={bp(pr.img)} style={{ width: W, height: H, objectFit: "cover" }} /></div>
        )}
        {/* light sweep */}
        <div style={{ position: "absolute", inset: 0, WebkitMaskImage: pr.cut ? `url(${bp(pr.img)})` : undefined, WebkitMaskSize: "100% 100%", borderRadius: pr.cut ? 0 : 40, overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -200, bottom: -200, width: 160, left: mix(-300, W + 200, p(t, a + 0.5, a + 1.6, IO)), transform: "rotate(18deg)", background: "linear-gradient(90deg, transparent, rgba(255,255,255,.45), transparent)" }} />
        </div>
      </div>
      <Discount k={tag} t={t} x={540 + W / 2 - 40 + x} y={cy - H / 2 + 40} />
      {/* counter + name */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 205, textAlign: "center", zIndex: 300, opacity: info, transform: `translateY(${(1 - info) * 30}px)` }}>
        <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 34, letterSpacing: 6, color: C.gold }}>TRAVEL BACKPACKS · 0{i + 1}/04</div>
        {pr.name.map((n, j) => <div key={j} style={{ marginTop: j ? 0 : 14, fontFamily: INTER, fontWeight: 800, fontSize: 62, letterSpacing: -1.2, color: C.ink, lineHeight: 1.12 }}>{n}</div>)}
      </div>
      {/* price */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1395, display: "flex", flexDirection: "column", alignItems: "center", zIndex: 300, opacity: info, transform: `translateY(${(1 - info) * 40}px)` }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 26 }}>
          <div style={{ fontFamily: INTER, fontWeight: 900, fontSize: 96, color: C.red, letterSpacing: -2 }}>{pr.price}</div>
          <div style={{ position: "relative", fontFamily: INTER, fontWeight: 600, fontSize: 52, color: C.grey }}>
            {pr.was}
            <div style={{ position: "absolute", left: -4, top: "54%", height: 5, background: C.grey, width: `${p(t, a + 0.9, a + 1.25, OUT) * 108}%` }} />
          </div>
        </div>
        <div style={{ marginTop: 14, padding: "10px 30px 12px", borderRadius: 999, background: "rgba(30,122,62,.12)", fontFamily: INTER, fontWeight: 750, fontSize: 40, color: C.save, opacity: p(t, a + 1.05, a + 1.4) }}>{pr.save}</div>
      </div>
    </>
  );
};

// ------------------------------------------------------------------ scene 4a: all four together
const Together: React.FC<{ t: number }> = ({ t }) => {
  if (t < 16.85 || t > 19.6) return null;
  const out = p(t, 19.05, 19.5, IN);
  const POS = [{ x: 215, y: 860, h: 470, r: -8 }, { x: 430, y: 760, h: 560, r: -3 }, { x: 650, y: 770, h: 520, r: 3 }, { x: 865, y: 870, h: 500, r: 8 }];
  return (
    <>
      {PRODS.map((pr, i) => {
        const k = p(t, 16.9 + i * 0.09, 17.6 + i * 0.09, BACK);
        const ps = POS[i];
        const H = pr.cut ? ps.h : ps.h * 0.86, W = H * pr.ratio;
        const float = Math.sin(t * 2 + i * 1.3) * 12;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: ps.x - W / 2, top: ps.y - H / 2 + float + (1 - k) * 900 + out * -200, width: W, height: H, zIndex: 50 + (i === 1 || i === 2 ? 2 : 0), opacity: 1 - out, filter: `drop-shadow(0 30px 30px rgba(60,40,10,.3)) blur(${out * 12}px)`, transform: `perspective(1400px) rotateY(${Math.sin(t * 1.2 + i) * 12}deg) rotateZ(${ps.r}deg) scale(${mix(0.6, 1, k) * (1 + out * 0.4)})` }}>
              {pr.cut ? <Img src={bp(pr.img)} style={{ width: W, height: H }} /> : <div style={{ width: W, height: H, borderRadius: 30, overflow: "hidden", boxShadow: `0 0 0 8px ${C.white}` }}><Img src={bp(pr.img)} style={{ width: W, height: H, objectFit: "cover" }} /></div>}
            </div>
            <Discount k={p(t, 17.4 + i * 0.1, 17.9 + i * 0.1, OUT) * (1 - out)} t={t + i} x={ps.x - 60} y={ps.y + H / 2 - 40 + float} size={0.55} />
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 140, right: 140, top: 1250, height: 120, borderRadius: "50%", zIndex: 30, opacity: p(t, 16.9, 17.5) * (1 - out), background: "radial-gradient(ellipse, rgba(60,40,10,.25), transparent 70%)" }} />
    </>
  );
};

// ------------------------------------------------------------------ scene 4b: phone with the real cards
const PSW = 560, PSH = Math.round((PSW * 2532) / 1170), PBZ = 20;
const MobileSite: React.FC<{ t: number }> = ({ t }) => {
  const scroll = p(t, 20.0, 21.2, IO) * 520;
  const cardW = 537, cardH = Math.round((537 * 1726) / 1026);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1170, height: 2532, background: C.cream, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: -scroll, width: 1170 }}>
        <div style={{ height: 300, background: C.cream, borderBottom: "2px solid #E4DCC8", display: "flex", alignItems: "flex-end", padding: "0 0 34px 48px" }}><Img src={bp("header.png")} style={{ width: 600 }} /></div>
        <Img src={bp("salehead.png")} style={{ marginTop: 40, marginLeft: 30, width: 900 }} />
        <Img src={bp("chips.png")} style={{ marginTop: 20, marginLeft: 36, width: 760 }} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 28, padding: "40px 34px" }}>
          {[1, 2, 3, 4].map((n) => (
            <div key={n} style={{ position: "relative", width: cardW, height: cardH, borderRadius: 22, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,.08)" }}>
              <Img src={bp(`card${n}.png`)} style={{ width: cardW, height: cardH }} />
              <div style={{ position: "absolute", left: 18, top: 18, width: 110, height: 56, borderRadius: 28, boxShadow: `0 0 0 ${3 + 4 * (0.5 + 0.5 * Math.sin(t * 7 + n))}px rgba(224,38,63,.55)` }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
const Phone: React.FC<{ t: number }> = ({ t }) => {
  if (t < 19.0 || t > 21.95) return null;
  const enter = p(t, 19.05, 20.1, OUT);
  const exit = p(t, 21.35, 21.9, IN);
  const PW = PSW + PBZ * 2, PH = PSH + PBZ * 2;
  const s = mix(0.72, 0.82, enter) * mix(1, 2.6, exit);
  const y = mix(1750, 1130, enter) - exit * 200;
  const ry = mix(-35, 0, enter) + Math.sin(t * 1.0) * 4 * (1 - exit);
  const rx = mix(25, 4, enter);
  return (
    <div style={{ position: "absolute", left: 540 - PW / 2, top: y - PH / 2, width: PW, height: PH, zIndex: 120, opacity: p(t, 19.0, 19.25) * (1 - p(t, 21.6, 21.9)), filter: `blur(${exit * 12}px)`, transformStyle: "preserve-3d", transform: `perspective(2400px) scale(${s}) rotateX(${rx}deg) rotateY(${ry}deg)` }}>
      {[6, 5, 4, 3, 2, 1].map((d) => <div key={d} style={{ position: "absolute", inset: 0, borderRadius: 88, background: d > 3 ? "#5c4f37" : "#2a2c2b", transform: `translateZ(${-d * 3}px)` }} />)}
      <div style={{ position: "absolute", inset: 0, borderRadius: 88, background: "linear-gradient(140deg, #D8C9A6 0%, #6E5E40 18%, #1d1f1e 30%, #0d0e0e 70%, #8A7754 100%)", boxShadow: "0 60px 120px rgba(60,40,10,.35)" }} />
      <div style={{ position: "absolute", left: 6, top: 6, right: 6, bottom: 6, borderRadius: 82, background: "#050606" }} />
      <div style={{ position: "absolute", left: PBZ, top: PBZ, width: PSW, height: PSH, borderRadius: 68, overflow: "hidden", background: "#000" }}>
        <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `scale(${PSW / 1170})` }}><MobileSite t={t} /></div>
        <div style={{ position: "absolute", left: PSW / 2 - 60, top: 14, width: 120, height: 34, borderRadius: 20, background: "#000" }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(${115 + ry}deg, rgba(255,255,255,.16) 0%, transparent 35%)` }} />
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ end card
const End: React.FC<{ t: number }> = ({ t }) => {
  if (t < 21.45) return null;
  const a = p(t, 21.55, 22.35, OUT);
  const s = mix(2.2, 1, a) * mix(1, 1.04, p(t, 22.3, 24, Easing.linear));
  const sweep = p(t, 22.5, 23.4, IO);
  const pill = p(t, 22.3, 22.85, BACK);
  const LW = 430, LH = (LW * 546) / 795;
  return (
    <>
      <div style={{ position: "absolute", left: 540 - 460, top: 760 - 460, width: 920, height: 920, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,168,106,.25), transparent 62%)", opacity: a, zIndex: 200 }} />
      <div style={{ position: "absolute", left: 540 - LW / 2, top: 760 - LH / 2, width: LW, height: LH, zIndex: 201, opacity: a, transform: `scale(${s})`, filter: `blur(${(1 - a) * 14}px) drop-shadow(0 24px 40px rgba(60,40,10,.25))` }}>
        <Img src={LOGO} style={{ width: LW, height: LH }} />
        <div style={{ position: "absolute", inset: 0, WebkitMaskImage: `url(${LOGO})`, WebkitMaskSize: "100% 100%", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -100, bottom: -100, width: 150, left: mix(-200, LW + 60, sweep), transform: "rotate(20deg)", background: "linear-gradient(90deg, transparent, rgba(255,255,255,.7), transparent)" }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1110, display: "flex", justifyContent: "center", zIndex: 260, opacity: pill, transform: `scale(${mix(0.6, 1, pill)})` }}>
        <div style={{ padding: "22px 48px", borderRadius: 999, background: C.green, fontFamily: INTER, fontWeight: 800, fontSize: 50, color: C.cream, letterSpacing: 0.5, boxShadow: "0 18px 40px rgba(23,75,55,.35)", whiteSpace: "nowrap" }}>SHOP NOW AT <span style={{ color: C.gold2 }}>BAZAARRETAIL.COM</span></div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1270, textAlign: "center", zIndex: 260, fontFamily: INTER, fontWeight: 700, fontSize: 40, letterSpacing: 4, color: C.red, opacity: p(t, 22.8, 23.3) }}>TRAVEL BACKPACKS · 30% OFF</div>
    </>
  );
};

// ------------------------------------------------------------------ audio
const SFX: { at: number; s: string; v: number }[] = [
  { at: 0.1, s: "swish_long", v: 0.3 }, { at: 0.95, s: "sfx_impact", v: 0.16 }, { at: 1.0, s: "bloom", v: 0.22 },
  { at: 1.6, s: "sfx_pop", v: 0.18 }, { at: 2.4, s: "sfx_pop", v: 0.18 }, { at: 3.35, s: "swish_long", v: 0.32 },
  { at: 3.75, s: "swish_short", v: 0.25 }, { at: 4.05, s: "click", v: 0.3 }, { at: 5.3, s: "sfx_whoosh", v: 0.22 },
  { at: 6.35, s: "sfx_ding", v: 0.16 }, { at: 7.55, s: "swish_long", v: 0.32 },
  ...PRODS.flatMap((_, i) => [{ at: P0 + i * PD - 0.35, s: "swish_short", v: 0.3 }, { at: P0 + i * PD + 0.4, s: "sfx_pop", v: 0.2 }, { at: P0 + i * PD + 0.95, s: "sfx_tick", v: 0.18 }]),
  { at: 15.05, s: "sfx_riser", v: 0.12 }, { at: 16.9, s: "sfx_impact", v: 0.14 }, { at: 17.45, s: "sfx_pop", v: 0.14 }, { at: 17.65, s: "sfx_pop", v: 0.12 },
  { at: 19.0, s: "swish_long", v: 0.3 }, { at: 20.0, s: "click", v: 0.25 }, { at: 21.35, s: "sfx_whoosh", v: 0.3 },
  { at: 21.55, s: "bloom", v: 0.3 }, { at: 22.3, s: "click", v: 0.3 },
];

const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const drift = `scale(${1 + 0.012 * Math.sin(t * 0.5)}) rotate(${0.3 * Math.sin(t * 0.33)}deg)`;
  const flash = Math.max(p(t, 3.9, 4.05) * (1 - p(t, 4.05, 4.5)), p(t, 8.1, 8.2) * (1 - p(t, 8.2, 8.6)) * 0.8, p(t, 21.5, 21.6) * (1 - p(t, 21.6, 22.0)) * 0.7);
  return (
    <AbsoluteFill style={{ background: C.cream }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      <Env t={t} />
      <AbsoluteFill style={{ transform: drift }}>
        <SaleTag t={t} />
        <Laptop t={t} />
        {PRODS.map((_, i) => <ProductShot key={i} t={t} i={i} />)}
        <Together t={t} />
        <Phone t={t} />
      </AbsoluteFill>
      {flash > 0 && <AbsoluteFill style={{ zIndex: 250, background: `radial-gradient(circle at 50% 50%, rgba(255,255,255,${flash}), rgba(255,248,230,${flash * 0.5}) 45%, transparent 80%)` }} />}
      {/* scene 1 */}
      <Line t={t} at={1.15} out={3.4} y={1060} size={84} text="TRAVEL BACKPACKS" />
      <Line t={t} at={1.35} out={3.45} y={1165} size={84} text={<R>SALE</R>} />
      <Line t={t} at={1.9} out={3.5} y={1330} size={60} weight={700} ls={4} color={C.green} text={<>UP TO <R>30% OFF</R></>} />
      {/* scene 2 */}
      <Line t={t} at={4.5} out={7.35} y={1650} size={70} text="LIVE ON BAZAARRETAIL" />
      <Line t={t} at={4.7} out={7.4} y={1745} size={56} weight={700} color={C.red} ls={2} text="4 BACKPACKS · ALL 30% OFF" />
      {/* scene 4a */}
      <Line t={t} at={17.2} out={19.0} y={250} size={76} text="PICK YOUR FAVOURITE" />
      <Line t={t} at={17.4} out={19.05} y={1380} size={58} weight={700} ls={3} color={C.red} text="ALL 4 AT 30% OFF" />
      {/* scene 4b */}
      <Line t={t} at={19.2} out={21.3} y={150} size={76} text="YOUR NEXT BACKPACK" />
      <Line t={t} at={19.4} out={21.35} y={248} size={76} text={<>IS <R>ON SALE</R></>} />
      <End t={t} />
    </AbsoluteFill>
  );
};

export const BazaarBackpacks: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill>
      <CameraMotionBlur samples={4} shutterAngle={180}>
        <Scene />
      </CameraMotionBlur>
      <Audio src={bp("music.wav")} volume={(f) => 0.8 * interpolate(f, [0, 6, durationInFrames - 30, durationInFrames], [0, 1, 1, 0], CL)} />
      {SFX.map((c, i) => (
        <Sequence key={i} from={Math.round(c.at * fps)}><Audio src={bz(`${c.s}.wav`)} volume={c.v} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
