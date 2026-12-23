/** YouTube thumbnail (1280x720) for the "GTA 6: Rockstar explains" long-form. inputProps.v = 1 | 2 */
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
const FONT = "'MontserratV', 'Montserrat', sans-serif";
const fontCSS = `@font-face { font-family: 'MontserratV'; src: url('${staticFile("fonts/Montserrat-Variable.ttf")}') format('truetype'); font-weight: 100 900; font-display: block; }`;
const stroke = (c: string, w: number) => Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return `${(Math.cos(a) * w).toFixed(1)}px ${(Math.sin(a) * w).toFixed(1)}px 0 ${c}`; }).join(",");
const rim = "drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff)";

export const MapThumb: React.FC<{ v?: number }> = ({ v = 1 }) => v === 5 ? <ThumbPro /> : (
  <AbsoluteFill style={{ background: "#08060d", overflow: "hidden" }}>
    <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
    {/* Merlin's Palace casino, warm + punchy */}
    <Img src={staticFile("mapdoc/i_merlin.jpg")} style={{ position: "absolute", left: -60, top: -40, width: 1060, height: 800, objectFit: "cover", filter: "saturate(1.4) contrast(1.15) brightness(.82)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(0,0,0,0) 35%, rgba(40,6,70,.85) 72%, rgba(30,4,50,.98) 100%)" }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 35% 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,.55) 100%)" }} />
    {/* chains + lock over the casino */}
    <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }}>
      {[[-6, 300], [8, 360]].map(([rot, y], i) => (
        <g key={i} transform={`rotate(${rot} 420 ${y})`}>
          {Array.from({ length: 16 }, (_, k) => <rect key={k} x={-40 + k * 58} y={y - 14} width={62} height={28} rx={14} fill="none" stroke="#C9CED6" strokeWidth={9} />)}
        </g>
      ))}
    </svg>
    <div style={{ position: "absolute", left: 330, top: 205, fontSize: 210, filter: "drop-shadow(0 12px 30px rgba(0,0,0,.8)) drop-shadow(0 0 30px rgba(255,200,0,.5))" }}>🔒</div>
    {/* shock burst behind Lucia */}
    {v >= 3 && (
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }}>
        <defs><radialGradient id="burst"><stop offset="0" stopColor="#FFE14D" /><stop offset="0.55" stopColor="#FF7A00" /><stop offset="1" stopColor="#E5243B" stopOpacity="0" /></radialGradient></defs>
        <polygon fill="url(#burst)" opacity="0.95" points={Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * Math.PI * 2; const r = i % 2 ? 260 : 430; return `${960 + Math.cos(a) * r},${300 + Math.sin(a) * r}`; }).join(" ")} />
      </svg>
    )}
    {/* Lucia */}
    <Img src={staticFile("mapdoc/cut_lucia.png")} style={{ position: "absolute", right: -40, top: 40, height: 740, filter: `${rim} drop-shadow(0 0 30px rgba(181,108,255,.9)) contrast(1.1) saturate(1.15) brightness(1.12)` }} />
    {v >= 3 && (
      <>
        {/* shock lines around her head */}
        <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }}>
          {[[-150, -40, -205, -95], [-120, -95, -150, -170], [-55, -125, -55, -205], [55, -125, 70, -205], [120, -95, 170, -165], [150, -40, 215, -85]].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={985 + x1} y1={175 + y1} x2={985 + x2} y2={175 + y2} stroke="#fff" strokeWidth="14" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 6px rgba(0,0,0,.8))" }} />
          ))}
        </svg>
        <div style={{ position: "absolute", left: 800, top: 40, fontSize: 130, transform: "rotate(-14deg)", filter: "drop-shadow(0 8px 16px rgba(0,0,0,.7))" }}>⁉️</div>
        <div style={{ position: "absolute", left: 1080, top: 60, fontSize: 96, transform: "rotate(12deg)", filter: "drop-shadow(0 8px 16px rgba(0,0,0,.7))" }}>😱</div>
      </>
    )}
    {/* Rockstar logo + channel logo */}
    <Img src={staticFile("shadow3/rockstar_yellow.png")} style={{ position: "absolute", left: 30, top: 26, width: 120, filter: "drop-shadow(0 8px 20px rgba(0,0,0,.7))" }} />
    <div style={{ position: "absolute", right: 28, top: 26, width: 110, height: 110, borderRadius: 22, overflow: "hidden", border: "4px solid #fff", boxShadow: "0 0 0 4px #8B2CF5, 0 0 30px rgba(181,108,255,.9)" }}>
      <Img src={staticFile("shadow2/logo.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    {/* headline */}
    {v >= 3 ? (
      <div style={{ position: "absolute", left: 34, bottom: 22, fontFamily: FONT, fontWeight: 900, lineHeight: 0.92, letterSpacing: -3, color: "#fff", textShadow: `${stroke("#000", 8)}, 0 12px 30px rgba(0,0,0,.8)` }}>
        <div style={{ fontSize: 82 }}>{v === 3 ? "ROCKSTAR" : "THEY LOCKED"}</div>
        <div style={{ fontSize: 170, color: "#FFD400", transform: "rotate(-3deg)", transformOrigin: "left bottom" }}>{v === 3 ? "WHAT?!" : "THIS?!"}</div>
      </div>
    ) : v === 1 ? (
      <div style={{ position: "absolute", left: 34, bottom: 22, fontFamily: FONT, fontWeight: 900, lineHeight: 0.92, letterSpacing: -3, color: "#fff", textShadow: `${stroke("#000", 7)}, 0 12px 30px rgba(0,0,0,.8)` }}>
        <div style={{ fontSize: 96 }}>ROCKSTAR</div>
        <div style={{ fontSize: 128, color: "#FFD400" }}>EXPLAINED</div>
      </div>
    ) : (
      <div style={{ position: "absolute", left: 34, bottom: 22, fontFamily: FONT, fontWeight: 900, lineHeight: 0.92, letterSpacing: -3, color: "#fff", textShadow: `${stroke("#000", 7)}, 0 12px 30px rgba(0,0,0,.8)` }}>
        <div style={{ fontSize: 110 }}>WHY</div>
        <div style={{ fontSize: 140, color: "#FFD400" }}>LOCKED?</div>
      </div>
    )}
    {/* small colourful "cut" tiles */}
    <div style={{ position: "absolute", right: 36, top: v >= 3 ? 300 : 170, display: "flex", flexDirection: "column", gap: 22 }}>
      {[["⛳", "#43E97B,#38F9D7"], ["🎾", "#C6FF3D,#16A34A"], ["🗡️", "#6A11CB,#2575FC"]].map(([e, g]) => (
        <div key={e} style={{ position: "relative", width: 96, height: 96, borderRadius: 22, background: `linear-gradient(145deg,${g})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56, boxShadow: "0 10px 24px rgba(0,0,0,.5), inset 0 0 0 4px rgba(255,255,255,.4)" }}>
          {e}
          <div style={{ position: "absolute", right: -10, top: -12, padding: "1px 8px 3px", borderRadius: 8, background: "#E5243B", border: "3px solid #fff", fontFamily: FONT, fontWeight: 900, fontSize: 20, color: "#fff", transform: "rotate(12deg)" }}>CUT</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);

/** v5: premium look — smoky casino, metallic chains, gold padlock, embers, cuffed Lucia */
const ThumbPro: React.FC = () => {
  const link = (x: number, y: number, rot: number, k: number) => (
    <g key={k} transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-34} y={-15} width={68} height={30} rx={15} fill="none" stroke="url(#steel)" strokeWidth={11} />
      <rect x={-34} y={-15} width={68} height={30} rx={15} fill="none" stroke="rgba(255,255,255,.55)" strokeWidth={3} transform="translate(-2 -3)" />
    </g>
  );
  const chain = (x0: number, y0: number, x1: number, y1: number, n: number) => {
    const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
    return Array.from({ length: n }, (_, i) => { const f = i / (n - 1); const sag = Math.sin(f * Math.PI) * 26; return link(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f + sag, ang + (i % 2 ? 90 : 0) * 0.0 + (i % 2 ? 8 : -8), i); });
  };
  const embers = Array.from({ length: 70 }, (_, i) => ({ x: 700 + ((i * 137) % 580), y: 60 + ((i * 251) % 660), s: 2 + (i % 4) * 1.6, o: 0.35 + (i % 5) * 0.13 }));
  return (
    <AbsoluteFill style={{ background: "#07050c", overflow: "hidden" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      <Img src={staticFile("mapdoc/i_merlin.jpg")} style={{ position: "absolute", left: -80, top: -60, width: 1120, height: 830, objectFit: "cover", filter: "saturate(1.35) contrast(1.15) brightness(.9)" }} />
      {/* night/blue grade + smoke */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,30,90,.25), rgba(10,5,30,.1) 50%, rgba(0,0,0,.45))", mixBlendMode: "multiply" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 20% 15%, rgba(120,140,255,.35), rgba(0,0,0,0) 45%), radial-gradient(ellipse at 45% 25%, rgba(80,200,255,.25), rgba(0,0,0,0) 30%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 10% 60%, rgba(180,180,200,.22), rgba(0,0,0,0) 35%), radial-gradient(ellipse at 55% 75%, rgba(180,180,200,.18), rgba(0,0,0,0) 30%)", filter: "blur(20px)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(0,0,0,0) 45%, rgba(25,6,45,.9) 75%, rgba(15,3,28,1) 100%)" }} />
      {/* embers */}
      {embers.map((e, i) => <div key={i} style={{ position: "absolute", left: e.x, top: e.y, width: e.s * 2.2, height: e.s, borderRadius: e.s, background: i % 3 ? "#FF9A2E" : "#FFD36B", opacity: e.o, transform: `rotate(${-35 + (i % 7) * 6}deg)`, boxShadow: `0 0 ${6 + e.s * 2}px #FF7A00` }} />)}
      {/* chains */}
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 10px 14px rgba(0,0,0,.7)) drop-shadow(0 0 10px rgba(255,230,160,.35))" }}>
        <defs><linearGradient id="steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4F6FA" /><stop offset=".45" stopColor="#9AA3AE" /><stop offset=".55" stopColor="#5D6672" /><stop offset="1" stopColor="#D5DAE1" /></linearGradient></defs>
        {chain(-30, 300, 900, 250, 17)}
        {chain(-30, 330, 900, 420, 17)}
      </svg>
      {/* gold padlock */}
      <svg width="300" height="340" viewBox="0 0 300 340" style={{ position: "absolute", left: 280, top: 170, filter: "drop-shadow(0 18px 26px rgba(0,0,0,.8)) drop-shadow(0 0 30px rgba(255,190,40,.55))" }}>
        <defs>
          <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF1A8" /><stop offset=".3" stopColor="#F2C230" /><stop offset=".6" stopColor="#B07A12" /><stop offset="1" stopColor="#FFE07A" /></linearGradient>
          <linearGradient id="shackle" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8C6A1A" /><stop offset=".5" stopColor="#FFE9A0" /><stop offset="1" stopColor="#8C6A1A" /></linearGradient>
        </defs>
        <path d="M80 150 V95 a70 70 0 0 1 140 0 V150" fill="none" stroke="url(#shackle)" strokeWidth="30" />
        <rect x="35" y="140" width="230" height="185" rx="30" fill="url(#gold)" stroke="#7A5208" strokeWidth="5" />
        <rect x="52" y="156" width="196" height="40" rx="18" fill="rgba(255,255,255,.35)" />
        <circle cx="150" cy="230" r="24" fill="#2B1A03" /><path d="M140 240 L160 240 L156 290 L144 290 Z" fill="#2B1A03" />
      </svg>
      {/* Lucia, cuffed, purple rim */}
      <div style={{ position: "absolute", right: 170, top: 20, height: 760, WebkitMaskImage: "linear-gradient(180deg, #000 82%, transparent 100%)", maskImage: "linear-gradient(180deg, #000 82%, transparent 100%)" }}>
        <Img src={staticFile("mapdoc/cut_lucia2.png")} style={{ height: 760, filter: "drop-shadow(0 0 3px #fff) drop-shadow(0 0 14px #B56CFF) drop-shadow(0 0 30px rgba(139,44,245,.9)) contrast(1.12) saturate(1.15) brightness(1.1)" }} />
      </div>
      {/* logos */}
      <Img src={staticFile("shadow3/rockstar_yellow.png")} style={{ position: "absolute", left: 28, top: 24, width: 110, filter: "drop-shadow(0 8px 20px rgba(0,0,0,.7))" }} />
      <div style={{ position: "absolute", left: 1126, top: 24, width: 120, height: 120, borderRadius: 22, overflow: "hidden", border: "4px solid #fff", boxShadow: "0 0 0 4px #8B2CF5, 0 0 30px rgba(181,108,255,.9)" }}>
        <Img src={staticFile("shadow2/logo.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      {/* CUT tiles */}
      <div style={{ position: "absolute", left: 1150, top: 200, display: "flex", flexDirection: "column", gap: 20 }}>
        {[["⛳", "#43E97B,#38F9D7"], ["🎾", "#C6FF3D,#16A34A"], ["🗡️", "#6A11CB,#2575FC"]].map(([e, g]) => (
          <div key={e} style={{ position: "relative", width: 96, height: 96, borderRadius: 22, background: `linear-gradient(145deg,${g})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56, boxShadow: "0 10px 24px rgba(0,0,0,.6), inset 0 0 0 4px rgba(255,255,255,.4)" }}>
            {e}
            <div style={{ position: "absolute", right: -12, top: -14, padding: "1px 8px 3px", borderRadius: 8, background: "#E5243B", border: "3px solid #fff", fontFamily: FONT, fontWeight: 900, fontSize: 20, color: "#fff", transform: "rotate(12deg)" }}>CUT</div>
          </div>
        ))}
      </div>
      {/* headline */}
      <div style={{ position: "absolute", left: 34, bottom: 20, fontFamily: FONT, fontWeight: 900, lineHeight: 0.9, letterSpacing: -3 }}>
        <div style={{ fontSize: 120, color: "#fff", textShadow: `${stroke("#000", 8)}, 0 12px 30px rgba(0,0,0,.85)` }}>WHY</div>
        <div style={{ fontSize: 158, background: "linear-gradient(180deg,#FFF27A 0%,#FFD400 45%,#F59E0B 100%)", WebkitBackgroundClip: "text", color: "transparent", filter: "drop-shadow(0 0 0 #000) drop-shadow(5px 5px 0 #000) drop-shadow(-5px -5px 0 #000) drop-shadow(5px -5px 0 #000) drop-shadow(-5px 5px 0 #000) drop-shadow(0 12px 20px rgba(0,0,0,.8))" }}>LOCKED?</div>
      </div>
    </AbsoluteFill>
  );
};
