/** YouTube thumbnail (1280x720) for the "GTA 6: Rockstar explains" long-form. inputProps.v = 1 | 2 */
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
const FONT = "'MontserratV', 'Montserrat', sans-serif";
const fontCSS = `@font-face { font-family: 'MontserratV'; src: url('${staticFile("fonts/Montserrat-Variable.ttf")}') format('truetype'); font-weight: 100 900; font-display: block; }`;
const stroke = (c: string, w: number) => Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return `${(Math.cos(a) * w).toFixed(1)}px ${(Math.sin(a) * w).toFixed(1)}px 0 ${c}`; }).join(",");
const rim = "drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff)";

export const MapThumb: React.FC<{ v?: number }> = ({ v = 1 }) => (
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
