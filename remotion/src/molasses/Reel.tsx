import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Look } from "./characters";
import { Barrel, Character, Court, Crate, Debris, Drips, Puddle, Rig, Street, Tank, Wave } from "./World";
import timeline from "./timeline.json";

type V = [number, number, number];

const WORKER: Look = { shirt: "#3f6f8f", pants: "#2d3440", hat: "flatcap" };
const WOMAN: Look = { shirt: "#b4485a", hair: "#7a3b1d" };
const KID: Look = { shirt: "#e0a02f", pants: "#4a3a2a", hat: "cap" };
const KID2: Look = { shirt: "#4f8a55", hair: "#2b1c12" };
const BOSS: Look = { shirt: "#2b2a33", hat: "tophat", moustache: true };
const JUDGE: Look = { shirt: "#141218", hat: "wig" };

const SKY = "#8fc7ea";
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lv = (a: V, b: V, k: number): V => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const ease = (k: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 3);

type Shot = { from: V; to: V; look: V; fov?: number; night?: boolean; sky?: string; shake?: number; body: React.ReactNode };

// `u` is seconds since the shot began, `k` its 0..1 progress.
const scene = (id: string, u: number, k: number, t: number): Shot => {
  switch (id) {
    case "wave":
      return {
        from: [0, 1.5, 8], to: [0, 1.3, 7], look: [0, 2, -3], fov: 58, shake: 0.06,
        body: (<><Street /><Wave front={-5 + u * 2.3} height={3.6} t={t} /><Character p={[-0.7, 0, 2.6]} look={WORKER} mood="shock" arms="run" t={t} scale={0.9} /><Character p={[0.85, 0, 1.6]} look={WOMAN} mood="shock" arms="up" t={t} scale={0.85} /></>),
      };
    case "notwater":
      return {
        from: [0, 1.9, 4.6], to: [0, 2, 3.6], look: [0, 1.9, 0],
        body: (<><Street /><Puddle p={[0, 0, 0]} r={3} /><Character p={[0, -0.35, 0]} look={WORKER} mood={u > 0.7 ? "shock" : "neutral"} arms="down" t={t} /><Drips from={[0.75, 2.2, 0.15]} t={t} n={2} spread={0.3} /></>),
      };
    case "tank":
      return {
        from: [6, 1.2, 9], to: [2, 2.2, 8], look: [0, 3.6, -7], fov: 60,
        body: (<><Street /><Tank paint={0} p={[0, lerp(-6, 0, ease(u / 0.9)), -8]} /><Character p={[-2.2, 0, 1]} look={BOSS} mood="smug" arms="point" t={t} /><Crate p={[2.6, 0, 0]} /></>),
      };
    case "fill": {
      const level = ease(k * 1.2);
      return {
        from: [-4, 8.5, 2], to: [2.5, 11.5, 0], look: [0, 3, -8], fov: 55,
        body: (<><Street />
          <group position={[0, 0, -8]}>
            <mesh position={[0, 2.5, 0]} castShadow><cylinderGeometry args={[3, 3, 5, 48, 1, true]} /><meshStandardMaterial color="#9aa3aa" metalness={0.3} roughness={0.5} side={2} /></mesh>
            <mesh position={[0, 0.2 + level * 4.5, 0]}><cylinderGeometry args={[2.93, 2.93, 0.2, 48]} /><meshPhysicalMaterial color="#7a3606" emissive="#240d01" roughness={0.1} clearcoat={1} /></mesh>
            <mesh position={[0.4, 7, 0.4]}><cylinderGeometry args={[0.32, 0.32 + Math.sin(t * 30) * 0.04, 7 - level * 4.5, 16]} /><meshPhysicalMaterial color="#4a2004" roughness={0.1} clearcoat={1} /></mesh>
          </group></>),
      };
    }
    case "problem":
      return {
        from: [0, 2.1, 4.2], to: [0, 2.1, 3.4], look: [0, 2, 0],
        body: (<><Street /><Tank paint={0} /><Character p={[0, 0, 0]} look={WORKER} mood="neutral" t={t} /></>),
      };
    case "leak":
      return {
        from: [1.2, 1.8, -1.8], to: [0.3, 1.5, -3], look: [0, 1.7, -6], fov: 45,
        body: (<><Street /><Tank paint={0} /><Drips from={[-0.3, 3.4, -5.95]} t={u + 0.4} n={7} spread={1.8} /><Puddle p={[-0.2, 0, -5.4]} r={0.5 + u * 0.9} /></>),
      };
    case "kids":
      return {
        from: [-0.45, 1.7, 1], to: [0.35, 1.6, 0.2], look: [0, 1.4, -5.6], fov: 50,
        body: (<><Street /><Tank paint={0} /><Drips from={[0.2, 3.2, -5.95]} t={t} n={4} spread={0.7} /><Puddle p={[0, 0, -5.2]} r={1.6} />
          <Character p={[lerp(-3, -0.8, ease(u / 1.1)), 0, -4.4]} look={KID} mood="happy" arms="cup" t={t} scale={0.75} />
          <Character p={[lerp(3, 0.85, ease(u / 1.4)), 0, -4.6]} look={KID2} mood="happy" arms="cup" t={t} scale={0.7} flip /></>),
      };
    case "fix":
      return {
        from: [0, 1.9, 5], to: [0, 2, 3.8], look: [0, 1.9, 0],
        body: (<><Street /><Tank paint={0} /><Drips from={[-2.1, 4, -6.8]} t={t} n={3} spread={0.5} /><Character p={[0, 0, 0]} look={BOSS} mood="smug" arms={u > 0.6 ? "point" : "down"} t={t} /></>),
      };
    case "paint":
      return {
        from: [3, 2.4, 2], to: [1.4, 2.8, 0.6], look: [0, 2.8, -7], fov: 55,
        body: (<><Street /><Tank paint={ease(u / 1.4)} /><Crate p={[-0.9, 0, -5.2]} s={1.1} /><Character p={[-0.9, 1.1, -5.2]} look={WORKER} mood="neutral" arms="paint" t={t} scale={0.85} /><Barrel p={[1.4, 0, -4.8]} /></>),
      };
    case "hide":
      return {
        from: [0, 2, 3], to: [0, 2.6, 5.5], look: [0, 2.4, -6], fov: 55,
        body: (<><Street /><Tank paint={1} /><Drips from={[-0.9, 3, -5.95]} t={t} n={3} spread={0.6} /><Character p={[0.9, 0, -1]} look={BOSS} mood="happy" arms="down" t={t} /></>),
      };
    case "day":
      return {
        from: [-3, 4.5, 10], to: [-1, 2.6, 8], look: [0, 2.2, -5], fov: 58,
        body: (<><Street /><Tank paint={1} />
          <Character p={[lerp(-3, -1, k), 0, 1]} look={WOMAN} mood="happy" t={t} />
          <Character p={[lerp(3, 1.6, k), 0, -0.5]} look={WORKER} mood="happy" t={t} />
          <Character p={[0.4, 0, -3]} look={KID} mood="happy" arms="run" t={t} scale={0.7} /><Barrel p={[-2.6, 0, -2]} /><Crate p={[3, 0, -3]} /></>),
      };
    case "burst": {
      const boom = u - 0.45;
      return {
        from: [0, 2, 7], to: [0, 2.4, 9], look: [0, 2.8, -7], fov: 58, shake: boom > 0 ? 0.3 : u * 0.12,
        body: (<><Street />
          {boom < 0 ? <Tank paint={1} shake={Math.sin(t * 70) * u * 0.25} /> : (<><Debris t={boom * 1.3} origin={[0, 3, -8]} /><Wave front={-7 + boom * 9} height={1.5 + Math.min(1, boom * 2) * 3} t={t} /></>)}
          <Character p={[-0.9, 0, 1.5]} look={WORKER} mood="shock" arms={boom > 0 ? "up" : "down"} t={t} /></>),
      };
    }
    case "tall":
      return {
        from: [4.2, 0.7, 6], to: [4, 0.9, 5], look: [-0.5, 2.8, -1], fov: 62, shake: 0.1,
        body: (<><Street /><Wave front={-2 + u * 1.2} height={4.6} t={t} /><Character p={[2.15, 0, 3]} look={WORKER} mood="shock" arms="up" t={t} scale={0.65} /></>),
      };
    case "race":
      return {
        from: [0, 3.2, 10], to: [0, 2.6, 11.5], look: [0, 1.6, 0], fov: 55, shake: 0.14,
        body: (<><Street /><Wave front={-7 + u * 4.2} height={3.4} t={t} />
          <Barrel p={[-1.8, 0.4 + Math.abs(Math.sin(t * 6)) * 1.2, -6 + u * 4.3]} rz={t * 7} />
          <Crate p={[2, Math.abs(Math.sin(t * 5)) * 0.9, -6.3 + u * 4.3]} ry={t * 4} />
          <Character p={[-0.7, 0, -3 + u * 3]} look={WOMAN} mood="shock" arms="run" t={t} />
          <Character p={[1.2, 0, -2 + u * 2.8]} look={KID} mood="shock" arms="run" t={t} scale={0.75} /></>),
      };
    case "run":
      return {
        from: [0, 2, 6.2], to: [0, 1.9, 5], look: [0, 1.9, 0], fov: 52, shake: 0.18,
        body: (<><Street /><Wave front={-5.5 + u * 3.6} height={4} t={t} /><Character p={[0, Math.abs(Math.sin(t * 14)) * 0.12, 0.6]} look={WORKER} mood="shock" arms="run" t={t} scale={1.05} /></>),
      };
    case "cold":
      return {
        from: [-4.5, 7.5, 11], to: [2, 3.2, 7], look: [0, 0.6, -2], night: true, sky: "#101a33",
        body: (<><Street night /><Puddle p={[0, 0, -2]} r={7} /><Barrel p={[-2, -0.3, -1]} rz={1.2} /><Crate p={[2.2, -0.35, -3]} /><Barrel p={[1, -0.5, 2]} rz={-0.9} /></>),
      };
    case "stuck":
      return {
        from: [-1.3, 3.2, 7.8], to: [0.7, 1.8, 5.6], look: [0, 1.1, 0], night: true, sky: "#101a33",
        body: (<><Street night /><Puddle p={[0, 0, 0]} r={5} />
          <Character p={[-0.55, -1.2 - u * 0.06, 0.3]} look={WORKER} mood="sad" arms="up" t={t * 1.4} lean={Math.sin(t * 5) * 0.2} />
          <Character p={[0.7, -1.35, -0.9]} look={WOMAN} mood="shock" arms="up" t={t * 1.2} lean={Math.cos(t * 4.3) * 0.2} /></>),
      };
    case "dead":
      return {
        from: [-1.5, 1.8, 5.5], to: [1, 3.8, 9.5], look: [0, 1.4, -2], night: true, sky: "#0b1226",
        body: (<><Street night /><Puddle p={[0, 0, -2]} r={7} /><Character p={[0, 0.1, 0]} look={{ shirt: "#3a3f4a", hat: "flatcap" }} mood="sad" arms="down" t={t * 0.3} /></>),
      };
    case "blame":
      return {
        from: [0, 2, 4.8], to: [0, 2.1, 3.7], look: [0, 1.9, 0],
        body: (<><Court /><Character p={[0, 0, 0.3]} look={BOSS} mood={u > 0.7 ? "angry" : "smug"} arms="point" t={t} /></>),
      };
    case "court":
      return {
        from: [-0.8, 2.6, 7.2], to: [0.4, 2.6, 6.4], look: [0, 2.2, -1], fov: 55,
        body: (<><Court /><Character p={[0, 1.3, -2.7]} look={JUDGE} mood={k > 0.55 ? "angry" : "neutral"} arms="point" t={t} scale={1.05} /><Character p={[-1.05, 0, 0.8]} look={BOSS} mood={k > 0.55 ? "shock" : "smug"} t={t} /><Character p={[1.05, 0, 0.8]} look={WOMAN} mood={k > 0.55 ? "happy" : "sad"} arms="hold" t={t} /></>),
      };
    default:
      return {
        from: [1.5, 2, 4.5], to: [0, 2.8, 8], look: [0, 2.4, -5], fov: 55,
        body: (<><Street /><Tank paint={1} /><Drips from={[-1, 3.1, -5.95]} t={t} n={4} spread={0.7} /><Puddle p={[-0.9, 0, -5.3]} r={1.2} /><Character p={[1, 0, -0.5]} look={BOSS} mood="smug" arms="paint" t={t} /></>),
      };
  }
};

export const Reel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  const shot = timeline.shots.find((s) => t < s.end) ?? timeline.shots[timeline.shots.length - 1];
  const u = t - shot.start;
  const k = u / (shot.end - shot.start);
  const len = shot.end - shot.start;
  // The last moment of the ending shows the opening image, so the video loops.
  const loop = shot.id === "end" && u > len - 0.55;
  const s = loop ? scene("wave", 0, 0, t) : scene(shot.id, u, k, t);
  // Shots longer than 2.2s get a second angle: a jump closer (or, for the hook, wider).
  const second = len > 2.2 && u > len * 0.45 && !loop;
  const closer = !second ? 0 : shot.id === "court" ? 0 : shot.id === "end" || shot.id === "wave" ? 0.08 : 0.24;
  // Opening (and loop) frame: a tight, fully framed close-up of the worker with the wave behind.
  const face = loop || (shot.id === "wave" && !second);

  // quick punch-in on every cut, then a slow push
  const punch = 1 - Math.pow(1 - Math.min(1, (second ? u - len * 0.45 : u) / 0.18), 3);
  const cam: V = face ? [-0.45, 2.05, 6.1 - (loop ? 0 : u * 0.25)] : lv(lv(s.from, s.to, k), s.look, closer);
  cam[2] += (1 - punch) * 0.7;
  const amp = s.shake ?? 0;
  cam[0] += Math.sin(t * 53) * amp;
  cam[1] += Math.cos(t * 41) * amp * 0.7;

  let word = "";
  let since = 0;
  for (const w of timeline.words) {
    if (w.t <= t + 0.08) {
      word = w.w;
      since = t - w.t;
    }
  }
  const pop = 1 + Math.max(0, 0.22 - since * 2);
  const big = shot.id === "dead" ? "#ff5a4d" : "white";

  return (
    <AbsoluteFill style={{ background: SKY }}>
      <Audio src={staticFile("molasses.wav")} />
      <ThreeCanvas width={width} height={height} shadows camera={{ fov: 50, near: 0.1, far: 120 }}>
        <Rig cam={cam} look={face ? [-0.55, 1.85, 2.6] : s.look} fov={s.fov ?? 50} night={s.night} sky={s.sky ?? SKY} />
        <React.Fragment key={loop ? "loop" : shot.id}>{s.body}</React.Fragment>
      </ThreeCanvas>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.45))" }} />
      <div style={{ position: "absolute", top: 1340, width: "100%", textAlign: "center", fontFamily: "Inter, Arial, sans-serif", fontWeight: 900, fontSize: 104, color: big, WebkitTextStroke: "20px #111", paintOrder: "stroke fill", transform: `scale(${pop})` }}>
        {word}
      </div>
    </AbsoluteFill>
  );
};
