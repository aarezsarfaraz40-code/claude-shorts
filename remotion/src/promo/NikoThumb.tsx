/** YouTube thumbnail (1280x720) for the Niko long-form — 2 variants via inputProps.v */
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
const FONT = "'MontserratV', 'Montserrat', sans-serif";
const fontCSS = `@font-face { font-family: 'MontserratV'; src: url('${staticFile("fonts/Montserrat-Variable.ttf")}') format('truetype'); font-weight: 100 900; font-display: block; }`;
const stroke = (c: string, w: number) => Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return `${(Math.cos(a) * w).toFixed(1)}px ${(Math.sin(a) * w).toFixed(1)}px 0 ${c}`; }).join(",");
export const NikoThumb: React.FC<{ v?: number }> = ({ v = 1 }) => (
  <AbsoluteFill style={{ background: "#0B0612", overflow: "hidden" }}>
    <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
    {/* left: GTA 4 Niko artwork */}
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 720, clipPath: "polygon(0 0, 100% 0, 82% 100%, 0 100%)", overflow: "hidden" }}>
      <Img src={staticFile("nikodoc/niko_art.webp")} style={{ position: "absolute", height: 900, left: -560, top: -60, filter: "contrast(1.1) saturate(1.15)" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(0,0,0,0) 60%, rgba(11,6,18,.6) 100%)" }} />
    </div>
    {/* right: GTA 6 Niko */}
    <div style={{ position: "absolute", left: 575, top: 0, width: 705, height: 720, clipPath: "polygon(18% 0, 100% 0, 100% 100%, 0 100%)", overflow: "hidden" }}>
      <Img src={staticFile("nikodoc/niko6_big.jpg")} style={{ position: "absolute", width: 820, left: -40, top: -40, filter: "contrast(1.15) saturate(1.2) brightness(1.15)" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 60% 40%, rgba(181,108,255,0) 40%, rgba(60,10,110,.55) 100%)" }} />
    </div>
    {/* glowing split line */}
    <div style={{ position: "absolute", left: 640, top: -40, width: 14, height: 820, background: "#C77DFF", boxShadow: "0 0 40px 12px rgba(199,125,255,.8)", transform: "rotate(10.5deg)" }} />
    {/* labels */}
    <div style={{ position: "absolute", left: 40, top: 40, padding: "6px 22px 10px", borderRadius: 14, background: "#fff", fontFamily: FONT, fontWeight: 900, fontSize: 46, color: "#111" }}>GTA 4</div>
    <div style={{ position: "absolute", right: 40, top: 40, padding: "6px 22px 10px", borderRadius: 14, background: "#8B2CF5", fontFamily: FONT, fontWeight: 900, fontSize: 46, color: "#fff", boxShadow: "0 0 30px rgba(139,44,245,.8)" }}>GTA 6</div>
    {/* headline */}
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 30, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: v === 1 ? 150 : 128, lineHeight: 0.95, letterSpacing: -3, color: "#fff", textShadow: `${stroke("#000", 7)}, 0 12px 30px rgba(0,0,0,.8)` }}>
      {v === 1 ? <>HE'S <span style={{ color: "#FFD400" }}>BACK</span></> : <>FULL <span style={{ color: "#FFD400" }}>STORY</span></>}
    </div>
    {v === 2 && <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center" }}><span style={{ padding: "8px 26px 12px", borderRadius: 16, background: "#E5243B", fontFamily: FONT, fontWeight: 900, fontSize: 52, color: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,.6)" }}>ROMAN or KATE? 💔</span></div>}
  </AbsoluteFill>
);
