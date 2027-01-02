/**
 * Shadow GTA Plays — Reel (1080x1920, 30 fps): FACT CHECK of a viral "rare & exotic weapon locations" map.
 * Classic Shadow edit: full-screen GTA 6 gameplay, the owner's own reference picture cropped into cards
 * (the viral map, its weapon tiles, its misspelled labels). New bits: weapon slot reel, magnifier scan,
 * strike-through + correction, "NO PROOF" tape, verdict meter. Honest framing: NOT CONFIRMED.
 * Mike VO, NO music, quiet SFX.
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { GUNS_WORDS } from "./shadowGunsWords";
import { BOUNCE, C, Captions, Chip, CutFlash, F, Gameplay, IN, ImgCard, Poll, SHADOW, STROKE, Stamp, Subscribe, T, Title, fontCSS, makePages, p, pop, vis } from "./popKit";

export const GUNS_DURATION = 34.4;
const SHOTS = [F(0, 561.7), F(2.7, 668.4), F(5.55, 694.8), F(7.1, 754.6), F(8.15, 808.3), F(9.35, 859.3), F(10.85, 869.3), F(12.5, 909.3),
  F(13.7, 954.3), F(16.25, 984.3), F(17.9, 994.3), F(21.15, 1013.7), F(23.6, 1075.8), F(25.55, 1085.8), F(27.8, 1138.3), F(29.4, 1247.3), F(31.7, 1400.3)];
const PAGES = makePages(GUNS_WORDS);

/** one weapon tile at a time, slot-machine style, with a numbered tag */
const WEAPONS: { a: number; b: number; src: string; r: number; name: string; col: string }[] = [
  { a: 5.6, b: 7.1, src: "shadowguns/gold.png", r: 188 / 147, name: "GOLDEN PISTOL?", col: C.yellow },
  { a: 7.12, b: 8.14, src: "shadowguns/katana.png", r: 115 / 322, name: "KATANA?", col: C.pink },
  { a: 8.16, b: 9.34, src: "shadowguns/minigun.png", r: 191 / 148, name: "MINIGUN?", col: C.orange },
  { a: 9.36, b: 10.84, src: "shadowguns/railgun.png", r: 194 / 146, name: "RAILGUN?!", col: C.blue },
];
const Slot: React.FC<{ t: number }> = ({ t }) => {
  const cur = WEAPONS.find((w) => t >= w.a && t < w.b);
  if (!cur) return null;
  const i = WEAPONS.indexOf(cur);
  const k = p(t, cur.a, cur.a + 0.35, BOUNCE);
  const out = p(t, cur.b - 0.12, cur.b, IN);
  const hBox = 640, wBox = 760;
  const w = cur.r >= 1 ? wBox : hBox * cur.r, h = cur.r >= 1 ? wBox / cur.r : hBox;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 420, height: 700, display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div style={{ position: "relative", transform: `translateY(${(1 - k) * -420 + out * 420}px) scale(${0.7 + 0.3 * k}) rotate(${(i % 2 ? 3 : -3) + Math.sin(t * 2) * 1.5}deg)`, opacity: 1 - out }}>
        <div style={{ width: w, height: h, borderRadius: 26, overflow: "hidden", boxShadow: `0 0 0 6px #fff, 0 0 44px ${cur.col}, ${SHADOW}` }}>
          <Img src={staticFile(cur.src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ position: "absolute", left: -30, top: -30, width: 96, height: 96, borderRadius: 48, background: cur.col, border: "5px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, cur.a + 0.1)})`, ...T(52, { color: "#111" }) }}>{i + 1}</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 730, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "8px 30px 14px", borderRadius: 20, background: cur.col, border: "5px solid #fff", boxShadow: SHADOW, transform: `scale(${pop(t, cur.a + 0.15)}) rotate(-2deg)`, ...T(58, { color: cur.col === C.yellow ? "#111" : "#fff" }) }}>{cur.name}</div>
      </div>
    </div>
  );
};

/** 2x2 wall of the four claims, "sounds crazy" */
const Wall: React.FC<{ t: number; at: number; b: number; top: number }> = ({ t, at, b, top }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 24, padding: "0 110px", opacity: v }}>
      {WEAPONS.map((w, i) => {
        const k = p(t, at + i * 0.07, at + 0.4 + i * 0.07, BOUNCE);
        return (
          <div key={i} style={{ width: 400, height: 300, borderRadius: 22, background: "rgba(10,8,16,.85)", overflow: "hidden", boxShadow: `0 0 0 5px ${w.col}, ${SHADOW}`, transform: `scale(${k}) rotate(${(i % 2 ? 4 : -4) + Math.sin(t * 3 + i) * 2}deg)` }}>
            <Img src={staticFile(w.src)} style={{ width: "100%", height: "100%", objectFit: w.r < 1 ? "contain" : "cover" }} />
          </div>
        );
      })}
    </div>
  );
};

/** magnifier sweeping across the map card */
const Magnifier: React.FC<{ t: number; at: number; b: number }> = ({ t, at, b }) => {
  const v = vis(t, at, b, 0.15);
  if (v <= 0) return null;
  const k = p(t, at, at + 1.0);
  return (
    <div style={{ position: "absolute", left: `${18 + 22 * k}%`, top: `${48 - 10 * k}%`, fontSize: 170, opacity: v, transform: `translate(-50%,-50%) rotate(${-15 + 10 * Math.sin(t * 4)}deg) scale(${pop(t, at)})`, filter: "drop-shadow(0 10px 20px rgba(0,0,0,.6))" }}>🔍</div>
  );
};

/** misspelled label (cropped from the map) gets a question mark, then a red strike */
const Wrong: React.FC<{ t: number; at: number; strike: number; b: number; src: string; ratio: number; w: number; top: number; rot: number }> = ({ t, at, strike, b, src, ratio, w, top, rot }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const s = p(t, strike, strike + 0.35);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", opacity: v }}>
      <div style={{ position: "relative", transform: `scale(${pop(t, at)}) rotate(${rot}deg)` }}>
        <div style={{ width: w, height: w / ratio, borderRadius: 18, overflow: "hidden", boxShadow: `0 0 0 5px #fff, ${SHADOW}` }}>
          <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ position: "absolute", right: -50, top: -40, width: 86, height: 86, borderRadius: 43, background: C.red, border: "5px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, at + 0.25)})`, ...T(60) }}>?</div>
        <div style={{ position: "absolute", left: -20, top: "48%", height: 14, width: `${s * (100 + 40 / w * 100)}%`, borderRadius: 7, background: C.red, boxShadow: "0 0 12px rgba(229,36,59,.9)", transform: "rotate(-4deg)" }} />
      </div>
    </div>
  );
};

/** railgun + katana side by side, a "NO PROOF" tape slaps across */
const NoProof: React.FC<{ t: number; at: number; tape: number; b: number; top: number }> = ({ t, at, tape, b, top }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, tape, tape + 0.3, BOUNCE);
  const tiles: [string, number, number][] = [["shadowguns/railgun.png", 440, 194 / 146], ["shadowguns/katana.png", 190, 115 / 322]];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", alignItems: "center", gap: 40, opacity: v }}>
      {tiles.map(([src, w, r], i) => (
        <div key={i} style={{ width: w, height: w / r, borderRadius: 22, overflow: "hidden", boxShadow: `0 0 0 5px #fff, ${SHADOW}`, transform: `translateX(${(1 - p(t, at + i * 0.1, at + 0.5 + i * 0.1, BOUNCE)) * (i ? 700 : -700)}px) rotate(${i ? 3 : -3}deg)`, filter: t > tape ? "grayscale(.7) brightness(.8)" : undefined }}>
          <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      ))}
      <div style={{ position: "absolute", left: -40, right: -40, top: "44%", display: "flex", justifyContent: "center", transform: `rotate(-8deg) scaleX(${k})`, opacity: t > tape ? 1 : 0 }}>
        <div style={{ width: "100%", padding: "10px 0 16px", whiteSpace: "nowrap", overflow: "hidden", background: C.yellow, boxShadow: SHADOW, textAlign: "center", ...T(70, { color: "#111", letterSpacing: 6 }) }}>⚠ NO PROOF ⚠ NO PROOF ⚠</div>
      </div>
    </div>
  );
};

/** verdict meter needle swings to NOT CONFIRMED */
const Verdict: React.FC<{ t: number; at: number; b: number; y: number }> = ({ t, at, b, y }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const k = p(t, at + 0.3, at + 1.2, BOUNCE);
  const ang = -70 + k * 125;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: v }}>
      <div style={{ position: "relative", width: 560, height: 300, transform: `scale(${pop(t, at)})` }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "280px 280px 0 0", background: `conic-gradient(from 270deg at 50% 100%, ${C.green} 0deg 60deg, ${C.yellow} 60deg 120deg, ${C.red} 120deg 180deg, transparent 180deg)`, border: "6px solid #fff", borderBottom: "none", boxShadow: SHADOW }} />
        <div style={{ position: "absolute", left: 270, bottom: 0, width: 20, height: 250, borderRadius: 10, background: "#111", border: "3px solid #fff", transformOrigin: "10px 240px", transform: `rotate(${ang}deg)` }} />
        <div style={{ position: "absolute", left: 250, bottom: -30, width: 60, height: 60, borderRadius: 30, background: "#111", border: "5px solid #fff" }} />
        <div style={{ position: "absolute", left: 10, bottom: 12, ...T(30, { textShadow: STROKE }) }}>REAL</div>
        <div style={{ position: "absolute", right: 10, bottom: 12, ...T(30, { textShadow: STROKE }) }}>FAKE?</div>
      </div>
    </div>
  );
};

/** the map's weapon tiles fan out like a hand of cards (intro, replaces the full map picture) */
const FAN = ["shadowguns/chainsaw.png", "shadowguns/gold.png", "shadowguns/minigun.png", "shadowguns/railgun.png", "shadowguns/flame.png"];
const Fan: React.FC<{ t: number; at: number; b: number; top: number }> = ({ t, at, b, top }) => {
  const v = vis(t, at, b);
  if (v <= 0) return null;
  const spread = p(t, at + 0.3, at + 1.1, BOUNCE);
  const out = p(t, b - 0.3, b, IN);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, height: 720, opacity: v }}>
      {FAN.map((src, i) => {
        const o = i - 2;
        const k = p(t, at + i * 0.08, at + 0.45 + i * 0.08, BOUNCE);
        return (
          <div key={i} style={{ position: "absolute", left: 540 - 150, top: 40, width: 300, height: 230, borderRadius: 22, overflow: "hidden",
            transform: `translateX(${[-165, -330, 0, 330, 165][i] * spread}px) translateY(${(1 - k) * 900 + out * 400 + [270, 0, 0, 0, 270][i] * spread}px) rotate(${[-5, -4, 0, 4, 5][i] * spread + Math.sin(t * 2 + i) * 1.5}deg)`, zIndex: 5 - Math.abs(o),
            boxShadow: `0 0 0 5px #fff, 0 0 30px ${[C.orange, C.yellow, C.pink, C.blue, C.red][i]}, ${SHADOW}` }}>
            <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        );
      })}
    </div>
  );
};

/** two tiles side by side with the magnifier scanning across */
const Scan: React.FC<{ t: number; at: number; b: number; top: number }> = ({ t, at, b, top }) => {
  const v = vis(t, at, b, 0.15);
  if (v <= 0) return null;
  const k = p(t, at + 0.1, at + 1.0);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", gap: 30, opacity: v }}>
      {["shadowguns/chainsaw.png", "shadowguns/flame.png"].map((src, i) => (
        <div key={i} style={{ width: 440, height: 320, borderRadius: 22, overflow: "hidden", boxShadow: `0 0 0 5px #fff, ${SHADOW}`, transform: `scale(${pop(t, at + i * 0.08)}) rotate(${i ? 3 : -3}deg)` }}>
          <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      ))}
      <div style={{ position: "absolute", left: `${22 + 56 * k}%`, top: 160 + Math.sin(k * Math.PI * 2) * 40, fontSize: 190, transform: `translate(-50%,-50%) rotate(${-15 + 10 * Math.sin(t * 4)}deg) scale(${pop(t, at)})`, filter: "drop-shadow(0 10px 20px rgba(0,0,0,.6))" }}>🔍</div>
    </div>
  );
};

export const ShadowGuns: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const subAt = 31.7, tapT = 32.9;
  const SFX: [number, string, number][] = [
    ...SHOTS.slice(1).map((s) => [s.at - 0.08, "whoosh", 0.07] as [number, string, number]),
    [0.1, "impact", 0.1], [0.4, "pop", 0.08], [1.2, "boom", 0.07], [2.8, "pop", 0.08],
    [5.6, "pop", 0.09], [7.12, "pop", 0.09], [8.16, "pop", 0.09], [9.36, "glitch", 0.08], [9.84, "impact", 0.1],
    [10.88, "pop", 0.08], [11.0, "pop", 0.07], [11.2, "pop", 0.07],
    [12.54, "riser", 0.05], [13.2, "ding", 0.08], [13.76, "pop", 0.08], [14.0, "glitch", 0.07], [15.12, "pop", 0.08],
    [16.3, "impact", 0.1], [16.6, "glitch", 0.07], [18.88, "ding", 0.09], [19.84, "ding", 0.09],
    [21.2, "whoosh", 0.1], [22.44, "impact", 0.1], [25.6, "riser", 0.05], [26.76, "boom", 0.09], [27.84, "pop", 0.08],
    [29.42, "pop", 0.08], [29.6, "pop", 0.07], [subAt - 0.1, "whoosh", 0.08], [tapT - 0.05, "tick", 0.13], [tapT + 0.15, "bell", 0.1],
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {SHOTS.map((s, i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1].at : GUNS_DURATION;
        return <Sequence key={i} from={f(s.at)} durationInFrames={f(e - s.at) + 1}><Gameplay s={s} dur={e - s.at} /></Sequence>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.12) 55%, rgba(0,0,0,.45))" }} />
      <CutFlash t={t} cuts={SHOTS.slice(1).map((s) => s.at)} />

      {/* 0-5.5: the viral map */}
      <Title t={t} at={0.1} b={5.5} y={320} size={84} text="THIS MAP WENT VIRAL 🔥" hl={["VIRAL"]} />
      <Fan t={t} at={0.2} b={5.5} top={420} />
      <Chip t={t} at={0.5} b={5.5} y={1080} bg={C.red} size={44} from="pop">🔎 FACT CHECK</Chip>

      {/* 5.6-10.85: the claims one by one */}
      <Title t={t} at={5.6} b={10.84} y={320} size={64} text="THE MAP CLAIMS 👇" hl={["CLAIMS"]} />
      <Slot t={t} />

      {/* 10.85-12.5: sounds crazy */}
      <Title t={t} at={10.88} b={12.5} y={320} size={80} text="SOUNDS CRAZY? 🤯" hl={["CRAZY"]} />
      <Wall t={t} at={10.9} b={12.5} top={440} />

      {/* 12.5-21.1: look closer, misspelled places */}
      <Title t={t} at={12.54} b={13.7} y={320} size={84} text="LOOK CLOSER" hl={["CLOSER"]} />
      <Scan t={t} at={12.56} b={13.72} top={520} />
      <Title t={t} at={13.76} b={21.1} y={320} size={64} text="WRONG NAMES ON THE MAP" hl={["WRONG"]} />
      <Wrong t={t} at={13.76} strike={16.3} b={21.1} src="shadowguns/kelonida.png" ratio={235 / 48} w={720} top={440} rot={-2} />
      <Chip t={t} at={18.88} b={21.1} y={690} bg={C.green} size={52} from="left">✅ KELLY COUNTY</Chip>
      <Wrong t={t} at={15.12} strike={16.5} b={21.1} src="shadowguns/mariand.png" ratio={114 / 48} w={400} top={800} rot={2} />
      <Chip t={t} at={19.84} b={21.1} y={1060} bg={C.green} size={52} from="right">✅ MARIANA COUNTY</Chip>
      <Stamp t={t} at={16.3} b={21.1} y={1230} text="DON'T EXIST" color={C.red} size={80} />

      {/* 21.15-25.55: no proof */}
      <Title t={t} at={21.18} b={25.55} y={320} size={70} text="ANY PROOF? 🤔" hl={["PROOF"]} />
      <NoProof t={t} at={21.2} tape={22.44} b={25.55} top={460} />
      <Chip t={t} at={24.4} b={25.55} y={1130} bg={C.purple} size={44} from="pop">🎮 NOT SEEN IN GTA 6 SO FAR</Chip>

      {/* 25.6-29.3: verdict */}
      <Title t={t} at={25.6} b={29.3} y={320} size={80} text="THE VERDICT" hl={["VERDICT"]} />
      <Verdict t={t} at={25.62} b={29.3} y={470} />
      <Stamp t={t} at={26.76} b={29.3} y={930} text="NOT CONFIRMED" color={C.red} size={84} />
      <Chip t={t} at={27.84} b={29.3} y={1120} bg={C.orange} size={48} from="left">⏳ DON'T WASTE HOURS LOOKING</Chip>

      {/* outro */}
      <Title t={t} at={29.42} b={31.6} y={860} size={68} text="DID YOU FALL FOR IT? 👇" hl={["FALL"]} />
      <Poll t={t} at={29.6} b={31.6} y={1030} />

      <Subscribe t={t} at={subAt} tap={tapT} />
      <Captions t={t} pages={PAGES} stop={31.6} />
      <Audio src={staticFile("shadowguns/vo.wav")} />
      {SFX.map(([at, s, v], i) => <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bazaar/sfx_${s}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
