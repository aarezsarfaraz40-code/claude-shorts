import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import timeline from "./timeline.json";

// "The Well": an original stickman story. Everything is drawn in code.

const FONT = "Inter, Arial, sans-serif";
const WELL = { left: 150, right: 930, rim: 650, floor: 1480 };
const COLORS = { panic: "#ff5a5f", plan: "#ffc23c", calm: "#3ee0c5" };

const cue = (id: string) => timeline.cues.find((c) => c.id === id)!;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ramp = (t: number, from: number, to: number, a: number, b: number) =>
  interpolate(t, [from, to], [a, b], { ...clamp, easing: Easing.inOut(Easing.ease) });

type P = [number, number];
type Pose = { head: P; neck: P; hip: P; handL: P; handR: P; footL: P; footR: P };
type Mood = "scared" | "think" | "calm" | "tired" | "happy";

// Two-segment limb with a soft elbow/knee bend.
const limb = (a: P, b: P, bend: number) => {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  return `M ${a[0]} ${a[1]} Q ${mx - (dy / len) * bend} ${my + (dx / len) * bend} ${b[0]} ${b[1]}`;
};

const Face: React.FC<{ at: P; mood: Mood }> = ({ at: [x, y], mood }) => {
  const ink = "#10141f";
  const eye = (dx: number) =>
    mood === "calm" || mood === "happy" ? (
      <path d={`M ${x + dx - 9} ${y - 6} q 9 ${mood === "happy" ? -11 : 9} 18 0`} stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" />
    ) : mood === "tired" ? (
      <path d={`M ${x + dx - 9} ${y - 5} h 18`} stroke={ink} strokeWidth={6} strokeLinecap="round" />
    ) : (
      <circle cx={x + dx} cy={y - 7} r={mood === "scared" ? 9 : 7} fill={ink} />
    );
  return (
    <g>
      {eye(-17)}
      {eye(17)}
      {mood === "scared" && <ellipse cx={x} cy={y + 20} rx={13} ry={16} fill={ink} />}
      {mood === "think" && <path d={`M ${x - 14} ${y + 20} l 28 -5`} stroke={ink} strokeWidth={6} strokeLinecap="round" />}
      {mood === "tired" && <path d={`M ${x - 14} ${y + 24} q 14 -12 28 0`} stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" />}
      {mood === "calm" && <path d={`M ${x - 11} ${y + 18} q 11 8 22 0`} stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" />}
      {mood === "happy" && <path d={`M ${x - 18} ${y + 13} q 18 24 36 0 z`} fill={ink} />}
    </g>
  );
};

const Man: React.FC<{ pose: Pose; color: string; mood: Mood }> = ({ pose, color, mood }) => {
  const paths = [
    limb(pose.neck, pose.hip, 4),
    limb(pose.neck, pose.handL, -24),
    limb(pose.neck, pose.handR, 24),
    limb(pose.hip, pose.footL, 18),
    limb(pose.hip, pose.footR, -18),
  ];
  return (
    <g fill="none" strokeLinecap="round">
      {paths.map((d, i) => <path key={`o${i}`} d={d} stroke="#05070c" strokeWidth={30} />)}
      {paths.map((d, i) => <path key={i} d={d} stroke={color} strokeWidth={18} />)}
      <circle cx={pose.head[0]} cy={pose.head[1]} r={50} fill={color} stroke="#05070c" strokeWidth={7} />
      <Face at={pose.head} mood={mood} />
    </g>
  );
};

const stand = (x: number, ground: number, bob = 0): Pose => ({
  head: [x, ground - 215 + bob],
  neck: [x, ground - 165 + bob],
  hip: [x, ground - 85 + bob],
  handL: [x - 62, ground - 80],
  handR: [x + 62, ground - 80],
  footL: [x - 38, ground],
  footR: [x + 38, ground],
});

// Upright in deep water: chin at the surface, arms moving.
const tread = (x: number, water: number, t: number, speed: number, reach: number): Pose => {
  const bob = Math.sin(t * speed) * 10;
  const y = water - 30 + bob;
  return {
    head: [x, y],
    neck: [x, y + 50],
    hip: [x + Math.sin(t * speed * 0.7) * 8, y + 135],
    handL: [x - 78, y + 45 - Math.max(0, Math.sin(t * speed)) * reach],
    handR: [x + 78, y + 45 - Math.max(0, -Math.sin(t * speed)) * reach],
    footL: [x - 38 + Math.sin(t * speed) * 18, y + 222],
    footR: [x + 38 - Math.sin(t * speed) * 18, y + 222],
  };
};

const floatBack = (x: number, water: number, t: number): Pose => {
  const y = water - 30 + Math.sin(t * 2) * 6;
  return {
    head: [x - 105, y - 18],
    neck: [x - 55, y],
    hip: [x + 35, y + 10],
    handL: [x - 45, y - 88],
    handR: [x - 20, y + 80],
    footL: [x + 125, y + 2],
    footR: [x + 115, y + 34],
  };
};

const mix = (a: Pose, b: Pose, k: number): Pose => {
  const out = {} as Pose;
  (Object.keys(a) as (keyof Pose)[]).forEach((key) => {
    out[key] = [a[key][0] + (b[key][0] - a[key][0]) * k, a[key][1] + (b[key][1] - a[key][1]) * k];
  });
  return out;
};

const waterAt = (t: number) =>
  interpolate(
    t,
    [0, cue("panic").start, cue("fail").start, cue("float").start, cue("twist").start, cue("twist").end],
    [1440, 1380, 1230, 1070, 920, 750],
    clamp,
  );

const Surface: React.FC<{ water: number; t: number }> = ({ water, t }) => {
  let d = `M ${WELL.left} ${water}`;
  for (let x = WELL.left; x <= WELL.right; x += 20) {
    d += ` L ${x} ${water + Math.sin(x / 55 + t * 4) * 9}`;
  }
  return (
    <g>
      <path d={`${d} L ${WELL.right} ${WELL.floor} L ${WELL.left} ${WELL.floor} Z`} fill="#1d7fd1" opacity={0.55} />
      <path d={d} stroke="#9fdcff" strokeWidth={7} fill="none" />
    </g>
  );
};

const Stones: React.FC = () => {
  const rows = [];
  for (let row = 0; row * 92 + WELL.rim < WELL.floor; row++) {
    for (let i = -1; i < 3; i++) {
      for (const [x0, w] of [[0, WELL.left], [WELL.right, 1080 - WELL.right]]) {
        const x = x0 + i * 100 + (row % 2) * 50;
        if (x + 92 <= x0 || x >= x0 + w) continue;
        rows.push(
          <rect key={`${row}-${i}-${x0}`} x={Math.max(x, x0)} y={WELL.rim + row * 92} width={Math.min(x + 92, x0 + w) - Math.max(x, x0)} height={84} rx={14} fill="#2b3346" />,
        );
      }
    }
  }
  return <g>{rows}</g>;
};

const Tag: React.FC<{ at: P; text: string; color: string; show: number }> = ({ at: [x, y], text, color, show }) => (
  <g transform={`translate(${x} ${y}) scale(${show})`}>
    <rect x={-88} y={-28} width={176} height={56} rx={28} fill="#05070c" stroke={color} strokeWidth={4} />
    <text textAnchor="middle" y={11} fontFamily={FONT} fontWeight={900} fontSize={32} fill={color}>{text}</text>
  </g>
);

const Caption: React.FC<{ t: number }> = ({ t }) => {
  const line = timeline.cues.find((c) => t >= c.start - 0.05 && t < c.end + (c.id === "ask" ? 10 : 0.25));
  if (!line) return null;
  // Show 3-4 words at a time, timed by their share of the line's characters.
  const words = line.text.split(" ");
  const size = Math.ceil(words.length / Math.ceil(words.length / 4));
  const chunks: string[] = [];
  for (let i = 0; i < words.length; i += size) chunks.push(words.slice(i, i + size).join(" "));
  const total = chunks.reduce((n, c) => n + c.length, 0);
  let used = 0;
  let current = chunks[chunks.length - 1];
  for (const c of chunks) {
    used += c.length;
    if (t < line.start + ((line.end - line.start) * used) / total) {
      current = c;
      break;
    }
  }
  return (
    <div style={{ position: "absolute", top: 1520, left: 80, right: 140, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 68, lineHeight: 1.15, color: "white", textTransform: "uppercase", WebkitTextStroke: "14px #05070c", paintOrder: "stroke fill" }}>
      {current}
    </div>
  );
};

export const Reel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const water = waterAt(t);
  const floor = WELL.floor - 6;
  const pop = (at: number) => spring({ frame: frame - at * fps, fps, config: { damping: 11 } });
  const rope = cue("rope").start;

  // Red: claws at the wall, then exhausted.
  const panicking = t >= cue("panic").start;
  const spent = t > cue("panic").end;
  let red: Pose;
  if (water > floor - 190) {
    red = stand(290, floor, Math.sin(t * 9) * 4);
    if (panicking) {
      const jump = Math.abs(Math.sin((t - cue("panic").start) * 5)) * 90;
      red = stand(232, floor - jump);
      red.handL = [172, red.head[1] - 70 + Math.sin(t * 18) * 35];
      red.handR = [176, red.head[1] - 30 - Math.sin(t * 18) * 35];
    }
  } else {
    red = tread(270, water + (spent ? 24 : 0), t, spent ? 4 : 13, spent ? 15 : 110);
  }

  // Yellow: stacks rocks, climbs, water swallows the pile.
  const planStart = cue("plan").start;
  const climb = ramp(t, planStart + 1.3, cue("plan").end, 0, 1);
  const sink = ramp(t, cue("fail").start, cue("fail").end, 0, 1);
  const towerTop = floor - climb * 170;
  let yellow = stand(540, towerTop, Math.sin(t * 3) * 3);
  if (t >= planStart && t < cue("plan").end) yellow.handR = [600, towerTop - 190 + Math.sin(t * 11) * 25];
  yellow = mix(yellow, tread(540, water + 20, t + 1, 6, 60), sink);

  // Teal: waits, lies back, rides the water up, climbs out.
  const lie = ramp(t, cue("float").start, cue("float").start + 1.0, 0, 1);
  const out = ramp(t, cue("twist").end - 0.1, rope + 0.4, 0, 1);
  const waiting = water > floor - 190 ? stand(800, floor, Math.sin(t * 2) * 3) : tread(790, water, t, 2.5, 8);
  let teal = mix(waiting, floatBack(770, water, t), lie);
  const top = stand(1000, WELL.rim - 22, Math.sin(t * 3) * 3);
  teal = mix(teal, top, out);
  teal.head[1] -= Math.sin(out * Math.PI) * 90;
  if (out >= 1) teal.handL = [930, WELL.rim - 105];

  const ropeDrop = ramp(t, rope + 0.4, rope + 1.3, 0, 1);
  const zoom = 1 + ramp(t, cue("twist").start, cue("twist").end, 0, 0.06) - ramp(t, cue("rope").start, cue("rope").end, 0, 0.06);
  const shake = t > cue("fail").start && t < cue("fail").start + 0.4 ? Math.sin(t * 80) * 10 : 0;
  const flash = ramp(t, cue("twist").start, cue("twist").start + 0.12, 0, 0.35) - ramp(t, cue("twist").start + 0.12, cue("twist").start + 0.7, 0, 0.35);

  return (
    <AbsoluteFill style={{ background: "linear-gradient(#141b2e, #05070c)" }}>
      <Audio src={staticFile("reel.wav")} />
      <AbsoluteFill style={{ transform: `translateX(${shake}px) scale(${zoom})`, transformOrigin: "50% 55%" }}>
        <svg width={1080} height={1920}>
          <rect x={WELL.left} y={WELL.rim} width={WELL.right - WELL.left} height={WELL.floor - WELL.rim} fill="#0b101c" />
          <Stones />
          <rect x={0} y={WELL.rim - 22} width={WELL.left + 14} height={30} rx={10} fill="#55627f" />
          <rect x={WELL.right - 14} y={WELL.rim - 22} width={1094 - WELL.right} height={30} rx={10} fill="#55627f" />
          <rect x={WELL.left} y={WELL.floor} width={WELL.right - WELL.left} height={20} fill="#55627f" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const shown = t > planStart + 0.5 + i * 0.3 ? 1 : 0;
            const fall = sink * (i % 2 ? 1 : -1) * i * 12;
            return (
              <rect key={i} x={488 + (i % 2) * 12 + fall} y={floor - 26 - i * 25 + sink * i * 20} width={92} height={28} rx={11} fill="#8b93a7" stroke="#05070c" strokeWidth={5} opacity={shown} />
            );
          })}
          {t < cue("twist").start && (
            <path d={`M ${WELL.left} ${WELL.rim + 70} q 60 10 70 ${water - WELL.rim - 70}`} stroke="#5cc8ff" strokeWidth={26 + Math.sin(t * 30) * 4} strokeDasharray="60 14" strokeDashoffset={-t * 700} fill="none" opacity={0.75} />
          )}
          <Man pose={red} color={COLORS.panic} mood={t > rope + 1 ? "happy" : spent ? "tired" : "scared"} />
          <Man pose={yellow} color={COLORS.plan} mood={t > rope + 1 ? "happy" : sink > 0.3 ? (sink < 1 ? "scared" : "tired") : "think"} />
          {out < 0.5 && lie < 0.5 && <Man pose={teal} color={COLORS.calm} mood="calm" />}
          <Surface water={water} t={t} />
          {(out >= 0.5 || lie >= 0.5) && <Man pose={teal} color={COLORS.calm} mood={out >= 0.5 ? "happy" : "calm"} />}
          {ropeDrop > 0 && (
            <path d={`M 930 ${WELL.rim - 105} Q 800 ${WELL.rim - 40} ${930 - 540 * ropeDrop} ${WELL.rim + (water - WELL.rim) * ropeDrop}`} stroke="#e2b877" strokeWidth={14} fill="none" strokeLinecap="round" />
          )}
          <Tag at={[red.head[0] + 20, red.head[1] - 100]} text="PANIC" color={COLORS.panic} show={pop(cue("panic").start)} />
          <Tag at={[yellow.head[0], yellow.head[1] - 100]} text="PLAN" color={COLORS.plan} show={pop(planStart)} />
          <Tag at={[teal.head[0], teal.head[1] - 100]} text="CALM" color={COLORS.calm} show={out > 0.5 ? 0 : pop(cue("calm").start)} />
        </svg>
      </AbsoluteFill>
      <div style={{ position: "absolute", top: 130, width: "100%", textAlign: "center", fontFamily: FONT, fontWeight: 900, color: "white", lineHeight: 1.05 }}>
        <div style={{ fontSize: 96 }}>WHO GETS OUT</div>
        <div style={{ fontSize: 112, color: "#5cc8ff" }}>OF THE WELL?</div>
      </div>
      <Caption t={t} />
      <AbsoluteFill style={{ background: "white", opacity: flash }} />
    </AbsoluteFill>
  );
};
