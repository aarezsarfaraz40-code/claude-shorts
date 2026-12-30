import React, { useEffect, useMemo, useState } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { z } from "zod";
import { FONTS } from "../styles/fonts";
import { CallTimer, SHOTS, callStart } from "./shots";
import type { StoryLine, StoryPropsSchema } from "./types";

const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, "");
const LABEL: Record<string, [string, string]> = { emma: ["“EMMA”", "#FF8FA3"], lawyer: ["“LAWYER”", "#8FB8FF"] };

export const useFonts = () => {
  const [handle] = useState(() => delayRender("Loading story fonts"));
  useEffect(() => {
    Promise.all(
      [FONTS.montserrat, FONTS.bangers].map(async (f) => {
        const face = new FontFace(f.family, `url(${f.src})`, { weight: f.weight });
        document.fonts.add(await face.load());
      })
    ).then(() => continueRender(handle));
  }, [handle]);
};

const pages = (line: StoryLine) => {
  const out: StoryLine["words"][] = [[]];
  for (const w of line.words) {
    const cur = out[out.length - 1];
    const prev = cur[cur.length - 1];
    const chars = cur.reduce((n, x) => n + x.text.length + 1, 0) + w.text.length;
    if (cur.length && (chars > 16 || /[.?!,]$/.test(prev.text))) out.push([w]);
    else cur.push(w);
  }
  return out;
};

const Captions: React.FC<{ line?: StoryLine; time: number; real: boolean }> = ({ line, time, real }) => {
  if (!line) return null;
  const all = pages(line);
  const i = Math.max(0, all.findIndex((p, n) => n === all.length - 1 || time < all[n + 1][0].start));
  const page = all[i];
  const label = LABEL[line.speaker];
  const k = interpolate(time - page[0].start, [0, 0.1], [0.88, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: 1350, left: 60, right: 60, textAlign: "center", fontFamily: "Montserrat", fontWeight: 800, transform: `scale(${k})` }}>
      {label && <span style={{ display: "inline-block", background: label[1], color: "#12142A", fontSize: 36, padding: "6px 26px", borderRadius: 30, marginBottom: 12 }}>{real ? "EMMA" : label[0]}</span>}
      <div style={{ fontSize: 82, lineHeight: 1.12, textTransform: "uppercase", WebkitTextStroke: "18px #12142A", paintOrder: "stroke fill" }}>
        {page.map((w, n) => <span key={n} style={{ color: time >= w.start && (n === page.length - 1 || time < page[n + 1].start) ? "#FFCB3D" : "#fff" }}>{w.text}{n < page.length - 1 ? " " : ""}</span>)}
      </div>
    </div>
  );
};

export const StoryVideo: React.FC<z.infer<typeof StoryPropsSchema>> = ({ timeline }) => {
  useFonts();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  const shots = useMemo(() => {
    const out: { name: string; start: number; end: number; lines: StoryLine[] }[] = [];
    timeline.lines.forEach((l) => {
      const last = out[out.length - 1];
      if (last?.name === l.shot) last.lines.push(l);
      else {
        if (last) last.end = l.start;
        out.push({ name: l.shot, start: out.length ? l.start : 0, end: timeline.duration, lines: [l] });
      }
    });
    return out;
  }, [timeline]);

  if (!timeline.lines.length) return null;
  const shot = shots.find((s) => time < s.end) ?? shots[shots.length - 1];
  const Shot = SHOTS[shot.name];
  if (!Shot) throw new Error(`Unknown shot "${shot.name}"`);
  const line = timeline.lines.find((l, i) => time < (timeline.lines[i + 1]?.start ?? Infinity));
  const speaking = line && time >= line.start && time <= line.end ? line.speaker : null;
  const t = time - shot.start;
  const dur = shot.end - shot.start;
  const from = callStart({ timeline });
  const ends = timeline.lines.find((l) => l.shot === "door")?.start ?? 0;
  const push = 1 + 0.05 * Math.min(1, t / Math.max(dur, 2)) + interpolate(t, [0, 0.15], [0.05, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#171A35" }}>
      <Audio src={staticFile(timeline.audio)} />
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <g transform={`translate(540 860) scale(${push}) translate(-540 -860)`}>
          <Shot
            t={t} dur={dur} time={time} timeline={timeline}
            talk={(who) => (speaking === who ? timeline.mouth[frame] ?? 0 : 0)}
            since={(word) => { const w = shot.lines.flatMap((l) => l.words).find((x) => norm(x.text) === word); return w ? time - w.start : -99; }}
          />
        </g>
        {time >= from && time < ends && <CallTimer time={time} from={from} />}
      </svg>
      <Captions line={line} time={time} real={shot.name === "doorEmma"} />
    </AbsoluteFill>
  );
};
