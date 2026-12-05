/**
 * Shadow GTA Plays — Short (1080x1920, 30 fps, ~38 s): "GTA 6 PC cracks are fake — don't download".
 * NEW EDIT STYLE (owner, Dec 2026): gameplay stays full-screen and clean — ONLY a colour grade,
 * no blur, no purple wash. All motion graphics are small pop-ups ON TOP of the gameplay
 * (pop, slide-up, flash-in/out, 3D zoom), inside the safe zone. Logos when a brand is spoken
 * (Rockstar 3D, PlayStation, Xbox, Cyberleek image); security firms are text only.
 * Mike VO, purple/white captions, NO music (Shorts rule), quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { PC_WORDS } from "./pcCrackWords";

export const PC_DURATION = 38.4;
const W = 1080, H = 1920;
const C = { purple: "#8B2CF5", purple2: "#B56CFF", red: "#E5243B", green: "#22C55E", yellow: "#FFD400", ink: "#0E0A16" };
const FONT = "'MontserratV', 'Montserrat', sans-serif";
const fontCSS = `@font-face { font-family: 'MontserratV'; src: url('${staticFile("fonts/Montserrat-Variable.ttf")}') format('truetype'); font-weight: 100 900; font-display: block; }`;
const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const OUT = Easing.bezier(0.22, 1, 0.36, 1);
const IN = Easing.bezier(0.64, 0, 0.78, 0);
const BOUNCE = Easing.bezier(0.34, 1.56, 0.64, 1);
const p = (t: number, a: number, b: number, e = OUT) => interpolate(t, [a, b], [0, 1], { ...CL, easing: e });
const pop = (t: number, a: number) => interpolate(t, [a, a + 0.4], [0, 1], { ...CL, easing: BOUNCE });
const vis = (t: number, a: number, b: number, d = 0.25) => Math.min(p(t, a, a + d), 1 - p(t, b - d, b, IN));
const T = (size: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.05, color: "#fff", ...extra });
const STROKE = "0 4px 0 #000, 0 0 3px #000, 0 6px 22px rgba(0,0,0,.85)";
const SHADOW = "0 24px 50px rgba(0,0,0,.55)";

// ---------- gameplay: full screen, colour graded only ----------
type Shot = { at: number; file: string; src: number; fx: number; srcW: number; srcH: number };
const F = (at: number, src: number, fx = 0.5): Shot => ({ at, file: "mapdoc/foot.mp4", src, fx, srcW: 1280, srcH: 720 });
const TR = (at: number, src: number, fx = 0.5): Shot => ({ at, file: "shadow6/trailer.mp4", src, fx, srcW: 1280, srcH: 576 });
const SHOTS: Shot[] = [TR(0, 62.9, 0.4), F(3.9, 95, 0.5), F(5.4, 520, 0.5), F(8.0, 185, 0.5), F(11.2, 330, 0.5), F(13.6, 250, 0.5), F(15.5, 405, 0.38), F(18.0, 470, 0.5), F(23.4, 600, 0.38), F(28.0, 32, 0.36), F(31.8, 905, 0.5), F(34.0, 1090, 0.45)];
const Gameplay: React.FC<{ s: Shot; dur: number }> = ({ s, dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = frame / fps;
  const sc = (H / s.srcH) * (1.03 + 0.04 * (k / dur)) * (1 + 0.04 * (1 - p(k, 0, 0.25)));
  const w = s.srcW * sc, h = s.srcH * sc;
  const left = Math.min(0, Math.max(W - w, W / 2 - s.fx * w));
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <OffthreadVideo src={staticFile(s.file)} startFrom={Math.round(s.src * fps)} muted
        style={{ position: "absolute", left, top: (H - h) / 2, width: w, height: h, maxWidth: "none", filter: "contrast(1.14) saturate(1.32) brightness(1.04) sepia(.06)" }} />
      {/* subtle cinematic grade: warm highlights / cool shadows + light vignette (no blur, no colour wash) */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(255,170,90,.06), rgba(0,0,0,0) 40%, rgba(20,60,120,.08))", mixBlendMode: "soft-light" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,.35) 100%)" }} />
    </AbsoluteFill>
  );
};

// ---------- pop-up pieces ----------
const PopBox: React.FC<{ t: number; a: number; b: number; y: number; children: React.ReactNode; mode?: "pop" | "up" | "zoom3d" | "flash" }> = ({ t, a, b, y, children, mode = "pop" }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = pop(t, a);
  const tr = mode === "up" ? `translateY(${(1 - p(t, a, a + 0.35)) * 160}px)` : mode === "zoom3d" ? `perspective(900px) rotateY(${(1 - k) * 70 + Math.sin((t - a) * 2) * 8}deg) scale(${0.3 + 0.7 * k})` : mode === "flash" ? `scale(${1.25 - 0.25 * p(t, a, a + 0.2)})` : `scale(${0.6 + 0.4 * k})`;
  const flash = mode === "flash" ? 1 - p(t, a, a + 0.25) : 0;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v, transform: `translateY(-50%) ${tr}`, filter: flash ? `brightness(${1 + flash * 1.5})` : undefined }}>{children}</div>
  );
};
const Pill: React.FC<{ children: React.ReactNode; bg?: string; color?: string; size?: number }> = ({ children, bg = C.purple, color = "#fff", size = 54 }) => (
  <div style={{ padding: "12px 30px 16px", borderRadius: 22, background: bg, boxShadow: SHADOW, whiteSpace: "nowrap", textAlign: "center", ...T(size, { color }) }}>{children}</div>
);
const Stamp: React.FC<{ t: number; at: number; b: number; y: number; text: string; color?: string; size?: number }> = ({ t, at, b, y, text, color = C.red, size = 96 }) => {
  if (t < at || t > b + 0.2) return null;
  const k = interpolate(t, [at, at + 0.18], [0, 1], { ...CL, easing: Easing.bezier(0.5, 0, 0.75, 0) });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: Math.min(1, k * 2) * (1 - p(t, b - 0.2, b, IN)) }}>
      <div style={{ transform: `translateY(-50%) rotate(-7deg) scale(${2.1 - 1.1 * k})`, border: `10px solid ${color}`, borderRadius: 20, padding: "4px 28px 10px", color, background: "rgba(0,0,0,.55)", whiteSpace: "nowrap", ...T(size, { color, letterSpacing: 3 }) }}>{text}</div>
    </div>
  );
};
const LogoTile: React.FC<{ src: string; size?: number; bg?: string; radius?: number; pad?: number }> = ({ src, size = 300, bg = "#fff", radius = 40, pad = 30 }) => (
  <div style={{ width: size, height: size, borderRadius: radius, background: bg, padding: pad, boxShadow: `${SHADOW}, 0 0 0 6px rgba(255,255,255,.9)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <Img src={staticFile(src)} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
  </div>
);
const Rockstar3D: React.FC<{ t: number; a: number; b: number; size: number }> = ({ t, a, b, size }) => {
  if (t < a - 0.1 || t > b + 0.3) return null;
  const inK = p(t, a, a + 0.7), outK = p(t, b - 0.25, b, IN);
  const ry = (1 - inK) * -300 + Math.sin((t - a) * 1.6) * 20;
  const rad = (ry * Math.PI) / 180, cx = Math.cos(rad), sx = Math.sin(rad);
  const mask = { WebkitMaskImage: `url(${staticFile("shadow3/rockstar_yellow.png")})`, WebkitMaskSize: "100% 100%", maskImage: `url(${staticFile("shadow3/rockstar_yellow.png")})`, maskSize: "100% 100%" } as React.CSSProperties;
  return (
    <div style={{ position: "relative", width: size, height: size * 680 / 640, opacity: 1 - outK, transform: `scale(${(0.5 + 0.5 * inK) * (1 + 0.3 * outK)}) skewY(${-sx * 8}deg) scaleX(${Math.max(0.04, Math.abs(cx))})`, filter: "drop-shadow(0 20px 40px rgba(0,0,0,.6))" }}>
      {Array.from({ length: 10 }, (_, i) => 9 - i).map((i) => i === 0
        ? <Img key={i} src={staticFile("shadow3/rockstar_yellow.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        : <div key={i} style={{ position: "absolute", inset: 0, transform: `translateX(${(sx * i * 2.2) / Math.max(0.15, Math.abs(cx))}px)`, background: `rgb(${200 - i * 9},${120 - i * 7},10)`, ...mask }} />)}
    </div>
  );
};
/** circular logo: pops in, spins (3D Y flip + slow turn), then slides down and fades out */
const CircleLogo: React.FC<{ t: number; a: number; b: number; src: string; size: number; x: number; y: number; bg?: string; ring?: string; pad?: number; cover?: boolean }> = ({ t, a, b, src, size, x, y, bg = "#fff", ring = "#fff", pad = 0.16, cover = false }) => {
  if (t < a - 0.05 || t > b + 0.05) return null;
  // calm: soft pop in, hold, gently tilt left then right, then slide down
  const k = interpolate(t, [a, a + 0.5], [0, 1], { ...CL, easing: Easing.bezier(0.3, 1.25, 0.5, 1) });
  const outK = p(t, b - 0.5, b, IN);
  const holdA = a + 0.5, holdB = b - 0.5;
  const tilt = holdB - holdA > 0.3 ? interpolate(t, [holdA, holdA + (holdB - holdA) * 0.45, holdB], [0, -7, 6], { ...CL, easing: Easing.bezier(0.45, 0, 0.55, 1) }) : 0;
  const spin = 0;
  const wob = tilt;
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, perspective: 900, opacity: Math.min(1, k * 1.4) * (1 - outK) }}>
      <div style={{ width: size, height: size, transform: `translateY(${outK * 380}px) scale(${0.5 + 0.5 * k}) rotateY(${spin}deg) rotateZ(${wob}deg)` }}>
        <div style={{ width: size, height: size, borderRadius: "50%", overflow: "hidden", background: bg, boxShadow: `0 0 0 ${Math.round(size * 0.035)}px ${ring}, 0 0 ${size * 0.25}px ${ring}aa, ${SHADOW}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Img src={staticFile(src)} style={cover ? { width: "100%", height: "100%", objectFit: "cover" } : { width: `${100 - pad * 200}%`, height: `${100 - pad * 200}%`, objectFit: "contain" }} />
        </div>
      </div>
    </div>
  );
};
/** fake download window */
const DlWin: React.FC<{ t: number; a: number; name: string; x: number; y: number; rot: number }> = ({ t, a, name, x, y, rot }) => {
  if (t < a) return null;
  const k = pop(t, a);
  const prog = Math.min(1, (t - a) / 1.4);
  const jit = Math.floor(t * 20) % 7 === 0 ? 6 : 0;
  return (
    <div style={{ position: "absolute", left: x + jit, top: y, width: 620, transform: `rotate(${rot}deg) scale(${0.5 + 0.5 * k})`, opacity: Math.min(1, k * 1.5) * (1 - p(t, 11.0, 11.2, IN)), borderRadius: 18, overflow: "hidden", boxShadow: SHADOW, background: "#f3f4f6" }}>
      <div style={{ background: "#1f2937", padding: "10px 16px", display: "flex", gap: 8, alignItems: "center" }}>
        {["#ef4444", "#f59e0b", "#22c55e"].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}
        <span style={{ marginLeft: 12, ...T(22, { color: "#d1d5db", fontWeight: 700 }) }}>free-gta6-pc-crack.xyz</span>
      </div>
      <div style={{ padding: "16px 20px" }}>
        <div style={T(30, { color: "#111" })}>⬇️ {name}</div>
        <div style={{ marginTop: 12, height: 18, borderRadius: 9, background: "#d1d5db", overflow: "hidden" }}><div style={{ width: `${prog * 100}%`, height: "100%", background: C.red }} /></div>
      </div>
    </div>
  );
};

// ---------- captions (purple/white, ~75 %) ----------
type Page = { words: [string, number, number][]; start: number; end: number };
const PAGES: Page[] = (() => {
  const out: Page[] = []; let cur: [string, number, number][] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, start: cur[0][1], end: cur[cur.length - 1][2] }); cur = []; };
  for (const w of PC_WORDS) { if (cur.length && w[1] - cur[cur.length - 1][2] > 0.6) flush(); cur.push(w); if (/[.,!?]$/.test(w[0]) || cur.length >= 3) flush(); }
  flush();
  for (let i = 0; i < out.length - 1; i++) out[i].end = Math.min(out[i + 1].start, out[i].end + 0.4);
  return out;
})();
const Captions: React.FC<{ t: number }> = ({ t }) => {
  const pg = PAGES.find((x) => t >= x.start - 0.05 && t < x.end);
  if (!pg || t > 33.95) return null;
  const k = p(t, pg.start - 0.05, pg.start + 0.15, BOUNCE);
  return (
    <div style={{ position: "absolute", left: 150, right: 150, top: 1480, transform: `translateY(-50%) scale(${0.85 + 0.15 * k})`, opacity: Math.min(1, k * 2), display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px 14px" }}>
      {pg.words.map(([w, s], i) => {
        const on = t >= s && t < (pg.words[i + 1]?.[1] ?? pg.end);
        return <span key={i} style={{ padding: "2px 14px 6px", borderRadius: 16, background: on ? C.purple : "transparent", boxShadow: on ? "0 6px 0 #4A0F99" : "none", transform: `scale(${on ? 1.08 : 1})`, ...T(70, { textTransform: "uppercase", textShadow: on ? "none" : STROKE }) }}>{w.replace("...", "")}</span>;
      })}
    </div>
  );
};

export const ShadowPcCrack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 34.08, tapT = 35.6;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.3, "pop", 0.08], [1.2, "pop", 0.08], [4.08, "impact", 0.1], [5.84, "whoosh", 0.08], [7.0, "pop", 0.07],
    [8.0, "glitch", 0.06], [8.5, "pop", 0.06], [9.1, "pop", 0.06], [9.6, "pop", 0.06], [10.1, "impact", 0.08],
    [11.28, "whoosh", 0.08], [13.64, "pop", 0.08], [14.72, "pop", 0.08], [16.16, "impact", 0.1],
    [19.12, "pop", 0.07], [19.88, "pop", 0.07], [20.48, "pop", 0.07], [22.72, "glitch", 0.07],
    [24.88, "pop", 0.07], [26.04, "pop", 0.07], [26.96, "pop", 0.07], [28.32, "pop", 0.07], [31.04, "impact", 0.1], [32.44, "ding", 0.07],
    [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : PC_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}

      {/* 0-3.9 hook */}
      <PopBox t={t} a={0.25} b={3.85} y={1080} mode="zoom3d"><div style={{ display: "flex", alignItems: "center", gap: 22 }}><div style={{ fontSize: 130, filter: "drop-shadow(0 12px 20px rgba(0,0,0,.6))" }}>💻</div><div style={T(110, { textShadow: STROKE })}>GTA 6<br /><span style={{ color: C.yellow }}>ON PC?</span></div></div></PopBox>
      <PopBox t={t} a={2.6} b={3.85} y={1290} mode="up"><Pill bg={C.red} size={56}>🏴‍☠️ CRACK WEBSITES</Pill></PopBox>
      {/* 3.9-5.4 don't download */}
      <Stamp t={t} at={4.08} b={5.4} y={1200} text="DON'T DOWNLOAD!" size={70} />
      {/* 5.4-8.0 Cyberleek */}
      <CircleLogo t={t} a={5.84} b={7.95} src="pccrack/cyberleek_c.jpg" size={440} x={W / 2} y={600} bg="#000" ring="#2563eb" cover />
      <PopBox t={t} a={6.0} b={7.95} y={880} mode="up"><Pill bg="#1d4ed8" size={50}>CYBERLEEK</Pill></PopBox>
      <CircleLogo t={t} a={6.96} b={7.95} src="pccrack/xbox.png" size={130} x={W / 2 - 170} y={1010} bg="#107C10" ring="#7CFC8A" pad={0} cover />
      <PopBox t={t} a={7.1} b={7.95} y={1010} mode="up"><div style={{ marginLeft: 150 }}><Pill bg="rgba(10,8,16,.9)" size={44}>files leaked</Pill></div></PopBox>
      {/* 8.0-11.2 fake downloads */}
      <DlWin t={t} a={8.0} name="GTA6_PC_Crack.exe" x={150} y={420} rot={-4} />
      <DlWin t={t} a={8.5} name="GTA6_FULL_Repack.zip" x={300} y={640} rot={3} />
      <DlWin t={t} a={9.1} name="GTA6_Setup_FREE.exe" x={180} y={860} rot={-2} />
      <DlWin t={t} a={9.6} name="GTA6_PS5_Emulator.exe" x={280} y={1080} rot={4} />
      <PopBox t={t} a={10.1} b={11.15} y={300} mode="flash"><Pill bg={C.red} size={64}>💥 EXPLODED</Pill></PopBox>
      {/* 11.2-15.5 only on PS5 & Xbox */}
      <CircleLogo t={t} a={11.28} b={13.6} src="shadow3/rockstar_yellow.png" size={300} x={W / 2} y={720} bg="#FCAF17" ring="#FFE680" pad={0.13} />
      <CircleLogo t={t} a={13.64} b={15.45} src="pccrack/ps.png" size={280} x={W / 2 - 170} y={880} bg="#fff" ring="#2563eb" pad={0.14} />
      <CircleLogo t={t} a={14.72} b={15.45} src="pccrack/xbox.png" size={280} x={W / 2 + 170} y={880} bg="#107C10" ring="#7CFC8A" pad={0} cover />
      <PopBox t={t} a={13.9} b={15.45} y={1110} mode="up"><Pill bg="rgba(10,8,16,.9)" size={46}>✅ ONLY OFFICIAL PLATFORMS</Pill></PopBox>
      {/* 15.5-18 no PC */}
      <PopBox t={t} a={15.6} b={17.95} y={560} mode="zoom3d"><div style={{ position: "relative", fontSize: 260, filter: "drop-shadow(0 16px 26px rgba(0,0,0,.6))" }}>🖥️<div style={{ position: "absolute", left: "8%", right: "8%", top: "48%", height: 26, background: C.red, borderRadius: 13, transform: `rotate(-35deg) scaleX(${p(t, 16.16, 16.4)})`, boxShadow: "0 0 0 6px #fff" }} /></div></PopBox>
      <Stamp t={t} at={16.16} b={17.95} y={900} text="NO PC VERSION" size={70} />
      {/* 18-23.4 security experts */}
      <PopBox t={t} a={18.1} b={23.35} y={420} mode="up"><Pill bg="rgba(10,8,16,.9)" size={46}>🛡️ SECURITY EXPERTS</Pill></PopBox>
      <PopBox t={t} a={19.12} b={23.35} y={600} mode="pop"><Pill bg="#C01818" size={64}>McAfee</Pill></PopBox>
      <PopBox t={t} a={19.88} b={23.35} y={740} mode="pop"><Pill bg="#0F172A" size={64}>ESET</Pill></PopBox>
      <PopBox t={t} a={20.48} b={23.35} y={880} mode="pop"><Pill bg="#E11D48" size={64}>Bitdefender</Pill></PopBox>
      <Stamp t={t} at={22.72} b={23.35} y={1080} text="⚠ MALWARE" size={80} />
      {/* 23.4-28 what they steal */}
      <PopBox t={t} a={23.44} b={27.95} y={430} mode="zoom3d"><div style={{ fontSize: 180, filter: "drop-shadow(0 14px 24px rgba(0,0,0,.6))", transform: `rotate(${Math.sin(t * 6) * 6}deg)` }}>🦹</div></PopBox>
      <PopBox t={t} a={23.9} b={27.95} y={620} mode="up"><Pill bg={C.red} size={48}>PASSWORD STEALERS</Pill></PopBox>
      {([["🔑", "Logins", 24.88, 160], ["🎮", "Gaming accounts", 26.04, 0], ["💰", "Crypto wallets", 26.96, -160]] as [string, string, number, number][]).map(([e, l, a, dx], i) => {
        if (t < a) return null;
        const k = pop(t, a);
        return <div key={l} style={{ position: "absolute", left: W / 2 - 200 + dx, top: 820 + i * 150, width: 400, display: "flex", justifyContent: "center", transform: `scale(${0.6 + 0.4 * k}) translateY(${-Math.max(0, t - a - 1.5) * 120}px)`, opacity: Math.min(1, k * 1.5) * (1 - p(t, 27.6, 27.95, IN)) }}><Pill bg="rgba(10,8,16,.9)" size={46}>{e} {l}</Pill></div>;
      })}
      {/* 28-31.8 antivirus trap */}
      <PopBox t={t} a={28.32} b={31.75} y={620} mode="zoom3d">
        <div style={{ width: 760, borderRadius: 20, overflow: "hidden", background: "#f3f4f6", boxShadow: SHADOW }}>
          <div style={{ background: "#1f2937", padding: "12px 18px", ...T(26, { color: "#d1d5db", fontWeight: 700 }) }}>GTA6_Setup.exe</div>
          <div style={{ padding: "26px 28px" }}>
            <div style={T(40, { color: "#111", lineHeight: 1.2 })}>⚠️ Please turn OFF your antivirus to continue installation</div>
            <div style={{ marginTop: 22, display: "flex", gap: 18, justifyContent: "flex-end" }}><div style={{ padding: "10px 26px", borderRadius: 12, background: "#d1d5db", ...T(28, { color: "#111" }) }}>Cancel</div><div style={{ padding: "10px 26px", borderRadius: 12, background: "#2563eb", ...T(28) }}>Disable</div></div>
          </div>
        </div>
      </PopBox>
      <Stamp t={t} at={31.04} b={31.8} y={940} text="IT'S A TRAP" size={84} />
      {/* 31.8-34 wait */}
      <PopBox t={t} a={31.9} b={34.0} y={600} mode="up"><Pill bg={C.green} size={50}>⏳ WAIT FOR THE<br />REAL PC RELEASE</Pill></PopBox>
      {/* 34+ subscribe (small card on top of gameplay, no full-screen wash) */}
      {t > subAt - 0.1 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", flexDirection: "column", alignItems: "center", gap: 30, opacity: p(t, subAt - 0.1, subAt + 0.2) }}>
          <div style={{ width: 300, height: 300, borderRadius: 40, overflow: "hidden", border: `5px solid ${C.purple2}`, boxShadow: `0 0 ${40 + 20 * Math.sin(t * 4)}px rgba(181,108,255,.8), ${SHADOW}`, transform: `scale(${pop(t, subAt)}) rotate(${(1 - pop(t, subAt)) * -20}deg)` }}>
            <Img src={staticFile("shadow2/logo.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20, transform: `scale(${pop(t, subAt + 0.4)})` }}>
            <div style={{ padding: "22px 54px", borderRadius: 60, background: t >= tapT ? "#2A2A30" : "#FF0033", boxShadow: SHADOW, ...T(48) }}>{t >= tapT ? "Subscribed ✓" : "Subscribe"}</div>
            <div style={{ fontSize: 70, opacity: t >= tapT ? 1 : 0, transform: `rotate(${Math.sin(Math.max(0, t - tapT) * 22) * 18 * (1 - p(t, tapT, tapT + 0.8))}deg)` }}>🔔</div>
          </div>
          <div style={{ padding: "10px 26px", borderRadius: 18, background: "rgba(10,8,16,.85)", ...T(44) }}>Shadow GTA Plays</div>
        </div>
      )}
      <Captions t={t} />
      <Audio src={staticFile("pccrack/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
