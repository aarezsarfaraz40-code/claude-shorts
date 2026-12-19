/**
 * GTA HIGHEST — 4 vertical Shorts (1080x1920) cut from the Update 1.003 long-form.
 * Shared 6.4 s VO hook ("GTA 6 just got its first big update…") + one/two segments, the same
 * motion-graphics scenes (vertical layout, kept inside the safe zone y 260-1420), Montserrat
 * captions, logo top-left at x150/y90, NO background music (owner rule: music only in long-form),
 * quiet SFX, and a CTA end-card that points to the full video. inputProps.id = story|weather|bugs|wanted
 */
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { HL_CTA_WORDS, HL_SHORTS } from "./hlShortsData";
import { HL_VO_WORDS } from "./hlUpdateData";
import { BugsScene, C, CL, Captions, Chip, MoneyScene, NeonBg, Rockstar, StoryScene, Text3D, T, WantedScene, WeatherScene, fontCSS, p, pagesFor, pop } from "./HlUpdate";

type Id = keyof typeof HL_SHORTS;
const HOOKS: Record<string, [string, string]> = { story: ["GTA 6 UPDATE", "FIXED YOUR STORY 🎯"], weather: ["GTA 6 STORMS", "ARE BACK 🌀"], bugs: ["GTA 6'S FUNNIEST", "BUGS FIXED 😂"], wanted: ["GTA 6 UPDATE", "WANTED + MONEY FIXES ⭐"] };
const HUES: Record<string, [string, string]> = { hook: [C.pink, C.purple], story: [C.pink, C.purple], weather: [C.cyan, "#0E7490"], bugs: [C.orange, C.pink], wanted: [C.red, "#2563EB"], money: [C.green, "#0E7490"] };
const BG: Record<string, [string, number]> = { hook: ["shadow6/trailer.mp4", 6], story: ["shadow6/trailer.mp4", 63], weather: ["mapdoc/foot.mp4", 1100], bugs: ["mapdoc/foot.mp4", 560], wanted: ["mapdoc/foot.mp4", 60], money: ["shadow6/trailer.mp4", 126] };
const CTA_LEN = 7.6;
export const hlShortDuration = (id: string) => HL_SHORTS[id as Id].len + 0.2 + CTA_LEN;

export const HlShort: React.FC<{ id?: string }> = ({ id = "story" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const S = HL_SHORTS[id as Id];
  const a = S.A as unknown as Record<string, number>;
  const len = S.len, ctaAt = len + 0.2, total = len + 0.2 + CTA_LEN;
  const pages = React.useMemo(() => pagesFor([
    ...S.pieces.flatMap((pc) => HL_VO_WORDS.filter((w) => w[1] >= pc.from - 0.01 && w[1] < pc.to - 0.05).map((w) => [w[0], pc.at + w[1] - pc.from, pc.at + Math.min(w[2], pc.to) - pc.from] as [string, number, number])),
    ...HL_CTA_WORDS.map((w) => [w[0], ctaAt + w[1], ctaAt + w[2]] as [string, number, number]),
  ], 3), [id]);
  const cur = S.pieces.find((pc) => t >= pc.at && t < pc.at + (pc.to - pc.from))?.scene ?? (t >= ctaAt ? "cta" : "hook");
  const sceneBox = (node: React.ReactNode) => (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1680, transform: "scale(.86)", transformOrigin: "540px 840px" }}>{node}</div>
  );
  const n = Math.round(interpolate(t, [3.44, 5.1], [0, 100], CL));
  const hk = HOOKS[id];
  const pops = Object.values(a).filter((x) => x < 9000);
  const tapT = ctaAt + 4.8;
  return (
    <AbsoluteFill style={{ background: "#07050c" }}>
      <style dangerouslySetInnerHTML={{ __html: fontCSS }} />
      {S.pieces.map((pc, i) => {
        const st = Math.max(0, pc.at - 0.6), en = i + 1 < S.pieces.length ? S.pieces[i + 1].at : total;
        const [file, from] = BG[pc.scene];
        return <Sequence key={i} from={f(st)} durationInFrames={f(en - st) + 2}><NeonBg t={t} file={file} from={from} hue={HUES[pc.scene]} /></Sequence>;
      })}
      {/* hook (0-6.4 s) */}
      {cur === "hook" && (
        <AbsoluteFill>
          <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center" }}><Text3D text={hk[0]} size={86} t={t} at={0.1} /></div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 470, display: "flex", justifyContent: "center", transform: `scale(${pop(t, 0.5)})` }}><Chip bg={C.pink} size={60}>{hk[1]}</Chip></div>
          {t > 3.3 && <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", ...T(220, { color: C.yellow, textShadow: "0 0 40px rgba(255,212,0,.6), 0 10px 0 #7A2A00" }) }}>{n}+</div>}
          {t > 3.3 && <div style={{ position: "absolute", left: 0, right: 0, top: 950, textAlign: "center", ...T(80) }}>FIXES</div>}
          <div style={{ position: "absolute", left: 540 - 110, top: 1100 }}><Rockstar t={t} a={3.2} b={6.0} size={220} /></div>
        </AbsoluteFill>
      )}
      {cur === "story" && sceneBox(<StoryScene t={t} v a={a as never} />)}
      {cur === "weather" && sceneBox(<WeatherScene t={t} v a={a as never} />)}
      {cur === "bugs" && sceneBox(<BugsScene t={t} v a={a as never} />)}
      {cur === "wanted" && sceneBox(<WantedScene t={t} v a={a as never} />)}
      {cur === "money" && sceneBox(<MoneyScene t={t} v a={a as never} />)}
      {/* CTA end-card */}
      {t > ctaAt - 0.2 && (
        <AbsoluteFill style={{ opacity: p(t, ctaAt - 0.2, ctaAt + 0.3), background: "rgba(8,6,14,.6)", alignItems: "center" }}>
          <div style={{ marginTop: 300, width: 800, borderRadius: 30, overflow: "hidden", border: "6px solid #fff", boxShadow: `0 0 60px ${C.yellow}88`, transform: `scale(${0.8 + 0.2 * pop(t, ctaAt)})` }}>
            <div style={{ position: "relative", height: 450, background: "linear-gradient(135deg,#2a0b57,#FF3D8B)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Text3D text="UPDATE 1.003" size={96} t={t} at={ctaAt} />
              <div style={{ position: "absolute", width: 150, height: 150, borderRadius: 75, background: "#FF0033", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80, color: "#fff", bottom: 30, right: 30, transform: `scale(${1 + 0.06 * Math.sin(t * 5)})` }}>▶</div>
              <div style={{ position: "absolute", left: 20, bottom: 18, padding: "6px 16px", borderRadius: 10, background: "rgba(0,0,0,.8)", ...T(30) }}>FULL VIDEO</div>
            </div>
            <div style={{ padding: "22px 26px", background: "#16121f", ...T(44, { lineHeight: 1.15 }) }}>GTA 6 Update 1.003: Every Fix Explained</div>
          </div>
          <div style={{ marginTop: 40, display: "flex", alignItems: "center", gap: 24, transform: `scale(${pop(t, ctaAt + 4.5)})` }}>
            <div style={{ width: 120, height: 120, borderRadius: 24, overflow: "hidden", border: `4px solid ${C.yellow}` }}><Img src={staticFile("hl/logo.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <Chip bg={t >= tapT ? "#2A2A30" : C.pink} size={46}>{t >= tapT ? "FOLLOWING ✓" : "FOLLOW GTA HIGHEST"}</Chip>
          </div>
        </AbsoluteFill>
      )}
      <Captions t={t} pages={pages} top={1500} size={66} side={150} hide={t < 0.2} />
      {t > ctaAt && <div style={{ position: "absolute", left: 540 - 45, top: 1620 + Math.sin(t * 7) * 18, fontSize: 90 }}>⬇️</div>}
      <Img src={staticFile("hl/logo.jpg")} style={{ position: "absolute", left: 150, top: 90, width: 110, height: 110, borderRadius: 20, border: "3px solid #fff", opacity: t > ctaAt ? 0 : 0.95 }} />
      {/* audio: VO pieces + CTA, NO music */}
      {S.pieces.map((pc, i) => (
        <Sequence key={`a${i}`} from={f(pc.at)} durationInFrames={f(pc.to - pc.from)}>
          <Audio src={staticFile("hl/vo.wav")} startFrom={f(pc.from)} volume={(fr) => interpolate(fr / fps, [0, 0.03, pc.to - pc.from - 0.05, pc.to - pc.from], [0, 1, 1, 0], CL)} />
        </Sequence>
      ))}
      <Sequence from={f(ctaAt)}><Audio src={staticFile("hl/cta.wav")} /></Sequence>
      {S.pieces.slice(1).map((pc, i) => <Sequence key={`w${i}`} from={Math.max(0, f(pc.at - 0.1))}><Audio src={staticFile("bazaar/sfx_whoosh.wav")} volume={0.1} /></Sequence>)}
      {pops.map((x, i) => <Sequence key={`p${i}`} from={Math.max(0, f(x))}><Audio src={staticFile("bazaar/sfx_pop.wav")} volume={0.06} /></Sequence>)}
      <Sequence from={f(3.3)}><Audio src={staticFile("bazaar/sfx_riser.wav")} volume={0.06} /></Sequence>
      <Sequence from={f(5.0)}><Audio src={staticFile("bazaar/sfx_ding.wav")} volume={0.08} /></Sequence>
      <Sequence from={f(ctaAt - 0.2)}><Audio src={staticFile("bazaar/sfx_whoosh.wav")} volume={0.09} /></Sequence>
      <Sequence from={f(tapT)}><Audio src={staticFile("bazaar/sfx_bell.wav")} volume={0.1} /></Sequence>
    </AbsoluteFill>
  );
};
