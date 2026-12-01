/**
 * GTA HIGHEST — long-form (1920x1080, 30 fps): "GTA 6 Update 1.003: every fix explained".
 * Full motion-graphics treatment: animated neon gradient stage + blurred trailer/gameplay,
 * CSS-3D cards & extruded text, flip calendar, 3D download bars, ring counter, mission-list UI,
 * character-switch wheel, 3D Leonida map with rain + hurricane, flipping wanted stars, bug cards
 * with FIXED stamps, 3D phone (BuckMe), FPS gauge, patch timeline, Liam VO, Montserrat captions,
 * yellow 3D Rockstar logo, GTA HIGHEST logo, San Andreas theme very low (long-form only) + SFX.
 * Exports reusable scene components for the vertical Shorts (HlShorts.tsx).
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { HA as A, HL_CHAPTERS as CHAPTERS, HL_DURATION, HL_PIECES as PIECES, HL_WORDS as WORDS } from "./hlUpdateData";

export { HL_DURATION };
export const C = { ink: "#0E0A16", pink: "#FF3D8B", purple: "#8B2CF5", purple2: "#C77DFF", orange: "#FF8A00", yellow: "#FFD400", cyan: "#22D3EE", green: "#22C55E", red: "#E5243B", white: "#fff" };
const FONT = "'MontserratV', 'Montserrat', sans-serif";
export const fontCSS = `@font-face { font-family: 'MontserratV'; src: url('${staticFile("fonts/Montserrat-Variable.ttf")}') format('truetype'); font-weight: 100 900; font-display: block; }`;
export const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const OUT = Easing.bezier(0.22, 1, 0.36, 1);
const IN = Easing.bezier(0.64, 0, 0.78, 0);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const BOUNCE = Easing.bezier(0.34, 1.56, 0.64, 1);
export const p = (t: number, a: number, b: number, e = OUT) => interpolate(t, [a, b], [0, 1], { ...CL, easing: e });
export const pop = (t: number, a: number) => interpolate(t, [a, a + 0.45], [0, 1], { ...CL, easing: BOUNCE });
export const vis = (t: number, a: number, b: number, d = 0.35) => Math.min(p(t, a, a + d), 1 - p(t, b - d, b, IN));
export const T = (size: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.05, color: "#fff", ...extra });
const STROKE = "0 4px 0 #000, 0 0 3px #000, 0 6px 22px rgba(0,0,0,.85)";
const TRAILER = "shadow6/trailer.mp4", FOOT = "mapdoc/foot.mp4";
const f30 = (s: number) => Math.round(s * 30);
const end = (i: number) => PIECES[i].at + (PIECES[i].to - PIECES[i].from);

// ---------------- shared building blocks ----------------
/** layout box: everything inside is laid out in a W×H design space and scaled to fit */
export const Stage: React.FC<{ w: number; h: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ w, h, children, style }) => (
  <div style={{ position: "absolute", left: "50%", top: "50%", width: w, height: h, marginLeft: -w / 2, marginTop: -h / 2, ...style }}>{children}</div>
);
export const Chip: React.FC<{ children: React.ReactNode; bg?: string; color?: string; size?: number; style?: React.CSSProperties }> = ({ children, bg = C.purple, color = "#fff", size = 40, style }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "10px 26px 13px", borderRadius: 18, background: bg, boxShadow: "0 12px 28px rgba(0,0,0,.4)", whiteSpace: "nowrap", ...T(size, { color }), ...style }}>{children}</div>
);
export const Stamp: React.FC<{ t: number; at: number; text: string; color?: string; size?: number; rot?: number }> = ({ t, at, text, color = C.green, size = 90, rot = -8 }) => {
  if (t < at) return null;
  const k = interpolate(t, [at, at + 0.2], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.75, 0) });
  return <div style={{ transform: `rotate(${rot}deg) scale(${2.1 - 1.1 * k})`, opacity: Math.min(1, k * 2), border: `9px solid ${color}`, borderRadius: 18, padding: "2px 26px 8px", color, background: "rgba(0,0,0,.55)", whiteSpace: "nowrap", ...T(size, { color, letterSpacing: 3 }) }}>{text}</div>;
};
/** extruded 3D text (stacked shadows) with gentle Y rotation */
export const Text3D: React.FC<{ text: string; size: number; color?: string; depth?: number; t: number; at: number }> = ({ text, size, color = C.yellow, depth = 14, t, at }) => {
  const k = pop(t, at);
  const ry = Math.sin((t - at) * 0.9) * 10 + (1 - k) * -70;
  const sh = Array.from({ length: depth }, (_, i) => `${i + 1}px ${i + 1}px 0 ${i < depth - 2 ? "#7A2A00" : "#000"}`).join(",");
  return <div style={{ perspective: 1200 }}><div style={{ transform: `rotateY(${ry}deg) rotateX(${Math.sin((t - at) * 0.7) * 6}deg) scale(${0.6 + 0.4 * k})`, opacity: Math.min(1, k * 1.5), ...T(size, { color, letterSpacing: -2, textShadow: `${sh}, 0 ${depth + 10}px 40px rgba(0,0,0,.6)` }) }}>{text}</div></div>;
};
/** glass 3D card that flips in */
export const Card3D: React.FC<{ t: number; at: number; w: number; h: number; children: React.ReactNode; glow?: string; tilt?: number }> = ({ t, at, w, h, children, glow = C.purple, tilt = 0 }) => {
  const k = p(t, at, at + 0.7, OUT);
  const ry = (1 - k) * 80 + Math.sin((t - at) * 1.1) * 6 + tilt;
  const rx = Math.sin((t - at) * 0.9) * 4;
  return (
    <div style={{ perspective: 1400, width: w, height: h }}>
      <div style={{ width: w, height: h, transform: `rotateY(${ry}deg) rotateX(${rx}deg) translateZ(${(1 - k) * -300}px)`, opacity: Math.min(1, k * 1.6), borderRadius: 30, background: "linear-gradient(145deg, rgba(255,255,255,.18), rgba(255,255,255,.05))", border: "2px solid rgba(255,255,255,.35)", boxShadow: `0 30px 70px rgba(0,0,0,.5), 0 0 50px ${glow}66, inset 0 1px 0 rgba(255,255,255,.4)`, backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        {children}
      </div>
    </div>
  );
};
export const Rockstar: React.FC<{ t: number; a: number; b: number; size: number }> = ({ t, a, b, size }) => {
  if (t < a - 0.1 || t > b + 0.4) return null;
  const inK = p(t, a, a + 0.8), outK = p(t, b, b + 0.35, IN);
  const ry = (1 - inK) * -300 + Math.sin((t - a) * 1.6) * 20 + outK * 90;
  const rad = (ry * Math.PI) / 180, cx = Math.cos(rad), sx = Math.sin(rad);
  const sweep = interpolate(t, [a + 0.7, a + 1.6], [-60, 160], CL);
  const mask = { WebkitMaskImage: `url(${staticFile("shadow3/rockstar_yellow.png")})`, WebkitMaskSize: "100% 100%", maskImage: `url(${staticFile("shadow3/rockstar_yellow.png")})`, maskSize: "100% 100%" } as React.CSSProperties;
  return (
    <div style={{ position: "relative", width: size, height: size * 680 / 640, opacity: 1 - outK, transform: `scale(${0.6 + 0.4 * inK}) skewY(${-sx * 8}deg) scaleX(${Math.max(0.04, Math.abs(cx))})`, filter: "drop-shadow(0 20px 40px rgba(0,0,0,.6))" }}>
      {Array.from({ length: 10 }, (_, i) => 9 - i).map((i) => i === 0
        ? <Img key={i} src={staticFile("shadow3/rockstar_yellow.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        : <div key={i} style={{ position: "absolute", inset: 0, transform: `translateX(${(sx * i * 2.2) / Math.max(0.15, Math.abs(cx))}px)`, background: `rgb(${200 - i * 9},${120 - i * 7},10)`, ...mask }} />)}
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(110deg, rgba(255,255,255,0) ${sweep - 18}%, rgba(255,255,255,.75) ${sweep}%, rgba(255,255,255,0) ${sweep + 18}%)`, ...mask }} />
    </div>
  );
};
/** animated neon background: blurred footage + moving gradient blobs + grid floor */
export const NeonBg: React.FC<{ t: number; file: string; from: number; hue: [string, string] }> = ({ t, file, from, hue }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#0b0614" }}>
      <OffthreadVideo src={staticFile(file)} startFrom={Math.round(from * fps)} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.12 + 0.04 * Math.min(1, frame / fps / 10)})`, filter: "blur(14px) brightness(.55) saturate(1.4)" }} />
      <AbsoluteFill style={{ background: `radial-gradient(circle at ${30 + 20 * Math.sin(t * 0.4)}% ${35 + 15 * Math.cos(t * 0.33)}%, ${hue[0]}aa 0%, transparent 45%), radial-gradient(circle at ${70 + 15 * Math.cos(t * 0.37)}% ${65 + 15 * Math.sin(t * 0.29)}%, ${hue[1]}aa 0%, transparent 45%)`, mixBlendMode: "screen" }} />
      <div style={{ position: "absolute", left: "-50%", right: "-50%", bottom: -200, height: 700, transform: "perspective(600px) rotateX(70deg)", backgroundImage: `linear-gradient(${hue[0]}66 2px, transparent 2px), linear-gradient(90deg, ${hue[0]}66 2px, transparent 2px)`, backgroundSize: "80px 80px", backgroundPosition: `0 ${(t * 60) % 80}px`, opacity: 0.5 }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,.6) 100%)" }} />
    </AbsoluteFill>
  );
};

// ---------------- scene components (absolute positions in a 1920x1080 or 1080x1920 frame via props) ----------------
type SP = { t: number; v: boolean }; // v = vertical (shorts)

export const NumbersScene: React.FC<SP & { a: typeof A }> = ({ t, v, a }) => {
  const n = Math.round(interpolate(t, [a.n116 - 0.6, a.n117 + 0.3], [0, 117], CL));
  const ring = p(t, a.n116 - 0.6, a.n117 + 0.3, IO);
  const flip = p(t, a.date, a.date + 0.6, IO);
  const bar = (gb: number, max: number, at: number, label: string, col: string) => {
    const k = p(t, at, at + 1.0, IO);
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <div style={{ ...T(46, { color: col }) }}>{(gb * k).toFixed(1)} GB</div>
        <div style={{ position: "relative", width: 140, height: 360, transformStyle: "preserve-3d", transform: "rotateX(-12deg) rotateY(-24deg)" }}>
          <div style={{ position: "absolute", bottom: 0, width: 140, height: 360 * (gb / max) * k, background: `linear-gradient(180deg, ${col}, ${col}88)`, boxShadow: `0 0 40px ${col}aa`, borderRadius: 10 }} />
          <div style={{ position: "absolute", bottom: 360 * (gb / max) * k - 22, width: 140, height: 44, background: col, filter: "brightness(1.4)", borderRadius: "50%", opacity: k > 0.02 ? 1 : 0 }} />
        </div>
        <Chip bg="rgba(10,8,16,.85)" size={34}>{label}</Chip>
      </div>
    );
  };
  return (
    <Stage w={v ? 1000 : 1800} h={v ? 1300 : 900} style={{ display: "flex", flexDirection: v ? "column" : "row", alignItems: "center", justifyContent: "space-around", perspective: 1500 }}>
      {/* calendar */}
      <div style={{ opacity: p(t, a.upd - 0.2, a.upd + 0.3), transform: `scale(${pop(t, a.upd)})` }}>
        <div style={{ width: 300, borderRadius: 26, overflow: "hidden", boxShadow: "0 30px 60px rgba(0,0,0,.5)" }}>
          <div style={{ background: C.red, padding: "10px 0", textAlign: "center", ...T(42) }}>NOV</div>
          <div style={{ background: "#fff", height: 230, position: "relative", perspective: 800 }}>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...T(170, { color: C.ink }), transform: `rotateX(${(1 - flip) * -90}deg)`, transformOrigin: "top" }}>30</div>
          </div>
        </div>
        <div style={{ marginTop: 16, textAlign: "center" }}><Chip bg={C.purple} size={40}>v1.003</Chip></div>
      </div>
      {/* platforms + 3D bars */}
      <div style={{ display: "flex", gap: 60, alignItems: "flex-end", opacity: p(t, a.ps5 - 0.2, a.ps5 + 0.3) }}>
        {bar(1.18, 2.4, a.ps5gb, "🎮 PS5", C.cyan)}
        {bar(2.34, 2.4, a.xgb, "🎮 XBOX", C.green)}
      </div>
      {/* ring counter */}
      <div style={{ position: "relative", width: 380, height: 380, opacity: p(t, a.count - 0.3, a.count + 0.2), transform: `scale(${0.7 + 0.3 * pop(t, a.count)})` }}>
        <svg width="380" height="380" style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}>
          <circle cx="190" cy="190" r="160" stroke="rgba(255,255,255,.12)" strokeWidth="30" fill="none" />
          <circle cx="190" cy="190" r="160" stroke="url(#rg)" strokeWidth="30" fill="none" strokeLinecap="round" strokeDasharray={1005} strokeDashoffset={1005 * (1 - ring)} />
          <defs><linearGradient id="rg"><stop offset="0" stopColor={C.pink} /><stop offset="1" stopColor={C.orange} /></linearGradient></defs>
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={T(130, { textShadow: STROKE })}>{n}</div>
          <div style={T(40, { color: C.yellow })}>FIXES</div>
        </div>
        {t > a.biggest && <div style={{ position: "absolute", left: -40, right: -40, top: 360, display: "flex", justifyContent: "center" }}><Stamp t={t} at={a.biggest} text="BIGGEST PATCH" color={C.yellow} size={52} rot={-6} /></div>}
      </div>
    </Stage>
  );
};

export const StoryScene: React.FC<SP & { a: typeof A }> = ({ t, v, a }) => {
  const listV = vis(t, a.story - 0.4, a.ch3);
  const glitch = t > a.twice && t < a.restart ? Math.sin(t * 60) * 6 : 0;
  const fixedDup = p(t, a.restart, a.restart + 0.5);
  const lockOpen = p(t, a.fixed2, a.fixed2 + 0.5, BOUNCE);
  const wheelK = p(t, a.ch3, a.ch3 + 0.8);
  const row = (txt: string, i: number, dup = false) => (
    <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, padding: "16px 22px", borderRadius: 16, background: dup ? `rgba(229,36,59,${0.5 * (1 - fixedDup)})` : "rgba(255,255,255,.08)", border: "2px solid rgba(255,255,255,.15)", transform: dup ? `translateX(${glitch}px)` : "none", opacity: dup ? 1 - fixedDup : 1, height: dup ? 90 * (1 - fixedDup) : 90, overflow: "hidden" }}>
      <span style={{ fontSize: 40 }}>{dup ? "⚠️" : "🎯"}</span><span style={T(38)}>{txt}</span>
    </div>
  );
  return (
    <>
      {listV > 0 && (
        <Stage w={v ? 900 : 1000} h={700} style={{ opacity: listV }}>
          <Card3D t={t} at={a.story - 0.3} w={v ? 900 : 1000} h={620} glow={C.pink}>
            <div style={{ width: "86%", display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={T(44, { color: C.yellow })}>📋 MISSIONS</div>
              {row("Chapter 2 · Mission", 0)}
              {row("Chapter 2 · Mission", 1, true)}
              {row("Chapter 3 · Next mission", 2)}
              {t > a.restart && <div style={{ alignSelf: "center", transform: `scale(${pop(t, a.restart)})` }}><Chip bg={C.green} size={44}>🔄 Restart = fixed ✓</Chip></div>}
            </div>
          </Card3D>
        </Stage>
      )}
      {t > a.ch3 - 0.2 && (
        <Stage w={1000} h={900} style={{ opacity: vis(t, a.ch3 - 0.2, 999) }}>
          <div style={{ position: "absolute", left: 500 - 330, top: 120, width: 660, height: 660, borderRadius: "50%", border: "10px solid rgba(255,255,255,.2)", transform: `rotate(${(1 - wheelK) * 180}deg) scale(${0.6 + 0.4 * wheelK})`, background: "radial-gradient(circle, rgba(139,44,245,.25), rgba(0,0,0,0) 70%)" }} />
          {[["jason.jpg", "JASON", 260], ["lucia.jpg", "LUCIA", 740]].map(([src, name, x]) => (
            <div key={name as string} style={{ position: "absolute", left: (x as number) - 150, top: 300, width: 300, height: 300, borderRadius: "50%", overflow: "hidden", border: `8px solid ${name === "JASON" ? C.cyan : C.pink}`, boxShadow: `0 0 40px ${name === "JASON" ? C.cyan : C.pink}`, transform: `scale(${pop(t, a.ch3 + (name === "JASON" ? 0 : 0.3))})` }}>
              <Img src={staticFile(`hl/${src}`)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: `grayscale(${1 - lockOpen})` }} />
            </div>
          ))}
          <div style={{ position: "absolute", left: 500 - 70, top: 380, fontSize: 130, transform: `scale(${1 + 0.15 * (1 - lockOpen)}) rotate(${lockOpen * 15}deg)` }}>{lockOpen > 0.5 ? "🔓" : "🔒"}</div>
          {t > a.tourists && <div style={{ position: "absolute", left: 0, right: 0, top: 150, display: "flex", justifyContent: "center", transform: `scale(${pop(t, a.tourists)})` }}><Chip bg="rgba(10,8,16,.9)" size={42}>after "Missing Tourists"</Chip></div>}
          {t > a.fixed2 && <div style={{ position: "absolute", left: 0, right: 0, top: 690, display: "flex", justifyContent: "center" }}><Stamp t={t} at={a.fixed2} text="SWITCH FIXED" size={70} /></div>}
        </Stage>
      )}
    </>
  );
};

export const WeatherScene: React.FC<SP & { a: typeof A }> = ({ t, v, a }) => {
  const storm = p(t, a.back, a.back + 1.0);
  const stuck = t > a.stuck && t < a.rain;
  const drops = Array.from({ length: 90 }, (_, i) => ({ x: (i * 97) % 1000, s: 0.6 + (i % 5) * 0.15, o: (i * 0.29) % 1 }));
  return (
    <Stage w={v ? 1000 : 1700} h={v ? 1300 : 900}>
      {/* 3D tilted Leonida map */}
      <div style={{ position: "absolute", left: v ? 0 : 350, top: v ? 300 : 120, width: 1000, height: 700, perspective: 1400 }}>
        <div style={{ width: 1000, height: 700, transform: `rotateX(${50 + 4 * Math.sin(t * 0.5)}deg) rotateZ(${-8 + 6 * Math.sin(t * 0.25)}deg)`, transformStyle: "preserve-3d" }}>
          <svg width="1000" height="700" viewBox="0 0 1000 700">
            <defs><linearGradient id="land" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2DD4BF" /><stop offset="1" stopColor="#0E7490" /></linearGradient></defs>
            <rect width="1000" height="700" rx="40" fill="#0b3b5c" />
            <path d="M150 90 L560 90 Q600 92 610 130 L620 200 Q660 240 700 320 Q760 420 780 520 Q790 600 740 650 Q700 680 660 640 Q620 590 600 520 Q560 430 520 380 Q480 330 450 260 Q430 200 380 170 Q300 150 220 160 Q160 160 150 120 Z" fill="url(#land)" stroke="#fff" strokeWidth="6" />
            <path d="M690 600 q20 20 50 18 M720 640 q15 12 34 10" stroke="#fff" strokeWidth="5" fill="none" />
            <path d="M240 520 q30 -20 60 0 q30 20 60 0" stroke="#7DD3FC" strokeWidth="6" fill="none" opacity=".6" />
            <circle cx="740" cy="560" r="12" fill={C.yellow} /><text x="560" y="600" fill="#fff" fontSize="30" fontWeight="900" fontFamily="Montserrat">VICE CITY</text>
          </svg>
          {/* hurricane spiral */}
          <div style={{ position: "absolute", left: 560, top: 300, width: 300, height: 300, transform: `translateZ(80px) rotate(${-t * 140}deg) scale(${storm})`, opacity: storm }}>
            <svg width="300" height="300" viewBox="-150 -150 300 300">{[0, 1, 2].map((k) => <path key={k} d="M0 0 C 60 -10, 110 40, 120 110" transform={`rotate(${k * 120})`} stroke="#fff" strokeWidth="20" fill="none" strokeLinecap="round" opacity=".85" />)}<circle r="22" fill="#fff" /></svg>
          </div>
        </div>
      </div>
      {/* rain */}
      {storm > 0 && drops.map((d, i) => <div key={i} style={{ position: "absolute", left: (v ? 0 : 350) + d.x, top: ((t * 900 * d.s + d.o * 900) % 1000) - 100, width: 3, height: 40, background: "linear-gradient(180deg, rgba(180,220,255,0), rgba(180,220,255,.9))", transform: "rotate(12deg)", opacity: storm * 0.8 }} />)}
      {/* weather widget */}
      <div style={{ position: "absolute", left: v ? 250 : 60, top: v ? 40 : 200, opacity: p(t, a.wnext, a.wnext + 0.4) }}>
        <Card3D t={t} at={a.wnext} w={500} h={260} glow={stuck ? C.red : C.cyan}>
          <div style={T(38, { color: "#cfe" })}>LEONIDA WEATHER</div>
          <div style={{ fontSize: 110, marginTop: 6 }}>{t < a.stuck ? "☀️" : stuck ? (Math.floor(t * 2) % 2 ? "☀️" : "⛅") : t < a.back ? "☀️" : "🌧️🌀"}</div>
        </Card3D>
        {stuck && <div style={{ marginTop: 18, display: "flex", justifyContent: "center" }}><Stamp t={t} at={a.stuck} text="STUCK" color={C.red} size={64} /></div>}
        {t > a.back && <div style={{ marginTop: 18, display: "flex", justifyContent: "center" }}><Stamp t={t} at={a.back} text="STORMS BACK" size={56} /></div>}
      </div>
      {t > a.umbrella && <div style={{ position: "absolute", right: v ? 360 : 80, top: v ? 1050 : 650, fontSize: 160, transform: `scale(${pop(t, a.umbrella)}) rotate(${Math.sin(t * 4) * 8}deg)` }}>☂️</div>}
    </Stage>
  );
};

export const WantedScene: React.FC<SP & { a: typeof A }> = ({ t, v, a }) => {
  const lit = t < a.noreason ? 0 : t < a.updown ? 5 : Math.round(2.5 + 2.5 * Math.sin((t - a.updown) * 6));
  const final = t > a.cops ? 1 : lit;
  const siren = Math.sin(t * 12) > 0;
  return (
    <Stage w={v ? 1000 : 1700} h={v ? 1300 : 900}>
      <AbsoluteFill style={{ background: siren ? "radial-gradient(circle at 15% 20%, rgba(229,36,59,.35), transparent 40%)" : "radial-gradient(circle at 85% 20%, rgba(37,99,235,.35), transparent 40%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: v ? 260 : 120, display: "flex", justifyContent: "center", gap: 26, perspective: 900 }}>
        {Array.from({ length: 5 }, (_, i) => {
          const on = i < final;
          return <div key={i} style={{ fontSize: v ? 150 : 170, transform: `rotateY(${on ? (t * 200 + i * 40) % 360 : 0}deg) scale(${pop(t, a.wsys + i * 0.12)})`, color: on ? C.yellow : "rgba(255,255,255,.2)", textShadow: on ? `0 0 30px ${C.yellow}` : "none" }}>★</div>;
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: v ? 560 : 420, display: "flex", flexDirection: v ? "column" : "row", alignItems: "center", justifyContent: "center", gap: 30 }}>
        {t > a.noreason && <div style={{ transform: `scale(${pop(t, a.noreason)})` }}><Chip bg={C.red} size={50}>❌ stars for no reason</Chip></div>}
        {t > a.witness && <div style={{ position: "relative", transform: `scale(${pop(t, a.witness)})` }}><Chip bg="rgba(10,8,16,.9)" size={50}>👁️ no witnesses</Chip><div style={{ position: "absolute", left: 10, right: 10, top: "50%", height: 8, background: C.red, transform: "rotate(-8deg)" }} /></div>}
        {t > a.updown && t < a.cops && <div style={{ transform: `scale(${pop(t, a.updown)})` }}><Chip bg={C.purple} size={50}>⬆️⬇️ random levels</Chip></div>}
      </div>
      {t > a.cops && <div style={{ position: "absolute", left: 0, right: 0, top: v ? 900 : 640, display: "flex", justifyContent: "center" }}><Stamp t={t} at={a.cops} text="FAIR COPS ✓" size={84} /></div>}
    </Stage>
  );
};

export const BUGS: [string, string, keyof typeof A][] = [["🌀", "Warped across the map", "warp"], ["💦", "Permanently sweaty", "sweat"], ["⬇️", "Sinking into the ground", "sank"], ["🎈", "Floating in the air", "float"], ["🛗", "Trapped in elevators", "trapped"], ["♨️", "Hot tub: no sit prompt", "hottub"]];
const BUG_GRAD = ["#6A11CB,#2575FC", "#00C6FF,#0072FF", "#8E2DE2,#4A00E0", "#F7971E,#FFD200", "#FF416C,#FF4B2B", "#F857A6,#FF5858"];
export const BugsScene: React.FC<SP & { a: typeof A }> = ({ t, v, a }) => {
  const cols = v ? 2 : 3;
  return (
    <Stage w={v ? 960 : 1500} h={v ? 1300 : 820} style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 34, alignContent: "center", justifyItems: "center" }}>
      {BUGS.map(([emo, label, key], i) => {
        const at = a[key];
        const k = pop(t, at);
        const fixed = p(t, a.allfixed + i * 0.08, a.allfixed + i * 0.08 + 0.25);
        const special = key === "sank" ? `translateY(${Math.sin(t * 3) * 12}px)` : key === "float" ? `translateY(${-Math.abs(Math.sin(t * 2)) * 24}px)` : key === "warp" ? `rotate(${t * 200}deg)` : "none";
        return (
          <div key={label} style={{ position: "relative", width: v ? 430 : 440, height: v ? 330 : 340, transform: `translateY(${(1 - k) * 160}px) rotateY(${(1 - k) * 70}deg) scale(${0.7 + 0.3 * k})`, opacity: Math.min(1, k * 1.5) }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: 32, background: `linear-gradient(145deg,${BUG_GRAD[i]})`, boxShadow: "0 30px 60px rgba(0,0,0,.45), inset 0 0 0 6px rgba(255,255,255,.3)", filter: `saturate(${1 - 0.3 * fixed})` }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center", fontSize: 130, transform: special, filter: "drop-shadow(0 12px 18px rgba(0,0,0,.35))" }}>{emo}</div>
            <div style={{ position: "absolute", left: 16, right: 16, bottom: 26, textAlign: "center", ...T(34, { textShadow: "0 3px 0 rgba(0,0,0,.3)" }) }}>{label}</div>
            {fixed > 0 && <div style={{ position: "absolute", right: -16, top: -18, transform: `rotate(12deg) scale(${2 - fixed})`, opacity: fixed, padding: "4px 18px 8px", borderRadius: 12, background: C.green, border: "4px solid #fff", ...T(36, { letterSpacing: 2 }) }}>FIXED</div>}
          </div>
        );
      })}
    </Stage>
  );
};

export const MoneyScene: React.FC<SP & { a: typeof A }> = ({ t, v, a }) => {
  const bal = 12450 + Math.max(0, t - a.grows) * 1850;
  const rot = 18 * Math.sin(t * 0.6) - 18;
  const fps = Math.round(interpolate(t, [a.xboxfps, a.xboxfps + 0.8, a.xboxfps + 1.6], [60, 22, 60], CL));
  const needle = -90 + (fps / 60) * 180;
  const checks: [string, keyof typeof A][] = [["💥 Crashes", "crashes"], ["⬛ Black screens", "black"], ["📱 Phone apps", "apps"], ["💾 Autosave warnings", "autosave"]];
  return (
    <Stage w={v ? 1000 : 1750} h={v ? 1300 : 860}>
      {/* 3D phone */}
      <div style={{ position: "absolute", left: v ? 290 : 60, top: v ? 30 : 60, perspective: 1300, opacity: p(t, a.more, a.more + 0.4) }}>
        <div style={{ width: 400, height: 760, borderRadius: 60, background: "#111", border: "10px solid #2a2a34", boxShadow: "0 40px 80px rgba(0,0,0,.6), 0 0 60px rgba(34,197,94,.35)", transform: `rotateY(${rot}deg) rotateX(6deg) scale(${v ? 0.75 : 1})`, transformOrigin: "top center", overflow: "hidden", padding: 26 }}>
          <div style={{ ...T(40, { color: C.green }), marginTop: 30 }}>BuckMe</div>
          <div style={{ ...T(24, { color: "#9ca3af", fontWeight: 700 }), marginTop: 30 }}>BALANCE</div>
          <div style={T(64)}>${Math.round(bal).toLocaleString("en-US")}</div>
          {t > a.buckme && <div style={{ marginTop: 22, padding: "10px 16px", borderRadius: 16, background: t > a.grows ? "rgba(34,197,94,.2)" : "rgba(229,36,59,.2)", ...T(28, { color: t > a.grows ? C.green : C.red }) }}>{t > a.grows ? "📈 Interest paid ✓" : "⛔ Interest blocked"}</div>}
          <svg width="340" height="200" style={{ marginTop: 30 }}><polyline fill="none" stroke={C.green} strokeWidth="8" points={Array.from({ length: 12 }, (_, i) => `${i * 30},${180 - (t > a.grows ? i * i * 1.2 * Math.min(1, (t - a.grows) / 1.5) : i * 2)}`).join(" ")} /></svg>
        </div>
      </div>
      {/* FPS gauge */}
      <div style={{ position: "absolute", left: v ? 40 : 640, top: v ? 640 : 120, opacity: p(t, a.xboxfps - 0.2, a.xboxfps + 0.3) }}>
        <Card3D t={t} at={a.xboxfps - 0.2} w={480} h={340} glow={C.green}>
          <div style={T(34, { color: C.green })}>XBOX · AFTER RESUME</div>
          <svg width="300" height="170" viewBox="-150 -150 300 170" style={{ marginTop: 10 }}>
            <path d="M -120 0 A 120 120 0 0 1 120 0" stroke="rgba(255,255,255,.2)" strokeWidth="22" fill="none" />
            <path d="M -120 0 A 120 120 0 0 1 120 0" stroke={C.green} strokeWidth="22" fill="none" strokeDasharray="377" strokeDashoffset={377 * (1 - fps / 60)} />
            <line x1="0" y1="0" x2={110 * Math.cos(((needle - 90) * Math.PI) / 180)} y2={110 * Math.sin(((needle - 90) * Math.PI) / 180)} stroke="#fff" strokeWidth="8" strokeLinecap="round" />
          </svg>
          <div style={T(44)}>{fps} FPS</div>
        </Card3D>
      </div>
      {/* checklist */}
      <div style={{ position: "absolute", left: v ? 560 : 1200, top: v ? 640 : 140, display: "flex", flexDirection: "column", gap: 22 }}>
        {checks.map(([txt, key]) => t > A[key] - 0.05 && (
          <div key={txt} style={{ display: "flex", alignItems: "center", gap: 14, transform: `translateX(${(1 - p(t, a[key], a[key] + 0.35)) * 80}px)`, opacity: p(t, a[key], a[key] + 0.25) }}>
            <span style={{ width: 54, height: 54, borderRadius: 14, background: C.green, display: "flex", alignItems: "center", justifyContent: "center", ...T(36) }}>✓</span>
            <span style={T(v ? 32 : 40, { textShadow: STROKE })}>{txt}</span>
          </div>
        ))}
      </div>
    </Stage>
  );
};

export const NextScene: React.FC<SP & { a: typeof A }> = ({ t, v, a }) => {
  const pts: [string, string, number, string][] = [["NOV 19", "🚀 Launch", a.next, C.purple], ["NOV 23", "🩹 Patch 1", a.nov23, C.cyan], ["NOV 30", "🛠️ Update 1.003", a.second, C.green], ["???", "🔮 Next update", a.onway, C.yellow]];
  const line = p(t, a.next, a.onway + 0.5, IO);
  const W2 = v ? 900 : 1600;
  return (
    <Stage w={W2} h={v ? 1300 : 800}>
      {v ? (
        <>
          <div style={{ position: "absolute", left: 160, top: 120, width: 10, height: 1000 * line, background: `linear-gradient(180deg, ${C.purple}, ${C.yellow})`, borderRadius: 5 }} />
          {pts.map(([d, label, at, col], i) => t > at - 0.05 && (
            <div key={d} style={{ position: "absolute", left: 120, top: 120 + i * 300 - 40, display: "flex", alignItems: "center", gap: 30, transform: `scale(${pop(t, at)})`, transformOrigin: "left center" }}>
              <div style={{ width: 90, height: 90, borderRadius: 45, background: col, boxShadow: `0 0 30px ${col}` }} />
              <div><div style={T(54, { color: col })}>{d}</div><Chip bg="rgba(10,8,16,.85)" size={38}>{label}</Chip></div>
            </div>
          ))}
        </>
      ) : (
        <>
          <div style={{ position: "absolute", left: 120, top: 380, width: (W2 - 240) * line, height: 12, background: `linear-gradient(90deg, ${C.purple}, ${C.yellow})`, borderRadius: 6 }} />
          {pts.map(([d, label, at, col], i) => t > at - 0.05 && (
            <div key={d} style={{ position: "absolute", left: 120 + i * ((W2 - 240) / 3) - 150, top: 180, width: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, transform: `scale(${pop(t, at)})` }}>
              <div style={T(56, { color: col })}>{d}</div>
              <div style={{ width: 70, height: 70, borderRadius: 35, background: col, boxShadow: `0 0 30px ${col}`, marginTop: 6 }} />
              <Chip bg="rgba(10,8,16,.85)" size={34}>{label}</Chip>
            </div>
          ))}
          {t > a.roadmap && <div style={{ position: "absolute", left: 0, right: 0, top: 620, display: "flex", justifyContent: "center" }}><Stamp t={t} at={a.roadmap} text="NO ROADMAP YET" color={C.orange} size={64} rot={-4} /></div>}
        </>
      )}
    </Stage>
  );
};

// ---------------- captions ----------------
type Page = { words: [string, number, number][]; start: number; end: number };
export const pagesFor = (ws: [string, number, number][], max: number): Page[] => {
  const out: Page[] = []; let cur: [string, number, number][] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, start: cur[0][1], end: cur[cur.length - 1][2] }); cur = []; };
  for (const w of ws) { if (cur.length && w[1] - cur[cur.length - 1][2] > 0.6) flush(); cur.push(w); if (/[.,!?]$/.test(w[0]) || cur.length >= max) flush(); }
  flush();
  for (let i = 0; i < out.length - 1; i++) out[i].end = Math.min(out[i + 1].start, out[i].end + 0.4);
  return out;
};
export const Captions: React.FC<{ t: number; pages: Page[]; top: number; size: number; side: number; hide?: boolean }> = ({ t, pages, top, size, side, hide }) => {
  if (hide) return null;
  const pg = pages.find((x) => t >= x.start - 0.05 && t < x.end);
  if (!pg) return null;
  const k = p(t, pg.start - 0.05, pg.start + 0.15, BOUNCE);
  return (
    <div style={{ position: "absolute", left: side, right: side, top, transform: `translateY(-50%) scale(${0.88 + 0.12 * k})`, opacity: Math.min(1, k * 2), display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px 14px" }}>
      {pg.words.map(([w, s], i) => {
        const on = t >= s && t < (pg.words[i + 1]?.[1] ?? pg.end);
        return <span key={i} style={{ padding: "2px 14px 6px", borderRadius: 12, background: on ? C.yellow : "transparent", transform: `rotate(${on ? -2 : 0}deg) scale(${on ? 1.06 : 1})`, ...T(size, { textTransform: "uppercase", color: on ? "#000" : "#fff", textShadow: on ? "none" : STROKE }) }}>{w}</span>;
      })}
    </div>
  );
};

// ---------------- long-form only ----------------
const CH_GRAD: [string, string][] = [[C.cyan, C.purple], [C.pink, C.purple], [C.cyan, "#0E7490"], [C.red, "#2563EB"], [C.orange, C.pink], [C.green, "#0E7490"], [C.yellow, C.purple]];
const ChapterCard: React.FC<{ t: number }> = ({ t }) => {
  const i = CHAPTERS.findIndex((x) => t >= x.at - 0.05 && t < x.at + 2.65);
  if (i < 0) return null;
  const c = CHAPTERS[i], k = t - c.at;
  const x = -1920 * (1 - p(k, 0, 0.45, IO)) + 1920 * p(k, 2.15, 2.6, IO);
  const [g1, g2] = CH_GRAD[i];
  return (
    <AbsoluteFill style={{ transform: `translateX(${x}px)`, background: `linear-gradient(120deg, #0a0612 0%, ${g2} 55%, ${g1} 100%)`, alignItems: "center", justifyContent: "center", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ position: "absolute", ...T(560, { color: "rgba(255,255,255,.07)", letterSpacing: -20 }), right: -40, bottom: -120 }}>{c.n}</div>
      <div style={{ ...T(44, { color: "rgba(255,255,255,.85)", letterSpacing: 14 }), opacity: p(k, 0.3, 0.8) }}>CHAPTER {c.n}</div>
      <div style={{ marginTop: 10 }}><Text3D text={c.title.toUpperCase()} size={130} t={t} at={c.at + 0.35} /></div>
    </AbsoluteFill>
  );
};

const Intro: React.FC<{ t: number }> = ({ t }) => {
  if (t > end(0) + 0.3) return null;
  const n = Math.round(interpolate(t, [A.fixed, A.hundred + 0.6], [0, 100], CL));
  const icons: [string, string, number][] = [["🌩️", "Weather", A.weather], ["⭐", "Wanted", A.wanted], ["🛗", "Elevators", A.elev], ["💦", "Sweaty", A.sweaty]];
  return (
    <AbsoluteFill>
      <Stage w={1800} h={900}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 60, display: "flex", justifyContent: "center", opacity: vis(t, 0, A.weather) }}>
          <Text3D text="GTA 6 · UPDATE 1.003" size={130} t={t} at={0.2} />
        </div>
        {t > A.fixed && t < A.weather && <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", ...T(260, { color: C.yellow, textShadow: "0 0 40px rgba(255,212,0,.6), 0 10px 0 #7A2A00" }) }}>{n}+<span style={T(90)}> FIXES</span></div>}
        <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", justifyContent: "center", gap: 40 }}>
          {icons.map(([e, l, at]) => t > at - 0.05 && (
            <div key={l} style={{ transform: `scale(${pop(t, at)}) rotateY(${Math.sin(t * 2) * 15}deg)`, width: 300, height: 320, borderRadius: 36, background: "linear-gradient(145deg, rgba(255,255,255,.2), rgba(255,255,255,.05))", border: "2px solid rgba(255,255,255,.35)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: `0 0 40px ${C.pink}55` }}>
              <div style={{ fontSize: 140 }}>{e}</div><div style={T(40)}>{l}</div>
            </div>
          ))}
        </div>
        {t > A.breakdown && <div style={{ position: "absolute", left: 0, right: 0, top: 650, display: "flex", justifyContent: "center", transform: `scale(${pop(t, A.breakdown)})` }}><Chip bg={C.pink} size={56}>EVERY FIX EXPLAINED 👇</Chip></div>}
      </Stage>
      <div style={{ position: "absolute", right: 140, top: 560 }}><Rockstar t={t} a={A.fixed - 0.3} b={A.weather - 0.3} size={220} /></div>
    </AbsoluteFill>
  );
};

const Outro: React.FC<{ t: number }> = ({ t }) => {
  const s = PIECES[8].at;
  if (t < s - 0.1) return null;
  const fol = A.follow - 0.3;
  const logo = interpolate(t, [fol, fol + 0.6], [0, 1], { ...CL, easing: BOUNCE });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 40 }}>
      {t < fol ? (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30, opacity: vis(t, s, fol) }}>
          <div style={T(90, { textShadow: STROKE })}>Which bug got <span style={{ color: C.yellow }}>YOU?</span></div>
          <div style={{ display: "flex", gap: 24 }}>{["🌀", "💦", "🛗", "⭐", "🌧️"].map((e, i) => <div key={e} style={{ fontSize: 110, transform: `scale(${pop(t, s + 0.3 + i * 0.2)}) translateY(${Math.sin(t * 3 + i) * 10}px)` }}>{e}</div>)}</div>
          <Chip bg={C.pink} size={50}>💬 comment below</Chip>
        </div>
      ) : (
        <>
          <div style={{ width: 320, height: 320, borderRadius: 50, overflow: "hidden", border: `6px solid ${C.yellow}`, boxShadow: `0 0 ${50 + 30 * Math.sin(t * 4)}px rgba(255,212,0,.7)`, transform: `scale(${0.4 + 0.6 * logo}) rotate(${(1 - logo) * -20}deg)`, opacity: Math.min(1, logo * 1.5) }}>
            <Img src={staticFile("hl/logo.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <Text3D text="FOLLOW GTA HIGHEST" size={110} t={t} at={fol + 0.3} />
          <div style={{ transform: `scale(${pop(t, fol + 0.8)})` }}><Chip bg={C.pink} size={50}>DAILY GTA 6 NEWS 🔔</Chip></div>
        </>
      )}
    </AbsoluteFill>
  );
};

// timeline of backgrounds per piece: [file, from, hue]
const BGS: [string, number, [string, string]][] = [[TRAILER, 6, [C.pink, C.purple]], [FOOT, 120, [C.cyan, C.purple]], [TRAILER, 63, [C.pink, C.purple]], [FOOT, 1100, [C.cyan, "#0E7490"]],
  [FOOT, 60, [C.red, "#2563EB"]], [FOOT, 560, [C.orange, C.pink]], [TRAILER, 126, [C.green, "#0E7490"]], [TRAILER, 154, [C.yellow, C.purple]], [FOOT, 1300, [C.pink, C.purple]]];

export const HlUpdate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const pages = React.useMemo(() => pagesFor(WORDS, 5), []);
  const inCard = CHAPTERS.some((c) => t >= c.at - 0.05 && t < c.at + 2.6);
  const scene = (i: number) => t >= PIECES[i].at - 0.8 && t <= end(i) + 0.4;
  const pops = [A.weather, A.wanted, A.elev, A.sweaty, A.breakdown, A.upd, A.ps5, A.xbox, A.count, A.restart, A.ch3, A.tourists, A.wnext, A.umbrella, A.noreason, A.witness, A.updown,
    A.warp, A.sweat, A.sank, A.float, A.trapped, A.hottub, A.more, A.buckme, A.xboxfps, A.crashes, A.black, A.apps, A.autosave, A.next, A.nov23, A.second, A.onway, A.which];
  const SFX: [number, string, number][] = [
    ...CHAPTERS.map((c) => [c.at, "whoosh", 0.12] as [number, string, number]),
    ...CHAPTERS.map((c) => [c.at + 0.4, "impact", 0.06] as [number, string, number]),
    ...pops.map((x) => [x, "pop", 0.07] as [number, string, number]),
    [0.2, "riser", 0.08], [A.fixed - 0.3, "whoosh", 0.08], [A.hundred, "ding", 0.08], [A.date, "tick", 0.12], [A.ps5gb, "riser", 0.05], [A.n116 - 0.6, "riser", 0.06], [A.n117 + 0.3, "ding", 0.08],
    [A.biggest, "impact", 0.1], [A.twice, "glitch", 0.06], [A.fixed2, "impact", 0.09], [A.stuck, "glitch", 0.06], [A.back, "boom", 0.08], [A.cops, "impact", 0.1],
    ...[0, 1, 2, 3, 4, 5].map((i) => [A.allfixed + i * 0.08, "tick", 0.09] as [number, string, number]), [A.grows, "ding", 0.08], [A.roadmap, "impact", 0.08],
    [A.follow - 0.3, "whoosh", 0.08], [A.follow + 0.6, "bell", 0.1],
  ];
  const cardUp = Math.max(0, ...CHAPTERS.map((c) => vis(t, c.at, c.at + 2.6, 0.4)));
  const musicVol = (0.05 + 0.08 * cardUp) * (1 - p(t, HL_DURATION - 3, HL_DURATION));
  return (
    <AbsoluteFill style={{ background: "#07050c" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {PIECES.map((pc, i) => {
        const a = Math.max(0, pc.at - 1.0), b = i + 1 < PIECES.length ? PIECES[i + 1].at : HL_DURATION;
        const [file, from, hue] = BGS[i];
        return <Sequence key={i} from={f(a)} durationInFrames={f(b - a) + 2}><NeonBg t={t} file={file} from={from} hue={hue} /></Sequence>;
      })}
      <Intro t={t} />
      {scene(1) && <NumbersScene t={t} v={false} a={A} />}
      {scene(2) && <StoryScene t={t} v={false} a={A} />}
      {scene(3) && <WeatherScene t={t} v={false} a={A} />}
      {scene(4) && <WantedScene t={t} v={false} a={A} />}
      {scene(5) && <BugsScene t={t} v={false} a={A} />}
      {scene(6) && <MoneyScene t={t} v={false} a={A} />}
      {scene(7) && <><NextScene t={t} v={false} a={A} /><div style={{ position: "absolute", right: 90, top: 90 }}><Rockstar t={t} a={A.roadmap - 0.2} b={A.onway} size={160} /></div></>}
      <Outro t={t} />
      <Captions t={t} pages={pages} top={1000} size={46} side={160} hide={inCard || t > A.follow - 0.4} />
      <ChapterCard t={t} />
      <Img src={staticFile("hl/logo.jpg")} style={{ position: "absolute", left: 40, top: 30, width: 90, height: 90, borderRadius: 18, border: "3px solid #fff", opacity: t > A.follow - 0.5 ? 0 : 0.9 }} />
      {PIECES.map((pc, i) => (
        <Sequence key={`a${i}`} from={f(pc.at)} durationInFrames={f(pc.to - pc.from)}>
          <Audio src={staticFile("hl/vo.wav")} startFrom={f(pc.from)} volume={(fr) => interpolate(fr / fps, [0, 0.03, pc.to - pc.from - 0.05, pc.to - pc.from], [0, 1, 1, 0], CL)} />
        </Sequence>
      ))}
      <Audio src={staticFile("hl/sa.mp3")} volume={() => musicVol} loop />
      {SFX.map(([at, s, v], i) => <Sequence key={`s${i}`} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
