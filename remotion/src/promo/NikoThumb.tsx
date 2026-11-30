/** YouTube thumbnail (1280x720) for the Niko long-form — 2 variants via inputProps.v */
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
const FONT = "'MontserratV', 'Montserrat', sans-serif";
const fontCSS = `@font-face { font-family: 'MontserratV'; src: url('${staticFile("fonts/Montserrat-Variable.ttf")}') format('truetype'); font-weight: 100 900; font-display: block; }`;
const stroke = (c: string, w: number) => Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return `${(Math.cos(a) * w).toFixed(1)}px ${(Math.sin(a) * w).toFixed(1)}px 0 ${c}`; }).join(",");
const outline = (c: string) => `drop-shadow(0 0 0 ${c}) drop-shadow(4px 0 0 ${c}) drop-shadow(-4px 0 0 ${c}) drop-shadow(0 4px 0 ${c}) drop-shadow(0 -4px 0 ${c})`;
export const NikoThumb: React.FC<{ v?: number }> = ({ v = 1 }) => v >= 3 ? <ThumbV3 v={v} /> : (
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

/** v3/v4: cut-out Nikos with white outline on Liberty City (cold) vs Leonida (warm) */
const ThumbV3: React.FC<{ v: number }> = ({ v }) => (
  <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
    <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
    <div style={{ position: "absolute", inset: 0, clipPath: "polygon(0 0, 58% 0, 46% 100%, 0 100%)" }}>
      <Img src={staticFile("nikodoc/bg_lc.jpg")} style={{ position: "absolute", width: "130%", height: "100%", left: "-15%", objectFit: "cover", filter: "blur(3px) saturate(.6) brightness(.85) sepia(.2) hue-rotate(170deg)" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(20,60,140,.55), rgba(10,20,60,.35))" }} />
    </div>
    <div style={{ position: "absolute", inset: 0, clipPath: "polygon(58% 0, 100% 0, 100% 100%, 46% 100%)" }}>
      <Img src={staticFile("nikodoc/bg_vc.jpg")} style={{ position: "absolute", width: "120%", height: "100%", left: "-5%", objectFit: "cover", filter: "blur(3px) saturate(1.5) brightness(1.05)" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(225deg, rgba(255,90,140,.45), rgba(255,140,0,.25))" }} />
    </div>
    {/* split glow */}
    <div style={{ position: "absolute", left: 640, top: -60, width: 16, height: 860, background: "#fff", boxShadow: "0 0 40px 14px rgba(199,125,255,.9)", transform: "rotate(9.5deg)" }} />
    {/* GTA 4 Niko */}
    <Img src={staticFile("nikodoc/cut_niko4.png")} style={{ position: "absolute", height: 1080, left: -620, top: -110, filter: `${outline("#fff")} drop-shadow(0 0 30px rgba(80,140,255,.9)) contrast(1.1) saturate(1.2)` }} />
    {/* GTA 6 Niko */}
    <Img src={staticFile("nikodoc/cut_niko6.png")} style={{ position: "absolute", height: 860, right: -190, top: -40, filter: `${outline("#fff")} drop-shadow(0 0 30px rgba(255,120,60,.9)) contrast(1.15) saturate(1.2) brightness(1.2)` }} />
    {/* tags */}
    <div style={{ position: "absolute", left: 36, top: 34, padding: "4px 20px 8px", borderRadius: 14, background: "#fff", fontFamily: FONT, fontWeight: 900, fontSize: 48, color: "#1a3a8a", transform: "rotate(-3deg)" }}>2008</div>
    <div style={{ position: "absolute", right: 36, top: 34, padding: "4px 20px 8px", borderRadius: 14, background: "#FFD400", fontFamily: FONT, fontWeight: 900, fontSize: 48, color: "#111", transform: "rotate(3deg)" }}>2026</div>
    {v === 3 ? (
      <>
        <div style={{ position: "absolute", left: 0, right: 0, top: 455, textAlign: "center" }}><span style={{ padding: "6px 24px 10px", borderRadius: 14, background: "#E5243B", fontFamily: FONT, fontWeight: 900, fontSize: 46, color: "#fff", boxShadow: "0 8px 24px rgba(0,0,0,.6)" }}>18 YEARS LATER…</span></div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 18, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 170, lineHeight: 0.95, letterSpacing: -4, color: "#FFD400", textShadow: `${stroke("#000", 9)}, 0 14px 34px rgba(0,0,0,.85)` }}>HE'S BACK!</div>
      </>
    ) : (
      <>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 20, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 150, lineHeight: 0.95, letterSpacing: -4, color: "#fff", textShadow: `${stroke("#000", 9)}, 0 14px 34px rgba(0,0,0,.85)` }}>WHAT <span style={{ color: "#FFD400" }}>HAPPENED?</span></div>
        <div style={{ position: "absolute", left: 470, top: 300, display: "flex", gap: 14 }}>
          {["roman", "kate"].map((n) => <div key={n} style={{ width: 150, height: 150, borderRadius: "50%", overflow: "hidden", border: "6px solid #fff", boxShadow: "0 0 0 6px #E5243B, 0 10px 30px rgba(0,0,0,.6)", filter: "grayscale(.6)" }}><Img src={staticFile(`nikodoc/${n}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>)}
        </div>
        <div style={{ position: "absolute", left: 600, top: 250, fontSize: 90 }}>💔</div>
      </>
    )}
  </AbsoluteFill>
);
