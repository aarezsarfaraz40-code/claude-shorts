/**
 * BazaarRetail — Travel Backpacks Sale v2: fun kinetic-typography sale reel (24 s, 60 fps, 9:16, no VO).
 * Beat-synced (120 BPM, beat = 0.5 s) word slams, colour-block product shots, deal cards with rolling prices.
 * Only the real sale-page data: 4 products, names, prices, -30%, "Only 3 left" on the HP bag.
 * Music: reels/tools/bazaarbp2_music.py (original synth). SFX from public/bazaar.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CameraMotionBlur } from "@remotion/motion-blur";

export const BP2_DURATION = 24;
export const BP2_FPS = 60;

const K = { red: "#E0263F", redD: "#A90F27", yel: "#FFD23F", ink: "#121212", cream: "#F5F1E6", green: "#174B37", greenL: "#1F5E45", gold: "#C9A86A", gold2: "#E6CF9A", white: "#FFFFFF", save: "#16803C", orange: "#E8590C" };
const INTER = "'InterV', 'Inter', system-ui, sans-serif";
const fontCSS = `@font-face { font-family: 'InterV'; src: url('${staticFile("fonts/Inter-Variable.ttf")}') format('truetype'); font-weight: 100 900; font-display: block; }`;
const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const IN = Easing.bezier(0.6, 0, 0.9, 0.35);
const BACK = Easing.bezier(0.3, 1.8, 0.6, 1);
const p = (t: number, a: number, b: number, e = IO) => interpolate(t, [a, b], [0, 1], { ...CL, easing: e });
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const bp = (n: string) => staticFile(`bazaarbp/${n}`);
const bz = (n: string) => staticFile(`bazaar/${n}`);
const LOGO = bz("br_logo.png");
const rs = (n: number) => "Rs. " + Math.round(n).toLocaleString("en-US");

type Prod = { name: [string, string]; img: string; cut: boolean; ratio: number; price: number; was: number; save: number; bg: string; fg: string; word: string; feats: string[]; left?: boolean };
const PRODS: Prod[] = [
  { name: ["Astronaut Print", "School Backpack"], img: "p1.png", cut: false, ratio: 939 / 1260, price: 1601, was: 2287, save: 686, bg: K.yel, fg: K.ink, word: "SCHOOL", feats: ["ASTRONAUT PRINT", "WATERPROOF", "KG TO CLASS 2"] },
  { name: ["HP Branded School/", "College/Laptop Backpack"], img: "p2_cut.png", cut: true, ratio: 821 / 1317, price: 1185, was: 1693, save: 508, bg: K.ink, fg: K.white, word: "LAPTOP", feats: ["SCHOOL", "COLLEGE", "LAPTOP"], left: true },
  { name: ["Fashion Big Capacity", "Waterproof Backpack"], img: "p3_cut.png", cut: true, ratio: 511 / 734, price: 1790, was: 2557, save: 767, bg: K.red, fg: K.white, word: "BIG", feats: ["FASHION", "BIG CAPACITY", "WATERPROOF"] },
  { name: ["Premium Waterproof", "Large Capacity Backpack"], img: "p4_cut.png", cut: true, ratio: 680 / 1014, price: 1828, was: 2611, save: 783, bg: K.green, fg: K.white, word: "PREMIUM", feats: ["WATERPROOF", "LARGE CAPACITY", "BUSINESS & SCHOOL"] },
];
const PA = 7.0, PDUR = 3.0;

// camera hits (punch + shake)
const HITS: [number, number][] = [[0, 0.4], [0.5, 0.4], [1.0, 0.5], [1.5, 0.7], [2.0, 1.4], [3.0, 0.4], [4.0, 0.6], ...PRODS.map((_, i) => [PA + i * PDUR + 0.38, 0.8] as [number, number]), [19.0, 0.5], [19.2, 0.4], [19.4, 0.4], [19.6, 0.4], [20.75, 1.1], [21.4, 0.6], [22.9, 0.5]];
const hitAmt = (t: number) => HITS.reduce((s, [h, v]) => (t >= h ? s + v * Math.exp(-(t - h) * 9) : s), 0);

// ------------------------------------------------------------------ shared bits
const Slam: React.FC<{ t: number; at: number; until?: number; children: React.ReactNode; y: number; size: number; color: string; rot?: number; weight?: number; ls?: number; stroke?: boolean; from?: "big" | "left" | "right" | "up" }> = ({ t, at, until = 99, children, y, size, color, rot = 0, weight = 900, ls = -4, stroke, from = "big" }) => {
  if (t < at || t > until) return null;
  const k = p(t, at, at + 0.16, OUT);
  const kb = p(t, at, at + 0.24, BACK);
  const sc = from === "big" ? mix(2.4, 1, kb) : 1;
  const dx = from === "left" ? mix(-1200, 0, k) : from === "right" ? mix(1200, 0, k) : 0;
  const dy = from === "up" ? mix(300, 0, kb) : 0;
  return (
    <div style={{ position: "absolute", left: -200, right: -200, top: y, textAlign: "center", zIndex: 300, transform: `translate(${dx}px, ${dy}px) scale(${sc}) rotate(${rot}deg)`, opacity: Math.min(1, k * 3) }}>
      <span style={{ fontFamily: INTER, fontWeight: weight, fontSize: size, letterSpacing: ls, lineHeight: 1, whiteSpace: "nowrap", color: stroke ? "transparent" : color, WebkitTextStroke: stroke ? `4px ${color}` : undefined }}>{children}</span>
    </div>
  );
};

const Confetti: React.FC<{ t: number; at: number; n?: number; cx?: number; cy?: number }> = ({ t, at, n = 70, cx = 540, cy = 900 }) => {
  const dt = t - at;
  if (dt < 0 || dt > 2.4) return null;
  const cols = [K.yel, K.white, K.gold2, K.red, "#2F6FED", K.green];
  return (
    <>
      {[...Array(n)].map((_, i) => {
        const r1 = (Math.sin(i * 12.9898 + at) * 43758.5453) % 1, r2 = (Math.sin(i * 78.233 + at) * 12345.678) % 1, r3 = (Math.sin(i * 39.425) * 9871.1) % 1;
        const ang = Math.abs(r1) * Math.PI * 2, sp = 900 + Math.abs(r2) * 1700;
        const x = cx + Math.cos(ang) * sp * dt * Math.exp(-dt * 1.2);
        const y = cy + Math.sin(ang) * sp * dt * Math.exp(-dt * 1.2) + 900 * dt * dt;
        const w = 14 + Math.abs(r3) * 18;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.45, zIndex: 280, background: cols[i % cols.length], transform: `rotate(${dt * 720 * r3 + i * 40}deg) rotateX(${dt * 900 * r1}deg)`, opacity: 1 - p(dt, 1.8, 2.4) }} />;
      })}
    </>
  );
};

const Rays: React.FC<{ t: number; color: string; op?: number }> = ({ t, color, op = 0.25 }) => (
  <div style={{ position: "absolute", left: 540 - 1600, top: 960 - 1600, width: 3200, height: 3200, transform: `rotate(${t * 25}deg)`, opacity: op, background: `repeating-conic-gradient(${color} 0deg 9deg, transparent 9deg 22.5deg)`, WebkitMaskImage: "radial-gradient(circle, black 0%, transparent 60%)" }} />
);

const Bg: React.FC<{ color: string; t?: number; at?: number; dir?: number }> = ({ color, t = 99, at = -1, dir = 1 }) => {
  const k = p(t, at, at + 0.22, OUT);
  const c = dir > 0 ? `polygon(0 ${mix(100, -30, k)}%, 100% ${mix(130, 0, k)}%, 100% 100%, 0 100%)` : `polygon(${mix(100, -30, k)}% 0, 100% 0, 100% 100%, ${mix(130, 0, k)}% 100%)`;
  return <AbsoluteFill style={{ background: color, clipPath: k >= 1 ? undefined : c }} />;
};

const ProdImg: React.FC<{ pr: Prod; h: number; border?: number }> = ({ pr, h, border = 14 }) => {
  const w = h * pr.ratio;
  return pr.cut ? <Img src={bp(pr.img)} style={{ width: w, height: h, display: "block" }} /> : (
    <div style={{ width: w, height: h, borderRadius: 36, overflow: "hidden", boxShadow: `0 0 0 ${border}px ${K.white}` }}><Img src={bp(pr.img)} style={{ width: w, height: h, objectFit: "cover", display: "block" }} /></div>
  );
};

const OffTag: React.FC<{ size?: number; rot?: number }> = ({ size = 1, rot = -8 }) => (
  <div style={{ display: "inline-block", transform: `scale(${size}) rotate(${rot}deg)`, padding: "14px 30px 16px", borderRadius: 22, background: K.red, border: `6px solid ${K.white}`, boxShadow: "0 18px 40px rgba(0,0,0,.3)", fontFamily: INTER, fontWeight: 900, fontSize: 84, color: K.white, letterSpacing: -2, lineHeight: 1 }}>-30%</div>
);

// ------------------------------------------------------------------ A: hook 0–3
const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 3.05) return null;
  const nope = t >= 1.5 && t < 2.0;
  const fg = nope ? K.white : K.ink;
  const strike = p(t, 1.55, 1.7, OUT);
  return (
    <AbsoluteFill>
      <Bg color={K.cream} />
      {t >= 1.5 && <Bg color={K.ink} t={t} at={1.5} />}
      {t < 2.0 && (
        <>
          <Slam t={t} at={0.0} y={560} size={210} color={fg}>PAYING</Slam>
          <Slam t={t} at={0.5} y={790} size={250} color={fg} from="left">FULL</Slam>
          <Slam t={t} at={1.0} y={1050} size={230} color={nope ? K.white : K.red} from="right">PRICE?</Slam>
          {nope && <div style={{ position: "absolute", left: 90, top: 990, width: 900 * strike, height: 34, background: K.red, transform: "rotate(-7deg)", transformOrigin: "0 50%", zIndex: 310, borderRadius: 10 }} />}
          {nope && <div style={{ position: "absolute", left: 90, top: 1170, width: 900 * p(t, 1.62, 1.77, OUT), height: 34, background: K.red, transform: "rotate(7deg)", transformOrigin: "0 50%", zIndex: 310, borderRadius: 10 }} />}
          <Slam t={t} at={1.72} y={1380} size={130} color={K.yel} rot={-6}>NOPE.</Slam>
        </>
      )}
      {t >= 2.0 && (
        <>
          <Bg color={K.red} t={t} at={2.0} dir={-1} />
          <Rays t={t} color={K.white} op={0.14} />
          <Slam t={t} at={2.0} y={500} size={100} color={K.white} ls={6} weight={800}>UP TO</Slam>
          <Slam t={t} at={2.0} y={620} size={430} color={K.white} ls={-20}>30%</Slam>
          <Slam t={t} at={2.25} y={1060} size={300} color={K.yel} ls={-10}>OFF</Slam>
          <Slam t={t} at={2.5} y={1420} size={70} color={K.white} ls={4} weight={800} from="up">TRAVEL BACKPACKS</Slam>
          <Confetti t={t} at={2.0} cx={540} cy={860} />
        </>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ B: marquee typography 3–5
const Marquee: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.95 || t > 5.1) return null;
  const words = [["TRAVEL", 3.0], ["BACKPACKS", 3.5], ["SALE", 4.0], ["IS LIVE", 4.5]] as const;
  const cur = [...words].reverse().find(([, a]) => t >= a);
  const box = p(t, 3.0, 3.25, BACK);
  return (
    <AbsoluteFill>
      <Bg color={K.ink} t={t} at={3.0} />
      <div style={{ position: "absolute", left: -400, right: -400, top: -200, bottom: -200, transform: "rotate(-10deg)", display: "flex", flexDirection: "column", justifyContent: "center", gap: 6 }}>
        {[...Array(11)].map((_, r) => {
          const dir = r % 2 ? 1 : -1;
          const off = ((t - 3) * 520 * dir + r * 310) % 1300;
          return (
            <div key={r} style={{ whiteSpace: "nowrap", transform: `translateX(${off - 1300}px)`, fontFamily: INTER, fontWeight: 900, fontSize: 150, lineHeight: 1.05, letterSpacing: -4, color: r % 3 === 1 ? K.red : "transparent", WebkitTextStroke: r % 3 === 1 ? undefined : `3px rgba(255,255,255,${r % 3 ? 0.35 : 0.6})` }}>
              {"TRAVEL BACKPACKS • SALE • ".repeat(4)}
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 760, height: 400, zIndex: 300, background: K.yel, borderRadius: 34, transform: `rotate(-10deg) scale(${box})`, boxShadow: "0 40px 80px rgba(0,0,0,.5)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        {cur && (
          <div key={cur[0]} style={{ fontFamily: INTER, fontWeight: 900, fontSize: cur[0].length > 7 ? 150 : 200, letterSpacing: -6, color: K.ink, whiteSpace: "nowrap", transform: `translateY(${mix(120, 0, p(t, cur[1], cur[1] + 0.12, OUT))}px) scale(${mix(1.3, 1, p(t, cur[1], cur[1] + 0.2, BACK))})` }}>
            {cur[0] === "SALE" ? <span style={{ color: K.red }}>SALE</span> : cur[0]}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ C: the real website 5–7
const WW = 1000, WIH = Math.round((WW * 1445) / 2576), BAR = 64, WH = WIH + BAR;
const CHIP = { fx: 0.216, fy: 0.3026 };
const BADGES = [207, 636, 1065, 1494].map((x) => x / 1999);
const Website: React.FC<{ t: number }> = ({ t }) => {
  if (t < 4.95 || t > 7.15) return null;
  const enter = p(t, 5.0, 5.4, OUT);
  const zoom = p(t, 5.95, 6.45, IO);
  const out = p(t, 6.8, 7.05, IN);
  const S = mix(1, 2.3, zoom);
  const fx = mix(0.5, 0.5, zoom), fy = mix(0.5, 0.66, zoom);
  const ox = (fx - 0.5) * WW, oy = BAR / 2 + (fy - 0.5) * WIH;
  const cur = { x: mix(860, CHIP.fx * WW, p(t, 5.25, 5.6, IO)), y: mix(WH + 80, BAR + CHIP.fy * WIH, p(t, 5.25, 5.6, IO)) };
  const click = p(t, 5.62, 5.95, OUT);
  const pulse = 0.5 + 0.5 * Math.sin((t - 6.2) * 14);
  return (
    <AbsoluteFill>
      <Bg color={K.cream} t={t} at={5.0} />
      <Slam t={t} at={5.05} until={5.97} y={250} size={120} color={K.ink}>4 ITEMS</Slam>
      <Slam t={t} at={5.3} until={5.97} y={385} size={120} color={K.red}>ON SALE</Slam>
      <div style={{ position: "absolute", left: 540 - WW / 2, top: 1000 - WH / 2, width: WW, height: WH, zIndex: 100, borderRadius: 26, overflow: "hidden", background: K.white, boxShadow: "0 50px 100px rgba(0,0,0,.25)", transform: `translate(${-ox * zoom * S + out * -1300}px, ${-oy * zoom * S + (1 - enter) * 900}px) scale(${S * mix(0.85, 1, enter)}) rotate(${(1 - enter) * 10}deg)`, filter: `blur(${out * 14}px)` }}>
        <div style={{ height: BAR, background: "#EDEAE2", display: "flex", alignItems: "center", gap: 12, padding: "0 24px" }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 18, height: 18, borderRadius: 9, background: c }} />)}
          <div style={{ marginLeft: 30, flex: 1, height: 38, borderRadius: 19, background: K.white, fontFamily: INTER, fontWeight: 600, fontSize: 22, color: "#555", display: "flex", alignItems: "center", paddingLeft: 22 }}>bazaarretail.com</div>
        </div>
        <div style={{ position: "relative", width: WW, height: WIH }}>
          <Img src={bp("site.png")} style={{ width: WW, height: WIH, display: "block" }} />
          {click > 0 && click < 1 && <div style={{ position: "absolute", left: CHIP.fx * WW - 90 * click, top: CHIP.fy * WIH - 90 * click, width: 180 * click, height: 180 * click, borderRadius: "50%", border: `5px solid ${K.red}`, opacity: 1 - click }} />}
          {t > 5.62 && <div style={{ position: "absolute", left: CHIP.fx * WW - 78, top: CHIP.fy * WIH - 14, width: 156, height: 28, borderRadius: 14, boxShadow: `0 0 0 3px ${K.red}` }} />}
          {zoom > 0 && BADGES.map((bx, i) => <div key={i} style={{ position: "absolute", left: bx * WW - 22, top: 0.429 * WIH - 12, width: 44, height: 24, borderRadius: 12, opacity: zoom, boxShadow: `0 0 0 ${1.5 + pulse * 3}px ${K.red}, 0 0 ${10 + pulse * 12}px ${K.red}` }} />)}
        </div>
        {t < 5.95 && (
          <svg style={{ position: "absolute", left: cur.x - 4, top: cur.y - 2, transform: `scale(${t > 5.6 && t < 5.72 ? 0.85 : 1})` }} width="40" height="54" viewBox="0 0 20 27"><path d="M1 1 L1 21 L6 16.5 L9.5 25 L13 23.5 L9.6 15.3 L16 15 Z" fill="#111" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" /></svg>
        )}
      </div>
      <Slam t={t} at={6.0} until={7.0} y={1560} size={90} color={K.ink} from="up">ALL OF THEM</Slam>
      <Slam t={t} at={6.25} until={7.0} y={1670} size={110} color={K.red} rot={-3}>30% OFF</Slam>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ D: product shots 7–19
const Product: React.FC<{ t: number; i: number }> = ({ t, i }) => {
  const a = PA + i * PDUR, b = a + PDUR;
  if (t < a - 0.02 || t > b + 0.02) return null;
  const pr = PRODS[i];
  const lt = t - a;
  const land = p(t, a + 0.05, a + 0.45, BACK);
  const out = p(t, b - 0.22, b, IN);
  const float = Math.sin(lt * 3) * 14 * land;
  const H = pr.cut ? 700 : 640;
  const W = H * pr.ratio;
  const px = 540 - W / 2 + out * -1400;
  const py = 930 - H / 2 + mix(1300, 0, land) + float;
  const roll = p(t, a + 1.0, a + 1.55, Easing.bezier(0.2, 0.8, 0.3, 1));
  const price = mix(pr.was, pr.price, roll);
  const card = p(t, a + 0.95, a + 1.2, BACK);
  const dark = pr.fg === K.white;
  const stickerPos = [{ x: 50, y: 640, r: -8 }, { x: 620, y: 1120, r: 6 }, { x: 50, y: 1200, r: -4 }];
  return (
    <AbsoluteFill>
      <Bg color={pr.bg} t={t} at={a} dir={i % 2 ? -1 : 1} />
      <Rays t={t} color={dark ? K.white : K.ink} op={0.06} />
      {/* giant moving background word */}
      <div style={{ position: "absolute", left: 0, top: 640, whiteSpace: "nowrap", transform: `translateX(${(i % 2 ? 1 : -1) * lt * 160 - (i % 2 ? 1400 : 100)}px)`, fontFamily: INTER, fontWeight: 900, fontSize: 400, letterSpacing: -14, color: "transparent", WebkitTextStroke: `5px ${dark ? "rgba(255,255,255,.18)" : "rgba(0,0,0,.12)"}`, lineHeight: 1 }}>{(pr.word + " ").repeat(4)}</div>
      {/* counter + name */}
      <div style={{ position: "absolute", left: 60, top: 170, zIndex: 300, transform: `translateX(${out * -1400}px)` }}>
        <div style={{ display: "inline-block", padding: "8px 22px", borderRadius: 12, background: dark ? K.white : K.ink, color: dark ? K.ink : K.white, fontFamily: INTER, fontWeight: 900, fontSize: 40, transform: `scale(${p(t, a + 0.05, a + 0.25, BACK)})`, transformOrigin: "0 50%" }}>0{i + 1} / 04</div>
        {pr.name.map((n, j) => (
          <div key={j} style={{ overflow: "hidden", marginTop: j ? 0 : 16 }}>
            <div style={{ fontFamily: INTER, fontWeight: 900, fontSize: 74, letterSpacing: -2.5, lineHeight: 1.1, color: pr.fg, whiteSpace: "nowrap", transform: `translateY(${mix(110, 0, p(t, a + 0.15 + j * 0.08, a + 0.45 + j * 0.08, OUT))}%)` }}>{n}</div>
          </div>
        ))}
      </div>
      {/* shadow + product */}
      <div style={{ position: "absolute", left: 540 - 260 + out * -1400, top: 930 + H / 2 - 10, width: 520, height: 70, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(0,0,0,.45), transparent 70%)", opacity: land, transform: `scale(${1 - float / 100})` }} />
      <div style={{ position: "absolute", left: px, top: py, zIndex: 150, transformStyle: "preserve-3d", transform: `perspective(1600px) rotateZ(${mix(-25, 0, land) + Math.sin(lt * 2) * 2}deg) rotateY(${Math.sin(lt * 1.6) * 16}deg) scale(${1 + 0.05 * Math.exp(-Math.max(0, lt - 0.38) * 8) * (lt > 0.38 ? 1 : 0)})`, filter: `drop-shadow(0 40px 50px rgba(0,0,0,.35))` }}>
        <ProdImg pr={pr} h={H} />
      </div>
      {/* feature stickers on the beat */}
      {pr.feats.map((f, j) => {
        const at = a + 0.5 + j * 0.25;
        const k = p(t, at, at + 0.2, BACK);
        if (k <= 0) return null;
        const s = stickerPos[j];
        const x = pr.left && j === 0 ? 60 : s.x;
        return <div key={j} style={{ position: "absolute", left: x, top: s.y, zIndex: 220, transform: `translateX(${out * -1400}px) scale(${k}) rotate(${s.r}deg)`, padding: "14px 26px", borderRadius: 999, background: dark ? K.white : K.ink, color: dark ? K.ink : K.white, fontFamily: INTER, fontWeight: 900, fontSize: 40, letterSpacing: 0.5, boxShadow: "0 14px 30px rgba(0,0,0,.3)", whiteSpace: "nowrap" }}>✓ {f}</div>;
      })}
      {/* -30% tag */}
      {t > a + 0.4 && <div style={{ position: "absolute", left: 540 + W / 2 - 70 + out * -1400, top: 930 - H / 2 - 20, zIndex: 230, transform: `scale(${p(t, a + 0.4, a + 0.6, BACK)})` }}><OffTag rot={10} /></div>}
      {/* deal card */}
      {card > 0 && (
        <div style={{ position: "absolute", left: 70, right: 70, top: 1340, zIndex: 240, borderRadius: 36, background: K.white, padding: "30px 40px 32px", boxShadow: "0 30px 70px rgba(0,0,0,.3)", transform: `translateX(${out * -1400}px) translateY(${(1 - card) * 300}px)`, opacity: Math.min(1, card * 2) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ padding: "8px 16px", borderRadius: 10, background: K.red, color: K.white, fontFamily: INTER, fontWeight: 900, fontSize: 30 }}>-30%</div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: K.red, letterSpacing: 2 }}>LIMITED-TIME PRICE</div>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 24, marginTop: 14 }}>
            <div style={{ fontFamily: INTER, fontWeight: 900, fontSize: 128, letterSpacing: -5, color: K.ink, fontVariantNumeric: "tabular-nums", transform: `scale(${1 + 0.08 * Math.exp(-Math.max(0, t - a - 1.55) * 10) * (t > a + 1.55 ? 1 : 0)})`, transformOrigin: "0 70%" }}>{rs(price)}</div>
            <div style={{ position: "relative", fontFamily: INTER, fontWeight: 700, fontSize: 48, color: "#8A8478", opacity: roll }}>
              {rs(pr.was)}
              <div style={{ position: "absolute", left: -4, top: "52%", height: 5, background: K.red, width: `${p(t, a + 1.5, a + 1.7, OUT) * 108}%` }} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 10, opacity: p(t, a + 1.65, a + 1.85), transform: `translateY(${(1 - p(t, a + 1.65, a + 1.85, OUT)) * 20}px)` }}>
            <div style={{ padding: "8px 20px", borderRadius: 999, background: "rgba(22,128,60,.12)", fontFamily: INTER, fontWeight: 800, fontSize: 36, color: K.save }}>You save {rs(pr.save)}</div>
            {i === 1 && <div style={{ padding: "8px 20px", borderRadius: 999, background: "rgba(232,89,12,.12)", fontFamily: INTER, fontWeight: 800, fontSize: 36, color: K.orange, opacity: 0.55 + 0.45 * Math.sin(t * 16) }}>Only 3 left!</div>}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ E: recap flashes + kinetic line 19–21.4
const Recap: React.FC<{ t: number }> = ({ t }) => {
  if (t < 19.0 || t > 21.45) return null;
  if (t < 19.8) {
    const i = Math.min(3, Math.floor((t - 19.0) / 0.2));
    const pr = PRODS[i];
    const lt = t - 19.0 - i * 0.2;
    const s = mix(1.25, 1, p(lt, 0, 0.12, OUT));
    return (
      <AbsoluteFill style={{ background: pr.bg }}>
        <Rays t={t} color={pr.fg} op={0.1} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", justifyContent: "center", transform: `scale(${s})` }}><ProdImg pr={pr} h={pr.cut ? 980 : 900} /></div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1360, textAlign: "center", zIndex: 300 }}><OffTag size={2} rot={-6} /></div>
      </AbsoluteFill>
    );
  }
  const row = p(t, 19.85, 20.25, BACK);
  return (
    <AbsoluteFill>
      <Bg color={K.cream} />
      <Rays t={t} color={K.gold} op={0.12} />
      <Slam t={t} at={19.8} y={300} size={170} color={K.ink}>YOUR</Slam>
      <Slam t={t} at={20.0} y={470} size={170} color={K.ink} from="left">NEXT</Slam>
      <Slam t={t} at={20.25} y={640} size={150} color={K.green} from="right">BACKPACK</Slam>
      <Slam t={t} at={20.5} y={805} size={120} color={K.ink}>IS ON</Slam>
      <Slam t={t} at={20.75} y={935} size={250} color={K.red} rot={-5}>SALE</Slam>
      <Confetti t={t} at={20.75} cx={540} cy={1060} n={60} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1330, display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 18, transform: `translateY(${(1 - row) * 600}px)` }}>
        {PRODS.map((pr, i) => <div key={i} style={{ transform: `translateY(${Math.sin(t * 4 + i) * 10}px) rotate(${(i - 1.5) * 5}deg)`, filter: "drop-shadow(0 20px 24px rgba(0,0,0,.3))" }}><ProdImg pr={pr} h={pr.cut ? 400 : 330} border={8} /></div>)}
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ F: CTA 21.4–24
const URL = "BAZAARRETAIL.COM";
const Cta: React.FC<{ t: number }> = ({ t }) => {
  if (t < 21.4) return null;
  const lg = p(t, 21.4, 21.75, BACK);
  const typed = Math.floor(p(t, 21.85, 22.55, Easing.linear) * URL.length);
  const btn = p(t, 22.55, 22.8, BACK);
  const press = t > 22.9 && t < 23.05 ? 0.93 : 1;
  const rip = p(t, 22.9, 23.4, OUT);
  const LW = 380, LH = (LW * 546) / 795;
  return (
    <AbsoluteFill>
      <Bg color={K.green} t={t} at={21.4} />
      <Rays t={t} color={K.gold} op={0.12} />
      <div style={{ position: "absolute", left: 540 - LW / 2, top: 300, width: LW, height: LH, transform: `scale(${lg}) rotate(${(1 - lg) * -20}deg)`, filter: "drop-shadow(0 20px 40px rgba(0,0,0,.35))" }}><Img src={LOGO} style={{ width: LW, height: LH }} /></div>
      <Slam t={t} at={21.6} y={680} size={110} color={K.white}>SHOP NOW AT</Slam>
      <div style={{ position: "absolute", left: 60, right: 60, top: 840, height: 150, borderRadius: 75, background: K.white, display: "flex", alignItems: "center", justifyContent: "center", transform: `scaleX(${p(t, 21.7, 21.9, OUT)})`, boxShadow: "0 24px 50px rgba(0,0,0,.3)" }}>
        <span style={{ fontFamily: INTER, fontWeight: 900, fontSize: 80, letterSpacing: -2, color: K.green, whiteSpace: "nowrap" }}>{URL.slice(0, typed)}<span style={{ opacity: Math.sin(t * 18) > 0 || typed < URL.length ? 1 : 0, color: K.red }}>|</span></span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1080, display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", padding: "30px 90px", borderRadius: 999, background: K.yel, fontFamily: INTER, fontWeight: 900, fontSize: 70, color: K.ink, transform: `scale(${btn * press})`, boxShadow: "0 20px 40px rgba(0,0,0,.35)" }}>
          SHOP NOW →
          {rip > 0 && rip < 1 && <div style={{ position: "absolute", left: "50%", top: "50%", width: 600 * rip, height: 600 * rip, marginLeft: -300 * rip, marginTop: -300 * rip, borderRadius: "50%", border: `6px solid ${K.yel}`, opacity: 1 - rip }} />}
        </div>
      </div>
      <Slam t={t} at={22.75} y={1290} size={44} color={K.gold2} ls={2} weight={800} from="up">TRAVEL BACKPACKS · UP TO 30% OFF</Slam>
      {t > 22.55 && t < 23.2 && <svg style={{ position: "absolute", left: mix(900, 560, p(t, 22.55, 22.88, IO)), top: mix(1500, 1140, p(t, 22.55, 22.88, IO)), transform: `scale(${press < 1 ? 0.85 : 1})`, zIndex: 400 }} width="60" height="80" viewBox="0 0 20 27"><path d="M1 1 L1 21 L6 16.5 L9.5 25 L13 23.5 L9.6 15.3 L16 15 Z" fill="#111" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" /></svg>}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ audio
const SFX: { at: number; s: string; v: number }[] = [
  { at: 0.0, s: "sfx_pop", v: 0.35 }, { at: 0.5, s: "swish_short", v: 0.35 }, { at: 1.0, s: "swish_short", v: 0.35 },
  { at: 1.55, s: "sfx_glitch", v: 0.3 }, { at: 1.72, s: "sfx_pop", v: 0.3 }, { at: 2.0, s: "sfx_impact", v: 0.35 }, { at: 2.25, s: "sfx_pop", v: 0.3 },
  { at: 2.95, s: "swish_long", v: 0.3 }, { at: 3.5, s: "sfx_pop", v: 0.22 }, { at: 4.0, s: "sfx_pop", v: 0.25 }, { at: 4.5, s: "sfx_pop", v: 0.22 },
  { at: 4.95, s: "swish_long", v: 0.3 }, { at: 5.62, s: "click", v: 0.45 }, { at: 5.95, s: "sfx_whoosh", v: 0.25 }, { at: 6.25, s: "sfx_pop", v: 0.25 },
  ...PRODS.flatMap((_, i) => {
    const a = PA + i * PDUR;
    return [{ at: a - 0.15, s: "swish_long", v: 0.3 }, { at: a + 0.38, s: "sfx_impact", v: 0.22 }, { at: a + 0.5, s: "sfx_pop", v: 0.2 }, { at: a + 0.75, s: "sfx_pop", v: 0.2 }, { at: a + 1.0, s: "sfx_pop", v: 0.2 }, { at: a + 1.05, s: "sfx_tick", v: 0.25 }, { at: a + 1.55, s: "sfx_bell", v: 0.25 }];
  }),
  { at: 19.0, s: "swish_short", v: 0.3 }, { at: 19.2, s: "swish_short", v: 0.3 }, { at: 19.4, s: "swish_short", v: 0.3 }, { at: 19.6, s: "swish_short", v: 0.3 },
  { at: 19.8, s: "sfx_pop", v: 0.25 }, { at: 20.0, s: "sfx_pop", v: 0.25 }, { at: 20.25, s: "sfx_pop", v: 0.25 }, { at: 20.5, s: "sfx_pop", v: 0.25 }, { at: 20.75, s: "sfx_impact", v: 0.3 },
  { at: 21.4, s: "bloom", v: 0.35 }, { at: 21.6, s: "sfx_pop", v: 0.22 },
  ...[...Array(8)].map((_, k) => ({ at: 21.88 + k * 0.085, s: "sfx_tick", v: 0.14 })),
  { at: 22.9, s: "click", v: 0.45 }, { at: 23.0, s: "sfx_ding", v: 0.3 },
];

const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const h = hitAmt(t);
  const shake = `translate(${Math.sin(t * 93) * 16 * h}px, ${Math.cos(t * 77) * 16 * h}px) scale(${1 + 0.05 * h}) rotate(${Math.sin(t * 61) * 0.8 * h}deg)`;
  const flash = HITS.reduce((m, [hh, v]) => (v >= 1 && t >= hh ? Math.max(m, Math.exp(-(t - hh) * 14) * 0.8) : m), 0);
  return (
    <AbsoluteFill style={{ background: K.ink, overflow: "hidden" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      <AbsoluteFill style={{ transform: shake }}>
        <Hook t={t} />
        <Marquee t={t} />
        <Website t={t} />
        {PRODS.map((_, i) => <Product key={i} t={t} i={i} />)}
        <Recap t={t} />
        <Cta t={t} />
      </AbsoluteFill>
      {flash > 0.01 && <AbsoluteFill style={{ background: `rgba(255,255,255,${flash})`, zIndex: 500 }} />}
    </AbsoluteFill>
  );
};

export const BazaarBpV2: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill>
      <CameraMotionBlur samples={4} shutterAngle={200}>
        <Scene />
      </CameraMotionBlur>
      <Audio src={bp("music2.wav")} volume={(f) => 0.62 * interpolate(f, [0, 3, durationInFrames - 30, durationInFrames], [0, 1, 1, 0], CL)} />
      {SFX.map((c, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(c.at * fps))}><Audio src={bz(`${c.s}.wav`)} volume={c.v} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
