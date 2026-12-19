/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): actors didn't know they were filming GTA 6 (Cal Hampton's voice actor interview).
 * Pictures = the owner's own: Cal Hampton official art + Bobby Moynihan photo (lightly graded).
 * New bits: snapping clapperboard hook, actor ↔ character split with "VOICE OF" link, redaction-bar "TOP SECRET",
 * film strip sliding into a vault that locks, YES/NO poll outro.
 * Mike VO (1.0x), NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BTS_WORDS } from "./shadowBtsWords";
import { BG_SOFT, BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, IN, Poll, SHADOW, Stamp, Subscribe, T, TR, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const BTS_DURATION = 37.2;
const SRC: ["f" | "t", number][] = [["t", 124], ["f", 312.5], ["t", 92], ["f", 196.5], ["t", 42], ["f", 470.5], ["t", 18], ["f", 268.5], ["f", 548.5], ["f", 90.5], ["f", 400.5]];
const SHOTS = SRC.map(([k, s], i) => (k === "t" ? TR : F)(i * 3.5, s));
const PAGES = makePages(BTS_WORDS);
const S1 = 5.76, S2 = 16.88, S3 = 19.68, S4 = 29.68;

/** clapperboard that snaps shut */
const Clapper: React.FC<{ t: number; a: number; clap: number; b: number }> = ({ t, a, clap, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const open = t < clap ? 15 + Math.sin(t * 5) * 3 : 15 * (1 - p(t, clap, clap + 0.12, IN));
  const shake = t > clap && t < clap + 0.3 ? Math.sin((t - clap) * 90) * 10 : 0;
  const k = pop(t, a);
  const stripes = (dark: boolean) => <div style={{ position: "absolute", inset: 0, background: `repeating-linear-gradient(120deg, ${dark ? "#111" : "#fff"} 0 50px, ${dark ? "#fff" : "#111"} 50px 100px)` }} />;
  const rev = t >= clap;
  return (
    <div style={{ position: "absolute", left: 540 - 330, top: 700, width: 660, opacity: v, transform: `translateX(${shake}px) scale(${k}) rotate(${-4 + (1 - k) * -20}deg)` }}>
      <div style={{ position: "relative", height: 90, transformOrigin: "0% 100%", transform: `rotate(${-open}deg)`, borderRadius: 10, overflow: "hidden", border: "5px solid #fff" }}>{stripes(true)}</div>
      <div style={{ position: "relative", height: 70, borderRadius: 6, overflow: "hidden", border: "5px solid #fff", marginTop: 6 }}>{stripes(false)}</div>
      <div style={{ background: "#16141c", border: "5px solid #fff", borderTop: "none", borderRadius: "0 0 16px 16px", padding: "24px 30px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, boxShadow: SHADOW }}>
        {[["PROD.", rev ? "GTA 6" : "???"], ["ROLE", "MINOR"], ["SCENE", "1"], ["TAKE", "1"]].map(([l, v2], i) => (
          <div key={i} style={{ borderBottom: "3px solid rgba(255,255,255,.4)", paddingBottom: 6 }}>
            <div style={T(24, { color: "rgba(255,255,255,.6)", letterSpacing: 3 })}>{l}</div>
            <div style={T(i === 0 ? 64 : 48, { color: i === 0 && rev ? C.yellow : "#fff", textShadow: i === 0 && rev ? `0 0 24px ${C.yellow}` : undefined })}>{v2}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

/** photo card with a coloured frame, slides in from a side */
const Pic: React.FC<{ t: number; a: number; b: number; src: string; x: number; y: number; w: number; ratio: number; from: number; accent: string; label: string; rot: number }> = ({ t, a, b, src, x, y, w, ratio, from, accent, label, rot }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const k = p(t, a, a + 0.55, BOUNCE);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: v, transform: `translateX(${(1 - k) * from}px) rotate(${rot * k + Math.sin((t - a) * 1.4) * 1.5}deg) translateY(${Math.sin((t - a) * 2) * 6}px)` }}>
      <div style={{ width: w, height: w / ratio, borderRadius: 24, overflow: "hidden", boxShadow: `0 0 0 6px #fff, 0 0 30px ${accent}, ${SHADOW}` }}><Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.03 + 0.05 * p(t, a, b, (z) => z)})` }} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: -32, display: "flex", justifyContent: "center", transform: `scale(${pop(t, a + 0.35)})` }}>
        <div style={{ padding: "8px 20px 12px", borderRadius: 14, background: accent, whiteSpace: "nowrap", ...T(34) }}>{label}</div>
      </div>
    </div>
  );
};

/** redaction bars slam over "files" */
const Redact: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const lines = ["PROJECT: ██████", "CAST: ███ ████", "LOCATION: ██████", "RELEASE: ███"];
  return (
    <div style={{ position: "absolute", left: 160, right: 160, top: 560, padding: "40px 44px", borderRadius: 18, background: "#EFE8D6", boxShadow: SHADOW, opacity: v, transform: `rotate(-2deg) scale(${pop(t, a)})` }}>
      <div style={T(34, { color: "#7a6a4a", letterSpacing: 4, marginBottom: 20 })}>📁 CONFIDENTIAL</div>
      {lines.map((l, i) => {
        const k = p(t, a + 0.3 + i * 0.25, a + 0.5 + i * 0.25);
        const [lab] = l.split(":");
        return (
          <div key={i} style={{ position: "relative", height: 70, display: "flex", alignItems: "center", ...T(40, { color: "#2a2418" }) }}>
            {lab}:
            <div style={{ position: "absolute", left: 300, top: 14, height: 44, width: `${k * 52}%`, background: "#111", borderRadius: 4 }} />
          </div>
        );
      })}
    </div>
  );
};

/** film strip slides into a vault, door swings shut and locks */
const Vault: React.FC<{ t: number; a: number; close: number; b: number }> = ({ t, a, close, b }) => {
  const v = vis(t, a, b);
  if (v <= 0) return null;
  const film = p(t, a + 0.3, close - 0.2);
  const door = p(t, close, close + 0.5, BOUNCE);
  const spin = p(t, close + 0.5, close + 1.2) * 270;
  const locked = t > close + 1.2;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 560, height: 560, opacity: v }}>
      {/* vault body */}
      <div style={{ position: "absolute", left: 540 - 250, top: 20, width: 500, height: 500, borderRadius: 40, background: "linear-gradient(145deg, #4a4f5a, #1f232b)", border: "8px solid #9aa3b2", boxShadow: SHADOW, transform: `scale(${pop(t, a)})` }}>
        <div style={{ position: "absolute", inset: 40, borderRadius: "50%", background: "#0b0d12", border: "6px solid #2c313b" }} />
      </div>
      {/* film strip */}
      <div style={{ position: "absolute", top: 210, left: 1080 - film * 820, width: 620, height: 130, background: "#111", borderTop: "14px dotted #eee", borderBottom: "14px dotted #eee", display: "flex", gap: 10, padding: "10px 10px", opacity: 1 - p(t, close - 0.3, close), boxShadow: SHADOW }}>
        {["GTA 5", "BTS", "🎬", "🎥"].map((s, i) => <div key={i} style={{ flex: 1, borderRadius: 6, background: "linear-gradient(135deg, #3a2f55, #b5426c)", display: "flex", alignItems: "center", justifyContent: "center", ...T(30) }}>{s}</div>)}
      </div>
      {/* door */}
      <div style={{ position: "absolute", left: 540 - 220, top: 60, width: 440, height: 440, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #c9d0dc, #6b7383)", border: "10px solid #3a404c", boxShadow: `inset 0 0 30px rgba(0,0,0,.5), ${SHADOW}`, transformOrigin: "100% 50%", transform: `perspective(1200px) rotateY(${(1 - door) * 100}deg)`, opacity: t < close ? 0 : 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 200, height: 200, borderRadius: "50%", border: "14px solid #3a404c", transform: `rotate(${spin}deg)`, position: "relative" }}>
          {[0, 60, 120].map((d) => <div key={d} style={{ position: "absolute", left: "50%", top: "50%", width: 260, height: 18, marginLeft: -130, marginTop: -9, background: "#3a404c", borderRadius: 9, transform: `rotate(${d}deg)` }} />)}
        </div>
        {locked && <div style={{ position: "absolute", fontSize: 110, transform: `scale(${pop(t, close + 1.2)})` }}>🔒</div>}
      </div>
    </div>
  );
};

export const ShadowBts: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.round(x * fps);
  const stop = 34.15, subAt = 34.25, tapT = 35.5;
  const CLAP = 4.0, CLOSE = 25.2;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((x) => [x.at - 0.08, "whoosh", 0.06] as [number, string, number]),
    [0.2, "pop", 0.08], [CLAP, "impact", 0.12], [CLAP + 0.4, "ding", 0.07],
    [6.88, "swish_short", 0.08], [8.4, "swish_short", 0.08], [9.0, "ding", 0.06], [12.24, "boom", 0.08], [15.1, "impact", 0.1],
    [S2, "glitch", 0.06], [S2 + 0.3, "tick", 0.1], [S2 + 0.55, "tick", 0.1], [S2 + 0.8, "tick", 0.1], [S2 + 1.05, "tick", 0.1],
    [S3, "riser", 0.05], [CLOSE, "boom", 0.1], [CLOSE + 1.2, "impact", 0.1],
    [S4, "pop", 0.08], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((x, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : BTS_DURATION;
        return <Sequence key={i} from={f(x.at)} durationInFrames={f(e - x.at) + 1}><Gameplay s={x} dur={e - x.at} grade={BG_SOFT} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((x) => x.at)} />

      {/* hook */}
      <Title t={t} at={0.1} b={S1} y={430} size={70} text="A SMALL ACTING JOB…" hl={["SMALL"]} />
      <Clapper t={t} a={0.2} clap={CLAP} b={S1} />
      <Stamp t={t} at={CLAP + 0.1} b={S1} y={1250} text="IT'S GTA 6!" color={C.yellow} size={84} rot={-6} />

      {/* actor ↔ character */}
      <Chip t={t} at={S1} b={S2} y={300} bg="rgba(10,8,16,.85)" size={32} from="pop">🗞️ FROM A NEW INTERVIEW</Chip>
      <Title t={t} at={S1 + 0.1} b={9.6} y={420} size={64} text="CAL HAMPTON'S VOICE ACTOR" hl={["CAL", "HAMPTON'S"]} />
      <Pic t={t} a={6.88} b={S2} src="shadowbts/bobby.png" x={70} y={560} w={470} ratio={1.5} from={-800} accent={C.blue} label="🎙️ BOBBY MOYNIHAN" rot={-4} />
      <Pic t={t} a={8.4} b={S2} src="shadowbts/cal.png" x={590} y={500} w={420} ratio={0.855} from={800} accent={C.green} label="🎮 CAL HAMPTON" rot={4} />
      <Chip t={t} at={9.0} b={9.6} y={1150} bg={C.purple} size={44} from="pop">🔗 VOICE OF</Chip>
      <Chip t={t} at={9.68} b={S2} y={1110} bg={C.purple} size={44} from="left">🎭 ACTORS WITH MINOR ROLES</Chip>
      <Chip t={t} at={12.24} b={S2} y={1215} bg={C.pink} size={50} from="right">😱 SHOCKED ON SET</Chip>
      <Stamp t={t} at={15.1} b={S2} y={1345} text="IT WAS GTA 6" color={C.yellow} size={58} rot={5} />

      {/* secrecy */}
      <Title t={t} at={S2} b={S3} y={430} size={70} text="THAT'S ROCKSTAR SECRECY" hl={["SECRECY"]} />
      <Redact t={t} a={S2 + 0.1} b={S3} />
      <Stamp t={t} at={18.3} b={S3} y={1240} text="TOP SECRET" color={C.red} size={80} rot={-8} />

      {/* GTA 5 BTS vault */}
      <Title t={t} at={S3} b={S4} y={430} size={62} text="GTA 5 BEHIND-THE-SCENES FOOTAGE" hl={["BEHIND-THE-SCENES"]} />
      <Vault t={t} a={S3 + 0.2} close={CLOSE} b={S4} />
      <Chip t={t} at={22.16} b={S4} y={1170} bg={C.green} size={44} from="left">🎬 FILMED ✓</Chip>
      <Chip t={t} at={25.2} b={S4} y={1270} bg={C.red} size={44} from="right">🚫 NEVER RELEASED</Chip>
      <Chip t={t} at={27.12} b={S4} y={1370} size={36} from="pop">🏢 PROBABLY LOCKED AT ROCKSTAR HQ</Chip>

      {/* poll */}
      <Title t={t} at={S4} b={stop} y={560} size={66} text="WOULD YOU WATCH A GTA 6 DOCUMENTARY?" hl={["GTA", "6", "DOCUMENTARY?"]} />
      <Poll t={t} at={S4 + 0.6} b={stop} y={860} />
      <Chip t={t} at={32.96} b={stop} y={1060} bg={C.purple} size={44} from="pop">💬 TELL ME IN THE COMMENTS</Chip>

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={stop} />
      <Audio src={staticFile("shadowbts/vo.wav")} />
      {SFX.map(([at, sx, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/${sx.startsWith("swish") ? sx : "sfx_" + sx}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
